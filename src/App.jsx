import { useState, useEffect } from 'react';
import "./styles/app.css";


function App(){
  const [tasks, setTasks] = useState(() => {
  const saved = localStorage.getItem("tasks");
  return saved ? JSON.parse(saved) : [];
});
  const [input, setInput] = useState("");
const [priority, setPriority] = useState("");
const[search, setSearch] = useState("");
const [filter, setFilter] = useState("all");



  function addTask() {
  if (input === "") return;

  const newTask={
    text: input,
    completed: false,
    priority: priority
  };

  setTasks([...tasks, newTask]);
  setInput("");
}

function deleteTask(index){
  const newTasks= tasks.filter((_, i) => i!== index);
  setTasks(newTasks);
  
}
function toggleComplete(index) {
  const updatedTasks = tasks.map((task, i) =>
    i === index ? { ...task, completed: !task.completed } : task
  );

  setTasks(updatedTasks);
}


useEffect(() => {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}, [tasks]);

const filteredTasks = tasks
  .filter(task =>
    task.text.toLowerCase().includes(search.toLowerCase())
  )
  .filter(task => {
    if (filter === "completed") return task.completed;
    if (filter === "pending") return !task.completed;
    return true;
  });

  

  return (
<div className="app-container">
  <h2>Smart task Manager</h2>
  <input
   placeholder="search task..."
   onChange= {(e)=>setSearch(e.target.value)}
   />
   <button onClick={() => setFilter("all")}>All</button>
<button onClick={() => setFilter("completed")}>Completed</button>
<button onClick={() => setFilter("pending")}>Pending</button>

  <input 
    type="text"
    placeholder="Enter Your task"
    value = {input}
    onChange={(e)=>setInput(e.target.value)} />
    <select onChange={(e) => setPriority(e.target.value)}>
  <option value="High">High</option>
  <option value="Medium">Medium</option>
  <option value="Low">Low</option>
</select>

    <button onClick={addTask}>Add</button>
   
      <ul>
        {filteredTasks.map((task, index) => (
          <li key={index} className={`task-item ${task.completed ? "completed" : "pending"}`}>{task.text} ({task.priority}) <button onClick={() => toggleComplete(index)}>
  {task.completed ? "completed" : "Complete"}
</button>
 <button onClick={()=>deleteTask(index)}>Delete </button></li>
        ))}
      </ul>

</div>
    );
}

export default App
