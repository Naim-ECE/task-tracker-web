const input = document.getElementById("task-input");
const list = document.getElementById("task-list");
const count = document.getElementById("task-count");

function updateCount() {
  count.textContent = `Tasks: ${list.children.length}`;
}

function addTask() {
  const text = input.value.trim();
  if (!text) return;

  const item = document.createElement("li");
  item.textContent = text;
  item.addEventListener("click", () => {
    item.remove();
    updateCount();
  });
  list.appendChild(item);
  input.value = "";
  updateCount();
}

document.getElementById("add-btn").addEventListener("click", addTask);
