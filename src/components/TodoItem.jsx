import {
  FaTrash,
  FaCheckCircle,
  FaEdit
} from "react-icons/fa";

import "../Style/todoitem.css";

const TodoItem = ({
  todo,
  deleteTodo,
  toggleComplete,
  setEditTodo,
}) => {

  return (

    <div
      className={
        todo.completed
          ? "todo-item completed-card"
          : "todo-item"
      }
    >

      <div
        className={
          todo.completed
            ? "todo-text completed"
            : "todo-text"
        }
      >

        {todo.text}

      </div>


      <div className="todo-actions">


        {/* COMPLETE */}

        <button
          className="complete-btn"
          onClick={() => toggleComplete(todo.id)}
        >

          <FaCheckCircle />

        </button>


        {/* EDIT */}

        <button
          className="edit-btn"
          onClick={() => setEditTodo(todo)}
        >

          <FaEdit />

        </button>


        {/* DELETE */}

        <button
          className="delete-btn"
          onClick={() => deleteTodo(todo.id)}
        >

          <FaTrash />

        </button>

      </div>

    </div>

  );
};

export default TodoItem;