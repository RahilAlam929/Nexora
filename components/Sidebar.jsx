"use client";

import {
  Home,
  Compass,
  MessageSquare,
  Users,
  Bookmark,
  Settings,
  Bell,
  Search,
  Plus,
  LogOut,
} from "lucide-react";

export default function Sidebar() {
  const menu = [
    ["Dashboard", Home],
    ["Explore", Compass],
    ["Questions", MessageSquare],
    ["Community", Users],
    ["Saved", Bookmark],
    ["Notifications", Bell],
    ["Settings", Settings],
  ];

  return (
    <aside className="w-72 min-h-screen bg-zinc-950 border-r border-zinc-800 p-6 hidden md:flex flex-col">
      <div className="flex gap-3 items-center mb-10">
        <div className="w-12 h-12 rounded-xl bg-white text-black flex items-center justify-center font-bold text-xl">
          N
        </div>
        <div>
          <h1 className="text-2xl font-bold">Nexora</h1>
          <p className="text-xs text-zinc-500">Idea Network</p>
        </div>
      </div>

      <div className="flex items-center gap-3 bg-zinc-900 p-3 rounded-xl mb-8">
        <Search size={18} />
        <input placeholder="Search" className="bg-transparent outline-none w-full" />
      </div>

      <nav className="flex-1 space-y-2">
        {menu.map(([name, Icon]) => (
          <button
            key={name}
            className="w-full flex items-center gap-4 p-3 rounded-xl text-zinc-400 hover:bg-zinc-800 hover:text-white transition"
          >
            <Icon size={20} />
            {name}
          </button>
        ))}
      </nav>

      <button className="bg-white text-black rounded-xl p-3 flex gap-2 justify-center font-semibold">
        <Plus size={18} />
        Ask Question
      </button>

      <div className="mt-6 p-4 rounded-xl border border-zinc-800 flex gap-3">
        <div className="w-10 h-10 rounded-full bg-zinc-700" />
        <div>
          <p>Rahil</p>
          <p className="text-xs text-zinc-500">Founder</p>
        </div>
      </div>
    </aside>
  );
}
