import Link from "next/link";
import { Plus, Stars } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="flex flex-col md:flex-row justify-between items-center py-6 px-4 border-b border-white/10 relative overflow-visible">
      <Link href={"/"} className="group relative z-10">
        <h1 className="font-serif text-6xl font-black tracking-tighter text-white">
          Note
          <span className="relative inline-block">
            <span className="relative z-10">s</span>

            <span className="absolute bottom-2 left-[-2px] w-[120%] h-4 bg-pink-500 -rotate-6 -z-0 group-hover:h-full group-hover:bottom-0 transition-all duration-300 ease-out mix-blend-screen opacity-90 rounded-sm"></span>
          </span>
          <span className="text-pink-500 text-6xl leading-none">.</span>
        </h1>
      </Link>

      <Link className="mt-8 md:mt-0 relative group" href={"/addTopic"}>
        <div className="absolute inset-0 bg-cyan-400 rounded-none translate-x-1.5 translate-y-1.5 transition-transform group-hover:translate-x-2.5 group-hover:translate-y-2.5"></div>
        <div className="relative flex items-center gap-3 bg-white text-black border-2 border-white px-6 py-3 font-bold tracking-widest uppercase text-sm transform transition-transform group-hover:-translate-y-0.5 group-hover:-translate-x-0.5">
          <Plus size={20} strokeWidth={4} />
          <span>Create</span>
          <Stars size={16} className="text-pink-500 fill-pink-500" />
        </div>
      </Link>

      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-full bg-white/5 blur-[80px] -z-10 rounded-full pointer-events-none"></div>
    </nav>
  );
}
