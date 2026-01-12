import { useState } from "react"
import "./register-page.css"
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth, db } from "../../firebase-config";
import {  NavLink, useNavigate } from "react-router";
import { ref, set } from "firebase/database";
import Products from "../Products/Products";

export default function RegisterPage(){

    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [contact, setContact] = useState("");

    function registerUser(e){
        e.preventDefault();

        createUserWithEmailAndPassword(auth, email, password)
        .then((userCredential) => {

            const user = userCredential.user;

            return set(ref(db, `users/${user.uid}`), {
                firstName,
                lastName,
                contact,
                email
            });
        })
        .then(() => {
            alert("Account created successfully!");
            navigate("/home"); 
        })
        .catch((error) => {
            alert(error.message);
        });
    }

    return(
        <>

        <div className="container-register">

            
                    <div className="large-logo" >

                        <img src={`${import.meta.env.BASE_URL}large-logo.png`} alt="logo"></img>

                    </div>

        <form className="form">
            <p className="form-title">Create An Account</p>

            <div className="name">
            <div className="input-name">
                <label>First Name:</label>
                <input onChange={(e)=>setFirstName(e.target.value)} type="text" placeholder="Enter first name" />
            </div>

            <div className="input-name">
                <label>Last Name:</label>
                <input onChange={(e)=>setLastName(e.target.value)} type="text" placeholder="Enter last name" />
            </div>
            </div>

            <div className="input-container">
                <label>Contact number:</label>
                <input onChange={(e)=>setContact(e.target.value)} type="number" placeholder="Enter contact number" />
            </div>

            <div className="input-container">
                <label>Email:</label>
                <input onChange={(e)=>setEmail(e.target.value)} type="email" placeholder="Enter email" />
            </div>

            <div className="input-container">
                <label>Password:</label>
                <input onChange={(e)=>setPassword(e.target.value)} type="password" placeholder="Enter password" />
            </div>

            <button onClick={registerUser} className="submit">
                Register
            </button>

            <p className="signup-link">
                Already have an account? <NavLink to="/login">Log in here</NavLink>
            </p>
        </form>
        </div>
        <Products></Products>
        </>
    )
}
