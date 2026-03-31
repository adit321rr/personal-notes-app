import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getNote, deleteNote, archiveNote, unarchiveNote, showFormattedDate } from '../utils/local-data';
import parser from 'html-react-parser';
import NotFoundPage from './NotFoundPage';

function DetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [note, setNote] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setNote(getNote(id));
    setLoading(false);
  }, [id]);

  if (loading) return null;
  if (!note) return <NotFoundPage />;

  return (
    <section className="detail-page">
      <h3 className="detail-page__title">{note.title}</h3>
      <p className="detail-page__createdAt">{showFormattedDate(note.createdAt)}</p>
      <div className="detail-page__body">{parser(note.body)}</div>
      <div className="detail-page__action">
        <button className="action" onClick={() => {
          note.archived ? unarchiveNote(id) : archiveNote(id);
          navigate('/');
        }}>
          {note.archived ? 'Batal Arsip' : 'Arsipkan'}
        </button>
        <button className="action" onClick={() => {
          deleteNote(id);
          navigate('/');
        }}>
          Hapus
        </button>
      </div>
    </section>
  );
}

export default DetailPage;