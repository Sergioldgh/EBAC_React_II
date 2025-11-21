import React from 'react';
import './styles.css';

const Song = ({ titulo, artista, duracion, onAdd, disabled }) => {
  return (
    <div className="song-card">
      <div className="song-info">
        <h3 className="song-title">{titulo}</h3>
        <p className="song-meta"><strong>Artista:</strong> {artista}</p>
        <p className="song-meta"><strong>Duración:</strong> {duracion}</p>
      </div>

      {onAdd && (
        <div className="song-actions">
          <button
            className="btn-add"
            onClick={onAdd}
            disabled={disabled}
            title={disabled ? 'Ya está en tu biblioteca' : 'Agregar a mi biblioteca'}
          >
            {disabled ? 'Agregada' : 'Agregar a mi biblioteca'}
          </button>
        </div>
      )}
    </div>
  );
};

export default Song;