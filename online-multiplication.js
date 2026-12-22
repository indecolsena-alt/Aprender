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
  const sequenceForm = document.querySelector("#online-math-sequence-form");
  const actionButtons = document.querySelector("#online-math-actions");
  const nextButton = document.querySelector("#online-math-next");
  const firebaseVersion = "13.5.1";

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
  let lastChallengeKey = "";
  let lastStealVerdictKey = "";
  let stealChooserOpen = false;

  const sequenceOrders = [
    { instruction: "Ordena de menor a mayor.", sequence: "123456789" },
    { instruction: "Ordena de mayor a menor.", sequence: "987654321" },
    { instruction: "Primero los impares de menor a mayor y luego los pares de menor a mayor.", sequence: "135792468" },
    { instruction: "Primero los pares de menor a mayor y luego los impares de menor a mayor.", sequence: "246813579" },
    { instruction: "Alterna el menor y el mayor disponible, empezando por el menor.", sequence: "192837465" },
  ];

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

  function randomPasswordChoices() {
    const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!@#$%&*?";
    const options = new Set();
    while (options.size < 5) {
      options.add(Array.from({ length: 14 }, () => alphabet[secureRandomInt(alphabet.length)]).join(""));
    }
    return [...options];
  }

  function randomRoomCode() {
    const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    return Array.from({ length: 6 }, () => alphabet[secureRandomInt(alphabet.length)]).join("");
  }

  function randomQuestion(tables) {
    const table = tables[secureRandomInt(tables.length)];
    const multiplier = secureRandomInt(12) + 1;
    return {
      table,
      multiplier,
      prompt: `${table} × ${multiplier} = ¿?`,
      startedAt: Date.now(),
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
    } else if (previousState.phase === "question" && nextState.phase === "actions") {
      sound = "correct";
    } else if (previousState.phase === "question" && nextState.phase === "turn-result") {
      sound = "incorrect";
    } else if (previousState.phase === "actions" && nextState.phase === "turn-result") {
      sound = "correct";
    } else if (previousState.phase === "steal-verification" && nextState.phase === "challenge") {
      sound = "steal";
    } else if (previousState.phase === "steal-verification" && nextState.phase === "turn-result") {
      sound = "incorrect";
    } else if (previousState.phase === "challenge" && nextState.phase === "turn-result") {
      sound = feedback.includes("recuperó") ? "recovered" : "incorrect";
    } else if (previousState.phase === "challenge" && nextState.phase === "challenge"
      && previousState.feedback !== nextState.feedback && feedback.includes("no coincide")) {
      sound = "incorrect";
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
    const options = randomPasswordChoices();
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
        passwordOptions: options,
        players: {},
        playerOrder: [],
        turnIndex: -1,
        currentPlayerUid: "",
        currentQuestion: null,
        basePoints: 0,
        feedback: "Esperando a que se unan los demás jugadores.",
        pending: null,
        challenge: null,
        createdAt: Date.now(),
      };

      await firebaseSdk.set(hostRef, hostUid);
      await firebaseSdk.set(firebaseSdk.ref(database, roomPath("seats/1")), signedInUser.uid);
      await firebaseSdk.set(firebaseSdk.ref(database, roomPath("hostState")), {});
      await firebaseSdk.set(firebaseSdk.ref(database, roomPath("state")), initialState);
      await firebaseSdk.set(firebaseSdk.ref(database, roomPath(`members/${signedInUser.uid}`)), {
        name,
        secretReady: false,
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
        await firebaseSdk.set(memberRef, { name, secretReady: false, joinedAt: Date.now() });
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
    lastChallengeKey = "";
    lastStealVerdictKey = "";
    stealChooserOpen = false;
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
      checkForPrivatePasswordGuess();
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
        turns: previous.turns ?? 0,
        stealUsed: previous.stealUsed ?? false,
        secretReady: Boolean(member.secretReady),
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
      item.textContent = `${player.name} · ${player.secretReady ? "clave elegida" : "eligiendo clave"}`;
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
        roster[uid] = { name: member.name, secretReady: Boolean(member.secretReady) };
      });
      renderPlayerList(document.querySelector("#online-math-player-list"), roster, orderedMembers.map(([uid]) => uid));
      const ownMember = roomMembers[user?.uid];
      const secretSetup = document.querySelector("#online-math-secret-setup");
      secretSetup.hidden = !ownMember || ownMember.secretReady;
      if (!secretSetup.hidden) renderPasswordChoices(
        document.querySelector("#online-math-secret-options"),
        roomState.passwordOptions,
        "data-online-secret-index",
      );
      const readyCount = orderedMembers.filter(([, member]) => member.secretReady).length;
      document.querySelector("#online-math-lobby-status").textContent = `${orderedMembers.length}/4 jugadores · ${readyCount} claves elegidas. Se necesitan al menos 2 jugadores.`;
      startButton.hidden = !isHost;
      startButton.disabled = orderedMembers.length < 2 || readyCount !== orderedMembers.length;
      return;
    }

    renderOnlineGame(roomState, players, playerOrder);
  }

  function renderPasswordChoices(container, options, dataName) {
    if (!Array.isArray(options)) return;
    container.replaceChildren();
    options.forEach((option, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = option;
      button.setAttribute(dataName, String(index));
      container.append(button);
    });
  }

  function renderOnlineGame(state, players, playerOrder) {
    const currentPlayer = players[state.currentPlayerUid];
    const isCurrentPlayer = state.currentPlayerUid === user?.uid;
    const isVictim = state.challenge?.victimUid === user?.uid;
    const isPendingVictim = state.pending?.victimUid === user?.uid;
    const questionKey = `${state.turnIndex}:${state.currentQuestion?.startedAt}`;
    if (questionKey !== lastQuestionKey) {
      lastQuestionKey = questionKey;
      stealChooserOpen = false;
      document.querySelector("#online-math-answer").value = "";
    }
    const challengeKey = `${state.turnIndex}:${state.challenge?.startedAt}`;
    if (challengeKey !== lastChallengeKey) {
      lastChallengeKey = challengeKey;
      document.querySelector("#online-math-sequence-answer").value = "";
    }

    const scoreboard = document.querySelector("#online-math-scoreboard");
    scoreboard.replaceChildren();
    playerOrder.forEach((uid) => {
      const player = players[uid];
      if (!player) return;
      const item = document.createElement("li");
      item.textContent = `${player.name}: ${player.score} puntos · ${player.turns}/10`;
      item.classList.toggle("is-current", uid === state.currentPlayerUid);
      scoreboard.append(item);
    });

    const turnText = state.status === "finished"
      ? "Partida finalizada · 10 preguntas por jugador"
      : currentPlayer
        ? `Turno de ${currentPlayer.name} · pregunta ${currentPlayer.turns + (state.phase === "question" ? 1 : 0)} de 10`
        : "Preparando el siguiente turno…";
    document.querySelector("#online-math-turn").textContent = turnText;
    document.querySelector("#online-math-question").textContent = state.currentQuestion?.prompt ?? "";
    document.querySelector("#online-math-feedback").textContent = state.feedback ?? "";
    document.querySelector("#online-math-answer-form").hidden = state.phase !== "question" || !isCurrentPlayer;
    document.querySelector("#online-math-actions").hidden = state.phase !== "actions" || !isCurrentPlayer;
    document.querySelector("#online-math-steal").hidden = state.phase !== "actions" || !isCurrentPlayer || !stealChooserOpen;
    document.querySelector("#online-math-challenge").hidden = state.phase !== "challenge";
    const verificationNotice = document.querySelector("#online-math-steal-verification");
    verificationNotice.hidden = state.phase !== "steal-verification";
    document.querySelector("#online-math-sequence-form").hidden = state.phase !== "challenge" || !isVictim;
    document.querySelector("#online-math-next").hidden = state.phase !== "turn-result" || !isHost;
    document.querySelector("#online-math-close").hidden = !isHost;
    document.querySelector("#online-math-exit").hidden = state.status !== "finished" || isHost;
    document.querySelector("#online-math-close").textContent = state.status === "finished" ? "Cerrar sala" : "Cerrar partida";

    if (state.phase === "actions" && isCurrentPlayer) {
      const player = players[user.uid];
      const hasTarget = Object.entries(players).some(([uid, target]) => uid !== user.uid && target.score > 1);
      const stealButton = actionButtons.querySelector("[data-online-action='steal']");
      stealButton.hidden = Boolean(player.stealUsed) || !hasTarget;
      if (!stealChooserOpen) {
        const hint = actionButtons.querySelector("p");
        hint.textContent = player.stealUsed
          ? `Tienes ${state.basePoints} puntos disponibles. Ya usaste tu intento de robo.`
          : `Tienes ${state.basePoints} puntos disponibles.`;
      }
      if (stealChooserOpen) {
        const targetSelect = document.querySelector("#online-math-target");
        targetSelect.replaceChildren();
        Object.entries(players).forEach(([uid, playerOption]) => {
          if (uid === user.uid || playerOption.score < 2) return;
          const option = document.createElement("option");
          option.value = uid;
          option.textContent = `${playerOption.name} (${playerOption.score} puntos)`;
          targetSelect.append(option);
        });
        renderPasswordChoices(document.querySelector("#online-math-guesses"), state.passwordOptions, "data-online-guess-index");
      }
    }

    if (state.phase === "steal-verification") {
      const victim = players[state.pending?.victimUid];
      const thief = players[state.pending?.thiefUid];
      verificationNotice.textContent = isPendingVictim
        ? `¡${victim?.name}, ${thief?.name} intenta adivinar tu clave ficticia! Comprobando en tu dispositivo…`
        : `Un jugador está intentando robar puntos. Esperando la comprobación privada del dispositivo de ${victim?.name}.`;
    } else if (state.phase === "challenge") {
      const victim = players[state.challenge.victimUid];
      const thief = players[state.challenge.thiefUid];
      document.querySelector("#online-math-stolen-message").textContent = `¡${victim?.name}, ${thief?.name} te robó ${state.challenge.stolenPoints} puntos! Ordena los números en 10 segundos para recuperarlos.`;
      document.querySelector("#online-math-sequence-rule").textContent = state.challenge.instruction;
      document.querySelector("#online-math-shuffled").textContent = state.challenge.shuffled.join(" · ");
    }

    updateOnlineTimer(state);
    const leaveButton = document.querySelector("#online-math-leave");
    leaveButton.hidden = true;
    if (state.status === "finished") {
      document.querySelector("#online-math-feedback").textContent = state.feedback;
      document.querySelector("#online-math-next").hidden = true;
    }
  }

  function updateOnlineTimer(state) {
    let timerKey = "";
    if (state.phase === "question" && state.currentQuestion) {
      timerKey = `question:${state.currentQuestion.startedAt}`;
    } else if (state.phase === "challenge" && state.challenge) {
      timerKey = `challenge:${state.challenge.startedAt}`;
    }
    if (timerKey === displayTimerKey) return;
    stopDisplayTimer();
    if (!timerKey) return;
    displayTimerKey = timerKey;
    const startedAt = state.phase === "question" ? state.currentQuestion.startedAt : state.challenge.startedAt;
    const timer = state.phase === "question"
      ? document.querySelector("#online-math-timer")
      : document.querySelector("#online-math-challenge-timer");
    const isChallenge = state.phase === "challenge";
    const updateTimer = () => {
      const elapsed = Math.max(0, Date.now() - startedAt);
      timer.textContent = isChallenge
        ? `Te quedan ${Math.max(0, (10000 - elapsed) / 1000).toFixed(1).replace(".", ",")} s`
        : `Tiempo transcurrido: ${(elapsed / 1000).toFixed(1).replace(".", ",")} s`;
    };
    updateTimer();
    displayTimerId = window.setInterval(updateTimer, 100);
  }

  async function selectSecret(index) {
    const privateRef = firebaseSdk.ref(database, roomPath(`private/${user.uid}`));
    await firebaseSdk.set(privateRef, { secretIndex: index });
    const memberRef = firebaseSdk.ref(database, roomPath(`members/${user.uid}`));
    await firebaseSdk.update(memberRef, { secretReady: true });
    setStatus("Clave ficticia elegida en este dispositivo.");
  }

  async function checkForPrivatePasswordGuess() {
    if (!roomState || roomState.phase !== "steal-verification" || roomState.pending?.victimUid !== user?.uid) return;
    const turnIndex = roomState.turnIndex;
    const pending = roomState.pending;
    const verificationKey = `${roomCode}:${turnIndex}:${pending.thiefUid}:${pending.guessIndex}`;
    if (lastStealVerdictKey === verificationKey) return;
    lastStealVerdictKey = verificationKey;
    try {
      const secretSnapshot = await firebaseSdk.get(firebaseSdk.ref(database, roomPath(`private/${user.uid}`)));
      const secretIndex = secretSnapshot.val()?.secretIndex;
      await sendAction("steal-verdict", { success: secretIndex === pending.guessIndex }, turnIndex);
    } catch (error) {
      lastStealVerdictKey = "";
      reportError("No se pudo comprobar la clave en este dispositivo", error);
    }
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
    const membersSnapshot = await firebaseSdk.get(firebaseSdk.ref(database, roomPath("members")));
    const members = membersSnapshot.exists() ? membersSnapshot.val() : {};
    const orderedMembers = Object.entries(members)
      .sort(([uidA, memberA], [uidB, memberB]) => (memberA.joinedAt - memberB.joinedAt) || uidA.localeCompare(uidB));
    if (orderedMembers.length < 2 || orderedMembers.length > 4 || orderedMembers.some(([, member]) => !member.secretReady)) {
      throw new Error("Se necesitan de 2 a 4 jugadores y todos deben elegir una clave ficticia.");
    }

    const playerOrder = orderedMembers.map(([uid]) => uid);
    const players = {};
    orderedMembers.forEach(([uid, member]) => {
      players[uid] = { name: member.name, score: 0, turns: 0, stealUsed: false, secretReady: true };
    });
    const currentQuestion = randomQuestion(roomState.tables);
    await firebaseSdk.set(firebaseSdk.ref(database, roomPath("hostState")), {
      expectedAnswer: currentQuestion.table * currentQuestion.multiplier,
      questionStartedAt: currentQuestion.startedAt,
    });
    await firebaseSdk.set(firebaseSdk.ref(database, roomPath("state")), {
      ...roomState,
      status: "playing",
      phase: "question",
      players,
      playerOrder,
      turnIndex: 0,
      currentPlayerUid: playerOrder[0],
      currentQuestion,
      basePoints: 0,
      feedback: "Responde cuando sea tu turno.",
      pending: null,
      challenge: null,
    });
    setStatus("Partida iniciada.");
  }

  async function processHostAction(actionId, action) {
    const actionRef = firebaseSdk.ref(database, roomPath(`actions/${actionId}`));
    try {
      if (!action || typeof action.uid !== "string") return;
      const stateSnapshot = await firebaseSdk.get(firebaseSdk.ref(database, roomPath("state")));
      if (!stateSnapshot.exists()) return;
      const state = stateSnapshot.val();
      if (state.status !== "playing" || action.turnIndex !== state.turnIndex) return;

      if (action.type === "answer" && state.phase === "question" && action.uid === state.currentPlayerUid) {
        const secretSnapshot = await firebaseSdk.get(firebaseSdk.ref(database, roomPath("hostState")));
        const expectedAnswer = secretSnapshot.val()?.expectedAnswer;
        if (!Number.isFinite(expectedAnswer)) throw new Error("No se encontró la respuesta del turno.");
        const correct = Number(action.answer) === expectedAnswer;
        const player = state.players[action.uid];
        player.turns += 1;
        if (!correct) {
          state.phase = "turn-result";
          state.feedback = `La respuesta correcta era ${expectedAnswer}. No se suman puntos en este turno.`;
        } else {
          const elapsed = Math.max(0, Date.now() - secretSnapshot.val().questionStartedAt);
          state.basePoints = elapsed <= 5000 ? 15 : elapsed <= 10000 ? 10 : 5;
          state.phase = "actions";
          state.feedback = `¡Correcto! ${player.name} respondió en ${(elapsed / 1000).toFixed(1).replace(".", ",")} s.`;
        }
        await firebaseSdk.set(firebaseSdk.ref(database, roomPath("state")), state);
        return;
      }

      if (["keep", "double", "steal"].includes(action.type) && action.uid !== state.currentPlayerUid) return;
      if (action.type === "keep" && state.phase === "actions") {
        const player = state.players[action.uid];
        player.score += state.basePoints;
        state.phase = "turn-result";
        state.feedback = `${player.name} conservó ${state.basePoints} puntos.`;
        await firebaseSdk.set(firebaseSdk.ref(database, roomPath("state")), state);
        return;
      }
      if (action.type === "double" && state.phase === "actions") {
        const player = state.players[action.uid];
        const points = state.basePoints * 2;
        player.score += points;
        state.phase = "turn-result";
        state.feedback = `${player.name} duplicó sus puntos y ganó ${points}.`;
        await firebaseSdk.set(firebaseSdk.ref(database, roomPath("state")), state);
        return;
      }
      if (action.type === "steal" && state.phase === "actions") {
        const thief = state.players[action.uid];
        const victim = state.players[action.targetUid];
        if (!victim || action.targetUid === action.uid || victim.score < 2 || thief.stealUsed
          || !Number.isInteger(action.guessIndex) || action.guessIndex < 0 || action.guessIndex > 4) return;
        thief.stealUsed = true;
        state.phase = "steal-verification";
        state.pending = {
          thiefUid: action.uid,
          victimUid: action.targetUid,
          guessIndex: action.guessIndex,
          startedAt: Date.now(),
        };
        state.feedback = `Comprobando la clave ficticia de ${victim.name} en su dispositivo.`;
        await firebaseSdk.set(firebaseSdk.ref(database, roomPath("state")), state);
        return;
      }
      if (action.type === "steal-verdict" && state.phase === "steal-verification"
        && action.uid === state.pending?.victimUid) {
        if (!action.success) {
          state.phase = "turn-result";
          state.feedback = `La clave no era esa. ${state.players[state.pending.thiefUid].name} gastó su único intento de robo y no obtiene puntos.`;
          state.pending = null;
          await firebaseSdk.set(firebaseSdk.ref(database, roomPath("state")), state);
          return;
        }

        const victim = state.players[state.pending.victimUid];
        const thief = state.players[state.pending.thiefUid];
        const stolenPoints = Math.floor(victim.score / 2);
        if (stolenPoints < 1) {
          state.phase = "turn-result";
          state.feedback = `${victim.name} no tiene puntos suficientes para robar.`;
          state.pending = null;
          await firebaseSdk.set(firebaseSdk.ref(database, roomPath("state")), state);
          return;
        }
        const order = sequenceOrders[secureRandomInt(sequenceOrders.length)];
        const shuffled = shuffleNumbers();
        victim.score -= stolenPoints;
        thief.score += stolenPoints;
        state.phase = "challenge";
        state.challenge = {
          victimUid: state.pending.victimUid,
          thiefUid: state.pending.thiefUid,
          stolenPoints,
          instruction: order.instruction,
          shuffled,
          startedAt: Date.now(),
        };
        state.pending = null;
        state.feedback = "";
        await firebaseSdk.set(firebaseSdk.ref(database, roomPath("hostState")), {
          expectedAnswer: null,
          expectedSequence: order.sequence,
          challengeStartedAt: state.challenge.startedAt,
        });
        await firebaseSdk.set(firebaseSdk.ref(database, roomPath("state")), state);
        return;
      }
      if (action.type === "challenge-answer" && state.phase === "challenge"
        && action.uid === state.challenge?.victimUid) {
        const secretSnapshot = await firebaseSdk.get(firebaseSdk.ref(database, roomPath("hostState")));
        const secret = secretSnapshot.val();
        const inTime = Date.now() - secret.challengeStartedAt <= 10000;
        const correct = String(action.answer).replace(/\D/g, "") === secret.expectedSequence;
        if (inTime && correct) {
          const victim = state.players[state.challenge.victimUid];
          const thief = state.players[state.challenge.thiefUid];
          victim.score += state.challenge.stolenPoints;
          thief.score -= state.challenge.stolenPoints;
          state.phase = "turn-result";
          state.feedback = `${victim.name} superó el reto y recuperó ${state.challenge.stolenPoints} puntos.`;
          state.challenge = null;
        } else if (!inTime) {
          finishOnlineChallengeInState(state);
        } else {
          state.feedback = "La secuencia no coincide. Puedes intentarlo de nuevo antes de que se acabe el tiempo.";
        }
        await firebaseSdk.set(firebaseSdk.ref(database, roomPath("state")), state);
      }
    } finally {
      await firebaseSdk.remove(actionRef);
    }
  }

  function shuffleNumbers() {
    const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9];
    for (let index = numbers.length - 1; index > 0; index -= 1) {
      const other = secureRandomInt(index + 1);
      [numbers[index], numbers[other]] = [numbers[other], numbers[index]];
    }
    return numbers;
  }

  function finishOnlineChallengeInState(state) {
    const victim = state.players[state.challenge.victimUid];
    const thief = state.players[state.challenge.thiefUid];
    state.phase = "turn-result";
    state.feedback = `Se acabó el tiempo. ${victim.name} no recupera los puntos; ${thief.name} los conserva.`;
    state.challenge = null;
  }

  function ensureHostTimeout() {
    if (!isHost || !roomState) return;
    let key = "";
    let deadline = 0;
    if (roomState.phase === "steal-verification" && roomState.pending) {
      key = `verify:${roomState.turnIndex}:${roomState.pending.thiefUid}`;
      deadline = roomState.pending.startedAt + 8000;
    } else if (roomState.phase === "challenge" && roomState.challenge) {
      key = `challenge:${roomState.turnIndex}:${roomState.challenge.startedAt}`;
      deadline = roomState.challenge.startedAt + 10000;
    }
    if (key === phaseTimeoutKey) return;
    stopPhaseTimeout();
    if (!key) return;
    phaseTimeoutKey = key;
    phaseTimeoutId = window.setTimeout(() => {
      if (roomState?.phase === "steal-verification") {
        const timedOutState = { ...roomState, phase: "turn-result", pending: null };
        timedOutState.feedback = "No se pudo comprobar la clave a tiempo. No se roban puntos.";
        firebaseSdk.set(firebaseSdk.ref(database, roomPath("state")), timedOutState)
          .catch((error) => reportError("No se pudo cerrar el intento de robo", error));
      } else if (roomState?.phase === "challenge") {
        const timedOutState = { ...roomState };
        finishOnlineChallengeInState(timedOutState);
        firebaseSdk.set(firebaseSdk.ref(database, roomPath("state")), timedOutState)
          .catch((error) => reportError("No se pudo finalizar el reto de secuencia", error));
      }
    }, Math.max(0, deadline - Date.now()));
  }

  async function advanceTurn() {
    if (!isHost || roomState?.phase !== "turn-result") return;
    const state = (await firebaseSdk.get(firebaseSdk.ref(database, roomPath("state")))).val();
    if (!state || state.phase !== "turn-result") return;
    if (state.playerOrder.every((uid) => state.players[uid].turns >= 10)) {
      const highest = Math.max(...state.playerOrder.map((uid) => state.players[uid].score));
      const winners = state.playerOrder.filter((uid) => state.players[uid].score === highest).map((uid) => state.players[uid].name);
      state.status = "finished";
      state.phase = "finished";
      state.feedback = winners.length === 1
        ? `¡Ganó ${winners[0]} con ${highest} puntos!`
        : `Empate entre ${winners.join(", ")} con ${highest} puntos.`;
      await firebaseSdk.set(firebaseSdk.ref(database, roomPath("state")), state);
      return;
    }

    const nextTurnIndex = state.turnIndex + 1;
    const currentPlayerUid = state.playerOrder[nextTurnIndex % state.playerOrder.length];
    const currentQuestion = randomQuestion(state.tables);
    await firebaseSdk.set(firebaseSdk.ref(database, roomPath("hostState")), {
      expectedAnswer: currentQuestion.table * currentQuestion.multiplier,
      questionStartedAt: currentQuestion.startedAt,
    });
    state.turnIndex = nextTurnIndex;
    state.currentPlayerUid = currentPlayerUid;
    state.currentQuestion = currentQuestion;
    state.basePoints = 0;
    state.phase = "question";
    state.pending = null;
    state.challenge = null;
    state.feedback = `Turno de ${state.players[currentPlayerUid].name}.`;
    await firebaseSdk.set(firebaseSdk.ref(database, roomPath("state")), state);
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

  document.querySelector("#online-math-secret-options").addEventListener("click", (event) => {
    const button = event.target.closest("[data-online-secret-index]");
    if (!button) return;
    selectSecret(Number(button.getAttribute("data-online-secret-index")))
      .catch((error) => reportError("No se pudo guardar la clave privada de este dispositivo", error));
  });

  startButton.addEventListener("click", () => {
    startGame().catch((error) => reportError("No se pudo iniciar la partida", error));
  });

  answerForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const answerInput = document.querySelector("#online-math-answer");
    if (!answerInput.value.trim()) {
      document.querySelector("#online-math-feedback").textContent = "Escribe el resultado.";
      answerInput.focus();
      return;
    }
    sendAction("answer", { answer: answerInput.value.trim() })
      .then(() => { answerForm.hidden = true; })
      .catch((error) => reportError("No se pudo enviar la respuesta", error));
  });

  actionButtons.addEventListener("click", (event) => {
    const button = event.target.closest("[data-online-action]");
    if (!button) return;
    const action = button.dataset.onlineAction;
    if (action === "steal") {
      stealChooserOpen = true;
      document.querySelector("#online-math-steal").hidden = false;
      const player = roomState?.players?.[user?.uid];
      if (player?.stealUsed) {
        setStatus("Ya usaste tu único intento de robo.");
        return;
      }
      return;
    }
    sendAction(action)
      .catch((error) => reportError("No se pudo enviar la acción", error));
  });

  document.querySelector("#online-math-guesses").addEventListener("click", (event) => {
    const button = event.target.closest("[data-online-guess-index]");
    if (!button) return;
    const targetUid = document.querySelector("#online-math-target").value;
    sendAction("steal", {
      targetUid,
      guessIndex: Number(button.getAttribute("data-online-guess-index")),
    }).catch((error) => reportError("No se pudo hacer el intento de robo", error));
  });

  sequenceForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const answer = document.querySelector("#online-math-sequence-answer").value.trim();
    if (!answer) {
      document.querySelector("#online-math-feedback").textContent = "Escribe la secuencia ordenada.";
      return;
    }
    sendAction("challenge-answer", { answer })
      .catch((error) => reportError("No se pudo enviar la secuencia", error));
  });

  nextButton.addEventListener("click", () => {
    advanceTurn().catch((error) => reportError("No se pudo avanzar el turno", error));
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
