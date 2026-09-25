import '../App.css'
import react from '../assets/react.svg'

function SearchBar(){
    
    return(
        <div className='base1' >
            <div className='base2'>
                <div className='searchBar'>
                    <input className = 'search' type='text' placeholder='Search' />
                    <button className = 'find' type='button'><img src= {react} width={20} height={10}/></button>
                </div>
            </div>
        </div>
        
    )

    
}

export default SearchBar