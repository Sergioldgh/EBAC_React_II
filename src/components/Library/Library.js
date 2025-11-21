import React from 'react';
import Song from '../Song/Song';
import './styles.css';

const Library = ({ songs }) => {
  return (
    <div className="library-list">
      {songs.length === 0 ? (
        <p className="empty">Tu biblioteca está vacía. Agrega canciones desde los resultados.</p>
      ) : (
        songs.map(song => (
          <Song
            key={song.id}
            titulo={song.titulo}
            artista={song.artista}
            duracion={song.duracion}
            /* no pasamos onAdd porque en la biblioteca no hace falta */
          />
        ))
      )}
    </div>
  );
};

export default Library;