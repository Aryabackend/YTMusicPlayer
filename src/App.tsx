import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import SearchBar from './components/SearchBar.tsx' 
import MusicList from './components/MusicList.tsx'
import MainPlayer from './components/MainPlayer.tsx'
import MiniPlayer from './components/MiniPlayer.tsx'
import isClickedMl from './components/MusicList.tsx'

export type screen = 'MusicList' | 'MainPlayer' | 'MiniPlayer';

function App() {

  const [screenAt, setScreenAt] = useState<screen>('MusicList');
  const [playing, setPlaying] = useState<string | null>(null)
  const [isClickedMl, setIsClickedMl] = useState(false);

  if(screenAt == 'MusicList'){
    return(
      <>
      <section id = "top">
        <SearchBar />
      </section>
      <section id = "center">
        <MusicList setScreenAt = {setScreenAt} setPlaying = {setPlaying} playing = {playing} isClickedMl = {isClickedMl} setIsClickedMl = {setIsClickedMl}/>
      </section>
      </>
    )
  }else if (screenAt == 'MainPlayer'){
    return(
      <MainPlayer setScreenAt = {setScreenAt} playing={playing}/>
    )
  }
}

export default App
