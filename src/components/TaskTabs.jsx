const tabs = ["All", "Completed", "In progress", "Not started"];

export default function TaskTabs({
  activeTab,
  setActiveTab,
}) {
  return (
    <div className="flex gap-8 mb-8 border-b border-gray-200 pb-4">
      {tabs.map((tab) => (
        <button
          key={tab}
          onClick={() => setActiveTab(tab)}
          className={`relative text-sm font-medium pb-2 transition-all
            ${
              activeTab === tab
                ? "text-blue-600"
                : "text-gray-400 hover:text-gray-600"
            }`}
        >
          {tab}

          {activeTab === tab && (
            <span className="absolute left-0 bottom-0 w-full h-[2px] bg-blue-600 rounded-full"></span>
          )}
        </button>
      ))}
    </div>
  );
}