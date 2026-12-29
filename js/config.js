(function () {
  "use strict";

  window.CidadeAcorda = window.CidadeAcorda || {};

  const app = window.CidadeAcorda;

  app.config = {
    STORAGE_KEY: "cidadeAcorda_config_v2",
    GAME_KEY: "cidadeAcorda_partida_v1",
    MAX_PLAYERS: 100,

    DEFAULT_ROLES: [
      {
        id: "assassin",
        name: "Assassino",
        icon: "🔪",
        description: "Elimine os participantes sem ser descoberto.",
        count: 1,
        color: "#e74c3c",
        abilities: [
          {
            id: "assassin-kill",
            name: "Eliminar",
            description: "Pode eliminar um participante durante a noite.",
          },
        ],
        custom: false,
      },
      {
        id: "neutral",
        name: "Neutro",
        icon: "⚖️",
        description: "Possui um objetivo independente. O organizador define suas regras.",
        count: 0,
        color: "#9b59b6",
        abilities: [
          {
            id: "neutral-power",
            name: "Poder especial",
            description: "Habilidade independente. Seu efeito deve ser definido pelo organizador.",
          },
        ],
        custom: false,
      },
      {
        id: "detective",
        name: "Detetive",
        icon: "🕵️",
        description: "Descubra quem é o assassino.",
        count: 1,
        color: "#3498db",
        abilities: [
          {
            id: "detective-investigate",
            name: "Investigar",
            description: "Pode investigar um participante durante a noite.",
          },
        ],
        custom: false,
      },
      {
        id: "angel",
        name: "Anjo",
        icon: "😇",
        description: "Proteja os participantes durante a noite.",
        count: 1,
        color: "#f1c40f",
        abilities: [
          {
            id: "angel-protect",
            name: "Proteger",
            description: "Pode proteger um participante durante a noite.",
          },
        ],
        custom: false,
      },
    ],
  };
})();