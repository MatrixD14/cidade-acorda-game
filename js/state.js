(function () {
  "use strict";

  window.CidadeAcorda = window.CidadeAcorda || {};

  const app = window.CidadeAcorda;

  app.state = {
    roles: [],
    players: [],
    drawnDeck: [],

    currentPlayerIndex: 0,
    currentRole: null,

    roleRevealed: false,
    gameStarted: false,
  };

  app.$ = function (selector) {
    return document.querySelector(selector);
  };

  app.setHidden = function (element, hidden) {
    element?.classList.toggle("hidden", hidden);
  };

  app.escapeHTML = function (value) {
    return String(value ?? "").replace(/[&<>"']/g, (char) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;",
      })[char],
    );
  };

  app.getNumber = function (value, fallback = 0, min = 0, max = 100) {
    const number = Number.parseInt(value, 10);

    if (!Number.isFinite(number)) return fallback;

    return Math.min(max, Math.max(min, number));
  };

  app.generateId = function () {
    return "role_" + Date.now() + "_" + Math.random().toString(36).slice(2, 8);
  };

  app.clone = function (value) {
    return JSON.parse(JSON.stringify(value));
  };

  app.shuffle = function (array) {
    const result = [...array];

    for (let i = result.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [result[i], result[j]] = [result[j], result[i]];
    }

    return result;
  };
})();