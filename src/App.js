import { useState } from "react";
import TopBar from "./components/TopBar";
import TodoList from "./components/TodoList";
import AddTodoModal from "./components/AddTodoModal";

function App() {
  const [tasks, setTasks] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [editTask, setEditTask] = useState(null);

  const addTask = (title) => {
    setTasks([...tasks, { id: Date.now(), title, completed: false }]);
  };

  const updateTask = (id, newTitle) => {
    setTasks(tasks.map((t) => (t.id === id ? { ...t, title: newTitle } : t)));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  const toggleComplete = (id) => {
    setTasks(
      tasks.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t
      )
    );
  };

  return (
      <div className="min-h-screen bg-white p-6 flex justify-center">
        <div className="w-[750px] relative pb-36">
          <h1 className="text-4xl uppercase font-medium pb-4 text-center">todo list</h1>
          <TopBar
            search={search}
            setSearch={setSearch}
            filter={filter}
            setFilter={setFilter}
            openModal={() => setIsModalOpen(true)}
          />

          <TodoList
            tasks={tasks}
            search={search}
            filter={filter}
            deleteTask={deleteTask}
            toggleComplete={toggleComplete}
            setEditTask={setEditTask}
            openModal={() => setIsModalOpen(true)}
          />

          {isModalOpen && (
            <AddTodoModal
              closeModal={() => {
                setIsModalOpen(false);
                setEditTask(null);
              }}
              addTask={addTask}
              editTask={editTask}
              updateTask={updateTask}
            />
          )}

          {/* ADD button */}
          <button
            onClick={() => setIsModalOpen(true)}
            className="
              absolute bottom-16 right-0 -translate-x-1/2 
              bg-blue-600 text-white px-4 py-2 rounded-full text-2xl
            "
          >
            +
          </button>

          {isModalOpen && (
            <AddTodoModal
              closeModal={() => {
                setIsModalOpen(false);
                setEditTask(null);
              }}
              addTask={addTask}
              editTask={editTask}
              updateTask={updateTask}
            />
          )}
       </div>
      </div>
  );
}

export default App;
