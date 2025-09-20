import { useState, useEffect, useRef } from "react";
import "./styles.css";

export default function App() {
  const [darkMode, setDarkMode] = useState(localStorage.getItem("tema") === "oscuro");
  const [volume, setVolume] = useState(1);
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeSection, setActiveSection] = useState("inicio");
  const [activeUser, setActiveUser] = useState(null);
  const [messages, setMessages] = useState([]);

  const [playlists] = useState([
    { nombre: "Rock Viejo", portada: "/portadas/rock_clasico.jpg", canciones: ["./musica/ACDC - Back In Black (Official Video).mp3", "./musica/ACDC - Highway to Hell (Official Video).mp3", "./musica/ACDC - Thunderstruck (Official Video).mp3", "./musica/Evanescence - Bring Me To Life (Official HD Music Video).mp3", "./musica/Guns N' Roses - Welcome To The Jungle.mp3", "./musica/Kiss - I Was Made For Lovin' You.mp3", "./musica/Queen - Somebody To Love (Official Video).mp3", "./musica/Queen – Bohemian Rhapsody (Official Video Remastered).mp3", "./musica/Red Hot Chili Peppers - Californication (Official Music Video) [HD UPGRADE].mp3", "./musica/Survivor - Eye Of The Tiger (Official HD Video).mp3", "./musica/public/canciones/Sweet Child O' Mine.mp3", "./musica/The Beatles - Don't Let Me Down.mp3", "./musica/public/canciones/rock clasicos/The Rolling Stones - Paint It, Black (Official Lyric Video).mp3"] },
    { nombre: "Pop Hits", portada: "/portadas/pop_hits.jpg", canciones: ["./musica/a-ha - Take On Me (Official Video) [4K] - a-ha.mp3", "./musica/Beyoncé - Crazy In Love ft. JAY Z - BeyoncéVEVO.mp3", "./musica/Billie Eilish - BIRDS OF A FEATHER (Official Music Video) - BillieEilishVEVO.mp3", "./musica/Billie Jean - Michael Jackson.mp3", "./musica/Harry Styles - As It Was (Lyrics) - Fans Music.mp3", "./musica/Katy Perry - Firework (Lyrics) - TikTokHymn.mp3", "./musica/Lady Gaga, Bruno Mars - Die With A Smile (Official Music Video) - LadyGagaVEVO.mp3", "./musica/Mark Ronson - Uptown Funk (Lyrics) ft. Bruno Mars - 7clouds.mp3", "./musica/Michael Jackson - Thriller (Lyrics) - The Greatest Songs.mp3", "./musica/Spice Girls - Wannabe [Lyrics] - GlyphoricVibes.mp3", "./musica/The Weeknd - Blinding Lights (Lyrics) - 7clouds.mp3", "./musica/Umbrella - Rihanna (Lyrics)  - Pillow.mp3"] },
    { nombre: "Rock Nacional", portada: "/portadas/rock_nacional.jpg", canciones: ["./musica/A las Nueve.mp3", "./musica/Andrés Calamaro - Flaca (Videoclip Oficial).mp3", "./musica/Balada Del Diablo y La Muerte.mp3", "./musica/Ciro y Los Persas  ASTROS  (Registro Oficial de la Grabación).mp3", "./musica/El Revelde.mp3", "./musica/Gustavo Cerati Adiós (Official Video).mp3", "./musica/Intoxicados - Nunca quise (video oficial) [HD].mp3", "./musica/Rata Blanca - Mujer Amante.mp3", "./musica/Soda Stereo - De Música Ligera (Official Video).mp3", "./musica/Soda Stereo - Prófugos (Gira Me Verás Volver).mp3", "./musica/SPINETTA - BAJAN.mp3", "./musica/Un poco de amor francés - Estadio Único de La Plata - Indio en Concierto [2008] Full HD.mp3"] },
    { nombre: "Trap Argentino", portada: "/portadas/trap_argentino.jpg", canciones: ["./musica/08  - YSY A x BHAVI ft. MILO J - FLECHAZO EN EL CENTRO (PROD. ONIRIA).mp3", "./musica/Bhavi ft. Ecko - Piso (Prod. by Omar Varela).mp3", "./musica/DUKI - GIVENCHY (Video Oficial).mp3", "./musica/DUKI - Goteo (Video Oficial).mp3", "./musica/DUKI - Rockstar (Video Oficial).mp3", "./musica/Duki - She Don't Give a FO (ft. Khea) Prod. by Omar Varela.mp3", "./musica/DUKI, Ysy A, C.R.O - Hijo de la Noche (Video Oficial).mp3", "./musica/ECKO - DORADO (Prod. by Omar Varela).mp3", "./musica/Khea - Loca ft. Duki & Cazzu (Prod. Omar Varela & Mykka).mp3", "./musica/Trueno, WOS - SANGRÍA  Atrevido.mp3", "./musica/Tumbando el Club (Remix) (Official VIdeo).mp3"] },
    { nombre: "Reggaetón Viejo", portada: "/portadas/reggaeton_viejo.jpg", canciones: ["./musica/22. Hasta el Amanecer - Nicky Jam  Video Oficial - NickyJamTV.mp3", "./musica/Baila Morena - Hector y Tito ft. Don Omar _ Glory ( Tiktok song, Lyrics Video) - LyricsForYou.mp3", "./musica/Daddy Yankee   Lo Que Paso Paso HQ - Neranjan manabharana.mp3", "./musica/Daddy Yankee - Gasolina - Music.mp3", "./musica/Don Omar - Dile - Sonido Mix.mp3", "./musica/Noche De Travesura - ( Hector El Father ) - Reggaetoneando.mp3", "./musica/Pa' Que Retozen - Tego Calderón.mp3", "./musica/Si Tu No Estas - Nicky Jam Ft De la Ghetto  Video Oficial - NickyJamTV.mp3", "./musica/Travesuras - Nicky Jam  Video Oficial - NickyJamTV.mp3", "./musica/Zion Ft. Eddie Dee - Amor de Pobre [Video Oficial] - Zion & Lennox.mp3", "./musica/Yo Voy (feat. Daddy Yankee) - Zion & Lennox.mp3"] },
    { nombre: "Rap 90s", portada: "/portadas/rap_90s.jpg", canciones: ["./musica/2Pac - All Eyez On Me - Seven Hip-Hop.mp3", "./musica/2Pac - Hit 'Em Up (Dirty) (Music Video) HD - Seven Hip-Hop.mp3", "./musica/Big Poppa (2007 Remaster) - The Notorious B.I.G..mp3", "./musica/Dr. Dre - Still D.R.E. ft. Snoop Dogg - DrDreVEVO.mp3", "./musica/Dr. Dre - The Next Episode (Official Music Video) ft. Snoop Dogg, Kurupt, Nate Dogg - DrDreVEVO.mp3", "./musica/Eazy E - Boyz-n-the-Hood (Music Video) - TheHipHopSyko.mp3", "./musica/Eazy E - No More Question's - TehRapChannel.mp3", "./musica/Eazy-Duz-It - Ruthless Records.mp3", "./musica/Eazy-E - Real Muthaphuckkin G's (Music Video) - Creative Hip-Hop.mp3", "./musica/Eminem - Stan (Long Version) ft. Dido - EminemVEVO.mp3", "./musica/Eminem - The Real Slim Shady (Official Video - Clean Version) - EminemVEVO.mp3", "./musica/Eminem - Without Me (Official Music Video) - EminemVEVO.mp3", "./musica/Ice Cube - It Was A Good Day - IceCubeVEVO.mp3", ] },
    { nombre: "Cumbia", portada: "/portadas/cumbia.jpg", canciones: ["./musica/Antonio Rios - Nunca me Faltes.mp3", "./musica/Dejenlá Que Llore.mp3", "./musica/Hojita Seca.mp3", "./musica/Huguito Flores El Super - Manos De Tijera - Video Lyric Oficial.mp3", "./musica/LA DELIO VALDEZ - INOCENTE - (Vivo en Gran Rex).mp3", "./musica/Los Ángeles Azules - Cómo Te Voy A Olvidar (Video Oficial).mp3", "./musica/Los Ángeles Azules - Nunca Es Suficiente ft. Natalia Lafourcade (Live).mp3", "./musica/Mario Luis - Voy A Olvidarme De Mi.mp3", "./musica/No Me Arrepiento de Este Amor.mp3", "./musica/Pibe Cantina.mp3",] },
    { nombre: "Heavy Metal Clásicos", portada: "/portadas/heavy_metal.jpg", canciones: ["./musica/Blackened (Remastered).mp3", "./musica/Chic 'N' Stu.mp3", "./musica/Floods.mp3", "./musica/Harvester of Sorrow (Remastered).mp3", "./musica/Judas Priest - Breaking The Law (Official Music Video).mp3", "./musica/Judas Priest - Night Crawler (Official Audio).mp3", "./musica/Judas Priest - Painkiller.mp3", "./musica/Master of Puppets (Remastered).mp3", "./musica/Metallica Enter Sandman (Official Music Video).mp3", "./musica/Metallica One (Official Music Video).mp3","./musica/Raining Blood.mp3", "./musica/Rammstein - Du Hast (Official 4K Video).mp3", "./musica/Rammstein - Sonne (Official Video).mp3", "./musica/Seek & Destroy (Remastered).mp3", "./musica/System Of A Down - Aerials (Official HD Video).mp3", "./musica/System Of A Down - B.Y.O.B. (Official HD Video).mp3", "./musica/System Of A Down - Chop Suey! (Official HD Video).mp3", "./musica/System Of A Down - Cigaro (Official Audio).mp3", "./musica/System Of A Down - I-E-A-I-A-I-O (Official Audio).mp3", "./musica/System Of A Down - Toxicity (Official HD Video).mp3"] },
  ]);

  const [canciones, setCanciones] = useState([]);
  const [playlistActiva, setPlaylistActiva] = useState(null);
  const [cancionesLocales, setCancionesLocales] = useState([]);
  const [busqueda, setBusqueda] = useState("");

  const audioRef = useRef(null);
  const progressRef = useRef(null);
  const progressContainerRef = useRef(null);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isShuffle, setIsShuffle] = useState(false);
  const [isRepeat, setIsRepeat] = useState(false);

  
  useEffect(() => {
    document.body.classList.toggle("modo-oscuro", darkMode);
    document.body.classList.toggle("modo-claro", !darkMode);
    localStorage.setItem("tema", darkMode ? "oscuro" : "claro");
  }, [darkMode]);

  
  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = volume;
  }, [volume]);

  
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const updateProgress = () => {
      if (progressRef.current) {
        const porcentaje = (audio.currentTime / audio.duration) * 100;
        progressRef.current.style.width = `${porcentaje}%`;
      }
    };
    audio.addEventListener("timeupdate", updateProgress);
    return () => audio.removeEventListener("timeupdate", updateProgress);
  }, []);

 
  const togglePlay = () => {
    if (!audioRef.current) return;
    if (isPlaying) audioRef.current.pause();
    else audioRef.current.play();
    setIsPlaying(!isPlaying);
  };

  const playSong = (index) => {
    if (!canciones.length) return;
    const newIndex = (index + canciones.length) % canciones.length;
    setCurrentIndex(newIndex);
    audioRef.current.src = canciones[newIndex];
    audioRef.current.play();
    setIsPlaying(true);
  };

  const prevSong = () => playSong(currentIndex - 1);
  const nextSong = () => {
    if (isShuffle) {
      const randomIndex = Math.floor(Math.random() * canciones.length);
      playSong(randomIndex);
    } else {
      playSong(currentIndex + 1);
    }
  };

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const handleEnded = () => {
      if (isRepeat) playSong(currentIndex);
      else nextSong();
    };
    audio.addEventListener("ended", handleEnded);
    return () => audio.removeEventListener("ended", handleEnded);
  }, [currentIndex, isRepeat, canciones]);

  const handleProgressClick = (e) => {
    if (!audioRef.current || !progressContainerRef.current) return;
    const ancho = progressContainerRef.current.offsetWidth;
    const clickX = e.nativeEvent.offsetX;
    audioRef.current.currentTime = (clickX / ancho) * audioRef.current.duration;
  };

  const sendMessage = (text) => {
    if (text.trim() !== "" && activeUser) {
      setMessages([...messages, { user: activeUser, text, propio: true }]);
    }
  };

  return (
    <div className={darkMode ? "modo-oscuro" : "modo-claro"}>
      
      <header>
        <h1 className="titulo">MiuNave</h1>
        <button className="theme-icon" onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? "🌙" : "☀️"}
        </button>
      </header>

      <main className="contenido">
      
        {activeSection === "inicio" && (
          <section id="inicio" className="seccion-activa">
            <h2 className="playlist-title">Playlists Populares</h2>
            <div className="playlists-grid">
              {playlists.map((pl, index) => (
                <div
                  key={index}
                  className="playlist-item"
                  style={{ backgroundImage: `url(${pl.portada})` }}
                  onClick={() => {
                    setPlaylistActiva(pl.nombre);
                    setCanciones(pl.canciones);
                    playSong(0);
                  }}
                >
                  <img src={pl.portada} alt={pl.nombre} className="playlist-cover" />
                  <button className="play-btn">▶</button>
                  <span>{pl.nombre}</span>
                </div>
              ))}
            </div>

          </section>
        )}

        
        {activeSection === "buscar" && (
          <section id="buscar" className="seccion-activa buscadores">
            <h2>🔍 Buscador de Google</h2>
            <form
              id="googleForm"
              className="form-busqueda"
              action="https://www.google.com/search"
              method="GET"
              target="_blank"
            >
              <input
                id="googleInput"
                type="text"
                name="q"
                placeholder="Buscar en Google..."
                required
                className="input-busqueda"
              />
              <button type="submit" className="btn-buscar google-btn">Buscar</button>
            </form>

            <form
              id="youtubeForm"
              className="form-busqueda"
              action="https://www.youtube.com/results"
              method="get"
              target="_blank"
            >
              <input
                id="youtubeInput"
                type="text"
                name="search_query"
                placeholder="Buscar en YouTube..."
                required
                className="input-busqueda"
              />
              <button type="submit" className="btn-buscar youtube-btn">Buscar</button>
            </form>

            <div className="extra-botones">
              <a href="https://ytmp3.nu" target="_blank" rel="noreferrer" className="extra-btn">🎧 Convertir YouTube a MP3</a>
              <a href="https://snaptubeapp.com" target="_blank" rel="noreferrer" className="extra-btn">📲 Descargar SnapTube Android</a>
            </div>
          </section>
        )}

        {activeSection === "descargas" && (
          <section id="descargas" className="seccion-activa">
            <h2>Descargas</h2>
            <div id="cargaCanciones">
              {/* Botón para cargar canciones */}
              <label className="boton-cargar">
                🎵 Cargar Canciones MP3
                <input
                  type="file"
                  accept="audio/mp3"
                  multiple
                  hidden
                  onChange={(e) => {
                    const archivos = Array.from(e.target.files);
                    const nuevas = archivos.map((file) => ({
                      nombre: file.name,
                      url: URL.createObjectURL(file),
                    }));
                    setCancionesLocales([...cancionesLocales, ...nuevas]);
                  }}
                />
              </label>

              
              <div className="extra-botones">
                <a
                  href="https://ytmp3.nu/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="extra-btn"
                >
                  🎧 Convertir YouTube a MP3
                </a>

                <a
                  href="https://www.snaptubeapp.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="extra-btn"
                >
                  📂 Descargar SnapTube Android
                </a>

                <button
                  className="extra-btn"
                  onClick={() => alert("Funcionalidad de crear playlist en proceso")}
                >
                  ➕ Crear Playlist
                </button>
              </div>
            </div>


            <ul id="listaMP3">
              {cancionesLocales
                .filter((c) => c.nombre.toLowerCase().includes(busqueda.toLowerCase()))
                .map((cancion, index) => (
                  <li key={index}>
                    <span onClick={() => {
                      setPlaylistActiva("Locales");
                      setCanciones(cancionesLocales.map((c) => c.url));
                      playSong(index);
                    }}
                    >
                      🎵 {cancion.nombre}
                    </span>
                    <button
                      className="btn-eliminar"
                      onClick={() =>
                        setCancionesLocales(cancionesLocales.filter((_, i) => i !== index))
                      }
                    >
                      🗑
                    </button>
                  </li>
                ))}
              {cancionesLocales.length === 0 && <li>No hay canciones cargadas</li>}
            </ul>
          </section>
        )}

        
        {activeSection === "chats" && (
          <section id="chats" className="seccion-activa">
            <h2>Chats</h2>
            <div className="chat-container">
              <div className="chat-list">
                <div className="chat-user" onClick={() => setActiveUser("Pipi")}><span> usuario1</span></div>
                <div className="chat-user" onClick={() => setActiveUser("Lucho")}><span>usuario2</span></div>
              </div>
              <div className="chat-window">
                <div className="chat-header">{activeUser ? `Chat con ${activeUser}` : "Elegí un chat"}</div>
                <div className="chat-messages">
                  {messages.map((msg, i) => (
                    <div key={i} className={`msg ${msg.propio ? "own" : "other"}`}>{msg.text}</div>
                  ))}
                </div>
                {activeUser && (
                  <div className="chat-input">
                    <input
                      type="text"
                      placeholder="Escribí un mensaje..."
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          sendMessage(e.target.value);
                          e.target.value = "";
                        }
                      }}
                    />
                    <button onClick={() => {
                      const input = document.querySelector(".chat-input input");
                      if (input) {
                        sendMessage(input.value);
                        input.value = "";
                      }
                    }}>➤</button>
                  </div>
                )}
              </div>
            </div>
          </section>
        )}

       
        {activeSection === "ecualizador" && (
          <section id="ecualizador" className="seccion-activa">
            <h2>Ecualizador</h2>
            <p className="mensaje-proceso">El ecualizador está en proceso. Próximamente disponible.</p>
          </section>
        )}
      </main>

     
      {playlistActiva && (
        <div className="mini-reproductor">
          <div className="info">
            <strong>{playlistActiva}</strong>
            <span>{canciones[currentIndex]?.split("/").pop() || "Sin canción"}</span>
          </div>
          <div ref={progressContainerRef} onClick={handleProgressClick} className="barra-progreso-container">
            <div ref={progressRef} className="barra-progreso"></div>
          </div>
          <div className="controles">
            <button onClick={() => setIsShuffle(!isShuffle)}>🔀</button>
            <button onClick={prevSong}>⏮️</button>
            <button onClick={togglePlay}>{isPlaying ? "⏸️" : "▶️"}</button>
            <button onClick={nextSong}>⏭️</button>
            <button onClick={() => setIsRepeat(!isRepeat)}>🔁</button>
            <div className="volume-control">
              <button onClick={() => setVolume(volume === 0 ? 1 : 0)}>
                {volume === 0 ? "🔇" : "🔊"}
              </button>
              <input type="range" min="0" max="1" step="0.01" value={volume} onChange={(e) => setVolume(parseFloat(e.target.value))} />
            </div>
          </div>
        </div>
      )}

     
      <nav className="botonera">
        <button className={`btn-nav ${activeSection === "inicio" ? "activo" : ""}`} onClick={() => setActiveSection("inicio")}>Inicio</button>
        <button className={`btn-nav ${activeSection === "buscar" ? "activo" : ""}`} onClick={() => setActiveSection("buscar")}>Buscar</button>
        <button className={`btn-nav ${activeSection === "descargas" ? "activo" : ""}`} onClick={() => setActiveSection("descargas")}>Descargas</button>
        <button className={`btn-nav ${activeSection === "chats" ? "activo" : ""}`} onClick={() => setActiveSection("chats")}>Chats</button>
        <button className={`btn-nav ${activeSection === "ecualizador" ? "activo" : ""}`} onClick={() => setActiveSection("ecualizador")}>Ecualizador</button>
      </nav>

      <audio ref={audioRef}></audio>
    </div>
  );
}
