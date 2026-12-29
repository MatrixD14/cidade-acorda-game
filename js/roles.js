(function () {
  "use strict";

  const app = window.CidadeAcorda;
  const state = app.state;
  const { DEFAULT_ROLES, MAX_PLAYERS } = app.config;
  const $ = app.$;
  const { clone, escapeHTML, generateId, getNumber, shuffle } = app;
  const storage = app.storage;

  const roleInputs = $("#roleInputs");
  const customRolesList = $("#customRoles");
  const roleRules = $("#roleRules");

  const totalInput = $("#total");
  const innocentsDisplay = $("#innocents");
  const validationDisplay = $("#validation");
  const beginButton = $("#begin");

  const newRoleName = $("#newRoleName");
  const newRoleIcon = $("#newRoleIcon");
  const newRoleDesc = $("#newRoleDesc");
  const newRoleCount = $("#newRoleCount");

  const abilityRole = $("#abilityRole");
  const abilityName = $("#abilityName");
  const abilityDesc = $("#abilityDesc");

  function normalizeRole(role, fallback = {}) {
    const abilities = Array.isArray(role?.abilities)
      ? role.abilities.map((ability) => ({
          id: String(ability.id || generateId()),
          name: String(ability.name || "Habilidade"),
          description: String(ability.description || "Sem descrição."),
        }))
      : clone(fallback.abilities || []);

    return {
      id: String(role?.id || fallback.id || generateId()),
      name: String(role?.name || fallback.name || "Personagem"),
      icon: String(role?.icon || fallback.icon || "🎭"),
      description: String(role?.description || fallback.description || "Sem descrição."),
      count: getNumber(role?.count, fallback.count || 0),
      color: String(role?.color || fallback.color || "#8e44ad"),
      abilities,
      custom: Boolean(role?.custom),
    };
  }

  function initializeRoles() {
    const saved = storage.readRoles();

    if (!saved) {
      state.roles = clone(DEFAULT_ROLES);
      return;
    }

    const defaults = DEFAULT_ROLES.map((defaultRole) => {
      const savedRole = saved.find((role) => role?.id === defaultRole.id);

      if (!savedRole) return clone(defaultRole);

      return normalizeRole(
        { ...defaultRole, ...savedRole, custom: false },
        defaultRole,
      );
    });

    const custom = saved
      .filter((role) => role && role.custom === true)
      .map((role) => normalizeRole(role));

    state.roles = defaults.concat(custom);
  }

  function getRoleCount(role) {
    const input = document.querySelector(
      `[data-role-count="${role.id}"]`,
    );

    if (input) {
      role.count = getNumber(input.value);
      input.value = role.count;
    }

    return role.count;
  }

function renderRoleInputs() {
  if (!roleInputs) return;

  roleInputs.innerHTML = state.roles
    .map(
      (role) => `
        <div class="role-input">
          <label for="count-${escapeHTML(role.id)}">
            ${escapeHTML(role.icon)}
            ${escapeHTML(role.name)}
          </label>

          <input
            id="count-${escapeHTML(role.id)}"
            type="number"
            min="0"
            max="${MAX_PLAYERS}"
            value="${getNumber(role.count)}"
            data-role-count="${escapeHTML(role.id)}"
          >

          ${
            role.custom
              ? `
                <button
                  class="secondary full"
                  type="button"
                  data-remove-role="${escapeHTML(role.id)}"
                >
                  Remover personagem
                </button>
              `
              : ""
          }
        </div>
      `,
    )
    .join("");

  roleInputs.querySelectorAll("[data-role-count]").forEach((input) => {
    input.addEventListener("input", () => {
      updateInnocents();
      storage.saveRoles();
    });
  });

  roleInputs.querySelectorAll("[data-remove-role]").forEach((button) => {
    button.addEventListener("click", () => {
      removeRole(button.dataset.removeRole);
    });
  });

  updateInnocents();
}

  function updateInnocents() {
    const total = getNumber(totalInput?.value, 0);

    const specialCount = state.roles.reduce(
      (sum, role) => sum + getRoleCount(role),
      0,
    );

    const innocents = total - specialCount;

    if (innocentsDisplay) {
      innocentsDisplay.textContent = Math.max(0, innocents);
    }

    let message = "Os inocentes serão calculados automaticamente.";

    if (total < 1) {
      message = "Informe pelo menos 1 participante.";
    } else if (specialCount > total) {
      message = "A quantidade de personagens ultrapassa o total de participantes.";
    } else if (total > MAX_PLAYERS) {
      message = `O limite é de ${MAX_PLAYERS} participantes.`;
    }

    if (validationDisplay) {
      validationDisplay.textContent = message;
    }

    if (beginButton) {
      beginButton.disabled =
        total < 1 || total > MAX_PLAYERS || specialCount > total;
    }

    return innocents;
  }

  function addCustomRole() {
    const name = newRoleName?.value.trim();
    const icon = newRoleIcon?.value.trim() || "🎭";
    const description = newRoleDesc?.value.trim();
    const count = getNumber(newRoleCount?.value, 0);

    if (!name) {
      alert("Digite o nome do personagem.");
      return;
    }

    if (state.roles.some((role) => role.name.toLowerCase() === name.toLowerCase())) {
      alert("Já existe um personagem com esse nome.");
      return;
    }

    state.roles.push({
      id: generateId(),
      name,
      icon,
      description: description || "Personagem personalizado.",
      count,
      color: "#8e44ad",
      abilities: [],
      custom: true,
    });

    storage.saveRoles();
    renderAllRoles();

    newRoleName.value = "";
    newRoleIcon.value = "⭐";
    newRoleDesc.value = "";
    newRoleCount.value = "1";
  }

  function removeRole(roleId) {
    const role = state.roles.find((item) => item.id === roleId);

    if (!role || !role.custom) return;

    if (!confirm(`Remover o personagem "${role.name}"?`)) return;

    state.roles = state.roles.filter((item) => item.id !== roleId);

    storage.saveRoles();
    renderAllRoles();
  }

  function renderCustomRoles() {
    if (!customRolesList) return;

    const customRoles = state.roles.filter((role) => role.custom);

    if (!customRoles.length) {
      customRolesList.innerHTML =
        "<p class='muted'>Nenhum personagem personalizado.</p>";
      return;
    }

    customRolesList.innerHTML = customRoles
      .map(
        (role) => `
          <div class="custom-role-item">
            <div>
              <strong>
                ${escapeHTML(role.icon)}
                ${escapeHTML(role.name)}
              </strong>

              <p>${escapeHTML(role.description)}</p>
              <small>Quantidade: ${getNumber(role.count)}</small>
            </div>

            <button
              type="button"
              data-remove-role="${escapeHTML(role.id)}"
            >
              Remover
            </button>
          </div>
        `,
      )
      .join("");

    customRolesList.querySelectorAll("[data-remove-role]").forEach((button) => {
      button.addEventListener("click", () => {
        removeRole(button.dataset.removeRole);
      });
    });
  }

  function renderAbilityOptions() {
    if (!abilityRole) return;

    abilityRole.innerHTML = state.roles
      .map(
        (role) => `
          <option value="${escapeHTML(role.id)}">
            ${escapeHTML(role.icon)}
            ${escapeHTML(role.name)}
          </option>
        `,
      )
      .join("");
  }

  function addAbility() {
    const role = state.roles.find((item) => item.id === abilityRole?.value);

    const name = abilityName?.value.trim();
    const description = abilityDesc?.value.trim();

    if (!role) {
      alert("Selecione um personagem.");
      return;
    }

    if (!name) {
      alert("Digite o nome da habilidade.");
      return;
    }

    role.abilities.push({
      id: generateId(),
      name,
      description: description || "Sem descrição.",
    });

    storage.saveRoles();
    renderRoleRules();

    abilityName.value = "";
    abilityDesc.value = "";
  }

  function removeAbility(roleId, abilityId) {
    const role = state.roles.find((item) => item.id === roleId);

    if (!role) return;

    role.abilities = role.abilities.filter(
      (ability) => ability.id !== abilityId,
    );

    storage.saveRoles();
    renderRoleRules();
  }

 function renderRoleRules() {
  if (!roleRules) return;

  const activeRoles = state.roles.filter(
    (role) => getRoleCount(role) > 0
  );

  roleRules.innerHTML = activeRoles
    .map(
      (role) => `
        <li>
          <strong>
            ${escapeHTML(role.icon)}
            ${escapeHTML(role.name)}
          </strong>

          <p>${escapeHTML(role.description)}</p>

          ${
            role.abilities.length
              ? `
                <ul>
                  ${role.abilities
                    .map(
                      (ability) => `
                        <li>
                          <strong>${escapeHTML(ability.name)}</strong>
                          <p>${escapeHTML(ability.description)}</p>
                        </li>
                      `
                    )
                    .join("")}
                </ul>
              `
              : "<p class='muted'>Sem habilidades cadastradas.</p>"
          }
        </li>
      `
    )
    .join("");
} 
  function createDeck() {
    const total = getNumber(totalInput?.value, 0);

    if (total < 1 || total > MAX_PLAYERS) {
      alert(`Informe um total entre 1 e ${MAX_PLAYERS}.`);
      return null;
    }

    const deck = [];
    let specialCount = 0;

    state.roles.forEach((role) => {
      const count = getRoleCount(role);

      specialCount += count;

      for (let i = 0; i < count; i++) {
        deck.push({
          id: role.id,
          name: role.name,
          icon: role.icon,
          description: role.description,
          color: role.color,
          abilities: clone(role.abilities),
        });
      }
    });

    if (specialCount > total) {
      alert("A quantidade de personagens ultrapassa o total.");
      return null;
    }

    const innocentCount = total - specialCount;

    for (let i = 0; i < innocentCount; i++) {
      deck.push({
        id: "innocent",
        name: "Inocente",
        icon: "👤",
        description: "Descubra os personagens perigosos e sobreviva.",
        color: "#2ecc71",
        abilities: [],
      });
    }

    return shuffle(deck);
  }

  function renderAllRoles() {
    renderRoleInputs();
    renderCustomRoles();
    renderAbilityOptions();
    renderRoleRules();
  }

  app.roles = {
    initializeRoles,
    getRoleCount,
    renderRoleInputs,
    updateInnocents,
    addCustomRole,
    removeRole,
    renderCustomRoles,
    renderAbilityOptions,
    addAbility,
    removeAbility,
    renderRoleRules,
    createDeck,
    renderAllRoles,
  };
})();