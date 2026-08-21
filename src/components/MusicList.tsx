import React, { useState } from 'react';
import '../App.css';
import MiniPlayer from './MiniPlayer';'./MiniPlayer.tsx'

export default function MusicList({ clickml } : {clickml: (indexi: number) => void}) {
    const [music, setMusic] = useState([
        {title: "Someone", duration: 90},
        {title : "Parity", duration: 120},
        {title : "Vome", duration: 190},
        {title : "Ae", duration: 160}
    ])

    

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
        <div>
            {list}
        </div>
    )
}
