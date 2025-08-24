const todo = [];

function todoData () {
    let record = document.querySelector('.todo-list');
    let name = record.value;
todo.push(name);
console.log(todo);

record.value = '';    
}