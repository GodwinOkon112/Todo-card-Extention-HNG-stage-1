// ELEMENTS
const editBtn = document.getElementById("editBtn");
const deleteBtn = document.getElementById("deleteBtn");
const saveBtn = document.getElementById("saveBtn");
const cancelBtn = document.getElementById("cancelBtn");

const todoStatus = document.getElementById("status");
const statusControl = document.getElementById("statusControl");

const title = document.querySelector("h2");
const description = document.querySelector("[data-testid='test-todo-description']");
const checkBox = document.getElementById("todo-complete");

const dueText = document.querySelector(".due");
const dueDateElement = document.querySelector("[data-testid='test-todo-due-date']");
const overdueIndicator = document.querySelector("[data-testid='test-todo-overdue-indicator']");

const expandBtn = document.querySelector("[data-testid='test-todo-expand-toggle']");
const collapsible = document.querySelector("[data-testid='test-todo-collapsible-section']");

const editForm = document.querySelector("[data-testid='test-todo-edit-form']");
const editTitleInput = document.querySelector("[data-testid='test-todo-edit-title-input']");
const editDescInput = document.querySelector("[data-testid='test-todo-edit-description-input']");
const editPriority = document.querySelector("[data-testid='test-todo-edit-priority-select']");
const editDueDate = document.querySelector("[data-testid='test-todo-edit-due-date-input']");

const priorityIndicator = document.querySelector("[data-testid='test-todo-priority-indicator']");

const container = document.querySelector(".todo__container");

const todoView = document.getElementById("todoView");
const todoEditMode = document.getElementById("todoEditMode");

// States
let currentStatus = "Pending";
let currentPriority = "High";
let isExpanded = false;
let dueDate = new Date(dueDateElement.getAttribute("datetime"));

function updateTime() {
  if (currentStatus === "Done") {
    dueText.textContent = "Completed";
    overdueIndicator.textContent = "";
    return;
  }

  const now = new Date();
  const diff = dueDate - now;

  if (diff <= 0) {
    const minutes = Math.floor(Math.abs(diff) / (1000 * 60));
    const hours = Math.floor(minutes / 60);

    overdueIndicator.textContent = "Overdue";

    if (hours >= 1) {
      dueText.textContent = `Overdue by ${hours} hour(s)`;
    } else {
      dueText.textContent = `Overdue by ${minutes} minute(s)`;
    }
  } else {
    overdueIndicator.textContent = "";

    const minutes = Math.floor(diff / (1000 * 60));
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);

    if (days >= 1) {
      dueText.textContent = `Due in ${days} day(s)`;
    } else if (hours >= 1) {
      dueText.textContent = `Due in ${hours} hour(s)`;
    } else {
      dueText.textContent = `Due in ${minutes} minute(s)`;
    }
  }
}
setInterval(updateTime, 60000);
updateTime();

function updateStatusUI(status) {
  currentStatus = status;
  todoStatus.textContent = status;
  todoStatus.setAttribute("aria-label", `Status: ${status}`);

  // remove old classes
  todoStatus.classList.remove("status-pending", "status-progress", "status-done");

  if (status === "Pending") {
    todoStatus.classList.add("status-pending");
    checkBox.checked = false;
    container.classList.remove("done");
  }

  if (status === "In Progress") {
    todoStatus.classList.add("status-progress");
    checkBox.checked = false;
    container.classList.remove("done");
  }

  if (status === "Done") {
    todoStatus.classList.add("status-done");
    checkBox.checked = true;
    container.classList.add("done");
  }

  updateTime();
}


statusControl.addEventListener("change", () => {
  updateStatusUI(statusControl.value);
});
checkBox.addEventListener("click", () => {
  if (checkBox.checked) {
    updateStatusUI("Done");
    statusControl.value = "Done";
  } else {
    updateStatusUI("Pending");
    statusControl.value = "Pending";
  }
});

function toggleExpand() {
  isExpanded = !isExpanded;

  if (isExpanded) {
    collapsible.classList.add("expanded");
    expandBtn.textContent = "Show less";
    expandBtn.setAttribute("aria-expanded", "true");
  } else {
    collapsible.classList.remove("expanded");
    expandBtn.textContent = "Show more";
    expandBtn.setAttribute("aria-expanded", "false");
  }
}

expandBtn.addEventListener("click", toggleExpand);

let oldData = {};

function openEdit() {
  // store old values
  oldData = {
    title: title.textContent,
    description: description.textContent,
    priority: currentPriority,
    dueDate: dueDate
  };
  
todoView.style.display = "none";
//todoEditMode.style.display = "block";

  // show form
todoEditMode.hidden = false;

  // fill inputs
  editTitleInput.value = oldData.title;
  editDescInput.value = oldData.description;
  editPriority.value = oldData.priority;
  editDueDate.value = dueDate.toISOString().split("T")[0];

  editForm.hidden = false;
  editBtn.focus();
}

function closeEdit() {
  editForm.hidden = true;
  editBtn.focus();
}

function handleSave() {
  // update UI
  title.textContent = editTitleInput.value;
  description.textContent = editDescInput.value;

  currentPriority = editPriority.value;
  updatePriorityUI(currentPriority);

  dueDate = new Date(editDueDate.value);
  dueDateElement.setAttribute("datetime", dueDate.toISOString());


  editTitleInput.value = "";
  editDescInput.value = "";
  editPriority.value = "Low"; 
  editDueDate.value = "";
  
    todoEditMode.hidden = true;

  todoView.style.display = "block";

  closeEdit();
  updateTime();
}

function handleCancel() {
  title.textContent = oldData.title;
  description.textContent = oldData.description;
  currentPriority = oldData.priority;
  dueDate = oldData.dueDate;

  updatePriorityUI(currentPriority);
  todoEditMode.hidden = true;
  todoView.style.display = "block";

  closeEdit();
}

function updatePriorityUI(priority) {
  priorityIndicator.textContent = priority;
  priorityIndicator.setAttribute("aria-label", `Priority: ${priority}`);

  priorityIndicator.classList.remove("priority-low", "priority-medium", "priority-high");

  if (priority === "Low") {
    container.style.borderColor = "hsl(200, 2%, 67%)"
    priorityIndicator.classList.add("priority-low");
  }

  if (priority === "Medium") {
    container.style.borderColor = "hsl(212, 86%, 64%)"
    priorityIndicator.classList.add("priority-medium");
  }

  if (priority === "High") {
    priorityIndicator.classList.add("priority-high");
  }
}

function handleDelete() {
  alert("Todo Deleted");
}

editBtn.addEventListener("click", openEdit);
saveBtn.addEventListener("click", handleSave);
cancelBtn.addEventListener("click", handleCancel);
deleteBtn.addEventListener("click", handleDelete);

updatePriorityUI(currentPriority);
updateStatusUI(currentStatus);