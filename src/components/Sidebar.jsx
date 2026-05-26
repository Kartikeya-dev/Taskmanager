import {
  LayoutDashboard,
  FolderKanban,
  ListTodo,
  Calendar,
  Clock3,
  PieChart,
  Settings,
} from "lucide-react";

const menu = [
  { name: "Dashboard", icon: LayoutDashboard },
  { name: "Projects", icon: FolderKanban },
  { name: "My Tasks", icon: ListTodo },
  { name: "Calendar", icon: Calendar },
  { name: "Time Manage", icon: Clock3 },
  { name: "Time Manage", icon: PieChart },
  { name: "Settings", icon: Settings },
];

export default function Sidebar() {
  return (
    <aside className="w-[240px] bg-white rounded-3xl shadow-sm px-6 py-8">
      <div className="mb-14">
        <h1 className="text-blue-600 font-bold text-[26px]">SUPPORTIT</h1>
        <p className="text-[10px] text-gray-400 tracking-[2px] uppercase">
          IT Services & Solutions
        </p>
      </div>

      <div className="space-y-3">
        {menu.map((item) => {
          const Icon = item.icon;
          const active = item.name === "My Tasks";

          return (
            <div
              key={item.name}
              className={`flex items-center gap-4 px-4 py-4 rounded-2xl cursor-pointer transition
              ${
                active
                  ? "bg-blue-50 text-blue-600 font-semibold border-l-4 border-blue-500"
                  : "text-gray-500 hover:bg-gray-50"
              }`}
            >
              <Icon size={20} />
              <span className="text-[15px]">{item.name}</span>
            </div>
          );
        })}
      </div>
    </aside>
  );
}