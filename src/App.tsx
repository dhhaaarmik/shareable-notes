import React from 'react';
import { NotesProvider } from './contexts/NotesContext';
import { Layout } from './components/Layout';

function App() {
  return (
    <NotesProvider>
      <Layout />
    </NotesProvider>
  );
}

export default App;