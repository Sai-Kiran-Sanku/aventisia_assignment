import { NavLink } from "react-router-dom";
import {
  Bars3BottomLeftIcon,
  BookOpenIcon,
  BoltIcon,
  BuildingOffice2Icon,
  ClipboardDocumentListIcon,
  CloudArrowUpIcon,
  ComputerDesktopIcon,
  CpuChipIcon,
  FolderIcon,
  KeyIcon,
  LockClosedIcon,
  PlayIcon,
  PuzzlePieceIcon,
  UserGroupIcon,
} from "@heroicons/react/24/outline";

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

const itemIcons = {
  Agents: UserGroupIcon,
  "AI Models": CpuChipIcon,
  Library: FolderIcon,
  Published: CloudArrowUpIcon,
  Machines: ComputerDesktopIcon,
  Queues: Bars3BottomLeftIcon,
  Triggers: BoltIcon,
  Jobs: PlayIcon,
  Executions: ClipboardDocumentListIcon,
  Vault: LockClosedIcon,
  "Knowledge Base": BookOpenIcon,
  "Key Store": KeyIcon,
  Tenant: BuildingOffice2Icon,
  Integrations: PuzzlePieceIcon,
} as const;

const Sidebar = () => {
  return (
    <aside className="flex h-full w-72 shrink-0 flex-col border-r border-gray-200 bg-white">
      <nav className="flex-1 space-y-8 overflow-y-auto px-4 py-6">
        {sidebarData.map((section) => (
          <div key={section.group}>
            <p className="px-3 text-xs font-semibold uppercase tracking-[0.2em] text-gray-500">
              {section.group}
            </p>
            <ul className="mt-3 space-y-1 pl-4">
              {section.items.map((item) => (
                <li key={item}>
                  {(() => {
                    const Icon = itemIcons[item as keyof typeof itemIcons];

                    return (
                  <NavLink
                    to={getItemPath(item)}
                    className={({ isActive }) =>
                      `flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                        isActive
                          ? "bg-[#EFEEFF] text-[#4F46E5]"
                          : "text-gray-500 hover:bg-[#EFEEFF] hover:text-[#4F46E5]"
                      }`
                    }
                  >
                    <Icon className="size-5 shrink-0" />
                    <span>{item}</span>
                  </NavLink>
                    );
                  })()}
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
