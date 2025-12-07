import { useState, useEffect } from "react";

function AddTodoModal({ closeModal, addTask, editTask, updateTask }) {
  const [title, setTitle] = useState("");

  useEffect(() => {
    if (editTask) setTitle(editTask.title);
  }, [editTask]);

  const save = () => {
    if (!title.trim()) return;
    if (editTask) updateTask(editTask.id, title);
    else addTask(title);
    closeModal();
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center">

      <div className="bg-white p-6 rounded-lg w-[500px] h-[290px] shadow-xl">
        <h2 className="text-xl mb-4 text-black text-center uppercase font-bold">
          {editTask ? "Edit Note" : "New Note"}
        </h2>

        <input
          type="text"
          placeholder="Input your note.."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full border px-3 py-2 rounded-md mb-4 border-blue-600 outline-none"
        />

        <div className="flex justify-between mt-24">
          <button
            onClick={closeModal}
            className="px-4 py-2 bg-white text-blue-600 border-blue-600 border rounded-md uppercase font-medium"
          >
            Cancel
          </button>
          <button
            onClick={save}
            className="px-4 py-2 bg-blue-600 text-white rounded-md uppercase font-medium"
          >
            Apply
          </button>
        </div>
      </div>

    </div>
  );
}

export default AddTodoModal;
