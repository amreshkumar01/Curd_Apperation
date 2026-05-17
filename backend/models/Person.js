const mongoose = require('mongoose')

const UseSchema = new mongoose.Schema({
    Name:String,
    Email:String,
    Password:String,
    Address:String,
    Course:String
})
module.exports = mongoose.model('Data', UseSchema)