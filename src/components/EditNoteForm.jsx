"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Save, Edit3, X } from "lucide-react";

export default function EditNoteForm({ id, title, content }) {
  const [newTitle, setNewTitle] = useState(title);
  const [newContent, setNewContent] = useState(content);
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch(`/api/notes/${id}`, {
        method: "PUT",
        headers: { "Content-type": "application/json" },
        body: JSON.stringify({ newTitle, newContent }),
      });

      if (!res.ok) throw new Error("Failed to update note");

      router.push("/");
      router.refresh();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="relative max-w-2xl mx-auto mt-12">
      <div className="absolute inset-0 bg-zinc-800 transform translate-x-4 translate-y-4 -z-10 border border-zinc-700"></div>

      <form
        onSubmit={handleSubmit}
        className="relative flex flex-col gap-6 bg-zinc-900 p-8 border border-zinc-700 shadow-2xl"
      >
        <Link
          href="/"
          className="absolute top-0 right-0 p-4 text-zinc-500 hover:text-white hover:bg-red-600 transition-all duration-300 border-l border-b border-zinc-800 hover:border-red-600"
          title="Cancel & Close"
        >
          <X size={24} strokeWidth={3} />
        </Link>

        <div className="flex items-center gap-3 mb-4 border-b border-zinc-800 pb-4 pr-12">
          <div className="p-2 bg-pink-500/10 rounded-md">
            <Edit3 className="text-pink-500" size={24} />
          </div>
          <h1 className="font-serif text-3xl font-bold text-white tracking-wide">
            Edit
          </h1>
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-xs font-mono uppercase tracking-widest text-zinc-500 ml-1">
            Title
          </label>
          <input
            onChange={(e) => setNewTitle(e.target.value)}
            value={newTitle}
            className="bg-black border border-zinc-800 p-4 text-xl font-bold text-white focus:outline-none focus:border-pink-500 focus:ring-1 focus:ring-pink-500 transition-all placeholder-zinc-700 font-serif"
            type="text"
            placeholder="Untitled Masterpiece"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-xs font-mono uppercase tracking-widest text-zinc-500 ml-1">
            Description
          </label>
          <textarea
            onChange={(e) => setNewContent(e.target.value)}
            value={newContent}
            className="bg-black border border-zinc-800 p-4 h-60 resize-none text-zinc-300 font-mono text-sm leading-relaxed focus:outline-none focus:border-pink-500 focus:ring-1 focus:ring-pink-500 transition-all placeholder-zinc-700"
            placeholder="Write your thoughts..."
          />
        </div>

        <div className="mt-4 flex justify-end">
          <button className="group relative">
            <div className="absolute inset-0 bg-pink-600 translate-x-1.5 translate-y-1.5 transition-transform group-hover:translate-x-2.5 group-hover:translate-y-2.5"></div>
            <div className="relative flex items-center gap-2 bg-white text-black border-2 border-white px-8 py-3 font-bold uppercase tracking-widest text-sm hover:-translate-y-0.5 hover:-translate-x-0.5 transition-transform">
              <span>Update Note</span>
              <Save size={18} />
            </div>
          </button>
        </div>
      </form>
    </div>
  );
}
