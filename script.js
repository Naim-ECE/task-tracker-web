const input = document.getElementById("task-input");
const list = document.getElementById("task-list");

document.getElementById("add-btn").addEventListener("click", () => {
  const item = document.createElement("li");
  item.textContent = input.value;
  item.addEventListener("click", () => item.remove());
  list.appendChild(item);
  input.value = "";
});
