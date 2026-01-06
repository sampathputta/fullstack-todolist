import { useEffect, useState } from "react";
import {
  getTodos,
  addTodo,
  updateTodo,
  deleteTodo,
} from "../api/todoApi";

export default function TodoApp() {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState("");
  const [editingId, setEditingId] = useState(null);

  const loadTodos = async () => {
    const res = await getTodos();
    setTodos(res.data);
  };

  useEffect(() => {
    loadTodos();
  }, []);

  const handleAdd = async () => {
    if (!title.trim()) return;
    // Adding createdAt manually in case the backend doesn't provide it
    await addTodo({ 
      title, 
      completed: false, 
      createdAt: new Date().toISOString() 
    });
    setTitle("");
    loadTodos();
  };

  const handleUpdate = async (todo) => {
    await updateTodo(todo.id, {
      ...todo,
      title,
    });
    setEditingId(null);
    setTitle("");
    loadTodos();
  };

  const toggleComplete = async (todo) => {
    await updateTodo(todo.id, {
      ...todo,
      completed: !todo.completed,
    });
    loadTodos();
  };

  const handleDelete = async (id) => {
    await deleteTodo(id);
    loadTodos();
  };

  return (
    <div className="container">
      <div className="card">
        <h1>📝 Todo List</h1>

        <div className="input-row">
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="What needs to be done?"
            onKeyPress={(e) => e.key === 'Enter' && handleAdd()}
          />
          <button className="add-btn" onClick={handleAdd}>Add Task</button>
        </div>

        <ul>
          {todos.map((todo) => (
            <li key={todo.id} className={todo.completed ? "done" : ""}>
              {editingId === todo.id ? (
                <div className="edit-mode">
                  <input
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    autoFocus
                  />
                  <button className="save-btn" onClick={() => handleUpdate(todo)}>Save</button>
                </div>
              ) : (
                <>
                  <div className="todo-content">
                    {/* TICK MARK BEFORE */}
                    <span 
                      className="status-icon" 
                      onClick={() => toggleComplete(todo)}
                    >
                      {todo.completed ? "✅" : "⭕"}
                    </span>
                    
                    <div className="text-section">
                      <span 
                        className="todo-text" 
                        onClick={() => toggleComplete(todo)}
                      >
                        {todo.title}
                      </span>
                      {/* DATE AND TIME */}
                      <small className="timestamp">
                        Created: {new Date(todo.createdAt || Date.now()).toLocaleString([], { 
                          dateStyle: 'medium', 
                          timeStyle: 'short' 
                        })}
                      </small>
                    </div>
                  </div>

                  <div className="actions">
                    <button
                      className="edit-btn"
                      onClick={() => {
                        setEditingId(todo.id);
                        setTitle(todo.title);
                      }}
                    >
                      ✏️
                    </button>
                    {/* CROSS MARK AFTER */}
                    <button 
                      className="delete-btn" 
                      onClick={() => handleDelete(todo.id)}
                    >
                      ❌
                    </button>
                  </div>
                </>
              )}
            </li>
          ))}
        </ul>
        
        {todos.length === 0 && (
          <p style={{ textAlign: 'center', color: '#999', marginTop: '20px' }}>
            No tasks yet. Add one above!
          </p>
        )}
      </div>
    </div>
  );
}