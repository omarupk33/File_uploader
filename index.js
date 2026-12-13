require('dotenv').config();
const passport = require('passport');
const initializePassport = require('./passport');
const {app} = require('./lib/prisma.js')
const loginRoute = require('./routes/loginRoute')
const registerRoute = require('./routes/registerRoute')
const express = require('express')
const db = require('./db/queries.js')
app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));


initializePassport(passport)

app.use(passport.initialize());
app.use(passport.session());


const uploadMiddleware = upload.fields([{ name: 'avatar', maxCount: 1 }, { name: 'gallery', maxCount: 8 }])
app.get('/', uploadMiddleware,async(req, res, next)=>{
        const user = await req.user
      res.render('index', {user: user});
})

app.use('/login', loginRoute)
app.use('/register', registerRoute)
// app.get('/logout', (req, res, next)=>{
//     req.logOut((err)=>{
//         if(err){
//             throw Error(`Logout Error: ${err}`)
//         }
//         res.redirect('/')
//     })
// })



app.get('/upload', async (req, res, next)=>{
    
    const user = await req.user
    
    if(user){
        res.send('protected')
        return
    }
    
    res.send('You are not logged in dawg')
})




app.listen(process.env.PORT, (err)=>{
    if(err){
        throw Error(err)
    }
    console.log(`Server running on Port: ${process.env.PORT}`)
})