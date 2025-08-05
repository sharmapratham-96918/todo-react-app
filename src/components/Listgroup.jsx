import React from "react";
import Listitem from "./Listitem"

const Listgroup = ({todos , removeTodo , editTodo} ) => {

  
  return(
    <>
    <ul className="list-group my-2">
        {todos.map((todo) => {
              return (
                <Listitem
                  key={todo.id}
                  todo={todo}
                  removeTodo={removeTodo}
                  editTodo={editTodo}
                />
              );
            })}
         </ul>
    </>
  )
}

export default Listgroup ;