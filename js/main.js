(function () {
  "use strict";

  const app = window.CidadeAcorda;
  const $ = app.$;

  // ==========================================
  // REGISTRAR EVENTOS
  // ==========================================

  function registerEvents() {
    const roles = app.roles;
    const players = app.players;
    const game = app.game;
    const admin = app.admin;

    // Configuração
    $("#total")?.addEventListener("input", roles.updateInnocents);
    $("#begin")?.addEventListener("click", game.beginRegistration);

    // Personagens e habilidades
    $("#addRole")?.addEventListener("click", roles.addCustomRole);
    $("#addAbility")?.addEventListener("click", roles.addAbility);

    // Participantes
    $("#addPlayer")?.addEventListener("click", players.addPlayer);

    $("#playerName")?.addEventListener("keydown", (event) => {
      if (event.key === "Enter") {
        players.addPlayer();
      }
    });

    // Sorteio
    $("#spin")?.addEventListener("click", players.revealRole);
    $("#confirm")?.addEventListener("click", players.confirmRole);

    // Partida
    $("#startGame")?.addEventListener("click", game.startGame);
    $("#adminToggle")?.addEventListener("click", admin.toggleAdminPanel);
    $("#restart")?.addEventListener("click", game.restartGame);
    //voltar 
    $("#backToSetup")?.addEventListener("click",game.backToSetup);
  }

  // ==========================================
  // INICIALIZAÇÃO
  // ==========================================

  function initialize() {
    // As telas já foram inseridas pelo pages-loader.js.

    // Registra os eventos.
    registerEvents();

    // Carrega os personagens padrão e personalizados.
    app.roles.initializeRoles();

    // Renderiza personagens, habilidades e regras.
    app.roles.renderAllRoles();

    // Calcula os inocentes.
    app.roles.updateInnocents();

    // Recupera uma partida anterior, se existir.
    app.game.restoreInterface();

    console.log("Cidade Acorda inicializado com sucesso!");
  }

  initialize();
})();