import React, { useState } from 'react';
import '../App.css';
import MiniPlayer from './MiniPlayer.tsx'
import type {screen} from '../App.tsx'
import MainPlayer from './MainPlayer.tsx';

function MusicList({setScreenAt, setPlaying, playing,isClickedMl, setIsClickedMl} : { setScreenAt : React.Dispatch<React.SetStateAction<screen>>, setPlaying : React.Dispatch<React.SetStateAction<string | null>>, playing : string | null,isClickedMl: boolean,setIsClickedMl: React.Dispatch<React.SetStateAction<boolean>>}) {
    setScreenAt("MusicList")
    const [music, setMusic] = useState([
        {title: "Someone", duration: 90},
        {title : "Parity", duration: 120},
        {title : "Vome", duration: 190},
        {title : "Aefxxcvcxvxvcxcccccccccccccccccccccvdfvccccccccccccccccccccccccxvcdxcvdxcv", duration: 160}
    ])

    let test = (index0 : number) => console.log("yay" + index0);

    

    const clickml = function (indexi : number){
        test(indexi)
        setIsClickedMl(true) 
        setPlaying(music[indexi].title)
    }


    function hdown(e : React.MouseEvent<HTMLDivElement>){
        e.currentTarget.style.backgroundColor = '#252530fa'
        
    }

    function hup(e : React.MouseEvent<HTMLDivElement>){
        e.currentTarget.style.backgroundColor = ''
    }

    const list = music.map((m,index) => (
            <div key={index} className='list' onClick={function(){clickml(index)}} onMouseOver={(e)=>hdown(e)} onMouseOut={(e)=>hup(e)}>
                <img className='img' width="35" height="35" />
                <h1 key={m.title} className='title'>{m.title}</h1>
                <p className='duration'>{m.duration}</p>
        </div>
    ))

    return(
        <>
        <div>
            {list}
        </div>
        {(isClickedMl)?<MiniPlayer setScreenAt = {setScreenAt} playing={playing}/>: ''}
        </>
    )
}

export default MusicList
