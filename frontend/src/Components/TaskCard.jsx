export default function TaskCard({
  task,
  handleDeleteTask,
  handleChangeCompleted,
}) {
  return (
    <div>
      <h3>{task.title}</h3>
      <p>{task.description}</p>
      <button onClick={() => handleDeleteTask(task._id)}>Delete</button>
      <button onClick={() => handleChangeCompleted(task._id)}>
        {task.completed ? "Completed" : "Incompleted"}
      </button>
    </div>
  );
}
