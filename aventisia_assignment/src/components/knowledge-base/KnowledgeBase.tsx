import { useState } from "react";
import KBGrid from "./KBGrid";
import CreateKB from "../modals/CreateKB";

const KnowledgeBase = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="flex-1 p-4">
      <div className="flex items-center justify-between gap-4">
        <h5 className="text-lg font-bold text-slate-900">Knowledge Base</h5>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 rounded-sm border border-slate-200 bg-white px-3 py-2 shadow-sm">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
              className="size-4 text-slate-400"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="m21 21-4.35-4.35m1.85-5.15a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z"
              />
            </svg>
            <input
              type="text"
              placeholder="Search..."
              className="w-64 bg-transparent text-sm text-slate-700 placeholder:text-slate-400 focus:outline-none"
            />
          </div>

          <button onClick={() => setIsModalOpen(true)} className="rounded-sm bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-700">
            + Create New
          </button>
        </div>
      </div>

      <div className="mt-6 rounded-xl border border-slate-200 bg-white">
        <KBGrid />
      </div>
      <CreateKB isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
};

export default KnowledgeBase;
