
import "./footer.css"

export default function Footer(){

    return(

        <>

        <footer>

            <div className="footer-container">

                <div className="row" >

                    <div className="col" >

                        <h2>Contact Us</h2> 
                        <ul>
                        
                        <li>Calumpit, Bulacan, Philippines</li>
                        <li>reimierreyes0221@gmail.com</li>
                        <li>+63 961 945 3262</li>
                        </ul>  

                    </div>

                    <div className="col" >

                        <h2>Sitemap</h2>
                        <ul>

                            <li>Cart</li>
                            <li>Home</li>
                            <li>Contact Us</li>
                            <li>Profile</li>

                        </ul>

                    </div>

                    <div className="col" >

                        <h2>Partners</h2>
                        <ul>

                            <li>Dummy JSON</li>
                            <li>Firebase</li>
                            <li>UIverse</li>

                        </ul>

                    </div>

                </div>

                <div className="row">

                    <p>
                        ©2025 shopexpress.reimier.dev | Terms of Service | Provacy Policy
                    </p>

                </div>

            </div>


        </footer>
        
        </>
    )
}