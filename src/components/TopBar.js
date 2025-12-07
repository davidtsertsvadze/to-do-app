import vector from "../img/Vector.svg"; 

function TopBar({ 
  search, 
  setSearch, 
  filter, 
  setFilter, 
  openModal 
}) {
  return (
    <div className="flex items-center gap-4 mb-6">

      {/* Search */}
      <div className="relative w-1/3 w-[500px]">

        <img
          src={vector}
          alt="search"
          className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 pointer-events-none"
        />

        <input
          type="text"
          placeholder="Search Note..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="px-3 py-2 rounded-md border w-full border-blue-600 outline-none"
        />
      </div>

      {/* Dropdown */}
      <select
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
        className="px-3 py-2 border rounded-md bg-blue-600 text-white outline-none"
      >
        <option value="all">All</option>
        <option value="completed">Completed</option>
        <option value="pending">Incomplete</option>
      </select>
    </div>
  );
}

export default TopBar;
