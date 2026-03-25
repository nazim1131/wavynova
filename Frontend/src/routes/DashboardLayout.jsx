import { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "../components/dashboard/Sidebar";
import TopBar from "../components/dashboard/TopBar";
import Navbar from "../components/common/Navbar";

export default function DashboardLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex flex-col h-screen bg-[var(--color-bg)] overflow-hidden">
      {/* Shared site-wide Navbar */}
      <Navbar />

      <div className="flex flex-1 overflow-hidden pt-[60px]">
        {/* Sidebar with mobile support */}
        <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

        {/* Main content area */}
        <div className="flex flex-col flex-1 overflow-hidden w-full relative">
          <TopBar onMenuClick={() => setSidebarOpen(true)} />

          <main className="flex-1 overflow-y-auto p-6 md:p-8">
            <div className="w-full max-w-7xl mx-auto space-y-8">
              <Outlet />
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
