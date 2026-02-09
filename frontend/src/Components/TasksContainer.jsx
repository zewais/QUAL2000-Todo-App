import TaskCard from "./TaskCard";

export default function TasksContainer({
  tasks,
  handleDeleteTask,
  handleChangeCompleted,
}) {
  return (
    <div>
      {tasks.map((task) => (
        <TaskCard
          key={task._id}
          task={task}
          handleDeleteTask={handleDeleteTask}
          handleChangeCompleted={handleChangeCompleted}
        />
      ))}
    </div>
  );
}
