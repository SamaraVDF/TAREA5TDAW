// -------- TO-DO LIST --------
const input = document.getElementById("tarea");
const boton = document.getElementById("agregar");
const lista = document.getElementById("lista");

boton.addEventListener("click", () => {
  const texto = input.value.trim();
  if (texto === "") return;

  const li = document.createElement("li");
  li.textContent = texto;

  // marcar como completada
  li.addEventListener("click", () => li.classList.toggle("hecho"));

  // botón eliminar
  const btn = document.createElement("button");
  btn.textContent = "❌";
  btn.addEventListener("click", e => {
    e.stopPropagation();
    li.remove();
  });

  li.appendChild(btn);
  lista.appendChild(li);
  input.value = "";
});

