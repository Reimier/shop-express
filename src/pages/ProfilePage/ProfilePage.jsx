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
    <div className="profile-page-wrapper">
      {user && userData && (
        <div className="profile-container">
          <div className="large-logo">
            <img src={`${import.meta.env.BASE_URL}large-logo.png`} alt="Shop Express Logo" />
          </div>

          <div className="profile">
            <h2 id="prof-title">PROFILE</h2>

            <div className="profile-edit">
              <div className="name-row">
                <div className="input-container">
                  <label htmlFor="prof-first">First Name:</label>
                  <input
                    id="prof-first"
                    defaultValue={userData.firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    type="text"
                    placeholder="First Name"
                  />
                </div>

                <div className="input-container">
                  <label htmlFor="prof-last">Last Name:</label>
                  <input
                    id="prof-last"
                    defaultValue={userData.lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    type="text"
                    placeholder="Last Name"
                  />
                </div>
              </div>

              <div className="input-container">
                <label htmlFor="prof-contact">Contact Number:</label>
                <input
                  id="prof-contact"
                  defaultValue={userData.contact}
                  onChange={(e) => setContact(e.target.value)}
                  type="text"
                  placeholder="Contact Number"
                />
              </div>

              <div className="input-container">
                <label htmlFor="prof-city">City / Region / District:</label>
                <input
                  id="prof-city"
                  defaultValue={userData.city}
                  onChange={(e) => setCity(e.target.value)}
                  type="text"
                  placeholder="e.g., Manila"
                />
              </div>

              <div className="input-container">
                <label htmlFor="prof-street">Street / Building Name:</label>
                <input
                  id="prof-street"
                  defaultValue={userData.street}
                  onChange={(e) => setStreet(e.target.value)}
                  type="text"
                  placeholder="e.g., Rizal street"
                />
              </div>

              <div className="input-container">
                <label htmlFor="prof-unit">Unit / Floor:</label>
                <input
                  id="prof-unit"
                  defaultValue={userData.unit}
                  onChange={(e) => setUnit(e.target.value)}
                  type="text"
                  placeholder="e.g., 143, 3rd floor"
                />
              </div>
            </div>

            <button className="submit" onClick={saveData}>Save</button>

            <p className="logout-link">
              <NavLink to="/" onClick={logOut}>Sign Out</NavLink>
            </p>
          </div>
        </div>
      )}

      <Products />
    </div>
  );
}
