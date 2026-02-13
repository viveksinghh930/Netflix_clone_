import express from "express" ;
import mongoose from "mongoose" ;
import db from "./config/db.js" ;
import dotenv from "dotenv" ;
import cors from "cors" ;


dotenv.config() ;
const app = express() ;
db();

app.use(cors());
app.use(express.urlencoded({extended: true})) ;
app.use(express.json()) ;

app.get("/", (req, res) => {
    res.send("api is working...") ;
})

const PORT = process.env.PORT || 8801 ;
app.listen(PORT, () => {
    console.log("Backend server is running on port " + PORT) ;
});