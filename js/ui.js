
const todoList = document.getElementById("todo-list");

const taskCount = document.getElementById("task-count");

const message = document.getElementById("message");

const status = document.getElementById("status");


export function renderTasks(tasks) {

    todoList.innerHTML = "";


    if (tasks.length === 0) {

        status.textContent = "No tasks yet. Add your first task!";

    } else {

        status.textContent = "";

    }


    tasks.forEach(function(task) {

        const li = document.createElement("li");

        li.className = "todo-item";

        li.dataset.id = task.id;


        if (task.completed) {

            li.classList.add("completed");

        }


        const checkbox = document.createElement("input");

        checkbox.type = "checkbox";

        checkbox.checked = task.completed;

        checkbox.className = "complete-btn";

        const span = document.createElement("span");

        span.textContent = task.title;

        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";

        deleteButton.className = "delete-btn";


        li.appendChild(checkbox);

        li.appendChild(span);

        li.appendChild(deleteButton);

        todoList.appendChild(li);

    });

    updateCount(tasks);

}

function updateCount(tasks) {

    const completed = tasks.filter(function(task) {

        return task.completed;

    }).length;


    taskCount.textContent =
        completed + " of " + tasks.length + " completed";

}

export function showMessage(text) {

    message.textContent = text;

}

export function clearMessage() {

    message.textContent = "";

}


export function showStatus(text) {

    status.textContent = text;

}