const { check } = require('express-validator');
const pkg = require('../lib/prisma.js')
const { prisma } = pkg;


// Change all qeuries that have relations between mainFolder and subFolders 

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

    const createdFolder = await prisma.folder.create({
        data:{
          name:name,
          parentName: parentName
        }
      })
    
    const mainFolder = await prisma.mainFolder.findUnique({
      where:{name:parentName}
    })
  
    
      if(mainFolder){
      await prisma.mainFolder.update({
        where: { name: parentName },
        data: {
          folder: {
            push: name
          },
        }})
      }


      else{
        await prisma.folder.update({
          where: { name: parentName },
          data: {
            folder: {
              push: name
            },    
        }})
      }
}





// Check out before use
async function  deleteFolder(name, newParent){

    const deleteFolder = await prisma.folder.findUnique({
      where:{name:name}
    })

  await prisma.folder.update({
    where: { name: newParent },
    data: {
      folder: {
        push: deleteFolder.folder
      },    
  }})


    await prisma.folder.update({
    where: { name: newParent },
    data: {
      file: {
        push: deleteFolder.file
      },    
  }})

    
  await prisma.folder.delete({
    where: {
      name: name,
    },
  });

}


// change this function
async function updateFolder(oldName, newName, newParent){

    const updatedFolder = await prisma.folder.findUnique({
      where:{name:oldName}
    }) 

    const mainFolder = await prisma.mainFolder.findUnique({
    where:{name: updatedFolder.parentName}
    })

  
    if(mainFolder){

    mainFolder.folder[mainFolder.folder.indexOf(oldName)] = newName
    
    await prisma.mainFolder.update({
      where: { name: updatedFolder.parentName },
      data: {
        folder: {
          set: mainFolder.folder
        },

      }})
    }



// didn't update yet
    // else{
    //   await prisma.folder.update({
    //     where: {name: updatedFolder.parentName},
    //     data: {
    //       folder: {
    //         push: name
    //       },    
    //   }})
    // }


    await prisma.folder.update({
      where:{name:oldName}, 
      data: {
        parentName:newParent,
        name:newName  
    }})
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


async function allFolders(mainFolder){

  let all = mainFolder ? [mainFolder]: []



  let allNestedFolders = await prisma.folder.findMany()

  allNestedFolders.forEach(f =>{
    all.push(f.name)
  })

  return all
} 


module.exports = {addUser, findUser, findMainFolder,
  createFolder, createFile, deleteFile, 
  deleteFolder, updateFile, updateFolder,
  allFolders
}



