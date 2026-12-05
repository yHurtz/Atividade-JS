const tarefaInput = document.querySelector("#tarefaInput");
const btnAdicionar = document.querySelector("#btnAdicionar");
const aviso = document.querySelector("#aviso");
const ul = document.querySelector("#listaTarefas");

btnAdicionar.addEventListener("click", () => {
  const texto = tarefaInput.value.trim();

  if (texto === "") {
    aviso.textContent = "Por favor, digite uma tarefa antes de adicionar.";
    return;
  }

  aviso.textContent = "";

  const novoItem = document.createElement("li");
  novoItem.textContent = texto;
  ul.appendChild(novoItem);

  tarefaInput.value = "";
  tarefaInput.focus();
});
