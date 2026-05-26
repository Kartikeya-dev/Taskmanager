import { Search, CalendarDays } from "lucide-react";

export default function SearchBar({
  search,
  setSearch,
}) {
  return (
    <div className="flex items-center justify-between mb-8">
      <div className="flex items-center gap-4">
        <button className="flex items-center gap-2 bg-gray-100 px-4 py-2 rounded-lg text-sm font-medium text-gray-700">
          <CalendarDays size={16} />
          Today
        </button>

        <div className="relative">
          <Search
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
          />

          <input
            type="text"
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            placeholder="Search Tasks"
            className="w-[330px] border border-gray-200 rounded-xl py-2.5 pl-11 pr-4 text-sm outline-none focus:ring-2 focus:ring-blue-200"
          />
        </div>
      </div>

      <h2 className="text-2xl font-semibold text-gray-800">
        Total : 32hr 45mins
      </h2>
    </div>
  );
}