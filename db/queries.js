const { check } = require('express-validator');
const pkg = require('../lib/prisma.js')
const { prisma } = pkg;


// Maybe we need to add a model that connects the 

async function addUser(name, email, password){

await prisma.user.create({
    data:{
      name: name,
      email: email,
      password:password,
      mainFolder:{
        create:{
          name: name
        }
      }
    },
    include:{
      mainFolder: true,
    }
  })

}

async function findUser(email){
    const foundUser = await prisma.user.findUnique({
        where:{email: email}
      })

    return foundUser
}


async function findMainFolder(email){
    const mainFolder = await prisma.mainFolder.findUnique({
        where:{email: email}
      })

    return mainFolder
}


async function createFolder(parentName, name){
    const folder = await prisma.folder.create({
        data:{
          name:name
        }
      })
    
    const mainFolder = await prisma.mainFolder.findUnique({
      where:{name:parentName}
    })
    
    if(mainFolder){
      mainFolder.folder.push(folder)
      return
    }

    const parent = await prisma.folder.findUnique({
      where:{name:parentName}
    })

    parent.folder.push()
}


async function createFolder(parentName, name){
    const file = await prisma.file.create({
        data:{
          name:name
        }
      })
    
    const mainFolder = await prisma.mainFolder.findUnique({
      where:{name:parentName}
    })
    
    if(mainFolder){
      mainFolder.folder.push(folder)
      return
    }

    const parent = await prisma.folder.findUnique({
      where:{name:parentName}
    })

    parent.file.push()
}


async function addToFolder(email){
    await prisma.mainFolder.findUnique({
        where:{email: email}
      })
}



module.exports = {addUser, findUser, findMainFolder}