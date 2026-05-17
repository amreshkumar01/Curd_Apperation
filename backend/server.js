const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')
const db = require('./db')
const Person = require('./models/Person')

const app = express();
app.use(cors())
app.use(express.json())

app.get('/',function(req,res){
    res.send('Hello Api')
})
app.post('/register',async(req,res)=>{
    try {
         const {Name, Email, Password, Address, Course} = req.body;
    const newData = Person({
        Name,
        Email,
        Password,
        Address,
        Course
    })
    const saveUser = await newData.save()
    res.status(201).json(saveUser)
    } catch (error) {
        res.status(500).json({error:'inter server'})
    }

})

app.listen(4000, ()=>{
    console.log('Server is Runing');
    
})