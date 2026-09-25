import type React from 'react'
import type {screen} from '../App'
import '../App.css'


export default function MainPlayer({ setScreenAt, playing } : { setScreenAt? : React.Dispatch<React.SetStateAction<screen>>, playing? : string | null }){
    const click = function(){
        setScreenAt?.('MusicList')
    }
    return(
        <div className='topmain'>
            <div onClick={click}>
                back
            </div>
            <div className='mainTittle'>
                hello {playing}
            </div>
            <div className='musicList'>
                music list
            </div>
        </div>
        
    )
}
