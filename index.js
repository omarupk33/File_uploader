require('dotenv').config();
const passport = require('passport');
const initializePassport = require('./passport');
const {app} = require('./lib/prisma.js')
const loginRoute = require('./routes/loginRoute')
const registerRoute = require('./routes/registerRoute')
const express = require('express')

app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));


initializePassport(passport)

app.use(passport.initialize());
app.use(passport.session());

app.get('/', (req, res, next)=>{
      res.render('index');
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



// app.get('/protected', async (req, res, next)=>{
//     if(req.isAuthenticated && res.user){
//     const haveMemberShip = await db.isSpecialMember(req.user.firstname)
//     if(haveMemberShip){
//         res.render('protected')
//         return
//     }
//     }

//     res.send('You don not have a membership')
// })




app.listen(process.env.PORT, (err)=>{
    if(err){
        throw Error(err)
    }
    console.log(`Server running on Port: ${process.env.PORT}`)
})