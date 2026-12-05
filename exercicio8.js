const cards = document.querySelectorAll(".card");

cards.forEach((cardClicado) => {
  cardClicado.addEventListener("click", () => {
    cards.forEach((card) => card.classList.remove("selecionado"));
    cardClicado.classList.add("selecionado");
  });
});
