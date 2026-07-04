const express = require("express");

const app = express();

app.use("/about",(req,res)=>{
    res.send("Hello ji,kese ho aap");
})

app.use("/contact",(req,res)=>{
    res.send("This is my contact page");
})
app.listen(4000,()=>{
    console.log("Listening at post no. 4000");
})