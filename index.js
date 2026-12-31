require('dotenv').config();
const passport = require('passport');
const initializePassport = require('./passport');
const {app} = require('./lib/prisma.js')
const loginRoute = require('./routes/loginRoute')
const registerRoute = require('./routes/registerRoute')
const folderRoute = require('./routes/folderRoute')



const express = require('express')
const db = require('./db/queries.js')
app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));


initializePassport(passport)


app.use(passport.initialize());
app.use(passport.session());

function isAuthenticated(req, res, next) {
  if (req.isAuthenticated && req.isAuthenticated()) return next();
  res.redirect('/login');
}

app.use('/login', loginRoute)
app.use('/register', registerRoute)
app.use('/folder',isAuthenticated ,folderRoute)


app.get('/logout',(req, res, next)=>{
    req.logOut((err)=>{
        if(err){
            throw Error(`Logout Error: ${err}`)
        }
        res.redirect('/')
    })
})





app.get('/', async(req, res, next)=>{

    res.render('index', {user: await req.user})

})

// app.get('/upload', async (req, res, next)=>{
    
//     const user = await req.user
    
//     if(user){
//         res.send('protected')
//         return
//     }
    
//     res.send('You are not logged in dawg')
// })




app.listen(process.env.PORT, (err)=>{
    if(err){
        throw Error(err)
    }
    console.log(`Server running on Port: ${process.env.PORT}`)
})