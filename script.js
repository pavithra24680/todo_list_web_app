const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

document.addEventListener("DOMContentLoaded", loadTasks);

function addTask(){
    if(taskInput.value.trim() === "") return;

    const task = {
        text: taskInput.value,
        completed: false
    };

    saveTask(task);
    renderTask(task);
    taskInput.value = "";
}

function renderTask(task){
    const li = document.createElement("li");

    const span = document.createElement("span");
    span.textContent = task.text;

    if(task.completed){
        span.classList.add("completed");
    }

    span.onclick = () => {
        span.classList.toggle("completed");
        updateTasks();
    };

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.className = "delete-btn";

    deleteBtn.onclick = () => {
        li.remove();
        updateTasks();
    };

    li.appendChild(span);
    li.appendChild(deleteBtn);
    taskList.appendChild(li);
}

function saveTask(task){
    const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.push(task);
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasks(){
    const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.forEach(renderTask);
}

function updateTasks(){
    const tasks = [];
    document.querySelectorAll("#taskList li").forEach(li => {
        tasks.push({
            text: li.querySelector("span").textContent,
            completed: li.querySelector("span").classList.contains("completed")
        });
    });
    localStorage.setItem("tasks", JSON.stringify(tasks));
}
