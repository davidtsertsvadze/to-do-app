function TodoItem({ task, deleteTask, toggleComplete, setEditTask, openModal }) {
  return (
    <div className="border-b border-blue-600 pb-3 flex items-center justify-between">

      <div className="flex items-center gap-3  uppercase font-bold">
        <input
          type="checkbox"
          className="w-5 h-5"
          checked={task.completed}
          onChange={() => toggleComplete(task.id)}
        />

        <span className={task.completed ? "line-through text-gray-500" : ""}>
          {task.title}
        </span>
      </div>

      <div className="flex gap-3">
        <button
          onClick={() => {
            setEditTask(task);
            openModal();
          }}
          className="text-yellow-500 hover:text-yellow-600"
        >
          ✏️
        </button>

        <button
          onClick={() => deleteTask(task.id)}
          className="text-red-500 hover:text-red-700"
        >
          🗑️
        </button>
      </div>

    </div>
  );
}

export default TodoItem;
