import { useTasks } from "../store/taskContext";

export default function TaskItem({ task }) {
  const { toggleTask, deleteTask } = useTasks();

  return (
    <li className={`task-item ${task.completed ? "completed" : ""}`}>
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => toggleTask(task.id)}
      />
      <span>{task.text}</span>
      <button onClick={() => deleteTask(task.id)}>Delete</button>
    </li>
  );
}
