const express = require('express');
const router = express();
const data = require("./user.js")

router.get("/create", async function(req, res){
    const user1 = await data.create({
        username: "Navi",
        age: 19,
        surname: "don't know"
    })
    res.send(user1)
})

router.listen(3000)