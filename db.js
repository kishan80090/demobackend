const mysql=require("mysql");
const db=mysql.createConnection({
    host:"localhost",
    user:"root",
    password:"",
    database:"demosignup"
})
db.connect(error=>{
    if(error) throw error;
    console.log("Mysql connected successfully");
})
module.exports=db;