const express = require("express");

const app = express();

app.use(express.json());

app.get('/health',function(req,res){
    res.json({
        "message":"I'm alive!"
    })
})

app.listen(3000, function(){
    console.log("Server has started")
})