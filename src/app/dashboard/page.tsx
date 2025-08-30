'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { FiFileText, FiCalendar, FiTrendingUp, FiPlus, FiSearch, FiEdit3, FiTrash2, FiLogOut } from 'react-icons/fi';
import styles from '../../styles/components/Dashboard.module.css';
import cardStyles from '../../styles/components/Card.module.css';
import buttonStyles from '../../styles/components/Button.module.css';
import inputStyles from '../../styles/components/Input.module.css';

export default function DashboardPage() {
  const [notes, setNotes] = useState([]);
  const [newNoteTitle, setNewNoteTitle] = useState('');
  const [newNoteContent, setNewNoteContent] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const router = useRouter();

  useEffect(() => {
    if (!localStorage.getItem('token')) {
      router.push('/login');
    } else {
      fetchNotes();
    }
  }, [router]);

  const fetchNotes = async () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) return;
      
      const response = await fetch('http://localhost:5000/api/notes', {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'x-auth-token': token,
        },
      });

      if (response.ok) {
        const data = await response.json();
        setNotes(data);
      } else {
        console.error('Failed to fetch notes:', response.statusText);
      }
    } catch (err) {
      console.error('Network or server error:', err);
    }
  };

  const handleCreateNote = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNoteTitle) return;

    try {
      const token = localStorage.getItem('token');
      if (!token) return;
      
      const response = await fetch('http://localhost:5000/api/notes', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-auth-token': token,
        },
        body: JSON.stringify({ title: newNoteTitle, content: newNoteContent }),
      });

      if (response.ok) {
        await fetchNotes();
        setNewNoteTitle('');
        setNewNoteContent('');
      } else {
        console.error('Failed to create note:', response.statusText);
      }
    } catch (err) {
      console.error('Network or server error:', err);
    }
  };

  const handleDeleteNote = async (noteId: number) => {
    try {
      const token = localStorage.getItem('token');
      if (!token) return;
      
      const response = await fetch(`http://localhost:5000/api/notes/${noteId}`, {
        method: 'DELETE',
        headers: {
          'x-auth-token': token,
        },
      });

      if (response.ok) {
        await fetchNotes();
      } else {
        console.error('Failed to delete note:', response.statusText);
      }
    } catch (err) {
      console.error('Network or server error:', err);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    router.push('/login');
  };

  const filteredNotes = notes.filter((note: any) =>
    note.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    note.content.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className={styles.dashboardContainer}>
      <div className={styles.dashboard}>
        {/* Header */}
        <div className={styles.header}>
          <div>
            <h1 className={styles.title}>Dashboard</h1>
            <p className={styles.subtitle}>Manage your notes and tasks</p>
          </div>
          <button
            onClick={handleLogout}
            className={`${buttonStyles.button} ${buttonStyles.neon} ${buttonStyles.small}`}
          >
            <FiLogOut className={buttonStyles.icon} />
            Logout
          </button>
        </div>

        {/* Stats Cards */}
        <div className={styles.statsGrid}>
          <div className={`${cardStyles.card} ${styles.statCard}`}>
            <div className={`${styles.statIcon} ${styles.statIconBlue}`}>
              <FiFileText />
            </div>
            <div className={styles.statContent}>
              <h3 className={`${styles.statNumber} ${styles.statNumberBlue}`}>{notes.length}</h3>
              <p className={styles.statLabel}>Total Notes</p>
            </div>
          </div>
          <div className={`${cardStyles.card} ${styles.statCard}`}>
            <div className={`${styles.statIcon} ${styles.statIconGreen}`}>
              <FiCalendar />
            </div>
            <div className={styles.statContent}>
              <h3 className={`${styles.statNumber} ${styles.statNumberGreen}`}>
                {new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
              </h3>
              <p className={styles.statLabel}>Today</p>
            </div>
          </div>
          <div className={`${cardStyles.card} ${styles.statCard}`}>
            <div className={`${styles.statIcon} ${styles.statIconPurple}`}>
              <FiTrendingUp />
            </div>
            <div className={styles.statContent}>
              <h3 className={`${styles.statNumber} ${styles.statNumberPurple}`}>
                {notes.filter((note: any) => {
                  const noteDate = new Date(note.created_at);
                  const today = new Date();
                  return noteDate.toDateString() === today.toDateString();
                }).length}
              </h3>
              <p className={styles.statLabel}>Today's Notes</p>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className={styles.quickActions}>
          <h2 className={styles.sectionTitle}>Quick Actions</h2>
          <div className={styles.actionGrid}>
            <button className={`${buttonStyles.button} ${buttonStyles.neon} ${buttonStyles.small}`}>
              <FiPlus className={buttonStyles.icon} />
              New Note
            </button>
            <button className={`${buttonStyles.button} ${buttonStyles.neon} ${buttonStyles.small}`}>
              <FiEdit3 className={buttonStyles.icon} />
              Edit Recent
            </button>
          </div>
        </div>

        {/* Main Content */}
        <div className={styles.mainContent}>
          {/* Create Note Section */}
          <div className={`${cardStyles.card} ${styles.createSection}`}>
            <h2 className={styles.sectionTitle}>
              <FiPlus className={styles.titleIcon} />
              Create New Note
            </h2>
            <form onSubmit={handleCreateNote} className={styles.createForm}>
              <input
                type="text"
                placeholder="Note title"
                value={newNoteTitle}
                onChange={(e) => setNewNoteTitle(e.target.value)}
                className={`${inputStyles.input} ${inputStyles.small}`}
                required
              />
              <textarea
                placeholder="Write your note content here..."
                value={newNoteContent}
                onChange={(e) => setNewNoteContent(e.target.value)}
                className={`${inputStyles.input} ${inputStyles.textarea} ${inputStyles.small}`}
                rows={3}
              />
              <button
                type="submit"
                className={`${buttonStyles.button} ${buttonStyles.neon} ${buttonStyles.small}`}
              >
                <FiPlus className={buttonStyles.icon} />
                Add Note
              </button>
            </form>
          </div>

          {/* Notes Section */}
          <div className={`${cardStyles.card} ${styles.notesSection}`}>
            <div className={styles.notesHeader}>
              <h2 className={styles.sectionTitle}>
                <FiFileText className={styles.titleIcon} />
                My Notes ({filteredNotes.length})
              </h2>
              <div className={inputStyles.searchContainer}>
                <FiSearch className={inputStyles.searchIcon} />
                <input
                  type="text"
                  placeholder="Search notes..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className={`${inputStyles.input} ${inputStyles.search} ${inputStyles.small}`}
                />
              </div>
            </div>

            <div className={styles.notesList}>
              {filteredNotes.length === 0 ? (
                <div className={styles.emptyState}>
                  <FiFileText className={styles.emptyIcon} />
                  <p className={styles.emptyText}>
                    {searchTerm ? 'No notes match your search.' : 'No notes yet. Create your first note above!'}
                  </p>
                </div>
              ) : (
                filteredNotes.map((note: any) => (
                  <div key={note.id} className={styles.noteCard}>
                    <div className={styles.noteContent}>
                      <h3 className={styles.noteTitle}>{note.title}</h3>
                      <p className={styles.noteText}>
                        {note.content.length > 100
                          ? `${note.content.substring(0, 100)}...`
                          : note.content}
                      </p>
                      <div className={styles.noteDate}>
                        Created: {new Date(note.created_at).toLocaleDateString()}
                      </div>
                    </div>
                    <div className={styles.noteActions}>
                      <button
                        className={`${buttonStyles.button} ${buttonStyles.secondary} ${buttonStyles.small}`}
                      >
                        <FiEdit3 className={buttonStyles.icon} />
                      </button>
                      <button
                        onClick={() => handleDeleteNote(note.id)}
                        className={`${buttonStyles.button} ${buttonStyles.danger} ${buttonStyles.small}`}
                      >
                        <FiTrash2 className={buttonStyles.icon} />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}