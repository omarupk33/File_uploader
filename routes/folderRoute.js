const {Router} = require('express')
const router = Router()
const db  = require('../db/queries')
const multer  = require('multer')
const upload = multer({ dest: 'uploads/' })

// req.user is undefined
router.get('/', async(req, res, next)=>{
      const user = await req.user

      const nestedInMain = await db.openMainFolders()
      res.render('folderViews/folder', {nestedInMain: nestedInMain})
})


router.get('/:name', upload.single('avatar'),async function(req, res, next){
      const user = await req.user
      
      // Error here when getting create and update Route
      const nestedFolders = await db.openFolders(req.params.name)
      // res.render('folderViews/folder',
      // {mainFolder: mainFolder, files: req.files})
      res.render('folderViews/opened', {nestedFolders: nestedFolders, files: req.files})
})

// router.post('/:name', upload.single('avatar'),async function(req, res, next){
//       const user = await req.user

//       const mainFolder = await db.findMainFolder(user.name)
//       // res.render('folderViews/folder',
//       // {mainFolder: mainFolder, files: req.files})
//       res.send('fdhle')
// })


// router.post('/upload', upload.single('avatar'), function (req, res, next) {
//       console.log(req.file, req.body)
//       res.json(req.files);
// })


router.get('/create', async(req, res, next)=>{
      const user = await req.user
      const allFolders = await db.allFolders()
      res.render('folderViews/createFolder', {allFolders: allFolders, user:user})
})



router.get('/update', async(req, res, next)=>{
      const user = await req.user
      const allFolders = await db.allFolders()

      res.render('folderViews/updateFolder', {allFolders: allFolders, user: user})
})



router.post('/create', async(req, res, next)=>{
      const user = await req.user
      const {name, location} = req.body
      db.createFolder(name, location, user.name)
      res.redirect('/folder')
})



router.post('/update', async(req, res, next)=>{
      const {oldName, newName, newLocation} = req.body
      if(!newName){
            await db.updateFile(oldName, oldName, newLocation)
      } else {
            await db.updateFile(oldName, newName, newLocation)}
      res.redirect('/folder')
})


router.post('/update/delete', async(req, res, next)=>{
      const {deleteFolder, nestedNewLocation} = req.body
      await db.deleteFile(deleteFolder)
       res.redirect('/folder')
})


module.exports =  router