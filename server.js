const express=require("express");
const mysql=require("mysql");
const cors=require("cors");
const app=express();
const PORT=5000;
const server=mysql.createConnection({
    host:"localhost",
    user:"root",
    password:"",
    database:"demosignup"
})
app.use(cors());
app.use(express.json());
app.post('/api/data',(req,res)=>{
    const{name,email,password}=req.body;
    console.log(`Receive Data : ${name} : ${email} : ${password}`);
    server.query(`insert into demosig(name,email,password)values('${name}','${email}','${password}')`);
    res.json({message : 'Data insert successully'});
})
app.listen(PORT,()=>{
    console.log(`Server running on http://localhost:${PORT}`);
})