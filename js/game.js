(function () {
  "use strict";

  const app = window.CidadeAcorda;
  const state = app.state;
  const $ = app.$;
  const setHidden = app.setHidden;

  const roles = app.roles;
  const players = app.players;
  const storage = app.storage;
  const admin = app.admin;

  const setup = $("#setup");
  const registration = $("#registration");
  const game = $("#game");

  const nameArea = $("#nameArea");
  const drawArea = $("#drawArea");
  const registrationDone = $("#registrationDone");

  const playerNameInput = $("#playerName");
  const nameError = $("#nameError");

  const finalCount = $("#finalCount");

  const step1 = $("#step1");
  const step2 = $("#step2");
  const step3 = $("#step3");

  const status = $("#status");

  function updateSteps(step) {
    [step1, step2, step3].forEach((element, index) => {
      if (!element) return;

      element.classList.toggle("active", index + 1 === step);
      element.classList.toggle("completed", index + 1 < step);
    });

    if (status) {
      status.textContent =
        ["Configuração", "Cadastro", "Partida pronta"][step - 1] || "";
    }
  }

  function beginRegistration() {
    if (state.gameStarted || state.players.length > 0) {
      const accepted = confirm(
        "Iniciar uma nova partida? O cadastro atual será apagado.",
      );

      if (!accepted) return;
    }

    const deck = roles.createDeck();

    if (!deck || deck.length < 1) {
      alert("Adicione pelo menos um participante.");
      return;
    }

    state.players = [];
    state.drawnDeck = deck;

    state.currentPlayerIndex = 0;
    state.currentRole = null;
    state.roleRevealed = false;
    state.gameStarted = false;

    storage.saveGame();

    setHidden(setup, true);
    setHidden(registration, false);
    setHidden(game, true);

    setHidden(nameArea, false);
    setHidden(drawArea, true);
    setHidden(registrationDone, true);

    if (playerNameInput) playerNameInput.value = "";
    if (nameError) nameError.textContent = "";

    players.resetReveal();
    players.updateProgress();
    updateSteps(2);

    playerNameInput?.focus();
  }

  function startGame() {
    if (state.players.length !== state.drawnDeck.length) {
      alert("Ainda faltam participantes.");
      return;
    }

    if (!state.players.every((player) => player.confirmed && player.role)) {
      alert("Todos precisam confirmar seus personagens.");
      return;
    }

    state.gameStarted = true;

    storage.saveGame();

    setHidden(setup, true);
    setHidden(registration, true);
    setHidden(game, false);

    updateSteps(3);

    if (finalCount) {
      finalCount.textContent = state.players.length;
    }

    admin.hideAdminPanel();

    roles.renderRoleRules();
    admin.renderAdminList();
  }

  function restartGame() {
    if (
      !confirm("Deseja criar uma nova partida? O cadastro atual será apagado.")
    ) {
      return;
    }

    state.players = [];
    state.drawnDeck = [];

    state.currentPlayerIndex = 0;
    state.currentRole = null;

    state.roleRevealed = false;
    state.gameStarted = false;

    storage.clearGame();

    setHidden(game, true);
    setHidden(registration, true);
    setHidden(setup, false);

    setHidden(nameArea, false);
    setHidden(drawArea, true);
    setHidden(registrationDone, true);

    if (playerNameInput) playerNameInput.value = "";
    if (nameError) nameError.textContent = "";

    players.resetReveal();
    admin.hideAdminPanel();

    updateSteps(1);
    roles.updateInnocents();
  }

  function restoreInterface() {
    if (!storage.loadGame()) {
      updateSteps(1);
      return;
    }

    if (state.gameStarted) {
      setHidden(setup, true);
      setHidden(registration, true);
      setHidden(game, false);

      updateSteps(3);

      if (finalCount) {
        finalCount.textContent = state.players.length;
      }

      roles.renderRoleRules();
      admin.renderAdminList();

      return;
    }

    if (!state.drawnDeck.length) {
      storage.clearGame();
      updateSteps(1);
      return;
    }

    setHidden(setup, true);
    setHidden(registration, false);
    setHidden(game, true);

    updateSteps(2);
    players.updateProgress();
    players.renderRegisteredPlayers();

    const pendingIndex = state.players.findIndex(
      (player) => !player.confirmed,
    );

    if (pendingIndex !== -1) {
      state.currentPlayerIndex = pendingIndex;

      const pendingPlayer = state.players[pendingIndex];

      state.currentRole = state.drawnDeck[pendingIndex];

      if ($("#currentName")) {
        $("#currentName").textContent = pendingPlayer.name;
      }

      setHidden(nameArea, true);
      setHidden(drawArea, false);
      setHidden(registrationDone, true);

      if (state.roleRevealed && state.currentRole) {
        // Restaura a exibição sem chamar revealRole(),
        // pois essa função bloqueia uma segunda revelação.
        players.displayRevealedRole(state.currentRole);
      } else {
        setHidden($("#confirm"), true);

        if ($("#result")) {
          $("#result").innerHTML = `
            <p class="muted">Seu personagem está oculto.</p>
            <strong>Clique para revelar seu personagem.</strong>
          `;
        }

        players.resetReveal();
      }

      return;
    }

    if (state.players.length >= state.drawnDeck.length) {
      players.showRegistrationDone();
    } else {
      state.currentPlayerIndex = state.players.length;

      state.currentRole = null;
      state.roleRevealed = false;

      setHidden(nameArea, false);
      setHidden(drawArea, true);
      setHidden(registrationDone, true);

      if (playerNameInput) {
        playerNameInput.value = "";
      }
    }
  }

  function backToSetup() {
  if (
    !confirm(
      "Voltar à configuração? Os participantes cadastrados nesta partida serão apagados."
    )
  ) {
    return;
  }

  // Limpa somente os dados da partida.
  state.players = [];
  state.drawnDeck = [];

  state.currentPlayerIndex = 0;
  state.currentRole = null;
  state.roleRevealed = false;
  state.gameStarted = false;

  storage.clearGame();

  // Volta para a configuração.
  setHidden(setup, false);
  setHidden(registration, true);
  setHidden(game, true);

  // Restaura a tela de cadastro para uma próxima tentativa.
  setHidden(nameArea, false);
  setHidden(drawArea, true);
  setHidden(registrationDone, true);

  if (playerNameInput) playerNameInput.value = "";
  if (nameError) nameError.textContent = "";

  players.resetReveal();
  admin.hideAdminPanel();

  updateSteps(1);
  roles.updateInnocents();
}

  app.game = {
  updateSteps,
  beginRegistration,
  backToSetup,
  startGame,
  restartGame,
  restoreInterface,
};
})();