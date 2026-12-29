(function () {
  "use strict";

  const app = window.CidadeAcorda;
  const state = app.state;
  const $ = app.$;
  const escapeHTML = app.escapeHTML;
  const storage = app.storage;

  const adminPanel = $("#adminPanel");
  const adminList = $("#adminList");

  function renderAdminList() {
    if (!adminList) return;

    const alivePlayers = state.players
      .map((player, index) => ({ player, index }))
      .filter(({ player }) => player.alive !== false);

    const eliminatedPlayers = state.players
      .map((player, index) => ({ player, index }))
      .filter(({ player }) => player.alive === false);

    function renderPlayers(players, eliminated) {
      if (!players.length) {
        return `<p class="muted small">
          ${eliminated ? "Ninguém foi eliminado." : "Nenhum jogador vivo."}
        </p>`;
      }

      return players
        .map(
          ({ player, index }) => `
            <div class="admin-player">
              <div>
                <strong>${escapeHTML(player.name)}</strong>
                <p class="muted small">
                  ${escapeHTML(player.role?.icon || "")}
                  ${escapeHTML(player.role?.name || "Sem personagem")}
                </p>
              </div>

              <button
                class="secondary"
                type="button"
                data-player-action="${eliminated ? "revive" : "eliminate"}"
                data-player-index="${index}"
              >
                ${eliminated ? "💚 Reviver" : "💀 Eliminar"}
              </button>
            </div>
          `,
        )
        .join("");
    }

    adminList.innerHTML = `
      <section class="admin-section">
        <h3>👥 Jogadores vivos (${alivePlayers.length})</h3>
        ${renderPlayers(alivePlayers, false)}
      </section>

      <section class="admin-section">
        <h3>💀 Jogadores eliminados (${eliminatedPlayers.length})</h3>
        ${renderPlayers(eliminatedPlayers, true)}
      </section>
    `;
  }

  function changePlayerStatus(index, alive) {
    if (!state.gameStarted) return;

    const player = state.players[index];

    if (!player) return;

    player.alive = alive;

    storage.saveGame();
    renderAdminList();
  }

  adminList?.addEventListener("click", (event) => {
    const button = event.target.closest("[data-player-action]");

    if (!button) return;

    const index = Number(button.dataset.playerIndex);
    const action = button.dataset.playerAction;

    if (!Number.isInteger(index)) return;

    if (action === "eliminate") {
      changePlayerStatus(index, false);
    }

    if (action === "revive") {
      changePlayerStatus(index, true);
    }
  });

  function toggleAdminPanel() {
    if (!adminPanel || !state.gameStarted) return;

    adminPanel.classList.toggle("hidden");
  }

  function hideAdminPanel() {
    adminPanel?.classList.add("hidden");
  }

  app.admin = {
    renderAdminList,
    toggleAdminPanel,
    hideAdminPanel,
    changePlayerStatus,
  };
})();