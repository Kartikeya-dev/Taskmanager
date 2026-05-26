// src/pages/TaskManagement.jsx

import { useState, useEffect, useRef } from "react";
import Sidebar from "../components/Sidebar";
import TaskTabs from "../components/TaskTabs";
import SearchBar from "../components/SearchBar";
import TaskTable from "../components/TaskTable";
import TimerPanel from "../components/TimerPanel";
import { fetchTasks, addTask, markTaskDone } from "../services/api";

export default function TaskManagement({ user, onLogout }) {

  const [taskList, setTaskList]     = useState([]);
  const [activeTab, setActiveTab]   = useState("All");
  const [search, setSearch]         = useState("");
  const [loading, setLoading]       = useState(true);

  // Add task modal state
  const [showAddTask, setShowAddTask] = useState(false);
  const [newTaskName, setNewTaskName] = useState("");
  const [addingTask, setAddingTask]   = useState(false);

  const timerRef = useRef(null);

  // ── Load THIS user's tasks on mount ──
  useEffect(() => {
    fetchTasks()
      .then(setTaskList)
      .catch(() => setTaskList([]))
      .finally(() => setLoading(false));
  }, []);
  //Checkbox 

  const toggleTask = async (id) => {
    const task = taskList.find(t => t.id === id);
    if (!task) return;

    const nowChecked = !task.checked;

    
    setTaskList(prev =>
      prev.map(t =>
        t.id === id
          ? { ...t, checked: nowChecked, status: nowChecked ? "Done" : "Not Started" }
          : t
      )
    );

    if (nowChecked) {
      const seconds = timerRef.current?.stopAndGetSeconds() ?? 0;

      try {
        await markTaskDone(id, seconds);
      } catch {

      }
    }
  };

  // ── Add new task ──
  const handleAddTask = async () => {
    if (!newTaskName.trim()) return;
    setAddingTask(true);
    try {
      const created = await addTask(newTaskName.trim());
      // Add to top of list immediately
      setTaskList(prev => [created, ...prev]);
      setNewTaskName("");
      setShowAddTask(false);
    } catch {
      // keep modal open so user can retry
    } finally {
      setAddingTask(false);
    }
  };

  // ── Filter by tab ──
  let filteredTasks = taskList;

  if (activeTab === "Completed") {
    filteredTasks = taskList.filter(t => t.status === "Done");
  } else if (activeTab === "In progress") {
    filteredTasks = taskList.filter(t => t.status === "In progress");
  } else if (activeTab === "Not started") {
    filteredTasks = taskList.filter(t => t.status === "Not Started");
  }

  // ── Search ──
  filteredTasks = filteredTasks.filter(t =>
    t.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#F7F8FC] flex p-4 gap-4">
      <Sidebar />

      <main className="flex-1 bg-white rounded-2xl shadow-sm p-6">

        {/* Header */}
        <div className="flex justify-between items-start mb-8">
          <div>
            <h1 className="text-[48px] font-bold text-gray-900 leading-none">
              Task Management
            </h1>
            <p className="text-sm text-gray-400 mt-3">
              Last Update : 31 August 2024
            </p>
          </div>

          <div className="flex items-center gap-3">
            {/* Logged in user */}
            <span className="text-sm text-gray-500 bg-gray-100 px-3 py-2 rounded-xl">
              👤 {user?.name}
            </span>

            {/* Logout */}
            <button
              onClick={onLogout}
              className="text-sm text-red-500 border border-red-200 px-4 py-2 rounded-xl hover:bg-red-50 transition"
            >
              Logout
            </button>

            {/* Add New Task */}
            <button
              onClick={() => setShowAddTask(true)}
              className="bg-blue-600 text-white px-6 py-4 rounded-2xl shadow-md text-sm font-medium hover:bg-blue-700 transition"
            >
              + Add New Task
            </button>
          </div>
        </div>

        {/* Add Task Modal */}
        {showAddTask && (
          // Dark backdrop — click it to close
          <div
            className="fixed inset-0 bg-black/40 flex items-center justify-center z-50"
            onClick={() => setShowAddTask(false)}
          >
            <div
              className="bg-white rounded-3xl p-8 w-full max-w-md shadow-xl"
              onClick={e => e.stopPropagation()}
              // stopPropagation stops the backdrop click from closing
              // when user clicks inside the modal
            >
              <h2 className="text-xl font-bold text-gray-800 mb-6">Add New Task</h2>

              <div className="flex flex-col gap-4">
                <div>
                  <label className="text-sm text-gray-600 block mb-1">Task Name</label>
                  <input
                    type="text"
                    value={newTaskName}
                    onChange={e => setNewTaskName(e.target.value)}
                    onKeyDown={e => e.key === "Enter" && handleAddTask()}
                    placeholder="Enter task name"
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-blue-200"
                    autoFocus
                  />
                </div>

                <div className="flex gap-3 mt-2">
                  <button
                    onClick={() => { setShowAddTask(false); setNewTaskName(""); }}
                    className="flex-1 border border-gray-200 text-gray-600 rounded-2xl py-3 text-sm font-medium hover:bg-gray-50 transition"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleAddTask}
                    disabled={addingTask || !newTaskName.trim()}
                    className="flex-1 bg-blue-600 text-white rounded-2xl py-3 text-sm font-medium hover:bg-blue-700 transition disabled:opacity-50"
                  >
                    {addingTask ? "Adding..." : "Add Task"}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Loading state */}
        {loading ? (
          <p className="text-center text-gray-400 py-20">Loading tasks...</p>
        ) : (
          <>
            <TaskTabs activeTab={activeTab} setActiveTab={setActiveTab} />
            <SearchBar search={search} setSearch={setSearch} />
            <TaskTable tasks={filteredTasks} toggleTask={toggleTask} />
          </>
        )}

      </main>

      {/* Pass timerRef so TaskManagement can stop the timer on checkbox */}
      <TimerPanel tasks={taskList} timerRef={timerRef} />
    </div>
  );
}