import Link from "next/link";
import RemoveBtn from "./RemoveBtn";
import { Pencil, Calendar, Clock } from "lucide-react";

const getNotes = async () => {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/notes`, {
      cache: "no-store",
    });

    if (!res.ok) throw new Error("Failed to fetch notes");
    return res.json();
  } catch (error) {
    console.log("Error loading notes: ", error);
    return { notes: [] };
  }
};

export default async function NotesList() {
  const { notes } = await getNotes();

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12 px-4">
      {notes.map((t) => (
        <div
          key={t._id}
          className="group relative flex flex-col justify-between h-72 bg-zinc-900 border border-zinc-800 p-6 transition-all duration-300 hover:-translate-y-2 hover:border-white hover:shadow-[8px_8px_0px_0px_rgba(34,211,238,1)] overflow-hidden"
        >
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-pink-500 to-purple-600 opacity-80 group-hover:h-2 transition-all"></div>

          <div>
            <div className="flex justify-between items-start mb-6">
              <h2 className="font-serif text-3xl font-bold text-white tracking-wide line-clamp-1 group-hover:text-pink-400 transition-colors">
                {t.title}
              </h2>
              
              <div className="flex gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-x-4 group-hover:translate-x-0">
                <RemoveBtn id={t._id} />
                <Link href={`/editNote/${t._id}`} className="text-cyan-400 hover:text-white transition-colors">
                  <Pencil size={20} strokeWidth={2.5} />
                </Link>
              </div>
            </div>

            <p className="text-zinc-400 leading-relaxed font-light line-clamp-4 text-sm tracking-wide">
              {t.content}
            </p>
          </div>
          
          <div className="mt-6 pt-4 border-t border-zinc-800 flex justify-between items-center text-xs font-mono text-zinc-500 group-hover:text-zinc-300 transition-colors">
             <div className="flex items-center gap-2">
                <Calendar size={12} />
                <span>{new Date(t.createdAt).toLocaleDateString()}</span>
             </div>
             <div className="flex items-center gap-2">
                <Clock size={12} />
                <span>{new Date(t.createdAt).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
             </div>
          </div>

          <div className="absolute bottom-0 right-0 w-8 h-8 bg-zinc-800/50 -translate-x-1/2 -translate-y-1/2 rotate-45 group-hover:bg-pink-500/20 transition-colors"></div>
        </div>
      ))}
      
      {notes.length === 0 && (
         <div className="col-span-full flex flex-col items-center justify-center py-20 text-zinc-600 gap-4 border border-dashed border-zinc-800 rounded-lg">
            <p className="font-serif text-2xl italic">The canvas is empty.</p>
            <p className="font-mono text-sm">Create a note to begin your collection.</p>
         </div>
      )}
    </div>
  );
}