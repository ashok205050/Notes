"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Plus, Sparkles, X } from "lucide-react";

export default function AddTopic() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title || !content) {
      alert("Title and content are required.");
      return;
    }

    try {
      const res = await fetch("/api/notes", {
        method: "POST",
        headers: { "Content-type": "application/json" },
        body: JSON.stringify({ title, content }),
      });

      if (res.ok) {
        router.push("/");
        router.refresh();
      } else {
        throw new Error("Failed to create a note");
      }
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
          title="Cancel"
        >
          <X size={24} strokeWidth={3} />
        </Link>

        <div className="flex items-center gap-3 mb-4 border-b border-zinc-800 pb-4 pr-12">
          <div className="p-2 bg-cyan-500/10 rounded-md">
            <Sparkles className="text-cyan-400" size={24} />
          </div>
          <h1 className="font-serif text-3xl font-bold text-white tracking-wide">
            New Note
          </h1>
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-xs font-mono uppercase tracking-widest text-zinc-500 ml-1">
            Title
          </label>
          <input
            onChange={(e) => setTitle(e.target.value)}
            value={title}
            className="bg-black border border-zinc-800 p-4 text-xl font-bold text-white focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all placeholder-zinc-700 font-serif"
            type="text"
            placeholder="Name your masterpiece..."
          />
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-xs font-mono uppercase tracking-widest text-zinc-500 ml-1">
            Content
          </label>
          <textarea
            onChange={(e) => setContent(e.target.value)}
            value={content}
            className="bg-black border border-zinc-800 p-4 h-60 resize-none text-zinc-300 font-mono text-sm leading-relaxed focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all placeholder-zinc-700"
            placeholder="Type your ideas here..."
          />
        </div>

        <div className="mt-4 flex justify-end">
          <button type="submit" className="group relative">
            <div className="absolute inset-0 bg-cyan-500 translate-x-1.5 translate-y-1.5 transition-transform group-hover:translate-x-2.5 group-hover:translate-y-2.5"></div>
            <div className="relative flex items-center gap-2 bg-white text-black border-2 border-white px-8 py-3 font-bold uppercase tracking-widest text-sm hover:-translate-y-0.5 hover:-translate-x-0.5 transition-transform">
              <span>Save</span>
              <Plus size={18} strokeWidth={3} />
            </div>
          </button>
        </div>
      </form>
    </div>
  );
}
