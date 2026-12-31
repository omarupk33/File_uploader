const bcrypt = require("bcryptjs");
const db = require('../db/queries')

const { body, validationResult } = require('express-validator');


// Work on this and change things here and there
const validateRegister = [
    body('name')
      .trim()
      .notEmpty().withMessage('name is required.')
      .isLength({ min: 3 }).withMessage('Username must be at least 3 characters long.').escape(),
    body('email')
      .isEmail().withMessage('Please enter a valid email address.')
      .custom(async value => {
        const user = db.findUser(value)
        if (value === user.email) {
          throw new Error('We have two users having the same email');
        }
      })
      .normalizeEmail(),
    body('password')
      .isLength({ min: 8 }).withMessage('Password must be at least 8 characters long.')
      .custom(async (value, {req}) => {
        if (value !== req.body.confirmpw) {
          throw new Error('The two passwords are not matching');
        }
      }).escape()
  ]



async function registerControllerGet(req, res, next){
    res.render('register')
}


async function registerControllerPost(req, res, next){
    const errors = validationResult(req)
    if(!errors.isEmpty()){
      return res.status(400).json({ errors: errors.array() })
    }

    try{
    const {name, email, password} = req.body

    const hashedPassword =  await bcrypt.hash(password, 10)
    db.addUser(name, email, hashedPassword)
    
    res.redirect('/login')
    }
    catch(error){
      console.error(error)
      next(error)
    }
}




module.exports = {registerControllerPost, registerControllerGet, validateRegister}