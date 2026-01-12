import { NavLink } from "react-router";
import "./profile-page.css";
import { auth, db } from "../../firebase-config";
import { useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { get, ref, update } from "firebase/database";
import Products from "../Products/Products";

export default function Setup() {

    const [user, setUser] = useState();
    const [userData, setUserData] = useState();

    const [firstName, setFirstName] = useState();
    const [lastName, setLastName] = useState();
    const [contact, setContact] = useState();

    const [city, setCity] = useState();
    const [street, setStreet] = useState();
    const [unit, setUnit] = useState();

    useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (u) => {
        if (!u) {
        setUser(null);
        setUserData(null);
        return;
        }

        setUser(u);

        try {
        const snapshot = await get(ref(db, `/users/${u.uid}`));
        setUserData(snapshot.val() || {});
        } catch (e) {
        console.error(e);
        setUserData({});
        }
    });

    return () => unsub();
    }, []);


    function saveData() {

        const data = {
            firstName: firstName ?? userData.firstName,
            lastName:  lastName  ?? userData.lastName,
            contact:   contact   ?? userData.contact,
            city: city ?? userData.city,
            street:  street  ?? userData.street,    
            unit:   unit   ?? userData.unit
        };

        update(ref(db, `/users/${user.uid}`), data).then(() => {
            window.location.href = "/home";
        });
    }

    function logOut() {
        auth.signOut();
    }

    return (
        <>
            {user && userData &&

                <div className="profile-container">

                    <div className="large-logo" >

                        <img src={`${import.meta.env.BASE_URL}large-logo.png`} alt="logo"></img>

                    </div>

                    <div className="profile">

                        <h3 id="prof-title" >PROFILE</h3>

                        <div className="profile-edit">
                            <div className="name">
                                <div className="input-name">

                                    <label>First Name:</label>
                                    <input defaultValue={userData.firstName} onChange={(e) => setFirstName(e.target.value)} type="text" placeholder="First Name"/>
                                </div>

                                <div className="input-name">

                                    <label>Last Name:</label>
                                    <input defaultValue={userData.lastName} onChange={(e) => setLastName(e.target.value)} type="text" placeholder="Last Name" />
                                </div>
                            </div>

                            <label>Contact number::</label>
                            <input defaultValue={userData.contact} onChange={(e) => setContact(e.target.value)}  type="text" placeholder="Contact Number"  />
                            <label>City/Region/District:</label>
                            <input defaultValue={userData.city} onChange={(e) => setCity(e.target.value)}  type="text" placeholder="e.g., Manila"  />
                            <label>Street/Building name:</label>
                            <input defaultValue={userData.street} onChange={(e) => setStreet(e.target.value)}  type="text" placeholder="e.g., Rizal street"  />
                            <label>Unit/Floor:</label>
                            <input defaultValue={userData.unit} onChange={(e) => setUnit(e.target.value)}  type="text" placeholder="e.g., 143, 3rd floor"  />
                        </div>

                        <button className="submit" onClick={saveData}>Save</button>

                        <p className="logout-link">
                            <NavLink to="/" onClick={logOut}>Sign Out</NavLink>
                        </p>

                    </div>

                </div>
                
            }

            <Products />
            
        </>
    );

}
