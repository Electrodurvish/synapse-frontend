// synapse-frontend/components/NoteList.tsx
interface Note {
  id: number;
  title: string;
  content: string;
}

interface NoteListProps {
  notes: Note[];
  onDelete: (id: number) => void;
}

const NoteList: React.FC<NoteListProps> = ({ notes, onDelete }) => {
  return (
    <div className="space-y-6">
      <h3 className="text-2xl font-semibold text-blue-400 mb-5">My Notes</h3>
      {notes.length === 0 ? (
        <p className="text-center text-gray-400 text-lg py-10">You have no notes. Add one above!</p>
      ) : (
        notes.map((note) => (
          <div
            key={note.id}
            className="bg-gray-800 p-6 rounded-lg shadow-xl flex flex-col sm:flex-row justify-between items-start sm:items-center border border-gray-700 transition duration-300 hover:shadow-2xl hover:border-blue-500"
          >
            <div className="mb-4 sm:mb-0">
              <h3 className="text-xl font-bold text-blue-300">{note.title}</h3>
              <p className="mt-2 text-gray-300">{note.content}</p>
            </div>
            <button
              onClick={() => onDelete(note.id)}
              className="py-2 px-4 bg-red-600 text-white font-semibold rounded-md hover:bg-red-700 transition self-end sm:self-center"
            >
              Delete
            </button>
          </div>
        ))
      )}
    </div>
  );
};

export default NoteList;