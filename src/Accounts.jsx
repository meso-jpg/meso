import { useState, useEffect } from "react";
import {Link} from 'react-router-dom'
import './App.css'

function Accounts() {
  const [account, setAccount] = useState([]);
  const [nom, setNom] = useState("");
  const [phone, setPhone] = useState("");
  const [dob, setDob] = useState("");
  const [email, setEmail] = useState("");
  const [marital, setMarital] = useState("");
  const [address, setAddress] = useState("");
  const [opening, setOpening] = useState("");
 

     useEffect(()=>{
        fetch("http://localhost:7070/details")
        .then(res => res.json())
        .then(data => setAccount(data))
    }, []);

    const handleSubmit = async (e)=>{
      e.preventDefault();

      const newCustomer = {nom, phone, dob, email, marital, address, opening};
      console.log(newCustomer);

    const res = await fetch("http://localhost:7070/details", {
            method: "POST",
            headers: {"Content-Type": "application/json"},
           body: JSON.stringify(newCustomer),
        });

        const newAccount = await res.json();
        console.log("Saved:", newAccount);

        setAccount([...account, newAccount]);
        alert(`Welcome ${nom}, your account has been created`);


        setNom("");
        setPhone("");
        setDob("");
        setEmail("");
        setMarital("");
        setAddress("");
        setOpening("");
    };

    return(
      <div>
        <header>
          <h1>PROVIDUS BANK</h1>
          <p>Building Massive Wealth Just For You!</p>
        </header>

        <form className="login" onSubmit={handleSubmit}>
          <label htmlFor="account">REGISTRATION FORM</label>

          <div className="field">
          <label htmlFor="nom">FULL NAME:</label> 
          <input className="login-form" value={nom} onChange={(e)=>setNom(e.target.value)} placeholder="Full Name" />
          </div>

          <div className="field">
            <label htmlFor="phone">PHONE NUMBER:</label>
          <input className="login-form" value={phone} onChange={(e)=>setPhone(e.target.value)} placeholder="+234" />
          </div>
          
          <div className="field">
            <label htmlFor="dob">DATE OF BIRTH:</label>
            <input className="login-form" value={dob} onChange={(e)=>setDob(e.target.value)} placeholder="27/02" />
          </div>

          <div className="field">
            <label htmlFor="email">EMAIL:</label>
            <input className="login-form" value={email} onChange={(e)=>setEmail(e.target.value)} placeholder="gmail" />
          </div>

          <div className="field">
            <label htmlFor="marital">MARITAL STATUS:</label>
            <input className="login-form" value={marital} onChange={(e)=>setMarital(e.target.value)} placeholder="single" />
          </div>

          <div className="field">
            <label htmlFor="address">ADDRESS:</label>
            <input className="login-form" value={address} onChange={(e)=>setAddress(e.target.value)} placeholder="FCT" />
          </div>

          <div className="field">
            <label htmlFor="opening">OPENING BALANCE</label>
          <input className="login-form" value={opening} onChange={(e)=>setOpening(e.target.value)} placeholder="300,000" />
         </div>

         <button onSubmit={handleSubmit}>REGISTER</button>
         </form>
         <h2>ALL REGISTERED</h2>
         {account.map((d)=>(
          <p key={d.did}>{d.nom}, {d.phone}, {d.dob}, {d.email}, {d.marital}, {d.address}, {d.opening}</p>
         ))}
      </div>

      
    );
}

export default Accounts;
