window.CidadeAcordaPages = window.CidadeAcordaPages || {};

window.CidadeAcordaPages.game = `
<section class="panel hidden" id="game">

  <div class="center">

    <div class="big-icon">🌙</div>

    <h2>A cidade está dormindo...</h2>

    <p class="muted">
      A distribuição terminou. A partida está pronta!
    </p>

  </div>

  <div class="final-count">
    <span class="muted">Participantes</span>
    <strong id="finalCount">0</strong>
  </div>

  <h3>Funções dos personagens</h3>

  <ul class="rules" id="roleRules"></ul>

  <button class="secondary full" id="adminToggle" type="button">
    🔒 Painel do organizador (papéis secretos)
  </button>

  <div id="adminPanel" class="hidden">

    <p class="muted small">
       Este painel revela os personagens e permite eliminar ou reviver jogadores.
       Use apenas com o organizador.
    </p>

    <div id="adminList"></div>

  </div>

  <button class="secondary full" id="restart" type="button">
    ↻ Criar nova partida
  </button>

</section>
`;