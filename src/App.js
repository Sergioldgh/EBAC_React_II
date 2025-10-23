import React, { Component } from "react";
import Header from './components/Header';
import Song from "./components/Song";
import './App.css';

class App extends Component {
  componentDidMount() {
    console.log('La aplicacion se ha cargado correctamente.')
  }

  render() {
    const canciones = [
      { id: 1, titulo: 'Imagine', artista: 'John Lennon', duracion: '3:04'},
      { id: 2, titulo: 'Billie Jean', artista: 'Michael Jackson', duracion: '4:53'},
      { id: 3, titulo: 'Bohemian Rhapsody', artista: 'Queen', duracion: '5:55'},
    ];

    return (
      <div className="App"> 
        <Header />
        <div className="song-list">
          {canciones.map(song => (
            <Song
              key={song.id}
              titulo={song.titulo}
              artista={song.artista}
              duracion={song.duracion}
              />
          ))}
        </div>
      </div>
    );
  }
}

export default App;