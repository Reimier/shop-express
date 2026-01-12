
import { NavLink } from "react-router"
import "./categories.css"

export default function Categories(){

    return(

        <>

            <nav className="categories-container">

                <div className="categories" >
             
                <NavLink to={`/category/beauty`}>Beauty</NavLink>
                <NavLink to={`/category/fragrances`}>Fragrances</NavLink>
                <NavLink to={`/category/furniture`}>Furniture</NavLink>
                <NavLink to={`/category/groceries`}>Groceries</NavLink>
                <NavLink to={`/category/kitchen-accessories`}>Kitchen-accessories</NavLink>
                <NavLink to={`/category/smartphones`}>Smartphones</NavLink>
                <NavLink to={`/category/laptops`}>Laptops</NavLink>
                <NavLink to={`/category/mens-shirts`}>Mens-shirts</NavLink>
                <NavLink to={`/category/mens-shoes`}>Mens-shoes</NavLink>
                <NavLink to={`/category/womens-bags`}>Womens-bags</NavLink>
                <NavLink to={`/category/womens-dresses`}>Womens-dresses</NavLink>
                 
                </div>

            </nav>

        </>
    )
}