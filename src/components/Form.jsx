import React, { useEffect } from "react";
import { useState } from "react";

const Form = ({ addTodo , edit , updateTodo}) => {
  
  const [text, setText] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault()
    if (edit.isEdit) {
      updateTodo(edit.todo.id , text)
    } else {
      addTodo(text)
    }
    setText("")
  }
  useEffect(()=>{
    setText(edit.todo.text)
  },[edit])

  return (
    <form onSubmit={(e) => handleSubmit(e)}
      className="form-control rounded-0">
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        required
        className="p-3 w-100" type="" placeholder="Enter something" />
      <button className="btn btn-success w-100 my-2">Save Todo</button>

    </form>

  )
}
export default Form;