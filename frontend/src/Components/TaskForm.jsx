export default function TaskForm({ task, handleChange, handleOnSubmit }) {
  return (
    <div>
      <form onSubmit={handleOnSubmit}>
        <input
          type="text"
          name="title"
          value={task.title}
          onChange={handleChange}
          placeholder="Title"
        />
        <br />
        <input
          type="text"
          name="description"
          value={task.description}
          onChange={handleChange}
          placeholder="Description"
        />
        <br />
        <button type="submit">Submit</button>
      </form>
    </div>
  );
}
