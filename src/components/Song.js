import React, { Component } from "react";
import './Song.css';

class Song extends Component {
    render() {
        const { titulo, artista, duracion } = this.props;
        return (
            <div className="song">
                <h3>{titulo}</h3>
                <p><strong>Artista</strong>{artista}</p>
                <p><strong>Duracion</strong>{duracion}</p>
            </div>
        );
    }
}

export default Song;