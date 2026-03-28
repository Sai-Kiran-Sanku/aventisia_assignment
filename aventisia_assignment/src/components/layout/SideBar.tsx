import { NavLink } from "react-router-dom";

type SidebarSection = {
  group: string;
  items: string[];
};

const sidebarData: SidebarSection[] = [
  {
    group: "MY PROJECTS",
    items: ["Agents", "AI Models", "Library"]
  },
  {
    group: "ORCHESTRATOR",
    items: ["Published", "Machines", "Queues", "Triggers", "Jobs", "Executions", "Vault", "Knowledge Base", "Key Store"]
  },
  {
    group: "ADMIN",
    items: ["Tenant", "Integrations"]
  }
];

const getItemPath = (item: string) => {
  if (item === "Knowledge Base") {
    return "/knowledge-base";
  }

  return `/${item.toLowerCase().replace(/\s+/g, "-")}`;
};

const Sidebar = () => {
  return (
    <aside className="flex h-full w-72 shrink-0 flex-col border-r border-slate-200 bg-white">
      <nav className="flex-1 space-y-8 overflow-y-auto px-4 py-6">
        {sidebarData.map((section) => (
          <div key={section.group}>
            <p className="px-3 text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
              {section.group}
            </p>
            <ul className="mt-3 space-y-1">
              {section.items.map((item) => (
                <li key={item}>
                  <NavLink
                    to={getItemPath(item)}
                    className={({ isActive }) =>
                      `flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                        isActive
                          ? "bg-indigo-50 text-indigo-700"
                          : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                      }`
                    }
                  >
                    <span>{item}</span>
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;
