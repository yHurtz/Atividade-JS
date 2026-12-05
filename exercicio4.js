const botao = document.querySelector("#btnAlternar");
const paragrafo = document.querySelector("#textoAlvo");

botao.addEventListener("click", () => {
  paragrafo.classList.toggle("oculto");
});
