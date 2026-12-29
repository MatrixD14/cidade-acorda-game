window.CidadeAcordaPages = window.CidadeAcordaPages || {};

window.CidadeAcordaPages.setup = `
<section class="panel" id="setup">

  <h2>⚙️ Configuração da partida</h2>

  <p class="muted">
    Defina o total de jogadores e a quantidade de cada personagem.
    Os inocentes serão calculados automaticamente.
  </p>

  <label for="total">👥 Total de participantes</label>
  <input id="total" type="number" min="4" max="100" value="10">

  <div class="role-inputs" id="roleInputs"></div>

  <div class="innocents-box">
    <div>
      <strong>👤 Inocentes</strong>
      <small>Calculados automaticamente</small>
    </div>

    <strong class="innocents-number" id="innocents">6</strong>
  </div>

  <p class="message" id="validation" aria-live="polite">
    Os inocentes serão calculados automaticamente.
  </p>

  <details class="customizer">

    <summary>🧩 Personagens e habilidades personalizadas</summary>

    <div class="custom-grid">

      <section class="custom-section">

        <h3>Adicionar personagem</h3>

        <label for="newRoleName">Nome do personagem</label>
        <input id="newRoleName" type="text" maxlength="30"
          placeholder="Ex.: Médico">

        <label for="newRoleIcon">Ícone (emoji)</label>
        <input id="newRoleIcon" type="text" maxlength="8"
          value="⭐" placeholder="⭐">

        <label for="newRoleDesc">Descrição / objetivo</label>
        <textarea id="newRoleDesc" rows="3"
          placeholder="Explique o objetivo deste personagem."></textarea>

        <label for="newRoleCount">Quantidade na partida</label>
        <input id="newRoleCount" type="number" min="0"
          max="100" value="1">

        <button class="secondary full" id="addRole" type="button">
          ＋ Adicionar personagem
        </button>

      </section>

      <section class="custom-section">

        <h3>Adicionar habilidade</h3>

        <label for="abilityRole">Personagem</label>
        <select id="abilityRole"></select>

        <label for="abilityName">Nome da habilidade</label>
        <input id="abilityName" type="text" maxlength="35"
          placeholder="Ex.: Investigar">

        <label for="abilityDesc">Como funciona</label>
        <textarea id="abilityDesc" rows="3"
          placeholder="Descreva o efeito da habilidade."></textarea>

        <button class="secondary full" id="addAbility" type="button">
          ＋ Adicionar habilidade
        </button>

      </section>

    </div>

    <div class="custom-list-wrap">
      <h3>Personagens cadastrados</h3>
      <div id="customRoles"></div>
    </div>

    <p class="muted small">
      As alterações ficam salvas neste navegador. Assassino, Neutro,
      Detetive, Anjo e Inocente são personagens padrão e não podem ser
      removidos. As regras das habilidades devem ser combinadas antes
      da partida.
    </p>

  </details>

  <button class="primary full" id="begin" type="button">
    Preparar participantes →
  </button>

</section>
`;