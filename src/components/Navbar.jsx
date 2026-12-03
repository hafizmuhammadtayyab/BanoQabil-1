import { Search } from 'lucide-react';


export default function NavBar(){

    return(
        <>

            <header>
                <nav>
                    <h1 style={{ fontSize: '1.5rem' , gap:'2px' }}>
                        <i>
                            <a href="#">
                                <div><img src="./logo.png" alt="logo" id="logo" /></div>
                              
                              Tayyab
                            </a>
                        </i>
                    </h1>
                    <div style={{width:'28vw', display: 'flex', justifyContent:'center', alignItems:'center'}}>
                        <button id='search-btn'>
                            <Search  color="#780000" id='search-icon' />
                        </button>

                        <input type="Search" placeholder=' Search...' id='search' />
                        
                    </div>
                    <div id='link-btn'>
                        <a href="#home">Home</a>
                        <a href="#about">About us</a>
                        <a href="#services">Services</a>
                        <a href="#contact">Contact</a>
                    </div>
                </nav>
            </header>


        </>
    )
}