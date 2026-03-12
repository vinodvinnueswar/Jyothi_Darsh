import React, { useEffect, useRef, useState } from "react";

const MusicPlayer = () => {
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    const audio = audioRef.current;

    const startAudio = () => {
      audio.play()
        .then(() => setPlaying(true))
        .catch(() => {});
      document.removeEventListener("click", startAudio);
    };

    // try autoplay
    audio.play().then(() => {
      setPlaying(true);
    }).catch(() => {
      // if blocked, wait for first click
      document.addEventListener("click", startAudio);
    });

  }, []);

  const toggleMusic = () => {
    const audio = audioRef.current;

    if (playing) {
      audio.pause();
    } else {
      audio.play();
    }

    setPlaying(!playing);
  };

  return (
    <div className="music-container">
      <audio ref={audioRef} loop autoPlay>
        <source src="/music/classic_Music.mp3" type="audio/mp3" />
      </audio>

      <button onClick={toggleMusic} className={playing ? "spin" : ""}>
        {playing ? "🎵" : "🔇"}
      </button>
    </div>
  );
};

export default MusicPlayer;