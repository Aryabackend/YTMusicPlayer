import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import SearchBar from './components/SearchBar.tsx' 
import MusicList from './components/MusicList.tsx'


function App() {
  return(
    <>
      <section id = "top">
        <SearchBar />
      </section>
      <section id = "center">
        <MusicList />
      </section>
      <section id='bottom'>

      </section>
    </>
  );
}

export default App
