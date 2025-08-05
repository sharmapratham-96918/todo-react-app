import React, { useState } from "react";
import Navbar from "./components/Navbar";
import Form from "./components/Form";
import Listgroup from "./components/Listgroup";

 const App = () => {

  const [todos , setTodos] = useState([
    {id : 1, text : "code Everyday"},
    {id : 2, text : "practic Everyday"},
    {id : 3, text : "try Everyday" },
    {id : 4, text : "lern Everyday"}
    ]);

    const[edit , setEdit] =useState({
      todo: {},
      isEdit: false,
    })
    
    const removeTodo = (id) =>{
      setTodos(todos.filter(todo =>{
        if(todo.id !== id){
          return true;
        }
      }))
    }


  const addTodo = (text) =>{
    setTodos([{id : crypto.randomUUID(), text : text },...todos])
  }

  const editTodo = (oldTodo) =>{
    setEdit({
      todo: oldTodo,
      isEdit: true,
    })
  }

const updateTodo = (oldId , newText) =>{
  setTodos( 
    todos.map((item) => 
    item.id === oldId ? { id : oldId ,text : newText } : item)
  )
}

  let projectName = "Small Todo App" ;
  return(
    <>  
    <Navbar projectName={projectName} />

<div className="container p-5">
  <Form  addTodo={addTodo} updateTodo={updateTodo} edit={edit}/>
  <Listgroup  todos={todos} removeTodo={removeTodo} editTodo={editTodo}/>

</div>
    </>
  )
 }

 export default App;