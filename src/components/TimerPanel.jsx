import { CalendarDays, Play, Pause, Pencil } from "lucide-react";
import { useState, useEffect, useRef, useImperativeHandle } from "react";
import { saveTimeEntry, fetchTimeEntries } from "../services/api";

function formatDuration(totalSeconds) {
  const h = Math.floor(totalSeconds / 3600);
  const m = Math.floor((totalSeconds % 3600) / 60);
  const s = totalSeconds % 60;
  if (h > 0) return `${h}h ${m}m ${s}s`;
  if (m > 0) return `${m}m ${s}s`;
  return `${s}s`;
}


export default function TimerPanel({ tasks = [], timerRef }) {

  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const startedAtRef = useRef(null);

  const [selectedTaskId, setSelectedTaskId] = useState("");
  const [selectedSubTaskId, setSelectedSubTaskId] = useState("");
  const [subtasks, setSubtasks] = useState([]);

  const [updates, setUpdates] = useState([]);
  const [loadingEntries, setLoadingEntries] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState(null);

  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime]     = useState("");

  const today = new Date().toLocaleDateString("en-GB");

  const selectedTask = tasks.find(t => String(t.id) === String(selectedTaskId));


  useImperativeHandle(timerRef, () => ({
    stopAndGetSeconds: () => {
      const current = seconds;
      // Stop timer
      setIsRunning(false);
      setEndTime(new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" }));
      return current;
    }
  }));

  // ── Timer tick ──
  useEffect(() => {
    if (!isRunning) return;
    const interval = setInterval(() => setSeconds(p => p + 1), 1000);
    return () => clearInterval(interval);
  }, [isRunning]);


  useEffect(() => {
    if (!selectedTaskId) {
      setSubtasks([]);
      setSelectedSubTaskId("");
      return;
    }

    if (selectedTask?.subTasks?.length) {
      setSubtasks(selectedTask.subTasks);
      return;
    }
    
    setSubtasks([]);
    setSelectedSubTaskId("");
  }, [selectedTaskId]);


  useEffect(() => {
    if (!selectedTaskId) { setUpdates([]); return; }
    let cancelled = false;
    setLoadingEntries(true);
    fetchTimeEntries({ taskId: selectedTaskId, subTaskId: selectedSubTaskId || undefined })
      .then(entries => { if (!cancelled) setUpdates(entries); })
      .catch(() => { if (!cancelled) setUpdates([]); })
      .finally(() => { if (!cancelled) setLoadingEntries(false); });
    return () => { cancelled = true; };
  }, [selectedTaskId, selectedSubTaskId]);

  // ── Reset timer when selection changes ──
  useEffect(() => {
    setSeconds(0);
    setIsRunning(false);
    setStartTime("");
    setEndTime("");
    startedAtRef.current = null;
    setSaveError(null);
  }, [selectedTaskId, selectedSubTaskId]);

  const hours   = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs    = seconds % 60;

  // ── Start / Pause ──
  const toggleTimer = () => {
    if (!isRunning && startedAtRef.current === null) {
      startedAtRef.current = new Date().toISOString();
      setStartTime(new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" }));
    }
    if (isRunning) {
      setEndTime(new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" }));
    }
    setIsRunning(prev => !prev);
  };

  // ── Save Timings ──
  const saveTiming = async () => {
    if (seconds === 0 || !selectedTaskId) return;

    const stoppedAt = new Date().toISOString();
    setSaving(true);
    setSaveError(null);
    setIsRunning(false);

    try {
      const saved = await saveTimeEntry({
        taskId: selectedTaskId,
        subTaskId: selectedSubTaskId || null,
        durationSeconds: seconds,
        startedAt: startedAtRef.current ?? stoppedAt,
        stoppedAt,
      });
      setUpdates(prev => [saved, ...prev]);
      setSeconds(0);
      setStartTime("");
      setEndTime("");
      startedAtRef.current = null;
    } catch {
      setSaveError("Failed to save. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <section className="w-[340px] bg-white rounded-3xl shadow-sm p-6">

      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-xl font-semibold">Task Login</h2>
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <CalendarDays size={16} />
          {today}
        </div>
      </div>

      {/* Labels */}
      <div className="grid grid-cols-2 gap-4 mb-2 text-xs text-gray-400 font-medium">
        <p>Task</p>
        <p>Sub task</p>
      </div>

      {/* Dropdowns */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <select
          value={selectedTaskId}
          onChange={e => { setSelectedTaskId(e.target.value); setSelectedSubTaskId(""); }}
          className="border border-gray-200 rounded-xl p-3 text-sm text-gray-600"
        >
          <option value="">Task name</option>
          {tasks.map(task => (
            <option key={task.id} value={task.id}>{task.name}</option>
          ))}
        </select>

        <select
          value={selectedSubTaskId}
          onChange={e => setSelectedSubTaskId(e.target.value)}
          disabled={!subtasks.length}
          className="border border-gray-200 rounded-xl p-3 text-sm text-gray-600 disabled:opacity-50"
        >
          <option value="">Sub Task name</option>
          {subtasks.map(sub => (
            <option key={sub.id} value={sub.id}>{sub.name}</option>
          ))}
        </select>
      </div>

      {/* Timer */}
      <div className="text-center mb-8">
        <h1 className="text-6xl font-bold text-gray-900">
          {hours}h {minutes}m {secs}s
        </h1>
        <p className="text-sm text-gray-400 mt-3">Total time today</p>
      </div>

      {/* Time labels */}
      <div className="grid grid-cols-2 gap-4 mb-2 text-xs text-gray-400 font-medium">
        <p>Start Time</p>
        <p>End Time</p>
      </div>

      {/* Time inputs */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <input
          type="time"
          value={startTime}
          onChange={e => setStartTime(e.target.value)}
          className="border border-gray-200 rounded-xl p-3 text-sm"
        />
        <input
          type="time"
          value={endTime}
          onChange={e => setEndTime(e.target.value)}
          className="border border-gray-200 rounded-xl p-3 text-sm"
        />
      </div>

      {/* Buttons */}
      <div className="flex gap-3 mb-4">
        <button
          onClick={toggleTimer}
          disabled={!selectedTaskId}
          className="flex-1 flex items-center justify-center gap-2 bg-gray-200 py-3 rounded-xl text-sm font-medium hover:bg-gray-300 transition disabled:opacity-40 disabled:cursor-not-allowed"
        >
          {isRunning ? <Pause size={16} /> : <Play size={16} />}
          {isRunning ? "Pause" : "Start Working"}
        </button>

        <button
          onClick={saveTiming}
          disabled={saving || seconds === 0 || !selectedTaskId}
          className="flex-1 bg-blue-600 text-white py-3 rounded-xl text-sm font-medium hover:bg-blue-700 transition disabled:opacity-40 disabled:cursor-not-allowed"
        >
          {saving ? "Saving..." : "Save Timings"}
        </button>
      </div>

      {saveError && (
        <p className="text-xs text-red-500 mb-4 text-center">{saveError}</p>
      )}

      {/* Last updated */}
      <h3 className="text-sm font-semibold text-gray-500 mb-4">Last updated</h3>

      <div className="space-y-3 max-h-[220px] overflow-y-auto">
        {loadingEntries ? (
          <p className="text-xs text-gray-400 text-center py-2">Loading...</p>
        ) : updates.length === 0 ? (
          <p className="text-xs text-gray-400 text-center py-2">
            {selectedTaskId ? "No saved sessions yet." : "Select a task to see history."}
          </p>
        ) : (
          updates.map(item => (
            <div
              key={item.id}
              className="flex justify-between items-center bg-gray-50 px-4 py-3 rounded-xl"
            >
              <span className="text-sm truncate mr-2">
                {item.taskName ?? selectedTask?.name ?? "Task"}
              </span>
              <div className="flex items-center gap-3 flex-shrink-0">
                <span className="text-xs text-gray-500">
                  {formatDuration(item.durationSeconds)}
                </span>
                <Pencil size={14} className="text-gray-400" />
              </div>
            </div>
          ))
        )}
      </div>

    </section>
  );
}