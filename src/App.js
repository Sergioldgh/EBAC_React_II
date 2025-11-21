import React, { useState, useEffect } from 'react';
import Header from './components/Header/Header';
import SearchResults from './components/SearchResults/SearchResuls';
import Library from './components/Library/Library';
import './App.css';

function App() {
  // Datos ficticios: resultados de b�squeda
  const initialResults = [
    { id: 1, titulo: 'Imagine', artista: 'John Lennon', duración: '3:04' },
    { id: 2, titulo: 'Billie Jean', artista: 'Michael Jackson', duración: '4:53' },
    { id: 3, titulo: 'Bohemian Rhapsody', artista: 'Queen', duración: '5:55' },
    { id: 4, titulo: 'Hotel California', artista: 'Eagles', duración: '6:30' },
    { id: 5, titulo: 'Nothing Else Matters', artista: 'Metallica', duración: '6:28' }
  ];

  // estado para resultados y para la biblioteca del usuario
  const [results] = useState(initialResults); // en esta etapa es est�tico
  const [library, setLibrary] = useState([]); // inicialmente vac�o

  // funci�n para agregar una canci�n a la biblioteca (evita duplicados)
  const addToLibrary = (song) => {
    setLibrary(prev => {
      const exists = prev.some(s => s.id === song.id);
      if (exists) return prev; // no duplica
      return [...prev, song];
    });
  };

  // efecto: cada vez que cambia `library`, imprimimos mensaje en consola
  useEffect(() => {
    console.log('Biblioteca actualizada. Canciones en biblioteca:', library.length);
    console.log(library);
  }, [library]);

  return (
    <div className="app-root">
      <Header />
      <main className="main-container"> 
        <section className="left-column">
          <h2>Resultados de búsqueda</h2>
          <SearchResults results={results} onAdd={addToLibrary} library={library} />
        </section>

        <section className="right-column">
          <h2>Mi biblioteca</h2>
          <Library songs={library} />
        </section>
      </main>
    </div>
  );
}

export default App;