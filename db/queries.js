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
        where:{name: searchName},
        include:{subFolders: true}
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
    
      await prisma.folder.updateMany({
        where:{parentId:  Number(deletingFolder.id)},
        data:{
          parentId: Number(nestedLocation)
        }
      })


    await prisma.folder.delete({
        where:{name: name},
      })

}

async function allFolders(){
  let allNestedFolders = await prisma.folder.findMany()
  return allNestedFolders
} 

async function openMainFolders(){
  let allNestedFolders = await prisma.folder.findMany({
    where:{parentId: null}
  })
  return allNestedFolders
} 


async function openFolders(name){


  const parent = await prisma.folder.findUnique({
    where:{name: name}
  })

  let allNestedFolders = await prisma.folder.findMany({
    where:{ parentId: parent.id}
  })
  return allNestedFolders
  
} 

// Files

async function openMainFiles(){
  let allNestedFiles = await prisma.file.findMany({
    where:{parentId: null}
  })
  return allNestedFiles
} 

async function openFiles(name){
  console.log(name)
  const parent = await prisma.folder.findUnique({
    where:{name: name}
  })
 
  let allNestedFiles = await prisma.file.findMany({
    where:{ parentId: parent.id}
  })

  return allNestedFiles
} 

async function fileDetails(name){
  let detailed = await prisma.file.findUnique({where:{name:name}})
  return detailed 
}

// Update schema and add size, and update time 
async function updateSizeFolders(){}


async function createFile(fileObj, parentFolder, mainFolder){

  console.log(parentFolder)
  console.log(mainFolder)


//   if(Boolean(parentFolder)){
//   await prisma.file.create({
//   data:{
//     name: fileObj.originalname,
//     path: fileObj.path,
//     type:fileObj.mimetype,
//     size:fileObj.size,
//     parentId: Number(parentFolder),
//     MainFolderName: mainFolder,
//     content:name
//   }})
// } else {
//   await prisma.file.create({
//   data:{
//     name: fileObj.originalname,
//     path: fileObj.path,
//     type: fileObj.mimetype,
//     size: fileObj.size,
//     MainFolderName: mainFolder,
//     content:name
//   }})
// }

}


async function updateFile(oldName, newName, newParent){

    await prisma.file.update({
        where:{name: oldName},
        data: {name:newName,
          parentFolder: {disconnect:true},
        }
      })

    await prisma.file.update({
        where:{name: newName},
        data: {
          parentId: Number(newParent)
        }
    }) 
}

async function  deleteFile(name){  
    await prisma.file.delete({
        where:{name: name},
      })
}





module.exports = {addUser, findUser, findMainFolder,
  createFolder, deleteFolder, updateFolder,
  allFolders, openFiles, fileDetails, openFolders,
  openMainFolders, createFile, openMainFiles, openFiles
}

