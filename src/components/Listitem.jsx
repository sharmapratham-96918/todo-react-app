import React from "react";

const Listitem = ({ todo , removeTodo ,editTodo }) => {
    return(
        <li className="list-group-item">
          <p>Id:{todo.id}</p>
          <h1>{todo.text}</h1>
        <span className="float-end">
          <button 
          onClick={() => editTodo(todo)}
          className="btn btn-sm btn-warning mx-1">edit</button>
          <button
           onClick={() => removeTodo( todo.id )} 
           className="btn btn-sm btn-danger">delet</button>
        </span>



      </li>
    
    )
}
export default Listitem ;