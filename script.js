import express from "express";
import dotenv from "dotenv"

const app = express();
dotenv.config();

const USER = process.env.USER;
const PASSWORD = process.env.PASSWORD;
  
app.get("/Credentials",(req, res)=>{
    console.log(`
    Usuario : ${USER}
    Password : ${PASSWORD}
    `)
});

app.listen(3000, ()=>{
    console.log("Servidor corriendo en el puerto 3000");
});