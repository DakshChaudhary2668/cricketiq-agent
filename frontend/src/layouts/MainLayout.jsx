/**
 * ──────────────────────────────────────────────
 * Main Layout — App Shell
 * ──────────────────────────────────────────────
 * Wraps all pages with sidebar + content area.
 */

import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';

export default function MainLayout() {
  return (
    <div className="flex min-h-screen w-full">
      <Sidebar />
      <main className="flex-1 min-h-screen overflow-y-auto lg:pl-0 pl-0">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
