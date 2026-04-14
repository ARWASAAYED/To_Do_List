const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const list = document.getElementById("list");

addTaskBtn.addEventListener("click", () => {
  const taskText = taskInput.value.trim();
  if (taskText !== "") {
    const listItem = document.createElement("li");
    const delBtn = document.createElement("button");
     delBtn.textContent = "Delete";
    delBtn.addEventListener("click", () => {
      list.removeChild(listItem);
    });

    const taskSpan = document.createElement("span");
    taskSpan.textContent = taskText;

    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.addEventListener("click", () => {
      const taskSpan = listItem.querySelector("span");
      const newTaskText = prompt("Edit task:", taskSpan.textContent);
      if (newTaskText !== null && newTaskText.trim() !== "") {
        taskSpan.textContent = newTaskText.trim();
      }
    });

    listItem.appendChild(taskSpan);
    listItem.appendChild(delBtn);
    listItem.appendChild(editBtn);
    list.appendChild(listItem);
    taskInput.value = "";
  } else {
    alert("Please enter a task.");
  }
});
