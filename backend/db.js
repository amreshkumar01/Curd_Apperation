const mongoose = require('mongoose')

mongoURL = "mongodb://127.0.0.1:27017/Bihar";
mongoose.connect(mongoURL)

const db = mongoose.connection;
db.on('conntected',()=>{
    console.log('Data base not');
    
})
db.once('open',()=>{
    console.log('Data bases Connected');
    
})