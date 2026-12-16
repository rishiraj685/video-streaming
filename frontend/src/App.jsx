import { useState } from 'react'

import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import VideoPlayer from './videoPlayer'
import {useRef} from 'react'


function App() {
  const playerRef = useRef(null)
  const videoLink ="http://localhost:8000/uploads/courses/515baa48-8101-45ad-8d05-3a2da677234c/index.m3u8"

  const videoPlayerOptions={
    controls:  true,
    responsive:true,
    fluid:true,
    sources:[
      {
        src:videoLink,
        type: "application/x-mpegURL"
      }
    ]
  };

  const handlePlayerReady = (player) =>{
    playerRef.current = player;

    player.on("waiting",()=>{
      videojs.log("player is waiting");
    });

    player.on("dispose",() =>{
      videojs.log("player will dispose");
    });
  };

  return (
    <>
      <div>
        <h1>Video Player</h1>
        
        <VideoPlayer
        options = {videoPlayerOptions}
        onReady={handlePlayerReady}
        
        />
      </div>
    </>
  );
}

export default App;
