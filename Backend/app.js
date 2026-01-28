const express= require('express')
const app = express();
const userModel = require('./models/user');
const dbConnection = require('./config/db');

app.set('view engine', 'ejs')
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"))

app.post('/get-form-data', (req,res)=>{
    console.log (req.body)
    res.send('data received')
})

app.get('/', (req,res)=>{
    res.render('index')
})

app.get('/about', (req, res) => {
    res.send('hello about')
})

app.get('/profile', (req, res) => {
    res.send('Profile Page')
})

 app.post('/register',async(req,res)=>{
    const {username, email, password } =req.body // this we use to store the req into the varaible for creating the user by the data comming fron frontend. to perform any u require userModel. which is being taken.
    const newUser= await userModel.create({
        userName: username,
        email: email,
        password: password
    }
    )
    res.send(newUser)
})
 app.get('/get-Users',(req,res)=>{  //here inside find(//u can write a condition). // suppose u give a condition to find which is not present it gives a empty array.
    userModel.find().then((users)=>{
        res.send(users)
    })
 })

app.get('/update-user',async(req,res)=>{
    await userModel.findOneAndUpdate({
        userName: 'dg',
    },{
        userName:'Pranav'
    })
    res.send("user Updated")
})

app.get('/delete-user',async (req,res)=>{
    await userModel.findOneAndDelete({
        userName:"pooja"
    })
    res.send("user deleted")
})
app.get('/register', (req,res)=>{
    res.render('register')
})

app.listen(3000)

