import { useState } from "react";
import axios from "axios";
import styles from "./App.module.css";
import { useEffect } from "react";

function App() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState("");
  const [editingID, setEditingID] = useState(null);
  async function fetchTodos() {
    try {
      const res = await axios.get("http://localhost:3000/todo/allTodo");
      console.log(res.data);
      setTodos(res.data);
    } catch (err) {
      console.error(err.message);
    }
  }

  useEffect(() => {
    fetchTodos();
  }, []);

  const addTodo = async () => {
    if (!input.trim()) return;
    try {
      if (editingID !== null) {
        const res = await axios.put(
          `http://localhost:3000/todo/update/${editingID}`,
          {
            todo: input,
          }
        );
        fetchTodos();
        setEditingID(null);
      } else {
        const res = await axios.post("http://localhost:3000/todo/create", {
          todo: input,
        });
        fetchTodos();
      }
    } catch (err) {
      console.error(err.message);
    }
    setInput("");
  };

  const deleteTodo = async (id) => {
    try {
      const res = await axios.delete(`http://localhost:3000/todo/delete/${id}`);
      const updated = todos.filter((todo) => todo._id !== id);
      setTodos(updated);
    } catch (err) {
      console.error(err.message);
    }
  };

  const editTodo = async (index, id) => {
    setInput(todos[index].todo);
    setEditingID(id);
  };

  const deleteAll = async () => {
    try {
      const res = await axios.delete(`http://localhost:3000/todo/deleteAll`);
      console.log(res.data);
      setTodos([]);
    } catch (err) {
      console.error(err.message);
    }
  };

  return (
    <div className={styles.container}>
      <h1 className={styles.heading}>📝 My To-Do List</h1>

      <div className={styles.inputSection}>
        <input
          type="text"
          value={input}
          placeholder="Enter your task..."
          onChange={(e) => setInput(e.target.value)}
          className={styles.input}
          onKeyDown={(e) => {
            if (e.key == "Enter") addTodo();
          }}
        />
        <button onClick={addTodo} className={styles.addBtn}>
          {editingID !== null ? (
            <i className="fa-solid fa-rotate-right"></i>
          ) : (
            <i className="fa-solid fa-plus"></i>
          )}
        </button>
        <button onClick={deleteAll} className={styles.clearAllBtn}>
          <i className="fa-solid fa-trash"></i>
        </button>
      </div>

      <ul className={styles.todoList}>
        {todos.map((todo, index) => (
          <li key={index} className={styles.todoItem}>
            <span>{todo.todo}</span>
            <div className={styles.actions}>
              <button
                onClick={() => editTodo(index, todo._id)}
                className={styles.editBtn}
              >
                <i className="fa-solid fa-pen"></i>
              </button>
              <button
                onClick={() => deleteTodo(todo._id)}
                className={styles.deleteBtn}
              >
                <i className="fa-solid fa-trash"></i>
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
