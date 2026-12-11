const express = require('express');
const cors = require('cors');
const mysql = require('mysql2');

const app = express();
app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
host:'localhost',
user:'root',
password:'',
database:'bank'
});

db.connect(err => {
    if (err) console.log("DB not connected:", err);
    else console.log("DB connected succesfully!")
});

app.get('/details', (req, res)=>{
    db.query("SELECT * FROM register", (err, results)=>{
      if (err) {
            return
        res.status(404).json({error: err.message});
        }
        res.json(results);
    });
    });

app.post('/details', (req, res)=>{
    const {nom, phone, dob, email, marital, address, opening} = req.body;

    console.log("New customer:", req.body);

    const sql = "INSERT INTO register (nom, phone, dob, email, marital, address, opening) VALUES (?, ?, ?, ?, ?, ?, ?)";
    db.query(sql, [nom, phone, dob, email, marital, address, opening], (err, result)=>{
       if (err) { return 
        res.status(404).json({error: err.message});
       }

        const newAccount = {did: result.insertId, nom, phone, dob, email, marital, address, opening};
        res.json(newAccount)
       
    });
});

//check balance
app.get('/balance/:did', (req, res)=>{
    db.query("SELECT nom, opening FROM register WHERE did = ?", [req.params.did], (err, results)=> {
        if (err) return res.status(500).json({error: err.message}); 
            if (results.length === 0) return res.status(404).json({error: "Customer not found"});
            res.json(results[0]);
       
    });
});

//deposit
app.post('/deposit', (req, res)=>{
    const {customer, section, amount} = req.body;
    console.log('Deposit:', req.body);

    db.query("UPDATE register SET opening = opening + ? WHERE did = ?", [customer, amount], (err)=>{
        if (err) return res.status(500).json({error: err.message});
        db.query("INSERT INTO transact (customer, section, amount) VALUES (?, 'deposit', ?)", [customer, section, amount]);
        //console.log(customer);
        console.log(req.body);

        res.json({message: "Deposit successful"});
    });
});

//withdrawal
app.post('/withdraw', (req, res)=>{
    const {customer, amount} = req.body;
    console.log("withdraw:", req.body);

    //check balance
   db.query("SELECT opening FROM register WHERE did =  ?", [customer], (err, results)=>{
    if (err) return res.status(500).json({error: err.message});
     if(results.length === 0) return res.status(400). json({error: "Customer not found"});

     const balance = results[0].opening;

     //the check you want
     if(amount <= 0) {
        return res.status(400).json({error: "INVALID AMOUNT"});
     }

     db.query("UPDATE register SET opening = opening - ? WHERE did = ?", [amount, customer], (err)=>{
        if (err) return res.status(500).json({error: err.message});
        db.query("INSERT INTO transact (customer, section, amount) VALUES (?, 'withdraw', ?)", [customer, section, amount]);
        res.json({message: "Withdrawal successful", newBalance: balance - amount});
    });
   });

        
});

app.listen(7070, () => console.log("Backend running for http://localhost:7070"));