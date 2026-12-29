(function () {
  "use strict";

  const app = window.CidadeAcorda;
  const state = app.state;
  const $ = app.$;
  const { setHidden, escapeHTML, clone } = app;
  const storage = app.storage;

  const playerNameInput = $("#playerName");
  const nameArea = $("#nameArea");
  const nameError = $("#nameError");
  const drawArea = $("#drawArea");

  const currentName = $("#currentName");
  const result = $("#result");

  const spinButton = $("#spin");
  const confirmButton = $("#confirm");

  const registrationDone = $("#registrationDone");

  const progress = $("#progress");
  const progressBar = $("#progressBar");
  const progressLabel = $("#progressLabel");
  const registeredPlayers = $("#registeredPlayers");
  function renderRegisteredPlayers() {
    if (!registeredPlayers) return;

    if (state.players.length === 0) {
      registeredPlayers.innerHTML = `
      <li class="muted">Ninguém cadastrado ainda.</li>
    `;
      return;
    }

    registeredPlayers.innerHTML = state.players
      .map(
        (player) => `
        <li>${escapeHTML(player.name)}</li>
      `,
      )
      .join("");
  }
  function updateProgress() {
    const total = state.drawnDeck.length;

    const completed = state.players.filter((player) => player.confirmed).length;

    const percentage = total ? Math.round((completed / total) * 100) : 0;

    if (progress) progress.textContent = `${completed} / ${total}`;
    if (progressBar) progressBar.style.width = `${percentage}%`;

    if (progressLabel) {
      progressLabel.textContent = `${percentage}% concluído`;
    }
  }

  function addPlayer() {
    if (state.gameStarted) return;

    if (state.players.some((player) => !player.confirmed)) return;

    const name = playerNameInput?.value.trim();

    if (nameError) nameError.textContent = "";

    if (!name) {
      if (nameError) nameError.textContent = "Digite o nome do participante.";
      return;
    }

    if (
      state.players.some(
        (player) => player.name.toLowerCase() === name.toLowerCase(),
      )
    ) {
      if (nameError)
        nameError.textContent = "Esse participante já foi cadastrado.";
      return;
    }

    if (state.players.length >= state.drawnDeck.length) {
      if (nameError)
        nameError.textContent = "Todos os participantes já foram cadastrados.";
      return;
    }

    state.players.push({
      name,
      role: null,
      confirmed: false,
      alive: true,
    });

    state.currentPlayerIndex = state.players.length - 1;
    state.currentRole = null;
    state.roleRevealed = false;

    storage.saveGame();

    playerNameInput.value = "";

    if (currentName) currentName.textContent = name;

    setHidden(nameArea, true);
    setHidden(drawArea, false);
    setHidden(registrationDone, true);
    setHidden(confirmButton, true);

    if (result) {
      result.innerHTML = `
        <p class="muted">Seu personagem está oculto.</p>
        <strong>Clique para revelar seu personagem.</strong>
      `;
    }

    resetReveal();
    updateProgress();
    renderRegisteredPlayers();
  }

  function resetReveal() {
    if (spinButton) {
      spinButton.disabled = false;
      spinButton.textContent = "👁️ Revelar meu personagem";
    }
  }

  function showDrawnRole(role) {
    if (!result || !role) return;

    result.innerHTML = `
      <div class="drawn-role">
        <div class="role-icon">${escapeHTML(role.icon)}</div>

        <h2>${escapeHTML(role.name)}</h2>

        <p>${escapeHTML(role.description)}</p>

        ${
          role.abilities?.length
            ? `
              <h3>Habilidades</h3>
              <ul>
                ${role.abilities
                  .map(
                    (ability) => `
                      <li>
                        <strong>${escapeHTML(ability.name)}</strong>
                        <p>${escapeHTML(ability.description)}</p>
                      </li>
                    `,
                  )
                  .join("")}
              </ul>
            `
            : ""
        }
      </div>
    `;
  }

  // Exibe o personagem sem alterar o estado da partida.
  // Também é usada quando uma partida salva é restaurada.
  function displayRevealedRole(role) {
    if (!role) return;

    showDrawnRole(role);

    if (spinButton) {
      spinButton.disabled = true;
      spinButton.textContent = "Personagem revelado";
    }

    setHidden(confirmButton, false);
  }

  function revealRole() {
    const player = state.players[state.currentPlayerIndex];

    if (!player || player.confirmed || state.roleRevealed) return;

    state.currentRole = state.drawnDeck[state.currentPlayerIndex];

    if (!state.currentRole) return;

    state.roleRevealed = true;

    displayRevealedRole(state.currentRole);

    storage.saveGame();
  }

  function confirmRole() {
    const player = state.players[state.currentPlayerIndex];

    if (!player || !state.currentRole || !state.roleRevealed) return;

    player.role = clone(state.currentRole);
    player.confirmed = true;

    state.currentRole = null;
    state.roleRevealed = false;

    storage.saveGame();
    updateProgress();
    renderRegisteredPlayers();

    setHidden(drawArea, true);
    resetReveal();

    if (state.players.length >= state.drawnDeck.length) {
      showRegistrationDone();
    } else {
      setHidden(nameArea, false);

      if (playerNameInput) {
        playerNameInput.value = "";
        playerNameInput.focus();
      }

      if (nameError) nameError.textContent = "";
    }
  }

  function showRegistrationDone() {
    setHidden(nameArea, true);
    setHidden(drawArea, true);
    setHidden(registrationDone, false);

    updateProgress();

    const status = $("#status");

    if (status) status.textContent = "Cadastro concluído";

    storage.saveGame();
  }

  app.players = {
    updateProgress,
    renderRegisteredPlayers,
    addPlayer,
    resetReveal,
    showDrawnRole,
    displayRevealedRole,
    revealRole,
    confirmRole,
    showRegistrationDone,
  };
})();
