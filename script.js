
function addTask() {
  let todo = document.getElementById('todoData').value;
  if (todo == "") return;

  let li = document.createElement('li');
  li.className = "list-group-item";

  li.innerHTML = `
        <div class="d-flex align-items-center justify-content-between">
          <div class="d-flex justify-content-center">
            <i class="fa-solid fa-clipboard text-warning"></i>
          </div>
          <span class="task-text flex-grow-1 text-center">${todo}</span>
          <div>
            <button class="btn btn-sm btn-outline-secondary me-2" onclick="editTask(this)">
              <i class="fa-solid fa-pen"></i>
            </button>
            <button class="btn btn-sm btn-outline-danger" onclick="deleteTask(this)">
              <i class="fa-solid fa-trash"></i>
            </button>
          </div>
        </div>
      `

  document.getElementById('todoList').appendChild(li);
  document.getElementById('todoData').value = "";
}

function editTask(edt) {
  let task = edt.closest("li").querySelector(".task-text");
  let oldText = task.textContent.trim();

  let newText = prompt("Edit Task", oldText);
  if (newText !== null && newText.trim() !== "") {
    task.textContent = newText;
  }
}

function deleteTask(del) {
  let li = del.closest("li");
  li.remove();
}