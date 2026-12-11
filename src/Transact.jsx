import { useState, useEffect } from "react";
import './App.css'

function Transact({ account = []}) {
    const [customer, setCustomer] = useState("");
    const [amount, setAmount] = useState("");
    const [balance, setBalance] = useState(null);
    const [message, setMessage] = useState("");

    const checkBal = async () => {
        const res = await fetch(`http://localhost:7070/balance/${customer}`);
        const data = await res.json();
        setBalance(data);
        setMessage(`Balance for ${data.nom}: N${data.opening}`);
    };

    const handleTrans = async (section) => {
        setMessage("");
        const url = section === "deposit" ? "http://localhost:7070/deposit" : "http://localhost:7070/withdraw";
        

        const res = await fetch(url, {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({customer: customer, amount: Number(amount)}),

        });

        const data = await res.json();

        if (!res.ok) {
            setMessage(data.error); //to show invalid amount
            alert(data.error);
            return;
        }

        setMessage(data.message);
        alert(data.message)
        checkBal(); // refresh balance
    };

    return (
        <div className="transact-page">
            <div className="transact-card">
            <h2>TRANSACTIONS</h2>
            <p className="subtitle">Deposit, Withdraw & Check Balance</p>

         <label>Select Customer</label>   
        <select className="custom" value={customer} onChange={(e) => setCustomer(e.target.value)}>
            <option value="">Select Customer</option>
            
            {(account || []).map((d)=> (
                <option key={d.did} value={d.did}>{d.nom}</option>
            ))}

        </select>
            <label>Amount</label>
        <input type="number" placeholder="Amount" value={amount} onChange={(e)=> setAmount(e.target.value)} />
            <div className="btn-row">
                <button className="btn dep" onClick={() => handleTrans("deposit")}>DEPOSIT</button>
                <button className="btn with" onClick={() => handleTrans("withdraw")}>WITHDRAW</button>
            </div>
        
        <button className="btn bal" onClick={checkBal}>Check Balance</button>

        {message && <p className="message">{message}</p>}
        {balance && <h3>Balance Left: N{balance.opening}</h3>}

        </div>
        </div>
    );
    
}

export default Transact;
