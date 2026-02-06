// Buscando elementos com DOM

// Entrada de Tarefa 
const taskInput = document.getElementById('taskInput');
// botão de adicionar tarefa 
const addTaskBtn = document.getElementById('addTaskBtn');
// Lisa de tarefas 
const taskList = document.getElementById('taskList')

console.log(taskInput, addTaskBtn, taskList);

let tasks = [];

// Ler o valor do Input(Entrada da tarefa)
addTaskBtn.addEventListener('click', () => {
   //forma01
    const taskText = taskInput.value.trim();

if(taskText === ''){
    alert('Digite uma tarefa');
    return;
}

tasks.push(taskText);

taskInput.value = '';
renderTasks();

});


function renderTasks(){
    taskList.innerHTML = '';

   tasks.forEach((task, index) => {
        const li = document.createElement('li');
        li.textContent = task;
    });
}

function removeTask(index){
    //vai no array (lista de tarefas) e remove a tarefa 
    tasks.splice(index, 1);
    //depois mostra a lista, mas sem a tarefa que foi removida
    renderTasks();
}