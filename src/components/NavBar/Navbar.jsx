
import { NavLink } from "react-router"

import "./navbar.css"
import { useState } from "react";

export default function NavBar(){

    const [category, setCategory] = useState([]);

    return(

        <>

            <nav>

                <div id="brand-container">

                <img src={`${import.meta.env.BASE_URL}logo.png`} alt="logo"></img>

                </div>

                
                <div id="search">

                <input onChange={(e)=>setCategory(e.target.value)} type="text" placeholder="Search for smartphones..."></input>

                <NavLink to={`/category/${category}`} id="searchBtn">
                    <i class="fa-solid fa-magnifying-glass"></i>
                </NavLink>

                </div>

                <div className="links">
             
                <NavLink to="/cart"> <i class="fa-solid fa-cart-shopping"></i> Cart</NavLink>
                <NavLink to="/cart"> <i class="fa-solid fa-box"></i> Orders</NavLink>
                <NavLink to="/home"> <i class="fa-solid fa-shop"></i> Home</NavLink>
                <NavLink to="/contact"  > <i class="fa-solid fa-message"></i> Contact</NavLink>
                <NavLink to="/login"> <i class="fa-solid fa-circle-user"></i> Log In</NavLink> 
                    
                </div>


            </nav>
        
        </>
    )
}