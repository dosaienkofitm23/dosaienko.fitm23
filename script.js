const list = document.getElementById('todo-list')
const itemCountSpan = document.getElementById('item-count')
const uncheckedCountSpan = document.getElementById('unchecked-count')
const checkboxes = document.querySelectorAll('#todo-list input[type="checkbox"]');
console.log(checkboxes);

let todos = [
  {id: 1, text: 'Вивчити HTML', checked: true},
  {id: 2, text: 'Вивчити CSS', checked: true},
  {id: 3, text: 'Вивчити JavaScript', checked: false}
];

loadTodos();
render(todos);
updateCounter();

function saveTodos(){
  localStorage.setItem('todos', JSON.stringify(todos));
}

function loadTodos(){
  const saved = localStorage.getItem('todos')
  if (saved) {
    todos = JSON.parse(saved);
  }
}

function newTodo() {
  const text = prompt("Введіть нове завдання:");
  const todo = {
    id: todos.length + 1,
    text: text,
    checked: false
  };
  todos.push(todo);
  saveTodos();
  render(todos);
}

function renderTodo(todo){
  return `
    <li class="list-group-item">
        <input type="checkbox" class="form-check-input me-2" id="${todo.id}" ${todo.checked ? 'checked' : ''}/>
        <label for="${todo.id}"><span class="${todo.checked ? 'text-success text-decoration-line-through' : ''}">${todo.text}</span></label>
        <button class="btn btn-danger btn-sm float-end">delete</button>
      </li>
  `;
}

function render(todos){
  const list = document.getElementById('todo-list');
  const html = todos.map(renderTodo).join('');
  list.innerHTML = html;
  updateCounter();
}

function updateCounter(){
  const counter = document.getElementById('item-count');
  const uncheckedCounter = document.getElementById('unchecked-count');
  counter.textContent = todos.length;
  uncheckedCounter.textContent = todos.filter(todo=> todo.checked === false).length;
}

function deleteTodo(id){
  todos = todos.filter(element => element.id !== id);
  let index = 0;
  for(let todo of todos){
    index++;
    todo.id = index;
  }
  saveTodos();
  render(todos);
}

document.getElementById('todo-list').addEventListener('change', (event) => {
  if (event.target.matches('input[type="checkbox"]')) {
    const id = parseInt(event.target.id);
    checkTodo(id);
  }
});

document.getElementById('todo-list').addEventListener('click', (clicked)=>{
  if(clicked.target.matches('button.btn-danger')){{
    const li = clicked.target.closest('li');
    const checkbox = li.querySelector('input[type="checkbox"]');
    const id = parseInt(checkbox.id);
    deleteTodo(id);
  }}
});

function checkTodo(checkboxId){
  const todo= todos.find(element => element.id === checkboxId);
  todo.checked = !todo.checked;
  saveTodos();
  render(todos);
}

