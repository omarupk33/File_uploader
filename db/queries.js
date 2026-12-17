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


async function findMainFolder(searchName){
    const mainFolder = await prisma.mainFolder.findUnique({
        where:{name: searchName}
      })

    return mainFolder
}

// Folders

async function createFolder(name, parentName){
    const newFolder = await prisma.folder.create({
        data:{
          name:name,
        }
      })
    
    const mainFolder = await prisma.mainFolder.findUnique({
      where:{name:parentName}
    })
  
    const parent = await prisma.folder.findUnique({
      where:{name:parentName}
    })


      await prisma.mainFolder.update({
        where: { name: parentName },
        data: {
          folder: {
            push: name
          },
        }})



    await prisma.folder.update({
      where: { name: parentName },
      data: {
        folder: {
          push: name
        },
  }})

    



// How to add to a list in prisma
// await prisma.user.update({
//   where: { id: 1 },
//   data: {
//     tags: {
//       push: "developer", // Or pass an array: ["developer", "admin"]
//     },
//   },

}






async function  deleteFolder(name, parentName){
    
    const mainFolder = await prisma.mainFolder.
    findUnique({where:{name:parentName}})
    
    if(mainFolder){
      mainFolder.folder = mainFolder.folder.
      filter(folder => folder.name !== name)
      return
    }

    const parent = await prisma.folder.findUnique({
      where:{name:parentName}
    })

    parent.folder = parent.folder.
    filter(folder => folder.name !== name)
}



async function  updateFolder(oldFolder, newFolder, parentName){
  await deleteFolder(oldFolder, parentName)
  await createFolder(newFolder, parentName)
}



// Files

async function createFile(name, parentName){
    const file = await prisma.file.create({
        data:{
          name:name
        }
      })
    
    const parent = await prisma.folder.findUnique({
      where:{name:parentName}
    })

    parent.file.push(file)
}



async function  deleteFile(name, parentName){
    
    const parent = await prisma.folder.findUnique({
      where:{name: parentName}
    })

    parent.file = parent.file.filter((file => file.name !== name))
}



async function  updateFile(oldFile, newFile, parentName){

   await deleteFile(oldFile, parentName)
   await createFile(newFile, parentName)
}


module.exports = {addUser, findUser, findMainFolder,
  createFolder, createFile, deleteFile, 
  deleteFolder, updateFile, updateFolder
}