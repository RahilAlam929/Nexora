"use client";

import { Bell, MessageCircle } from "lucide-react";

export default function Navbar() {
  return (
    <header className="h-20 border-b border-zinc-800 flex items-center justify-between px-8">
      <div>
        <h2 className="text-xl font-semibold">Dashboard</h2>
        <p className="text-sm text-zinc-500">Your community insights</p>
      </div>
      <div className="flex gap-5">
        <button className="p-3 rounded-xl bg-zinc-900">
          <MessageCircle size={20} />
        </button>
        <button className="p-3 rounded-xl bg-zinc-900">
          <Bell size={20} />
        </button>
      </div>
    </header>
  );
}
