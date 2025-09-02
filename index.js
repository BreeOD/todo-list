const todoinput = document.getElementById('taskInput');
const addbutton = document.getElementById('add-btn');
const todolist = document.getElementById('todo-list');
addbutton.addEventListener('click', function() {
    const task = todoinput.value;
    if (task) {
        const listItem = document.createElement('li');
        listItem.textContent = task;
        const deleteButton = document.createElement('button');
        deleteButton.textContent = 'Delete';
        deleteButton.addEventListener('click', function() {
            todolist.removeChild(listItem);
        });
        listItem.appendChild(deleteButton);
        todolist.appendChild(listItem);
        todoinput.value = '';
        todoinput.focus();
    }
});
