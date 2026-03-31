import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import NoteList from '../components/NoteList';
import SearchBar from '../components/SearchBar';
import { getArchivedNotes } from '../utils/local-data';

function ArchivePage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const keyword = searchParams.get('keyword') || '';
  const [notes, setNotes] = useState([]);

  useEffect(() => {
    // Mengambil khusus catatan yang terarsip
    setNotes(getArchivedNotes());
  }, []);

  function onKeywordChangeHandler(keyword) {
    setSearchParams({ keyword });
  }

  // Filter berdasarkan judul yang diketik di SearchBar
  const filteredNotes = notes.filter((note) => {
    return note.title.toLowerCase().includes(keyword.toLowerCase());
  });

  return (
    <section className="archives-page">
      <h2>Catatan Terarsip</h2>
      <SearchBar keyword={keyword} keywordChange={onKeywordChangeHandler} />
      {/* Jika daftar kosong, NoteList akan otomatis menampilkan pesan "Tidak ada catatan" */}
      <NoteList notes={filteredNotes} />
    </section>
  );
}

export default ArchivePage;