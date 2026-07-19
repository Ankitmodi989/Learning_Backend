const express = require("express");
const app =  express();
const main = require("./database");
const User = require("./Schema/user")

app.use(express.json());

// CRUD: create Read Update Delete

app.get("/info",async(req,res)=>{

    const ans = await User.find({});
    res.send(ans);

})

main()
.then(async()=>{
    console.log("Connected to DB")
    app.listen(3000,()=>{
        console.log("Listening at port 3000");
    })
})
.catch((err)=>console.log(err));
