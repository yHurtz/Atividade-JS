const botao = document.querySelector("#btnOla");
const paragrafo = document.querySelector("#mensagem");

botao.addEventListener("click", () => {
  paragrafo.textContent = "Olá, mundo JavaScript!";
});
