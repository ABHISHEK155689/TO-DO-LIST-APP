import { useState } from "react";
import "./App.css";

function App() {
  const [todolist, setTodolist] = useState([]);
  const [inputValue, setInputValue] = useState("");

  const saveToDoList = (event) => {
    event.preventDefault();

    if (!inputValue) return;

    if (!todolist.includes(inputValue)) {
      setTodolist([...todolist, inputValue]);
      setInputValue("");
    } else {
      alert("ToDo Name Already Exists...");
    }
  };

  const deleteItem = (index) => {
    const newList = todolist.filter((_, i) => i !== index);
    setTodolist(newList);
  };

  return (
    <div className="App">
      <h1>TO DO LIST APP</h1>

      <form onSubmit={saveToDoList}>
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Enter task"
        />
        <button>Save</button>
      </form>

      <div className="outerDiv">
        <ul>
          {todolist.map((value, index) => (
            <ToDoListItems
              key={index}
              value={value}
              index={index}
              deleteItem={deleteItem}
            />
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;

// ITEM COMPONENT
function ToDoListItems({ value, index, deleteItem }) {
  return (
    <li>
      {value}
      <span onClick={() => deleteItem(index)}> ❌ </span>
    </li>
  );
}