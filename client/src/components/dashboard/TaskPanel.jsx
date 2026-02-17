import { useEffect, useState } from "react";
import API from "../../services/api";

const TaskPanel = () => {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    const fetchTasks = async () => {
      const res = await API.get("/tasks");
      setTasks(res.data);
    };
    fetchTasks();
  }, []);

  return (
    <div className="card-box">
      <h5>Your Tasks</h5>

      {tasks.map(task => (
        <div key={task.id} style={{ marginBottom: "10px" }}>
          <strong>{task.title}</strong>
          <div>{task.status}</div>
        </div>
      ))}
    </div>
  );
};

export default TaskPanel;
