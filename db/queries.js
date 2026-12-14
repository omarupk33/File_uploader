const { check } = require('express-validator');
const pkg = require('../lib/prisma.js')
const { prisma } = pkg;


// Maybe we need to add a model that connects the 

async function addUser(name, email, password){
await prisma.user.create({
    data: {
      name: name,
      email: email,
      password: password,
    },
  })
}

async function findUser(email){
    const foundUser = await prisma.user.findUnique({
        where:{email: email}
      })

    return foundUser
}



module.exports = {addUser, findUser}