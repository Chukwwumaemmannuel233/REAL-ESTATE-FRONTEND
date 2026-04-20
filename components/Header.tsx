"use client";

export default function Header() {
  return (
    <header className="fixed top-0 w-full z-50 bg-white/70 backdrop-blur-xl shadow-sm flex justify-between items-center px-6 py-4">
      <div className="flex items-center gap-3">
        <span className="material-symbols-outlined text-black">
          menu
        </span>
        <h1 className="text-xl font-extrabold tracking-tight">
          The Digital Curator
        </h1>
      </div>

      <button className="bg-black text-white px-5 py-2 rounded-full text-sm font-medium">
        Login
      </button>
    </header>
  );
}