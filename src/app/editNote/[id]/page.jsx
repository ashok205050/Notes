import EditNoteForm from "@/components/EditNoteForm";

const getNoteById = async (id) => {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/notes/${id}`, {
      cache: "no-store",
    });

    if (!res.ok) {
      throw new Error("Failed to fetch note");
    }

    return res.json();
  } catch (error) {
    console.log(error);
    return { note: null }; 
  }
};

export default async function EditNote({ params }) {
  const { id } = await params;
  
  const data = await getNoteById(id);
  
  if (!data?.note) {
    return <div className="p-8">Note not found or failed to load.</div>;
  }

  const { title, content } = data.note;

  return <EditNoteForm id={id} title={title} content={content} />;
}