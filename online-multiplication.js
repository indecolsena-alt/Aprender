import { firebaseConfig } from "./firebase-config.js";

const card = document.querySelector("#online-multiplication-card");

if (card) {
  const setup = document.querySelector("#online-math-setup");
  const lobby = document.querySelector("#online-math-lobby");
  const play = document.querySelector("#online-math-play");
  const statusMessage = document.querySelector("#online-math-status");
  const createForm = document.querySelector("#online-math-create-form");
  const joinForm = document.querySelector("#online-math-join-form");
  const startButton = document.querySelector("#online-math-start");
  const answerForm = document.querySelector("#online-math-answer-form");
  const firebaseVersion = "13.5.1";
  const gameDuration = 5 * 60 * 1000;

  let firebaseSdk;
  let app;
  let auth;
  let database;
  let user;
  let authPersistenceReady = false;
  let roomCode = "";
  let roomState;
  let roomMembers = {};
  let hostUid = "";
  let isHost = false;
  let subscriptions = [];
  let actionQueue = Promise.resolve();
  let phaseTimeoutId;
  let phaseTimeoutKey = "";
  let displayTimerId;
  let displayTimerKey = "";
  let lastQuestionKey = "";
  let submittedQuestionKey = "";

  function setStatus(message, isError = false) {
    statusMessage.textContent = message;
    statusMessage.className = `game-feedback${isError ? " is-incorrect" : ""}`;
  }

  function reportError(action, error) {
    const errorCode = error?.code ? ` [${error.code}]` : "";
    setStatus(`${action}${errorCode}: ${error.message || "ocurrió un error de conexión."}`, true);
    console.error(`Aprende: ${action}.`, error);
  }

  function configIsReady() {
    return Boolean(
      firebaseConfig.apiKey
      && !firebaseConfig.apiKey.startsWith("PEGA_AQUI")
      && firebaseConfig.appId
      && !firebaseConfig.appId.startsWith("PEGA_AQUI")
      && firebaseConfig.authDomain
      && firebaseConfig.databaseURL
      && firebaseConfig.projectId,
    );
  }

  async function loadFirebase() {
    if (!configIsReady()) {
      throw new Error("Completa apiKey y appId en firebase-config.js con los datos de tu app web.");
    }
    if (!firebaseSdk) {
      const [appModule, authModule, databaseModule] = await Promise.all([
        import(`https://www.gstatic.com/firebasejs/${firebaseVersion}/firebase-app.js`),
        import(`https://www.gstatic.com/firebasejs/${firebaseVersion}/firebase-auth.js`),
        import(`https://www.gstatic.com/firebasejs/${firebaseVersion}/firebase-database.js`),
      ]);
      firebaseSdk = { ...appModule, ...authModule, ...databaseModule };
    }
    if (!app) {
      const appName = "aprende-online-math";
      app = firebaseSdk.getApps().find((existingApp) => existingApp.name === appName)
        ?? firebaseSdk.initializeApp(firebaseConfig, appName);
    }
    auth = firebaseSdk.getAuth(app);
    database = firebaseSdk.getDatabase(app);
    if (!authPersistenceReady) {
      await firebaseSdk.setPersistence(auth, firebaseSdk.browserLocalPersistence);
      authPersistenceReady = true;
    }
    await auth.authStateReady();
    user = auth.currentUser;
    if (!user) {
      const credential = await firebaseSdk.signInAnonymously(auth);
      user = credential.user;
    }
    if (!user) {
      throw new Error("Firebase Auth no devolvió un usuario. Confirma que el proveedor Anónimo esté habilitado.");
    }
  }

  function secureRandomInt(maxExclusive) {
    const limit = Math.floor(256 / maxExclusive) * maxExclusive;
    const byte = new Uint8Array(1);
    do {
      window.crypto.getRandomValues(byte);
    } while (byte[0] >= limit);
    return byte[0] % maxExclusive;
  }

  function randomRoomCode() {
    const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    return Array.from({ length: 6 }, () => alphabet[secureRandomInt(alphabet.length)]).join("");
  }

  function shuffleValues(values) {
    for (let index = values.length - 1; index > 0; index -= 1) {
      const other = secureRandomInt(index + 1);
      [values[index], values[other]] = [values[other], values[index]];
    }
    return values;
  }

  function randomQuestion(tables) {
    const table = tables[secureRandomInt(tables.length)];
    const multiplier = secureRandomInt(12) + 1;
    const answer = table * multiplier;
    const distractors = new Set([
      answer - table,
      answer + table,
      answer - multiplier,
      answer + multiplier,
      (table - 1) * multiplier,
      (table + 1) * multiplier,
      table * (multiplier - 1),
      table * (multiplier + 1),
    ].filter((value) => value >= 1 && value <= 108 && value !== answer));
    while (distractors.size < 3) {
      const option = secureRandomInt(108) + 1;
      if (option !== answer) distractors.add(option);
    }
    const choices = shuffleValues([
      answer,
      ...shuffleValues([...distractors]).slice(0, 3),
    ]);
    return {
      answer,
      question: {
        table,
        multiplier,
        prompt: `${table} × ${multiplier} = ¿?`,
        choices,
        startedAt: Date.now(),
      },
    };
  }

  function roomPath(path = "") {
    return `rooms/${roomCode}${path ? `/${path}` : ""}`;
  }

  function stopPhaseTimeout() {
    if (phaseTimeoutId) window.clearTimeout(phaseTimeoutId);
    phaseTimeoutId = undefined;
    phaseTimeoutKey = "";
  }

  function stopDisplayTimer() {
    if (displayTimerId) window.clearInterval(displayTimerId);
    displayTimerId = undefined;
    displayTimerKey = "";
  }

  function clearRoomSubscriptions() {
    subscriptions.forEach((unsubscribe) => unsubscribe());
    subscriptions = [];
    stopPhaseTimeout();
    stopDisplayTimer();
  }

  function showSetup(message) {
    clearRoomSubscriptions();
    roomCode = "";
    roomState = null;
    roomMembers = {};
    hostUid = "";
    isHost = false;
    setup.hidden = false;
    lobby.hidden = true;
    play.hidden = true;
    setStatus(message);
  }

  function playOnlineStateSound(previousState, nextState) {
    if (!previousState || typeof window.playGameSound !== "function") return;
    const feedback = typeof nextState.feedback === "string" ? nextState.feedback : "";
    let sound;
    if (previousState.status === "playing" && nextState.status === "finished") {
      sound = "victory";
    } else if (previousState.phase === "question" && nextState.phase === "question"
      && previousState.turnIndex !== nextState.turnIndex) {
      sound = feedback.includes("acertó") ? "correct" : "incorrect";
    }
    if (sound) window.playGameSound(sound);
  }

  async function getSignedInUser() {
    await loadFirebase();
    if (!user) throw new Error("No se pudo crear una sesión anónima.");
    return user;
  }

  async function createRoom(name, tables) {
    const signedInUser = await getSignedInUser();
    for (let attempt = 0; attempt < 10; attempt += 1) {
      const candidate = randomRoomCode();
      const hostRef = firebaseSdk.ref(database, `rooms/${candidate}/hostUid`);
      const existing = await firebaseSdk.get(hostRef);
      if (existing.exists()) continue;

      roomCode = candidate;
      hostUid = signedInUser.uid;
      isHost = true;
      const initialState = {
        status: "lobby",
        phase: "lobby",
        hostUid,
        tables,
        players: {},
        playerOrder: [],
        turnIndex: -1,
        currentPlayerUid: "",
        currentQuestion: null,
        feedback: "Esperando a que se unan los demás jugadores.",
        createdAt: Date.now(),
      };

      await firebaseSdk.set(hostRef, hostUid);
      await firebaseSdk.set(firebaseSdk.ref(database, roomPath("seats/1")), signedInUser.uid);
      await firebaseSdk.set(firebaseSdk.ref(database, roomPath("hostState")), {});
      await firebaseSdk.set(firebaseSdk.ref(database, roomPath("state")), initialState);
      await firebaseSdk.set(firebaseSdk.ref(database, roomPath(`members/${signedInUser.uid}`)), {
        name,
        secretReady: true,
        joinedAt: Date.now(),
      });
      watchRoom();
      setStatus("Sala creada. Comparte el código para que se unan los demás.");
      return;
    }
    throw new Error("No se pudo reservar un código de sala. Inténtalo de nuevo.");
  }

  async function joinRoom(name, requestedCode) {
    const signedInUser = await getSignedInUser();
    const normalizedCode = requestedCode.trim().toUpperCase();
    if (!/^[A-HJ-NP-Z2-9]{6}$/.test(normalizedCode)) {
      throw new Error("El código debe tener 6 letras o números.");
    }
    const hostSnapshot = await firebaseSdk.get(firebaseSdk.ref(database, `rooms/${normalizedCode}/hostUid`));
    const stateSnapshot = await firebaseSdk.get(firebaseSdk.ref(database, `rooms/${normalizedCode}/state`));
    if (!hostSnapshot.exists() || !stateSnapshot.exists()) {
      throw new Error("No encontramos una sala con ese código.");
    }
    const existingState = stateSnapshot.val();
    const memberRef = firebaseSdk.ref(database, `rooms/${normalizedCode}/members/${signedInUser.uid}`);
    const ownMemberSnapshot = await firebaseSdk.get(memberRef);
    const membersSnapshot = await firebaseSdk.get(firebaseSdk.ref(database, `rooms/${normalizedCode}/members`));
    const memberCount = membersSnapshot.exists() ? Object.keys(membersSnapshot.val()).length : 0;
    const members = membersSnapshot.exists() ? membersSnapshot.val() : {};
    const duplicateName = Object.entries(members).some(([uid, member]) => (
      uid !== signedInUser.uid && member.name.toLocaleLowerCase("es-CO") === name.toLocaleLowerCase("es-CO")
    ));
    if (duplicateName) throw new Error("Ese apodo ya está en uso en esta sala.");
    if (!ownMemberSnapshot.exists() && existingState.status !== "lobby") {
      throw new Error("La partida ya comenzó; solo quienes estaban en la sala pueden volver a entrar.");
    }
    if (!ownMemberSnapshot.exists() && memberCount >= 4) {
      throw new Error("La sala ya tiene 4 jugadores.");
    }
    if (existingState.status === "finished") throw new Error("Esta sala ya terminó.");
    if (!ownMemberSnapshot.exists()) {
      const seatsSnapshot = await firebaseSdk.get(firebaseSdk.ref(database, `rooms/${normalizedCode}/seats`));
      const occupiedSeats = seatsSnapshot.exists() ? seatsSnapshot.val() : {};
      let claimedSeatRef;
      for (const seat of ["1", "2", "3", "4"]) {
        if (occupiedSeats[seat]) continue;
        const seatRef = firebaseSdk.ref(database, `rooms/${normalizedCode}/seats/${seat}`);
        const claim = await firebaseSdk.runTransaction(seatRef, (currentUid) => (
          currentUid === null ? signedInUser.uid : undefined
        ));
        if (claim.committed) {
          claimedSeatRef = seatRef;
          break;
        }
      }
      if (!claimedSeatRef) throw new Error("La sala ya tiene 4 jugadores.");
      try {
        await firebaseSdk.set(memberRef, { name, secretReady: true, joinedAt: Date.now() });
      } catch (error) {
        try {
          await firebaseSdk.remove(claimedSeatRef);
        } catch (cleanupError) {
          console.error("Aprende: no se pudo liberar el puesto reservado.", cleanupError);
        }
        throw error;
      }
    } else if (existingState.status === "lobby") {
      await firebaseSdk.update(memberRef, { name });
    }

    roomCode = normalizedCode;
    hostUid = hostSnapshot.val();
    isHost = hostUid === signedInUser.uid;
    watchRoom();
    setStatus(`Te uniste a la sala ${roomCode}.`);
  }

  function watchRoom() {
    clearRoomSubscriptions();
    roomState = null;
    roomMembers = {};
    lastQuestionKey = "";
    submittedQuestionKey = "";
    setup.hidden = true;
    lobby.hidden = false;
    play.hidden = true;
    document.querySelector("#online-math-room-code").textContent = roomCode;
    const stateRef = firebaseSdk.ref(database, roomPath("state"));
    const membersRef = firebaseSdk.ref(database, roomPath("members"));
    subscriptions.push(firebaseSdk.onValue(stateRef, (snapshot) => {
      if (!snapshot.exists()) {
        showSetup("La sala se cerró o ya no existe.");
        return;
      }
      const previousState = roomState;
      roomState = snapshot.val();
      playOnlineStateSound(previousState, roomState);
      renderRoom();
      ensureHostTimeout();
      if (isHost && roomState.status === "playing" && !subscriptions.hostActions) {
        const unsubscribeHostActions = firebaseSdk.onChildAdded(
          firebaseSdk.ref(database, roomPath("actions")),
          (actionSnapshot) => {
            actionQueue = actionQueue
              .then(() => processHostAction(actionSnapshot.key, actionSnapshot.val()))
              .catch((error) => reportError("No se pudo procesar una acción de la sala", error));
          },
          (error) => reportError("No se pudo escuchar las acciones de la sala", error),
        );
        subscriptions.push(unsubscribeHostActions);
        subscriptions.hostActions = true;
      }
    }, (error) => reportError("No se pudo leer el estado de la sala", error)));
    subscriptions.push(firebaseSdk.onValue(membersRef, (snapshot) => {
      roomMembers = snapshot.exists() ? snapshot.val() : {};
      renderRoom();
      if (isHost && roomState?.status === "lobby") {
        syncLobbyMembers().catch((error) => reportError("No se pudo actualizar la lista de jugadores", error));
      }
    }, (error) => reportError("No se pudo leer la lista de jugadores", error)));
  }

  async function syncLobbyMembers() {
    const stateSnapshot = await firebaseSdk.get(firebaseSdk.ref(database, roomPath("state")));
    if (!stateSnapshot.exists() || stateSnapshot.val().status !== "lobby") return;
    const current = stateSnapshot.val();
    const orderedMembers = Object.entries(roomMembers)
      .sort(([uidA, memberA], [uidB, memberB]) => (memberA.joinedAt - memberB.joinedAt) || uidA.localeCompare(uidB));
    const players = {};
    orderedMembers.forEach(([uid, member]) => {
      const previous = current.players?.[uid] ?? {};
      players[uid] = {
        name: member.name,
        score: previous.score ?? 0,
        answers: previous.answers ?? 0,
        correctAnswers: previous.correctAnswers ?? 0,
      };
    });
    const playerOrder = orderedMembers.map(([uid]) => uid);
    if (JSON.stringify(players) === JSON.stringify(current.players ?? {})
      && JSON.stringify(playerOrder) === JSON.stringify(current.playerOrder ?? [])) return;
    await firebaseSdk.update(firebaseSdk.ref(database, roomPath("state")), { players, playerOrder });
  }

  function renderPlayerList(list, players, order) {
    list.replaceChildren();
    order.forEach((uid) => {
      const player = players[uid];
      if (!player) return;
      const item = document.createElement("li");
      item.textContent = player.name;
      list.append(item);
    });
  }

  function renderRoom() {
    if (!roomState) return;
    document.querySelector("#online-math-room-code").textContent = roomCode;
    setup.hidden = true;
    const inLobby = roomState.status === "lobby";
    lobby.hidden = !inLobby;
    play.hidden = inLobby;
    const orderedMembers = Object.entries(roomMembers)
      .sort(([uidA, memberA], [uidB, memberB]) => (memberA.joinedAt - memberB.joinedAt) || uidA.localeCompare(uidB));
    const players = roomState.players ?? {};
    const playerOrder = roomState.playerOrder?.length
      ? roomState.playerOrder
      : orderedMembers.map(([uid]) => uid);

    if (inLobby) {
      const roster = {};
      orderedMembers.forEach(([uid, member]) => {
        roster[uid] = { name: member.name };
      });
      renderPlayerList(document.querySelector("#online-math-player-list"), roster, orderedMembers.map(([uid]) => uid));
      document.querySelector("#online-math-lobby-status").textContent = `${orderedMembers.length}/4 jugadores. Se necesitan al menos 2 para iniciar.`;
      startButton.hidden = !isHost;
      startButton.disabled = orderedMembers.length < 2;
      return;
    }

    renderOnlineGame(roomState, players, playerOrder);
  }

  function renderAnswerChoices(container, question, canAnswer) {
    container.replaceChildren();
    if (!Array.isArray(question?.choices)) return;
    question.choices.forEach((answer) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "game-option online-math-answer-choice";
      button.textContent = String(answer);
      button.dataset.onlineAnswer = String(answer);
      button.disabled = !canAnswer;
      container.append(button);
    });
  }

  function renderOnlineGame(state, players, playerOrder) {
    const questionKey = `${state.turnIndex}:${state.currentQuestion?.startedAt}`;
    if (questionKey !== lastQuestionKey) {
      lastQuestionKey = questionKey;
      submittedQuestionKey = "";
    }

    const scoreboard = document.querySelector("#online-math-scoreboard");
    scoreboard.replaceChildren();
    playerOrder.forEach((uid) => {
      const player = players[uid];
      if (!player) return;
      const item = document.createElement("li");
      item.textContent = `${player.name}: ${player.score} puntos · ${player.correctAnswers ?? 0} aciertos`;
      scoreboard.append(item);
    });

    const turnText = state.status === "finished"
      ? `Partida finalizada · ${state.turnIndex + 1} preguntas`
      : `Pregunta ${state.turnIndex + 1} · todos pueden responder`;
    document.querySelector("#online-math-turn").textContent = turnText;
    document.querySelector("#online-math-question").textContent = state.currentQuestion?.prompt ?? "";
    document.querySelector("#online-math-feedback").textContent = state.feedback ?? "";
    answerForm.hidden = state.phase !== "question";
    renderAnswerChoices(
      document.querySelector("#online-math-answer-options"),
      state.currentQuestion,
      state.phase === "question" && submittedQuestionKey !== questionKey,
    );
    document.querySelector("#online-math-close").hidden = !isHost;
    document.querySelector("#online-math-exit").hidden = state.status !== "finished" || isHost;
    document.querySelector("#online-math-close").textContent = state.status === "finished" ? "Cerrar sala" : "Cerrar partida";

    updateOnlineTimer(state);
    const leaveButton = document.querySelector("#online-math-leave");
    leaveButton.hidden = true;
  }

  function updateOnlineTimer(state) {
    const timer = document.querySelector("#online-math-timer");
    const timerKey = state.status === "playing" && Number.isFinite(state.gameEndsAt)
      ? `game:${state.gameEndsAt}`
      : "";
    if (timerKey === displayTimerKey) return;
    stopDisplayTimer();
    if (!timerKey) {
      timer.textContent = state.status === "finished" ? "Tiempo terminado" : "";
      return;
    }
    displayTimerKey = timerKey;
    const updateTimer = () => {
      const remaining = Math.max(0, Math.ceil((state.gameEndsAt - Date.now()) / 1000));
      const minutes = Math.floor(remaining / 60);
      const seconds = String(remaining % 60).padStart(2, "0");
      timer.textContent = `Tiempo restante: ${minutes}:${seconds}`;
    };
    updateTimer();
    displayTimerId = window.setInterval(updateTimer, 250);
  }

  async function sendAction(type, details = {}, turnIndex = roomState?.turnIndex) {
    if (!roomCode || !user) throw new Error("No estás conectado a una sala.");
    const actionRef = firebaseSdk.push(firebaseSdk.ref(database, roomPath("actions")));
    await firebaseSdk.set(actionRef, {
      uid: user.uid,
      type,
      turnIndex,
      createdAt: Date.now(),
      ...details,
    });
  }

  async function startGame() {
    if (!isHost) return;
    const stateSnapshot = await firebaseSdk.get(firebaseSdk.ref(database, roomPath("state")));
    const currentState = stateSnapshot.val();
    if (!currentState || currentState.status !== "lobby") {
      throw new Error("La partida ya fue iniciada o la sala ya no está disponible.");
    }
    const membersSnapshot = await firebaseSdk.get(firebaseSdk.ref(database, roomPath("members")));
    const members = membersSnapshot.exists() ? membersSnapshot.val() : {};
    const orderedMembers = Object.entries(members)
      .sort(([uidA, memberA], [uidB, memberB]) => (memberA.joinedAt - memberB.joinedAt) || uidA.localeCompare(uidB));
    if (orderedMembers.length < 2 || orderedMembers.length > 4) {
      throw new Error("Se necesitan de 2 a 4 jugadores para iniciar.");
    }

    const playerOrder = orderedMembers.map(([uid]) => uid);
    const players = {};
    orderedMembers.forEach(([uid, member]) => {
      players[uid] = { name: member.name, score: 0, answers: 0, correctAnswers: 0 };
    });
    const { question: currentQuestion, answer } = randomQuestion(currentState.tables);
    await firebaseSdk.set(firebaseSdk.ref(database, roomPath("hostState")), {
      expectedAnswer: answer,
      questionStartedAt: currentQuestion.startedAt,
    });
    await firebaseSdk.set(firebaseSdk.ref(database, roomPath("state")), {
      ...currentState,
      status: "playing",
      phase: "question",
      players,
      playerOrder,
      turnIndex: 0,
      currentPlayerUid: "",
      currentQuestion,
      gameStartedAt: currentQuestion.startedAt,
      gameEndsAt: currentQuestion.startedAt + gameDuration,
      feedback: "¡Comienza! Todos pueden responder cada pregunta.",
    });
    setStatus("Partida iniciada.");
  }

  function finishTimedGame(state) {
    const players = state.playerOrder.map((uid) => state.players[uid]).filter(Boolean);
    if (!players.length) throw new Error("No hay jugadores para calcular el resultado final.");
    const highestScore = Math.max(...players.map((player) => player.score));
    const winners = players.filter((player) => player.score === highestScore).map((player) => player.name);
    state.status = "finished";
    state.phase = "finished";
    state.finishedAt = Date.now();
    state.feedback = winners.length === 1
      ? `¡Se acabó el tiempo! Ganó ${winners[0]} con ${highestScore} puntos.`
      : `¡Se acabó el tiempo! Empate entre ${winners.join(", ")} con ${highestScore} puntos.`;
  }

  async function publishNextQuestion(state, feedback) {
    const { question, answer } = randomQuestion(state.tables);
    await firebaseSdk.set(firebaseSdk.ref(database, roomPath("hostState")), {
      expectedAnswer: answer,
      questionStartedAt: question.startedAt,
    });
    if (Date.now() >= state.gameEndsAt) {
      finishTimedGame(state);
      await firebaseSdk.set(firebaseSdk.ref(database, roomPath("state")), state);
      return;
    }
    state.turnIndex += 1;
    state.currentPlayerUid = "";
    state.currentQuestion = question;
    state.phase = "question";
    state.feedback = feedback;
    await firebaseSdk.set(firebaseSdk.ref(database, roomPath("state")), state);
  }

  async function processHostAction(actionId, action) {
    const actionRef = firebaseSdk.ref(database, roomPath(`actions/${actionId}`));
    try {
      if (!action || typeof action.uid !== "string") return;
      const stateSnapshot = await firebaseSdk.get(firebaseSdk.ref(database, roomPath("state")));
      if (!stateSnapshot.exists()) return;
      const state = stateSnapshot.val();
      if (state.status !== "playing") return;
      if (Date.now() >= state.gameEndsAt) {
        finishTimedGame(state);
        await firebaseSdk.set(firebaseSdk.ref(database, roomPath("state")), state);
        return;
      }
      if (state.phase !== "question" || action.turnIndex !== state.turnIndex || action.type !== "answer") return;
      const player = state.players[action.uid];
      const choices = state.currentQuestion?.choices;
      if (!player || !Number.isInteger(action.answer) || !choices?.includes(action.answer)) return;

      const secretSnapshot = await firebaseSdk.get(firebaseSdk.ref(database, roomPath("hostState")));
      const hostState = secretSnapshot.val();
      if (!Number.isFinite(hostState?.expectedAnswer) || !Number.isFinite(hostState?.questionStartedAt)) {
        throw new Error("No se encontró la respuesta de la pregunta.");
      }
      const correct = action.answer === hostState.expectedAnswer;
      player.answers = (player.answers ?? 0) + 1;
      let feedback;
      if (correct) {
        const elapsed = Math.max(0, Date.now() - hostState.questionStartedAt);
        const points = elapsed <= 5000 ? 15 : elapsed <= 10000 ? 10 : 5;
        player.correctAnswers = (player.correctAnswers ?? 0) + 1;
        player.score += points;
        feedback = `¡${player.name} acertó y sumó ${points} puntos! La siguiente pregunta ya está lista.`;
      } else {
        feedback = `${player.name} respondió otra opción. La correcta era ${hostState.expectedAnswer}; no suma puntos. La siguiente pregunta ya está lista.`;
      }
      await publishNextQuestion(state, feedback);
    } finally {
      await firebaseSdk.remove(actionRef);
    }
  }

  function ensureHostTimeout() {
    if (!isHost || roomState?.status !== "playing" || !Number.isFinite(roomState.gameEndsAt)) {
      stopPhaseTimeout();
      return;
    }
    const deadline = roomState.gameEndsAt;
    const key = `game:${deadline}`;
    if (key === phaseTimeoutKey) return;
    stopPhaseTimeout();
    phaseTimeoutKey = key;
    phaseTimeoutId = window.setTimeout(() => {
      actionQueue = actionQueue
        .then(async () => {
          const stateSnapshot = await firebaseSdk.get(firebaseSdk.ref(database, roomPath("state")));
          const state = stateSnapshot.val();
          if (!state || state.status !== "playing" || state.gameEndsAt !== deadline || Date.now() < deadline) return;
          finishTimedGame(state);
          await firebaseSdk.set(firebaseSdk.ref(database, roomPath("state")), state);
        })
        .catch((error) => reportError("No se pudo finalizar la partida", error));
    }, Math.max(0, deadline - Date.now()));
  }

  async function closeRoom() {
    if (!isHost) throw new Error("Solo el anfitrión puede cerrar la sala.");
    await firebaseSdk.remove(firebaseSdk.ref(database, roomPath()));
    showSetup("Sala cerrada. Puedes crear otra cuando quieras.");
  }

  async function leaveLobby() {
    if (!roomCode || !user || isHost) {
      await closeRoom();
      return;
    }
    const seatsSnapshot = await firebaseSdk.get(firebaseSdk.ref(database, roomPath("seats")));
    const seats = seatsSnapshot.exists() ? seatsSnapshot.val() : {};
    const ownSeat = Object.entries(seats).find(([, uid]) => uid === user.uid)?.[0];
    const removals = [
      firebaseSdk.remove(firebaseSdk.ref(database, roomPath(`private/${user.uid}`))),
      firebaseSdk.remove(firebaseSdk.ref(database, roomPath(`members/${user.uid}`))),
    ];
    if (ownSeat) removals.push(firebaseSdk.remove(firebaseSdk.ref(database, roomPath(`seats/${ownSeat}`))));
    await Promise.all(removals);
    showSetup("Saliste de la sala.");
  }

  createForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const name = document.querySelector("#online-math-create-name").value.trim();
    const tables = Array.from(document.querySelectorAll("input[name='online-math-table']:checked"), (input) => Number(input.value));
    if (!name || !tables.length) {
      setStatus("Escribe un apodo y selecciona al menos una tabla.", true);
      return;
    }
    try {
      setStatus("Conectando y creando la sala…");
      await createRoom(name, tables);
    } catch (error) {
      reportError("No se pudo crear la sala", error);
    }
  });

  joinForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const name = document.querySelector("#online-math-join-name").value.trim();
    const code = document.querySelector("#online-math-room-code-input").value;
    if (!name || !code.trim()) {
      setStatus("Escribe tu apodo y el código de sala.", true);
      return;
    }
    try {
      setStatus("Buscando la sala…");
      await joinRoom(name, code);
    } catch (error) {
      reportError("No se pudo unir a la sala", error);
    }
  });

  startButton.addEventListener("click", () => {
    startButton.disabled = true;
    startGame()
      .catch((error) => reportError("No se pudo iniciar la partida", error))
      .finally(() => {
        if (roomState?.status === "lobby") {
          startButton.disabled = Object.keys(roomMembers).length < 2;
        }
      });
  });

  answerForm.addEventListener("click", (event) => {
    const button = event.target.closest("[data-online-answer]");
    if (!button || button.disabled || roomState?.phase !== "question") return;
    const questionKey = `${roomState.turnIndex}:${roomState.currentQuestion?.startedAt}`;
    if (submittedQuestionKey === questionKey) return;
    const answer = Number(button.dataset.onlineAnswer);
    if (!Number.isInteger(answer)) return;
    submittedQuestionKey = questionKey;
    answerForm.querySelectorAll("button").forEach((choice) => { choice.disabled = true; });
    sendAction("answer", { answer }, roomState.turnIndex)
      .catch((error) => {
        if (submittedQuestionKey === questionKey) {
          submittedQuestionKey = "";
          answerForm.querySelectorAll("button").forEach((choice) => { choice.disabled = false; });
        }
        reportError("No se pudo enviar la respuesta", error);
      });
  });
  document.querySelector("#online-math-leave").addEventListener("click", () => {
    leaveLobby().catch((error) => reportError("No se pudo salir de la sala", error));
  });
  document.querySelector("#online-math-close").addEventListener("click", () => {
    closeRoom().catch((error) => reportError("No se pudo cerrar la sala", error));
  });
  document.querySelector("#online-math-exit").addEventListener("click", () => {
    leaveLobby().catch((error) => reportError("No se pudo salir de la sala", error));
  });

  document.querySelector("#game-picker").addEventListener("click", (event) => {
    if (!event.target.closest("#online-multiplication-choice")) return;
    if (!configIsReady()) {
      setStatus("Completa apiKey y appId en firebase-config.js para habilitar las salas en línea.", true);
      return;
    }
    setStatus("Puedes crear una sala o unirte con su código.");
  });

  if (!configIsReady()) {
    setStatus("Antes de jugar en línea, completa firebase-config.js con apiKey y appId de tu app web.");
  } else {
    setStatus("Listo para crear una sala o unirte con un código.");
  }
}
