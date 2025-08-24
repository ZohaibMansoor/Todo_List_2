var todos = JSON.parse(localStorage.getItem("todos")) || []
var editIndex = null

function addTodo(){
    var inputElement = document.getElementById("todo")

    if(inputElement.value === ''){
        alert("Please write something!")
        return
    } 

    todos.push(inputElement.value)
    localStorage.setItem("todos", JSON.stringify(todos)) 
    inputElement.value = ""
    showList()
}

function showList(){
    var listItems = document.getElementById("todo-list")
    listItems.innerHTML = ""

    for(var i=0; i < todos.length ; i++){
        listItems.innerHTML += `
          <li>
            <span>${todos[i]}</span>
            <div class="actions">
              <button class="edit-btn" onclick="editTodo(${i})">✏️</button>
              <button class="delete-btn" onclick="deleteTodo(${i})">🗑</button>
            </div>
          </li>`
    }
}

function deleteTodo(index){
    todos.splice(index, 1)
    localStorage.setItem("todos", JSON.stringify(todos)) 
    showList()
}

function editTodo(index){
    var inputElement = document.getElementById("todo")
    inputElement.value = todos[index]
    editIndex = index

    document.getElementById("add-btn").style.display = "none"
    document.getElementById("update-btn").style.display = "inline"
}

function updateTodo(){
    var inputElement = document.getElementById("todo")

    if(inputElement.value === ''){
        alert("Please write something!")
        return
    }

    todos[editIndex] = inputElement.value
    localStorage.setItem("todos", JSON.stringify(todos)) 
    inputElement.value = ""
    editIndex = null

    document.getElementById("add-btn").style.display = "inline"
    document.getElementById("update-btn").style.display = "none"

    showList()
}

showList()
