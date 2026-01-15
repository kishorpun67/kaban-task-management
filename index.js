
const getTask = document.getElementById('task')
const message = document.getElementById('message')
const priority = document.getElementById('priority')
const addTask = document.getElementById('add-task')
const appendTodoTask = document.querySelector('.append-todo-task')
const appendProgressTask = document.querySelector('.append-progress-task')
const appendDoneTask = document.querySelector('.append-done-task')


const todoCount = document.getElementById('todo-count')
const progressCount = document.getElementById('progress-count')
const doneCount = document.getElementById('done-count')


let tasks = [
    { id: 1, title: "Design homepage layout", description: "Create wireframes and mockups for the homepage", status: "todo", priority: "high" },
    { id: 2, title: "Implement user authentication", description: "Set up login and registration system", status: "inprogress", priority: "high" },
    { id: 3, title: "Write API documentation", description: "Document all endpoints for the backend API", status: "todo", priority: "medium" },
    { id: 4, title: "Fix mobile responsive issues", description: "Ensure site works well on all screen sizes", status: "inprogress", priority: "medium" },
    { id: 5, title: "Set up deployment pipeline", description: "Automate deployment process with CI/CD", status: "done", priority: "low" },
    { id: 6, title: "Add unit tests", description: "Write tests for critical application components", status: "todo", priority: "medium" }
];

function addNewTask() {

    console.log(message.value);
    if(getTask.value.trim() == ""  || message.value.trim()=="")return  alert('All field is required');
    let task = {
        id: tasks.length +1,
        title : getTask.value,
        description : message.value,
        status: "todo",
        priority: priority.value
    }
    tasks.push(task)
    getTask.value = ""
    renderAllTask()

}

function saveTaskLocalStorage() {
    localStorage.setItem('tasks', JSON.stringify(tasks))
}
function loadTaskLocalStorage() {
    let storageTasks = localStorage.getItem('tasks')
    if(storageTasks) {
        tasks = JSON.parse(storageTasks)
    }
}
function renderAllTask() {
    // clearing task list 
    appendTodoTask.innerHTML = ""
    appendProgressTask.innerHTML = ""
    appendDoneTask.innerHTML = ""

    // initialization for task count 
    let todoNum = 0;
    let progressNum = 0;
    let doneNum = 0;



    tasks.forEach(task => {
        let newTask = cretaNewTask(task)
        if(task.status == "todo") {
            appendTodoTask.append(newTask)
            todoNum++
        } else if(task.status == "inprogress") {
            appendProgressTask.append(newTask)
            progressNum++
        } else if(task.status == "done") {
            appendDoneTask.append(newTask)
            doneNum++
        }
    });
    todoCount.innerText = todoNum
    progressCount.innerText = progressNum
    doneCount.innerText = doneNum

    saveTaskLocalStorage()

}

function cretaNewTask(task) {
    const divElement = document.createElement('div')
    divElement.className = "task"
    divElement.draggable = 'true'
    divElement.dataset.taskId = task.id
    divElement.innerHTML = 
    `<h5 class="title">
        ${task.title}
    </h5>
    <p class="description">
        ${task.description}
    </p>
    <div class="task-status">
        <p><strong>${task.priority}</strong></p>
        <h5>Task #${task.id}</h5>
    </div>
    `
    divElement.addEventListener('dragstart', handleDraqStart)
    return divElement
}

function setUpDragDrop() {

    let containers = document.querySelectorAll('.list-tasks')
    containers.forEach(container => {
        container.addEventListener('dragover', handleDragOver )   
        container.addEventListener('drop', handleDrop )        
    });
}


// hand drag event start 
function handleDraqStart(e) {
    e.dataTransfer.setData('text/plain', e.target.dataset.taskId)
    e.dataTransfer.effectAllowed = "move"
}

// Drag start event handler
function handleDragOver(e) {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
}


function handleDrop(e) {
    e.preventDefault()
      // Get the dragged task ID
    const taskId = parseInt(e.dataTransfer.getData('text/plain'));


    let targetContainer = e.target.closest('.list-tasks')
    let newStatus = targetContainer.dataset.status

    let taskindex = tasks.findIndex(task=> task.id === taskId)
    console.log(taskindex, 'index', tasks[taskindex]);


    if(taskindex !== -1) {
        tasks[taskindex].status = newStatus
        renderAllTask();
    }
            
}

function initBoard() {
    loadTaskLocalStorage()
    renderAllTask()
    setUpDragDrop()
}


document.addEventListener('dblclick',function(e) {
    // if(e.target.className == 'description') {
    if(e.target.classList.contains('description')) {
        let taskId = parseInt(e.target.closest('.task').dataset.taskId)
        let index = tasks.findIndex(task=> task.id === taskId)
        if(index !== -1) {
            const newDescription = prompt('Enter new Description', tasks[index].description)
            tasks[index].description = newDescription
            renderAllTask()
        }
    }
    if(e.target.classList.contains('title')) {
        let taskId = parseInt(e.target.closest('.task').dataset.taskId)
        let index = tasks.findIndex(task=> task.id === taskId)
        if(index !== -1) {
            const newTitle = prompt('Enter new title', tasks[index].title)
            tasks[index].title = newTitle
            renderAllTask()
        }
    }
})

document.addEventListener('DOMContentLoaded', initBoard);
addTask.addEventListener('click',()=> addNewTask())






