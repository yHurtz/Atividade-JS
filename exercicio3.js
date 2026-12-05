let contador = 0;

const contadorTexto = document.querySelector("#contadorTexto");
const btnIncrementar = document.querySelector("#btnIncrementar");
const btnZerar = document.querySelector("#btnZerar");

function atualizarTela() {
  contadorTexto.textContent = `Cliques: ${contador}`;
}

btnIncrementar.addEventListener("click", () => {
  contador++;
  atualizarTela();
});

btnZerar.addEventListener("click", () => {
  contador = 0;
  atualizarTela();
});
