const luzes = document.querySelectorAll(".luz");
const btnProximo = document.querySelector("#btnProximo");

let indiceAtual = 0;

btnProximo.addEventListener("click", () => {
  indiceAtual = (indiceAtual + 1) % luzes.length;

  luzes.forEach((luz) => luz.classList.remove("acesa"));
  luzes[indiceAtual].classList.add("acesa");
});
