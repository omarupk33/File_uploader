const { check } = require('express-validator');
const pkg = require('../lib/prisma.js');
const { name } = require('ejs');
const { prisma } = pkg;


// Change all qeuries that have relations between mainFolder and subFolders 

async function addUser(name, email, password){

await prisma.user.create({
    data:{
      name: name,
      email: email,
      password:password,
      MainFolder:{
        create:{
          name: name
        }
      }
    },
    include:{
      MainFolder: true,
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


async function createFolder(name, parentFolder, mainFolder){

  if(parentFolder !== mainFolder){

  await prisma.folder.create({
  data:{
    name: name,
    parentId: Number(parentFolder),
    MainFolderName: mainFolder
  }})
} else {
  await prisma.folder.create({
  data:{
    name: name,
    MainFolderName: mainFolder
  }})
}


}



async function updateFolder(oldName, newName, newParent){

    await prisma.folder.update({
        where:{name: oldName},
        data: {name:newName,
          parentFolder: {disconnect:true},
        }
      })


    await prisma.folder.update({
        where:{name: newName},
        data: {
          parentId: Number(newParent)
        }
    }) 
  
}


// Check out before use
async function  deleteFolder(name, nestedLocation){


    const deletingFolder = await prisma.folder.findUnique({
      where:{name: name}
    })

      // it updates eveything but the folders thatare actually in the deletingFolders
      await prisma.folder.updateMany({
        where:{parentId:  deletingFolder.parentId},
        data:{
          parentId: Number(nestedLocation)
        }
      })


    await prisma.folder.delete({
        where:{name: name},
      })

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


async function allFolders(){
  let allNestedFolders = await prisma.folder.findMany()
  return allNestedFolders
} 


module.exports = {addUser, findUser, findMainFolder,
  createFolder, createFile, deleteFile, 
  deleteFolder, updateFile, updateFolder,
  allFolders
}



