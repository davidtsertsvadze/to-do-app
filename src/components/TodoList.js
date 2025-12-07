import TodoItem from "./TodoItem";

function TodoList({ tasks, search, filter, deleteTask, toggleComplete, setEditTask, openModal }) {
  const filtered = tasks
    .filter((t) => t.title.toLowerCase().includes(search.toLowerCase()))
    .filter((t) =>
      filter === "all"
        ? true
        : filter === "completed"
        ? t.completed
        : !t.completed
    );

  return (
    <div className="space-y-4 pl-24 pr-36">
      {filtered.length === 0 ? (
        <p className="text-gray-500">No tasks found...</p>
      ) : (
        filtered.map((task) => (
          <TodoItem
            key={task.id}
            task={task}
            deleteTask={deleteTask}
            toggleComplete={toggleComplete}
            setEditTask={setEditTask}
            openModal={openModal}
          />
        ))
      )}
    </div>
  );
}

export default TodoList;
