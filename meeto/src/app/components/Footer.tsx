import React from "react";

export default function Footer() {
  return (
    <footer className="fixed bottom-0 left-0 right-0 w-full border-t border-white/10 bg-black/80 py-4 text-zinc-400 backdrop-blur-sm">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 sm:px-12 lg:px-24">
        <div>© {new Date().getFullYear()} Meeto</div>
        <div className="flex justify-between gap-12">
          <a href="#" className="hover:text-zinc-200">Privacy</a>
          <a href="#" className="hover:text-zinc-200">Terms</a>
        </div>
      </div>
    </footer>
  );
}
