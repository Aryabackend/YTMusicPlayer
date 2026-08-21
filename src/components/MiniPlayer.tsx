import { useState } from 'react'
import '../App.css'
import lowVolume from '../assets/low-volume.png'
import MainPlayer from './MainPlayer';

export default function MiniPlayer(){
    const [isClicked, setIsClicked] = useState(false);

    const click = function(){
        setIsClicked(true);
        console.log(isClicked)
    }

    if(isClicked){
        return(
            <div>
                asd
            </div>
        )
    }else{
        return(
            <div className='miniPlayerBase' onClick={click}>
                <div className='mainControl'>
                    <div className='titleMP'>
                        Now Playing : hgjkhjkhjsssssssssssssssssssssssssssssssssssssssssssssssssssssshsadsssssssssssssssssssssssssssssssssskhjkhnbjhfvyjhkgbjhbgjfgiyhjtfguygiuy
                    </div>
                    <div className='player'>
                        <button>
                            Prev
                        </button>
                        <button>
                            Play/Pause
                        </button>
                        <button>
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
