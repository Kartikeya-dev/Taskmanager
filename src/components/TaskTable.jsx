import StatusBadge from "./StatusBadge";

export default function TaskTable({
  tasks,
  toggleTask,
}) {
  return (
    <div className="border border-gray-200 rounded-3xl overflow-hidden mt-2">
      
      {/* Header */}
      <div className="grid grid-cols-5 px-8 py-5 text-sm font-semibold text-gray-500 border-b bg-white">
        <p>Sub Tasks</p>
        <p>Start Time</p>
        <p>End Time</p>
        <p>Total</p>
        <p>Status</p>
      </div>

      {/* Rows */}
      {tasks.map((task) => (
        <div
          key={task.id}
          className="grid grid-cols-5 px-8 py-6 items-center border-b border-gray-100 hover:bg-gray-50 transition"
        >
          {/* Checkbox + Name */}
          <div className="flex items-center gap-4">
            <input
              type="checkbox"
              checked={task.checked}
              onChange={() => toggleTask(task.id)}
              className="w-4 h-4 accent-blue-600 cursor-pointer"
            />

            <span
              className={`font-medium ${
                task.checked
                  ? "text-gray-400 line-through"
                  : "text-gray-700"
              }`}
            >
              {task.name}
            </span>
          </div>

          <p className="text-gray-500">{task.start}</p>
          <p className="text-gray-500">{task.end}</p>
          <p className="text-gray-700 font-medium">
            {task.total}
          </p>

          <StatusBadge status={task.status} />
        </div>
      ))}
    </div>
  );
}