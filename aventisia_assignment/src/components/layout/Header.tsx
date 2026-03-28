const Header = () => {
  return (
    <div className="relative flex min-h-8 w-full items-center justify-start gap-4 rounded-sm bg-indigo-950 p-4 text-white">
      <div className="text-lg font-bold">Aventisia</div>

      <div className="relative">
        <select className="block w-full appearance-none rounded-full bg-indigo-500 px-6 py-1 text-sm text-gray-900 focus:border-blue-500 focus:ring-blue-500">
          <option>Workspace 1</option>
          <option>Workspace 2</option>
          <option>Workspace 3</option>
          <option>Workspace 4</option>
        </select>
        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>

      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        <div className="flex w-72 items-center gap-3 rounded-xl border border-indigo-300 bg-indigo-300/80 px-4 py-2 text-sm text-indigo-100 shadow-sm">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="size-4 text-indigo-300">
            <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-4.35-4.35m1.85-5.15a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z" />
          </svg>
          <input
            type="text"
            placeholder="Search..."
            className="flex-1 bg-transparent text-white placeholder:text-indigo-300 focus:outline-none"
          />
          <span className=" px-2 py-0.5 text-xs font-medium text-indigo-200">
            ⌘K
          </span>
        </div>
      </div>

      <div className="ml-auto flex items-center gap-3">
        <div className="relative">
          <button className="text-gray-300 transition hover:text-white focus:outline-none">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="size-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M14.857 17.082a23.848 23.848 0 0 0 5.454-1.31A8.967 8.967 0 0 1 18 9.75V9A6 6 0 0 0 6 9v.75a8.967 8.967 0 0 1-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 0 1-5.714 0m5.714 0a3 3 0 1 1-5.714 0" />
            </svg>
          </button>
        </div>

        <div className="flex size-7 items-center justify-center rounded-full bg-indigo-500 text-sm font-semibold text-white">
          GK
        </div>
      </div>
    </div>
  );
};

export default Header;
