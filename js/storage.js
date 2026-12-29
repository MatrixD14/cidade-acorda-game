(function () {
  "use strict";

  const app = window.CidadeAcorda;
  const state = app.state;
  const { STORAGE_KEY, GAME_KEY, MAX_PLAYERS } = app.config;

  app.storage = {
    readRoles() {
      try {
        const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
        return Array.isArray(saved) ? saved : null;
      } catch (error) {
        console.error("Erro ao carregar personagens:", error);
        return null;
      }
    },

    saveRoles() {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state.roles));
      } catch (error) {
        console.error("Erro ao salvar personagens:", error);
        alert("Não foi possível salvar as configurações.");
      }
    },

    saveGame() {
      try {
        const gameData = {
          players: state.players,
          drawnDeck: state.drawnDeck,
          currentPlayerIndex: state.currentPlayerIndex,
          currentRole: state.currentRole,
          roleRevealed: state.roleRevealed,
          gameStarted: state.gameStarted,
          total: app.$("#total")?.value || "10",
        };

        localStorage.setItem(GAME_KEY, JSON.stringify(gameData));
      } catch (error) {
        console.error("Erro ao salvar partida:", error);
        alert("Não foi possível salvar o andamento da partida.");
      }
    },

    loadGame() {
      try {
        const saved = JSON.parse(localStorage.getItem(GAME_KEY));

        if (
          !saved ||
          !Array.isArray(saved.players) ||
          !Array.isArray(saved.drawnDeck)
        ) {
          return false;
        }

        if (
          saved.players.length > saved.drawnDeck.length ||
          saved.drawnDeck.length > MAX_PLAYERS
        ) {
          return false;
        }

        const validPlayers = saved.players.every(
          (player) =>
            player &&
            typeof player.name === "string" &&
            typeof player.confirmed === "boolean",
        );

        const validDeck = saved.drawnDeck.every(
          (role) =>
            role &&
            typeof role.id === "string" &&
            typeof role.name === "string",
        );

        if (!validPlayers || !validDeck) return false;

        state.players = saved.players.map((player) => ({
          name: player.name,
          role: player.role || null,
          confirmed: player.confirmed,
          alive: player.alive !== false,
        }));

        state.drawnDeck = saved.drawnDeck;

        state.currentPlayerIndex = app.getNumber(
          saved.currentPlayerIndex,
          0,
          0,
          Math.max(0, state.drawnDeck.length - 1),
        );

        state.currentRole = saved.currentRole || null;
        state.roleRevealed = Boolean(saved.roleRevealed);
        state.gameStarted = Boolean(saved.gameStarted);

        const totalInput = app.$("#total");

        if (totalInput && saved.total) {
          totalInput.value = saved.total;
        }

        return true;
      } catch (error) {
        console.error("Erro ao recuperar partida:", error);
        return false;
      }
    },

    clearGame() {
      localStorage.removeItem(GAME_KEY);
    },
  };
})();
