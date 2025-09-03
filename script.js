const taskInput = document.getElementById("taskInput");
const taskDateTime = document.getElementById("taskDateTime");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

addTaskBtn.addEventListener("click", () => {
  const taskText = taskInput.value.trim();
  const taskTime = taskDateTime.value;

  if (taskText === "") {
    alert("Please enter a task!");
    return;
  }

  const li = document.createElement("li");
  li.className = "task-item";

  const taskInfo = document.createElement("span");
  taskInfo.className = "task-text";
  taskInfo.textContent = `${taskText} ${taskTime ? "- " + new Date(taskTime).toLocaleString() : ""}`;
  
  li.appendChild(taskInfo);

  // Buttons
  const buttonsDiv = document.createElement("div");
  buttonsDiv.className = "task-buttons";

  // Complete button
  const completeBtn = document.createElement("button");
  completeBtn.textContent = "✔";
  completeBtn.className = "complete-btn";
  completeBtn.addEventListener("click", () => {
    li.classList.toggle("completed");
  });

  // Edit button
  const editBtn = document.createElement("button");
  editBtn.textContent = "✏";
  editBtn.className = "edit-btn";
  editBtn.addEventListener("click", () => {
    const newTaskText = prompt("Edit your task:", taskText);
    if (newTaskText !== null && newTaskText.trim() !== "") {
      taskInfo.textContent = `${newTaskText} ${taskTime ? "- " + new Date(taskTime).toLocaleString() : ""}`;
    }
  });

  // Delete button
  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "🗑";
  deleteBtn.className = "delete-btn";
  deleteBtn.addEventListener("click", () => {
    li.remove();
  });

  buttonsDiv.appendChild(completeBtn);
  buttonsDiv.appendChild(editBtn);
  buttonsDiv.appendChild(deleteBtn);

  li.appendChild(buttonsDiv);
  taskList.appendChild(li);

  // Reset input
  taskInput.value = "";
  taskDateTime.value = "";
});
