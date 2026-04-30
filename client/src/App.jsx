import { useState, useEffect } from "react";
import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api"
});

function App() {
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const [title,setTitle] = useState("");
  const [tasks,setTasks] = useState([]);

  const token = localStorage.getItem("token");

  // LOGIN
  const login = async ()=>{
    const res = await API.post("/auth/login",{email,password});
    localStorage.setItem("token",res.data.token);
    window.location.reload();
  };

  // ADD TASK
  const addTask = async ()=>{
    await API.post("/tasks",{title},{
      headers:{Authorization: token}
    });
    fetchTasks();
  };

  // GET TASKS
  const fetchTasks = async ()=>{
    const res = await API.get("/tasks",{
      headers:{Authorization: token}
    });
    setTasks(res.data);
  };

  useEffect(()=>{
    if(token) fetchTasks();
  },[]);

  return (
    <div style={{padding:"20px"}}>
      <h1>Team Task Manager</h1>

      {/* LOGIN */}
      {!token && (
        <>
          <input placeholder="email" onChange={(e)=>setEmail(e.target.value)} />
          <br/>
          <input placeholder="password" onChange={(e)=>setPassword(e.target.value)} />
          <br/>
          <button onClick={login}>Login</button>
        </>
      )}

      {/* TASKS */}
      {token && (
        <>
          <input placeholder="task" onChange={(e)=>setTitle(e.target.value)} />
          <button onClick={addTask}>Add Task</button>

          <h3>Your Tasks:</h3>
          {tasks.map((t)=>(
            <p key={t._id}>{t.title}</p>
          ))}
        </>
      )}
    </div>
  );
}

export default App;