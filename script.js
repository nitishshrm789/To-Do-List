const inputBox = document.getElementById("input-box");
const addBtn = document.getElementById("add-btn");
const listContainer = document.getElementById("list-container");

// Load tasks from localStorage when the page loads
loadTasks();

// Add task when Add button is clicked
addBtn.addEventListener("click", addTask);

// Add task when Enter key is pressed
inputBox.addEventListener("keypress", function (event) {
  if (event.key === "Enter") {
    addTask();
  }
});

function addTask() {
  // Check if input is empty
  if (inputBox.value.trim() === "") {
    alert("Please enter a task!");
    return;
  }

  // Create list item
  const li = document.createElement("li");

  // Create span for task text
  const taskText = document.createElement("span");
  taskText.textContent = inputBox.value;
  taskText.addEventListener("click", toggleTask);

  // Create delete button
  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";
  deleteBtn.addEventListener("click", deleteTask);

  // Append elements
  li.appendChild(taskText);
  li.appendChild(deleteBtn);
  listContainer.appendChild(li);

  // Clear input field
  inputBox.value = "";
  inputBox.focus();

  // Save tasks to localStorage
  saveTasks();
}

function deleteTask(event) {
  // Remove the list item
  event.target.parentElement.remove();

  // Save updated tasks to localStorage
  saveTasks();
}

function toggleTask(event) {
  // Toggle the 'checked' class
  event.target.parentElement.classList.toggle("checked");

  // Save updated tasks to localStorage
  saveTasks();
}

function saveTasks() {
  // Get all tasks from the DOM
  const tasks = [];
  const listItems = listContainer.querySelectorAll("li");

  listItems.forEach((item) => {
    const taskText = item.querySelector("span").textContent;
    const isChecked = item.classList.contains("checked");
    tasks.push({
      text: taskText,
      completed: isChecked,
    });
  });

  // Save to localStorage
  localStorage.setItem("todoTasks", JSON.stringify(tasks));
}

function loadTasks() {
  // Get tasks from localStorage
  const savedTasks = localStorage.getItem("todoTasks");

  if (savedTasks) {
    const tasks = JSON.parse(savedTasks);

    // Add each task to the list
    tasks.forEach((task) => {
      const li = document.createElement("li");

      // Create span for task text
      const taskText = document.createElement("span");
      taskText.textContent = task.text;
      taskText.addEventListener("click", toggleTask);

      // Create delete button
      const deleteBtn = document.createElement("button");
      deleteBtn.textContent = "Delete";
      deleteBtn.addEventListener("click", deleteTask);

      // Append elements
      li.appendChild(taskText);
      li.appendChild(deleteBtn);

      // If task was completed, add the 'checked' class
      if (task.completed) {
        li.classList.add("checked");
      }

      listContainer.appendChild(li);
    });
  }
}
