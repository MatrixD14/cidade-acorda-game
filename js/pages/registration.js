window.CidadeAcordaPages = window.CidadeAcordaPages || {};

window.CidadeAcordaPages.registration = `
<section class="panel hidden" id="registration">
<button class="secondary full" id="backToSetup" type="button">←</button>
  <div class="section-heading">
    <div>
      <h2>👥 Cadastro dos jogadores</h2>
      <p class="muted">
        Cada pessoa informa seu nome e recebe seu papel.
      </p>
    </div>

    <strong id="progress">0 / 10</strong>
  </div>

  <div class="progress-track">
    <div id="progressBar"></div>
  </div>

  <p class="muted small" id="progressLabel">
    0% concluído
  </p>
  <div class="registered-players">
  <h3>📋 Participantes cadastrados</h3>
  <ol id="registeredPlayers" class="registered-list">
    <li class="muted">Ninguém cadastrado ainda.</li>
  </ol>
</div>
  <div id="nameArea">

    <label for="playerName">Nome do participante</label>

    <input
      id="playerName"
      type="text"
      maxlength="35"
      placeholder="Digite seu nome"
      autocomplete="off"
    >

    <button class="primary full" id="addPlayer" type="button">
      Adicionar e sortear personagem →
    </button>

    <p class="muted small">
      Depois de adicionar, passe o dispositivo para essa pessoa.
    </p>

    <p class="error" id="nameError" role="alert"></p>

  </div>

  <div id="drawArea" class="hidden">

    <p class="muted center">É a vez de</p>

    <h2 class="center" id="currentName"></h2>

    <div class="result" id="result" aria-live="polite">
      <p class="muted">Seu personagem está oculto.</p>
      <strong>Clique para revelar seu personagem.</strong>
    </div>

    <button class="primary full" id="spin" type="button">
      👁️ Revelar meu personagem
    </button>

    <button class="primary full hidden" id="confirm" type="button">
      ✓ Confirmar e passar o dispositivo
    </button>

    <p class="muted small center">
      Não mostre seu personagem aos outros participantes.
    </p>

  </div>

  <div id="registrationDone" class="hidden center">

    <div class="big-icon">🎭</div>

    <h2>Todos foram cadastrados!</h2>

    <p class="muted">
      Todos os participantes já receberam seus personagens.
    </p>

    <button class="primary full" id="startGame" type="button">
      Concluir e iniciar partida →
    </button>

  </div>

</section>
`;