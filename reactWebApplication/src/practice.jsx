import { useReducer, useRef, useState } from "react";
import "./App.css";

// Reducer function
function taskReducer(state, action) {
  switch (action.type) {
    case "ADD":
      return [
        ...state,
        {
          id: Date.now(),
          text: action.payload,
          isDone: false,
          isEditing: false,
        },
      ];
    case "TOGGLE_DONE":
      return state.map((task) =>
        task.id === action.payload
          ? { ...task, isDone: !task.isDone }
          : task
      );
    case "DELETE":
      return state.filter((task) => task.id !== action.payload);
    case "TOGGLE_EDIT":
      return state.map((task) =>
        task.id === action.payload
          ? { ...task, isEditing: !task.isEditing }
          : task
      );
    case "UPDATE":
      return state.map((task) =>
        task.id === action.payload.id
          ? { ...task, text: action.payload.text, isEditing: false }
          : task
      );
    default:
      return state;
  }
}

function App() {
  const [task, setTask] = useState("");
  const [taskList, dispatch] = useReducer(taskReducer, []);
  const inputRef = useRef(null);

  const addTheTask = () => {
    if (!task.trim()) return;
    dispatch({ type: "ADD", payload: task.trim() });
    setTask("");
    inputRef.current?.focus();
  };

  const handleEdit = (task) => {
    dispatch({ type: "TOGGLE_EDIT", payload: task.id });
  };

  const handleUpdate = (id, newText) => {
    if (!newText.trim()) return;
    dispatch({ type: "UPDATE", payload: { id, text: newText.trim() } });
  };

  return (
    <div className="app-container">
      <h1>To-Do List</h1>
      <div className="input-section">
        <input
          ref={inputRef}
          type="text"
          value={task}
          onChange={(e) => setTask(e.target.value)}
          placeholder="Add the task..."
        />
        <button onClick={addTheTask}>ADD</button>
      </div>

      <div className="task-container">
        {taskList.length === 0 ? (
          <p>No tasks yet.</p>
        ) : (
          <ul>
            {taskList.map((t) => (
              <li key={t.id} className="task-item">
                <input
                  type="checkbox"
                  checked={t.isDone}
                  onChange={() => dispatch({ type: "TOGGLE_DONE", payload: t.id })}
                />

                {t.isEditing ? (
                  <input
                    type="text"
                    defaultValue={t.text}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        handleUpdate(t.id, e.target.value);
                      }
                    }}
                  />
                ) : (
                  <span
                    style={{
                      textDecoration: t.isDone ? "line-through" : "none",
                      marginLeft: "8px",
                    }}
                  >
                    {t.text}
                  </span>
                )}

                <button
                  onClick={() =>
                    t.isEditing
                      ? handleUpdate(t.id, inputRef.current?.value || t.text)
                      : handleEdit(t)
                  }
                  className="edit-btn"
                >
                  {t.isEditing ? "Save" : "Edit"}
                </button>

                <button
                  onClick={() => dispatch({ type: "DELETE", payload: t.id })}
                  disabled={!t.isDone}
                  className="delete-btn"
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default App;