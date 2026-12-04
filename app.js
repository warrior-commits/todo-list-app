 const Addbtn = document.getElementById("Addbtn")
        const inputTag = document.getElementById("inputTag")
        const todolistUL = document.getElementById("todolist")
        const remainingCount=document.getElementById("remaining-count")
        const clearCompletedBtn=document.getElementById("clearCompletedBtn")
        let todos = []
        let currentfilter="all"
        let todoText
        let todosString = localStorage.getItem("todos")
        if (todosString) {
            todos = JSON.parse(todosString)
        }


           
             const populateTodos = () => {
            let string=""
            const visibleTodos=todos.filter(todo=>
                currentfilter==="active"? !todo.iscompleted:
                currentfilter==="completed" ? todo.iscompleted:true
            )
            for (const todo of visibleTodos) {
                string += `<li id="${todo.id}" class="todo-item ${todo.iscompleted ? "completed" : ""} ">
                <input class="todo-checkbox" type="checkbox" ${todo.iscompleted ? "checked" : ""}>
                <span class="todo-text">${todo.title}</span>
                <button class="delete-btn">×</button>
            </li>`
            }
            todolistUL.innerHTML = string

            const todoCheckbox = document.querySelectorAll(".todo-checkbox")
            todoCheckbox.forEach((element) => {
                element.addEventListener("click", (e) => {
                    if (e.target.checked) {
                        element.parentNode.classList.add("completed")
                        todos = todos.map(todo => {
                            if (todo.id == e.target.parentNode.id) {
                                return { ...todo, iscompleted: true }
                            }
                            else {
                                return todo
                            }
                        })
                        remainingCount.innerHTML=todos.filter((item)=>{return item.iscompleted!=true}).length
                        localStorage.setItem("todos", JSON.stringify(todos))
                    }
                    else {
                        element.parentNode.classList.remove("completed")
                        todos = todos.map(todo => {
                            if (todo.id == e.target.parentNode.id) {
                                return { ...todo, iscompleted: false }
                            }
                            else {
                                return todo
                            }
                        })
                        remainingCount.innerHTML=todos.filter((item)=> {return item.iscompleted != true}).length
                        localStorage.setItem("todos", JSON.stringify(todos))
                    }
                })
            })



          




           clearCompletedBtn.addEventListener("click",()=>{
            todos=todos.filter(todo=>todo.iscompleted==false)
            populateTodos()
            localStorage.setItem("todos",JSON.stringify(todos))
           })

            const deleteBtn = document.querySelectorAll(".delete-btn")
            deleteBtn.forEach((element) => {
                element.addEventListener("click", (e) => {
                    const confirmation = confirm("do you really wanna delete this todo??")
                    if (confirmation) {
                        todos = todos.filter(todo => {
                            return (todo.id) != (e.target.parentNode.id)
                        })
                        // remainingCount.innerHTML = todos.filter((item) => { return item.iscompleted != true }).length
                        remainingCount.innerHTML=todos.filter((item)=>{return item.iscompleted!=true}).length
                        localStorage.setItem("todos", JSON.stringify(todos))
                        populateTodos()
                    }

                })
            }) 


            remainingCount.innerHTML=todos.filter((item)=>{return item.iscompleted!=true}).length
        
        }

        Addbtn.addEventListener("click", () => {
            todoText = inputTag.value
            if (todoText.trim().length < 4) {
                alert("you cant add a todo that small")
                return
            }
            inputTag.value = ""
            let todo = {
                id: Date.now(),
                title: todoText,
                iscompleted: false
            }
            todos.push(todo)
            remainingCount.innerHTML=todos.filter((item)=>{return item.iscompleted!=true}).length
            localStorage.setItem("todos", JSON.stringify(todos))
            populateTodos()
        })

  let filterbtn=document.querySelectorAll(".filter-container button")
  filterbtn.forEach(btn=>{
    btn.addEventListener("click",()=>{
        currentfilter=btn.textContent.trim().toLowerCase()
        filterbtn.forEach(b=>b.classList.remove("choosen"))
        btn.classList.add("choosen")
        populateTodos()
    })
  })

//   const textspans=document.querySelectorAll(".todo-text")
//  textspans.forEach(span=>{
//     span.addEventListener("dblclick",()=>{
//        const input=document.createElement("input")
//         input.value=span.textContent
//         span.replaceWith(input)
//         input.focus()
//     })
//  })

         populateTodos()

       
        

    
      

