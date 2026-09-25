import { useEffect, useState } from 'react'
import '../App.css'
import lowVolume from '../assets/low-volume.png'
import MusicList from './MusicList';
import type {screen} from '../App.tsx'
import MainPlayer from './MainPlayer.tsx';



export default function MiniPlayer({playing, setScreenAt} : {playing? : string | null, setScreenAt? : React.Dispatch<React.SetStateAction<screen>>}) {
    const [isClicked, setIsClicked] = useState(false);

    const click = function(e : React.MouseEvent<HTMLDivElement, MouseEvent>){
        if((e.target as HTMLElement).className == 'miniPlayerBase' || (e.target as HTMLElement).className == 'mainControl'){
            setIsClicked(true)
            console.log(isClicked);
        }else{
            console.log((e.target as HTMLElement).className)
            console.log(isClicked)
        }
    }



    if(isClicked){
        setScreenAt?.('MainPlayer')
    }else{
        return(
            <div className='miniPlayerBase' onClick={(e) => click(e)}>
                <div className='mainControl' onClick={(e) => click(e)}>
                    <div className='titleMP'>
                        Now Playing : {playing}
                    </div>
                    <div className='player'>
                        <button className='prev'>
                            Prev
                        </button>
                        <button className='playpause'>
                            Play/Pause
                        </button>
                        <button className='next'>
                            Next
                        </button>
                    </div>
                    <div className='durationSlide'>
                        <button className='durationSlider'>
                        </button>
                    </div>
                    
                </div>
                <div className='Volume'>
                    <img src={lowVolume} width='30' height='30'/>
                </div>      
            </div>
        )
    }
    
}
