import React from 'react';
import Song from '../Song/Song';
import './styles.css';

const SearchResults = ({ results, onAdd, library }) => {
  return (
    <div className="search-results">
      {results.length === 0 && <p>No hay resultados.</p>}

      {results.map(song => {
        const inLibrary = library.some(s => s.id === song.id);
        return (
          <Song
            key={song.id}
            titulo={song.titulo}
            artista={song.artista}
            duracion={song.duracion}
            onAdd={() => onAdd(song)}
            disabled={inLibrary}
          />
        );
      })}
    </div>
  );
};

export default SearchResults;