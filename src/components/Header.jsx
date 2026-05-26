export default function Header() {
  return (
    <div className="flex justify-between items-start mb-8">
      
      {/* Left */}
      <div>
        <h1 className="text-[48px] font-bold text-gray-900 leading-none">
          Task Management
        </h1>

        <p className="text-sm text-gray-400 mt-3">
          Last Update : 31 August 2024
        </p>
      </div>

      {/* Right */}
      <button className="bg-blue-600 text-white px-6 py-4 rounded-2xl shadow-md text-sm font-medium hover:bg-blue-700 transition">
        + Add New Task
      </button>
    </div>
  );
}