if(!localStorage.getItem("currentUser")){
    window.location.href = "login.html";
}

const currentUser = JSON.parse(localStorage.getItem("currentUser"));
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

const taskInput = document.getElementById("task");
const descInput = document.getElementById("desc");
const addBtn = document.getElementById("addBtn");
const columns = document.querySelectorAll(".column");

function saveTasks(){
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function formatTime(start){
    const diff = Date.now() - start;
    const h = Math.floor(diff / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);
    return `${h}h ${m}m ${s}s`;
}

function createTaskElement(taskObj){
    const task = document.createElement("div");
    task.className = "task";
    task.draggable = true;
    task.dataset.id = taskObj.id;

    task.innerHTML = `
        <strong>${taskObj.title}</strong>
        <p>${taskObj.desc}</p>
        <small class="timer"></small>
    `;

    task.addEventListener("dragstart", ()=> task.classList.add("dragging"));
    task.addEventListener("dragend", ()=> task.classList.remove("dragging"));

    return task;
}

function render(){
    columns.forEach(col => col.querySelectorAll(".task").forEach(t => t.remove()));

    tasks
    .filter(t => t.userEmail === currentUser.email)
    .forEach(task => {
        const el = createTaskElement(task);
        document.getElementById(task.status).appendChild(el);
    });
}

if(addBtn){
addBtn.onclick = () => {
    tasks.push({
        id: Date.now(),
        userEmail: currentUser.email,
        title: taskInput.value,
        desc: descInput.value,
        status: "pending",
        createdAt: Date.now(),
        statusChangedAt: Date.now()
    });

    saveTasks();
    render();
};
}

columns.forEach(col => {
    col.addEventListener("dragover", e => e.preventDefault());

    col.addEventListener("drop", () => {
        const dragged = document.querySelector(".dragging");
        const id = dragged.dataset.id;

        tasks.forEach(t => {
            if(t.id == id){
                t.status = col.id;
                t.statusChangedAt = Date.now();

                if(col.id === "done"){
                    const users = JSON.parse(localStorage.getItem("users"));
                    const index = users.findIndex(u => u.email === currentUser.email);
                    users[index].points += 10;
                    localStorage.setItem("users", JSON.stringify(users));

                    alert("🎉 Task Completed! +10 Points");
                }
            }
        });

        saveTasks();
        render();
    });
});

setInterval(()=>{
    document.querySelectorAll(".task").forEach(taskEl=>{
        const id = taskEl.dataset.id;
        const taskObj = tasks.find(t => t.id == id);

        if(taskObj.status !== "done"){
            taskEl.querySelector(".timer").innerText =
            "⏱ " + formatTime(taskObj.statusChangedAt);
        }
    });
},1000);

if(document.getElementById("stats")){
    const userTasks = tasks.filter(t => t.userEmail === currentUser.email);
    const users = JSON.parse(localStorage.getItem("users"));
    const user = users.find(u => u.email === currentUser.email);

    document.getElementById("stats").innerHTML = `
        <p>Pending: ${userTasks.filter(t=>t.status==="pending").length}</p>
        <p>Working: ${userTasks.filter(t=>t.status==="working").length}</p>
        <p>Done: ${userTasks.filter(t=>t.status==="done").length}</p>
        <p>Total Points: ${user.points}</p>
    `;
}

render();