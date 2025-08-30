// synapse-frontend/components/NoteForm.tsx
import { useState } from 'react';

interface NoteFormProps {
  onCreate: (title: string, content: string) => void;
}

const NoteForm: React.FC<NoteFormProps> = ({ onCreate }) => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (title.trim() === '') return;
    onCreate(title, content);
    setTitle('');
    setContent('');
  };

  return (
    <div className="mb-10 p-6 rounded-lg border border-gray-700 bg-gray-900 shadow-lg">
      <h3 className="text-2xl font-semibold text-blue-400 mb-5">Create New Note</h3>
      <form onSubmit={handleSubmit} className="space-y-6">
        <input
          type="text"
          placeholder="Note title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="auth-box input w-full px-4 py-3 text-white placeholder-gray-500"
          required
        />
        <textarea
          placeholder="Note content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className="auth-box input w-full px-4 py-3 h-40 resize-y text-white placeholder-gray-500"
        />
        <button
          type="submit"
          className="auth-box button-primary w-full py-3 text-lg"
        >
          Add Note
        </button>
      </form>
    </div>
  );
};

export default NoteForm;