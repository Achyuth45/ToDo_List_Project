import { useEffect, useState } from "react";

import axios from "axios";

import Header from "./components/Header";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";

import "./Style/app.css";

function App() {

  const [todos, setTodos] = useState([]);

  const [editTodo, setEditTodo] = useState(null);


  // FETCH TODOS

  useEffect(() => {

    fetchTodos();

  }, []);


  const fetchTodos = async () => {

    try {

      const response = await axios.get(
        "http://localhost:3000/todos"
      );

      setTodos(response.data);

    }

    catch(error) {

      console.log(error);

    }

  };


  // ADD TODO

  const addTodo = async (text) => {

    if(text.trim() === "") return;


    const newTodo = {

      text,
      completed: false,

    };


    try {

      const response = await axios.post(
        "http://localhost:3000/todos",
        newTodo
      );

      setTodos([...todos, response.data]);

    }

    catch(error) {

      console.log(error);

    }

  };


  // DELETE TODO

  const deleteTodo = async (id) => {

    try {

      await axios.delete(
        `http://localhost:3000/todos/${id}`
      );

      const filteredTodos = todos.filter(
        (todo) => todo.id !== id
      );

      setTodos(filteredTodos);

    }

    catch(error) {

      console.log(error);

    }

  };


  // COMPLETE TODO

  const toggleComplete = async (id) => {

    const updatedTodo = todos.find(
      (todo) => todo.id === id
    );

    const newStatus = !updatedTodo.completed;


    try {

      await axios.patch(
        `http://localhost:3000/todos/${id}`,
        {
          completed: newStatus
        }
      );


      const updatedTodos = todos.map((todo) =>

        todo.id === id
          ? { ...todo, completed: newStatus }
          : todo

      );

      setTodos(updatedTodos);

    }

    catch(error) {

      console.log(error);

    }

  };


  // EDIT TODO

  const updateTodo = async (id, updatedText) => {

    try {

      await axios.patch(
        `http://localhost:3000/todos/${id}`,
        {
          text: updatedText
        }
      );


      const updatedTodos = todos.map((todo) =>

        todo.id === id
          ? { ...todo, text: updatedText }
          : todo

      );

      setTodos(updatedTodos);

      setEditTodo(null);

    }

    catch(error) {

      console.log(error);

    }

  };


  return (

    <div className="app-container">

      <div className="todo-card">

        <Header />

        <TodoForm
          addTodo={addTodo}
          editTodo={editTodo}
          updateTodo={updateTodo}
        />

        <TodoList
          todos={todos}
          deleteTodo={deleteTodo}
          toggleComplete={toggleComplete}
          setEditTodo={setEditTodo}
        />

      </div>

    </div>

  );
}

export default App;