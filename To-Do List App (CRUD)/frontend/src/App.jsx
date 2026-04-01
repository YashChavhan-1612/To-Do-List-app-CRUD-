import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState("");

  // Fetch tasks
  const fetchTasks = async () => {
    const res = await axios.get("http://localhost:3700/api/tasks");
    setTasks(res.data);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // Add task
  const addTask = async () => {
    if (!task.trim()) return;
    await axios.post("http://localhost:3700/api/add", { text: task });
    setTask("");
    fetchTasks();
  };

  // Delete task
  const deleteTask = async (id) => {
    await axios.delete(`http://localhost:3700/api/delete/${id}`);
    fetchTasks();
  };

  // Update task
  const updateTask = async (id) => {
    if (!editText.trim()) return;
    await axios.put(`http://localhost:3700/api/update/${id}`, {
      text: editText,
    });
    setEditId(null);
    setEditText("");
    fetchTasks();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 to-purple-200 flex items-center justify-center p-4">
      
      {/* Main Card */}
      <div className="bg-white w-full max-w-md p-6 rounded-2xl shadow-xl">
        
        {/* Title */}
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-6">
          📝 To-Do App
        </h1>

        {/* Add Task */}
        <div className="flex gap-2 mb-4">
          <input
            value={task}
            onChange={(e) => setTask(e.target.value)}
            className="flex-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            placeholder="Enter your task..."
          />
          <button
            onClick={addTask}
            className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition"
          >
            Add
          </button>
        </div>

        {/* Task List */}
        <div className="max-h-80 overflow-y-auto">
          {tasks.length === 0 ? (
            <p className="text-center text-gray-500 mt-4">
              No tasks yet 🚀
            </p>
          ) : (
            <ul className="space-y-3">
              {tasks.map((t) => (
                <li
                  key={t._id}
                  className="flex justify-between items-center bg-gray-50 px-4 py-2 rounded-lg shadow-sm hover:shadow-md transition"
                >
                  {editId === t._id ? (
                    <>
                      <input
                        value={editText}
                        onChange={(e) => setEditText(e.target.value)}
                        className="flex-1 mr-2 px-2 py-1 border rounded focus:outline-none focus:ring-2 focus:ring-green-400"
                      />
                      <button
                        onClick={() => updateTask(t._id)}
                        className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded-lg"
                      >
                        Save
                      </button>
                    </>
                  ) : (
                    <>
                      <span className="text-gray-700">{t.text}</span>

                      <div className="flex gap-2">
                        {/* Edit */}
                        <button
                          onClick={() => {
                            setEditId(t._id);
                            setEditText(t.text);
                          }}
                          className="bg-yellow-400 hover:bg-yellow-500 text-white px-3 py-1 rounded-lg"
                        >
                          Edit
                        </button>

                        {/* Delete */}
                        <button
                          onClick={() => deleteTask(t._id)}
                          className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-lg"
                        >
                          Delete
                        </button>
                      </div>
                    </>
                  )}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;