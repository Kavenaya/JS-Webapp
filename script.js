let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
const taskInput = document.getElementById("input");
const addbtn = document.getElementById("addbtn");
const taskList = document.getElementById("list");
function renderTasks() {
      taskList.innerHTML = "";
      tasks.forEach((task, index) => {
        const li = document.createElement("li");
        li.textContent = task.text;
        if (task.completed) li.classList.add("completed");
        li.addEventListener("click", function () {
          tasks[index].completed = !tasks[index].completed;
          localStorage.setItem("tasks", JSON.stringify(tasks));
          renderTasks();
        });
        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.className = "delete-btn";
        deleteBtn.addEventListener("click", function (e) {
          e.stopPropagation();
          tasks.splice(index, 1);
          localStorage.setItem("tasks", JSON.stringify(tasks));
          renderTasks();
        });
        li.appendChild(deleteBtn);
        taskList.appendChild(li);
      });
    }
  addbtn.addEventListener("click", function () {
  const text = taskInput.value.trim();
  if (text !== "") {
    tasks.push({ text, completed: false });
    localStorage.setItem("tasks", JSON.stringify(tasks));
    taskInput.value = "";
    renderTasks();
  }
});