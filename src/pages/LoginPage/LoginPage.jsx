import { useState } from "react"
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../../firebase-config";
import "./login-page.css"
import { NavLink, useNavigate } from "react-router";
import Products from "../Products/Products";

export default function LoginPage(){

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const navigate = useNavigate();
    
    function loginUser(e){
        e.preventDefault();

        signInWithEmailAndPassword(auth, email, password)
            .then(()=>{
                alert("Successfully logged in");
                navigate("/home"); 
            })
            .catch((error)=>{
                alert(error.message);
            });
    }

  return (
    <div className="auth-page-wrapper">
      <div className="container">
        <div className="large-logo">
          <img src={`${import.meta.env.BASE_URL}large-logo.png`} alt="Shop Express Logo" />
        </div>

        <form className="form" onSubmit={loginUser}>
          <h2 className="form-title">Welcome Back!</h2>

          <div className="input-container">
            <label htmlFor="login-email">Email:</label>
            <input
              id="login-email"
              onChange={(e) => setEmail(e.target.value)}
              type="email"
              placeholder="Enter email"
              required
            />
          </div>

          <div className="input-container">
            <label htmlFor="login-password">Password:</label>
            <input
              id="login-password"
              onChange={(e) => setPassword(e.target.value)}
              type="password"
              placeholder="Enter password"
              required
            />
          </div>

          <button type="submit" className="submit">
            Login
          </button>

          <p className="signup-link">
            Don't have an account?
            <NavLink to="/register"> Register here</NavLink>
          </p>
        </form>
      </div>
      <Products />
    </div>
  );
}
