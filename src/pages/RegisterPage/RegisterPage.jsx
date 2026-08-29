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

  return (
    <div className="auth-page-wrapper">
      <div className="container-register">
        <div className="large-logo">
          <img src={`${import.meta.env.BASE_URL}large-logo.png`} alt="Shop Express Logo" />
        </div>

        <form className="form" onSubmit={registerUser}>
          <h2 className="form-title">Create An Account</h2>

          <div className="name-row">
            <div className="input-container">
              <label htmlFor="reg-first">First Name:</label>
              <input
                id="reg-first"
                onChange={(e) => setFirstName(e.target.value)}
                type="text"
                placeholder="First name"
                required
              />
            </div>

            <div className="input-container">
              <label htmlFor="reg-last">Last Name:</label>
              <input
                id="reg-last"
                onChange={(e) => setLastName(e.target.value)}
                type="text"
                placeholder="Last name"
                required
              />
            </div>
          </div>

          <div className="input-container">
            <label htmlFor="reg-contact">Contact number:</label>
            <input
              id="reg-contact"
              onChange={(e) => setContact(e.target.value)}
              type="tel"
              placeholder="Enter contact number"
              required
            />
          </div>

          <div className="input-container">
            <label htmlFor="reg-email">Email:</label>
            <input
              id="reg-email"
              onChange={(e) => setEmail(e.target.value)}
              type="email"
              placeholder="Enter email"
              required
            />
          </div>

          <div className="input-container">
            <label htmlFor="reg-pass">Password:</label>
            <input
              id="reg-pass"
              onChange={(e) => setPassword(e.target.value)}
              type="password"
              placeholder="Enter password"
              required
            />
          </div>

          <button type="submit" className="submit">
            Register
          </button>

          <p className="signup-link">
            Already have an account? <NavLink to="/login">Log in here</NavLink>
          </p>
        </form>
      </div>
      <Products />
    </div>
  );
}
