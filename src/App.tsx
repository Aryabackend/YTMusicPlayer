import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import SearchBar from './components/SearchBar.tsx' 
import MusicList from './components/MusicList.tsx'
import MainPlayer from './components/MainPlayer.tsx'
import MiniPlayer from './components/MiniPlayer.tsx'







export type screen = 'MusicList' | 'MainPlayer' | 'MiniPlayer';

function App() {

  let test = (index0 : number) => console.log("yay" + index0);

  const [isClickedMl, setIsClickedMl] = useState(false);

  const clickml = function (indexi : number){
  test(indexi)
  setIsClickedMl(true)
  }

  const [screenAt, setScreenAt] = useState<screen>('MusicList');
  if(screenAt == 'MusicList'){
    return(
      <>
      <section id = "top">
        <SearchBar />
      </section>
      <section id = "center">
        <MusicList clickml = {clickml} />
      </section>
      <section id = "bottom">
        {(isClickedMl) ? <MiniPlayer />: ''}
      </section>
      </>
    )
  }else if (screenAt == 'MainPlayer'){
    return(
      <MainPlayer setScreenAt = {setScreenAt}/>
    )
  }
}

export default App
