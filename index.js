let items = [
  "Сделать проектную работу",
  "Полить цветы",
  "Пройти туториал по Реакту",
  "Сделать фронт для своего проекта",
  "Прогуляться по улице в солнечный день",
  "Помыть посуду",
];

const listElement = document.querySelector(".to-do__list");
const formElement = document.querySelector(".to-do__form");
const inputElement = document.querySelector(".to-do__input");

function loadTasks() {
  const tasks = localStorage.getItem("tasks");

  if (!tasks) {
    return items;
  }

  return JSON.parse(tasks);
}

function createItem(item) {
  const template = document.getElementById("to-do__item-template");

  const taskElement = template.content
    .querySelector(".to-do__item")
    .cloneNode(true);

  const taskText = taskElement.querySelector(".to-do__item-text");
  const deleteBtn = taskElement.querySelector(
    ".to-do__item-button_type_delete",
  );
  const duplicateBtn = taskElement.querySelector(
    ".to-do__item-button_type_duplicate",
  );
  const editBtn = taskElement.querySelector(".to-do__item-button_type_edit");

  taskText.textContent = item;

  deleteBtn.addEventListener("click", () => {
    taskElement.remove();

    items = getTasksFromDOM();
    saveTasks(items);
  });

  duplicateBtn.addEventListener("click", () => {
    const taskCopy = createItem(taskText.textContent);

    listElement.prepend(taskCopy);

    items = getTasksFromDOM();
    saveTasks(items);
  });

  editBtn.addEventListener("click", () => {
    taskText.contentEditable = "true";
    taskText.focus();
  });

  taskText.addEventListener("blur", () => {
    taskText.contentEditable = "false";

    items = getTasksFromDOM();
    saveTasks(items);
  });

  return taskElement;
}

function getTasksFromDOM() {
  const taskList = document.querySelectorAll(".to-do__item-text");
  const result = [];

  taskList.forEach((element) => {
    result.push(element.textContent);
  });

  return result;
}

function saveTasks(tasks) {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

formElement.addEventListener("submit", (event) => {
  event.preventDefault();

  const text = inputElement.value.trim();

  if (!text) {
    return;
  }

  const newTask = createItem(text);

  listElement.prepend(newTask);

  items = getTasksFromDOM();
  saveTasks(items);

  inputElement.value = "";
});

items = loadTasks();

items.forEach((item) => {
  const taskElement = createItem(item);
  listElement.append(taskElement);
});
