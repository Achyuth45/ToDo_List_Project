import TodoItem from "./TodoItem";

import "../Style/todolist.css";

const TodoList = ({
  todos,
  deleteTodo,
  toggleComplete,
  setEditTodo,
}) => {

  return (

    <div className="todo-list">

      {
        todos.length === 0 ? (

          <div className="empty-box">

            <h1>📝</h1>

            <h3>
              No Tasks Added
            </h3>

            <p>
              Add your first task now 🚀
            </p>

          </div>

        ) : (

          todos.map((todo) => (

            <TodoItem
              key={todo.id}
              todo={todo}
              deleteTodo={deleteTodo}
              toggleComplete={toggleComplete}
              setEditTodo={setEditTodo}
            />

          ))

        )
      }

    </div>

  );
};

export default TodoList;