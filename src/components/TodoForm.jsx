import { useEffect, useState } from "react";

import {
  FaPlus,
  FaTasks,
  FaEdit
} from "react-icons/fa";

import "../Style/form.css";

const TodoForm = ({
  addTodo,
  editTodo,
  updateTodo
}) => {

  const [input, setInput] = useState("");

  const [error, setError] = useState("");


  useEffect(() => {

    if(editTodo){

      setInput(editTodo.text);

    }

  }, [editTodo]);


  const handleSubmit = (e) => {

    e.preventDefault();


    if(input.trim() === "") {

      setError("Task cannot be empty");

      return;

    }


    // EDIT MODE

    if(editTodo){

      updateTodo(editTodo.id, input);

    }

    // ADD MODE

    else{

      addTodo(input);

    }


    setInput("");

    setError("");

  };


  return (

    <>

      <form
        className="todo-form"
        onSubmit={handleSubmit}
      >

        <div className="input-box">

          <FaTasks className="input-icon" />

          <input
            type="text"
            placeholder="Add your task..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />

        </div>


        <button type="submit">

          {
            editTodo
              ? <FaEdit />
              : <FaPlus />
          }

        </button>

      </form>


      {
        error &&
        <p className="error-text">
          {error}
        </p>
      }

    </>

  );
};

export default TodoForm;