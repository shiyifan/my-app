import { Activity, useEffect, useState, type SubmitEvent } from 'react';
import styles from './Notes.module.scss';
import type { ReactElement } from 'react';

export function NotesActivity() {
  return (
    <SavedSwitcher>
      <NoteForm />
    </SavedSwitcher>
  );
}

export function Notes() {
  const [actMode, setActMode] = useState<'visible' | 'hidden'>('visible');
  const [n, setN] = useState(0);

  return (
    <div>
      <button onClick={() => setActMode(actMode === 'visible' ? 'hidden' : 'visible')}>Notes</button>
      <button onClick={() => setN(n => n + 1)}>Count</button>

      {/* <Activity mode={actMode}> */}
      {actMode === 'visible' && <NoteForm quote={'Life Is Strange, ' + n} />}
      {/* </Activity> */}
    </div>
  );
}

function SavedSwitcher({ children }: { children: ReactElement }) {
  const [actMode, setActMode] = useState<'visible' | 'hidden'>('visible');

  return (
    <div>
      <button onClick={() => setActMode(actMode === 'visible' ? 'hidden' : 'visible')}>Show Notes</button>

      <Activity mode={actMode}>{children}</Activity>
    </div>
  );
}

function NoteForm({ quote = '' }: { quote?: string }) {
  const [notes, setNotes] = useState<string[]>([]);

  useEffect(() => {
    console.log('noteform effect');
    return () => console.log('noteform effect cleanup');
  });

  let noteListJsx;
  if (notes.length === 0) {
    noteListJsx = null;
  } else {
    noteListJsx = (
      <ul>
        {notes.map(n => (
          <li key={crypto.randomUUID()}>{n}</li>
        ))}
      </ul>
    );
  }
  return (
    <>
      <form onSubmit={handleSubmit}>
        {quote !== '' && <p style={{ marginBlock: 0, fontStyle: 'italic' }}>{quote}</p>}
        <input type="text" name="content" />
        <input type="submit" value="Save" />
      </form>

      {noteListJsx}
    </>
  );
  function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.target);
    const newNote = data.get('content') as string;
    setNotes([...notes, newNote]);
    e.target.reset();
  }
}
