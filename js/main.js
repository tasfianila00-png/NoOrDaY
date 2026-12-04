

import { getTasks } from "./api.js";

import {
    renderTasks,
    showMessage,
    clearMessage,
    showStatus
} from "./ui.js";

const form = document.getElementById("todo-form");

const input = document.getElementById("todo-input");

const todoList = document.getElementById("todo-list");

let tasks = [];

async function loadTasks() {

    showStatus("Loading tasks...");

    try {

        const data = await getTasks();

        tasks = data;

        renderTasks(tasks);

    }

    catch (error) {

        showStatus("Sorry! Unable to load tasks. Please try again.");

    }

}

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const title = input.value.trim();

    if (title === "") {

        showMessage("Please enter a task!");

        return;

    }

    const newTask = {

        id: Date.now(),

        title: title,

        completed: false

    };

    tasks.unshift(newTask);

    renderTasks(tasks);

    input.value = "";

    clearMessage();

});

todoList.addEventListener("click", function(event) {

    if (event.target.classList.contains("delete-btn")) {

        const li = event.target.closest("li");

        const taskId = Number(li.dataset.id);

        tasks = tasks.filter(function(task) {

            return task.id !== taskId;

        });

        renderTasks(tasks);

    }

});

todoList.addEventListener("change", function(event) {

    if (event.target.classList.contains("complete-btn")) {

        const li = event.target.closest("li");

        const taskId = Number(li.dataset.id);

        const task = tasks.find(function(item) {

            return item.id === taskId;

        });

        if (task) {

            task.completed = event.target.checked;

        }

        renderTasks(tasks);

    }

});

loadTasks();