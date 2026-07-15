import { useState } from "react";

export default function App() {
  const [mood, setMood] = useState("")
  const [songs, setSongs] = useState([])
  const [loading, setLoading] = useState(false)

  async function fetchSongs() {
    if(!mood) return;

    setLoading(true)

    try{
      const rest = await fetch(`http://localhost:3000/api/music?mood=${mood}`);
      const data = await rest.json();
      setSongs(data)
    } catch(err){
      console.log("Error fetching songs:", err)
    }

    setLoading(false)
  }

  return (
    <div>
      <h1>Moodify</h1>
      <input 
      type="text" 
      placeholder="Enter your mood (e.g. happy, sad, relaxed"
      value={mood} 
      onChange={(e) => setMood(e.target.value)}
      />
      <button onClick={fetchSongs}>
        {loading ? "Loading..." : "Get Songs"}
      </button>

      {songs.length === 0 ? (
        <p>No songs yet - enter a mood above!</p>
      ) : (
        songs.map((song, index) => (
          <div key={index} className="song">
            <strong>{song.name}</strong> - {song.artist}
            <br />
            <a href={song.url} target="_blank" rel="noreferrer">
              Listen on Spotify
            </a>
          </div>
        ))
      )}
    </div>
  )
}