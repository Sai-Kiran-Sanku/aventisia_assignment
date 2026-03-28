import { Routes, Route } from "react-router-dom";
import Header from "./components/layout/Header";
import Sidebar from "./components/layout/SideBar";
import KnowledgeBase from "./components/knowledge-base/KnowledgeBase";

function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <div className="flex">
        <Sidebar />
        <main className="flex-1">
          <Routes>
            <Route
              path="/"
              element={
                <div className="p-6">
                  <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
                  <p className="mt-2 text-slate-600">
                    Select a section from the sidebar.
                  </p>
                </div>
              }
            />
            <Route path="/knowledge-base" element={<KnowledgeBase />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}

export default App;
