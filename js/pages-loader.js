(function () {
  "use strict";

  const container = document.getElementById("appContent");
  const pages = window.CidadeAcordaPages;

  if (
    !container ||
    !pages ||
    !pages.setup ||
    !pages.registration ||
    !pages.game
  ) {
    console.error("Não foi possível carregar as telas.", pages);
    throw new Error("Falha ao montar as telas do Cidade Acorda.");
  }

  container.innerHTML =
    pages.setup +
    pages.registration +
    pages.game;
})();