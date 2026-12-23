const {Router} = require('express')
const router = Router()
const db  = require('../db/queries')
const multer  = require('multer')
const upload = multer({ dest: 'uploads/' })

// req.user is undefined
router.get('/', async(req, res, next)=>{
      const user = await req.user

      const mainFolder = await db.findMainFolder(user.name)
      res.render('folder', {mainFolder: mainFolder})
})

// const uploadMiddleware = upload.fields([{ name: 'avatar', maxCount: 1 },
//        { name: 'gallery', maxCount: 8 }])
// router.post('/', uploadMiddleware, async(req, res, next)=>{
//         const user = await req.user
//       res.render('index', {user: user});
// })


// Add links in the folder route to get to them
router.get('/create', async(req, res, next)=>{
      const user = await req.user
      const allFolders = await db.allFolders()
      res.render('createFolder', {allFolders: allFolders, user:user})
})



router.get('/update', async(req, res, next)=>{
      const user = await req.user
      const allFolders = await db.allFolders()

      res.render('updateFolder', {allFolders: allFolders, user: user})
})



router.post('/create', async(req, res, next)=>{
      const user = await req.user
      const {name, location} = req.body
      db.createFolder(name, location, user.name)
      res.redirect('/folder')
})

// Add previously added context to the inputs
// My work currently here
router.post('/update', async(req, res, next)=>{
      const {oldName, newName, newLocation} = req.body
      if(!newName){
            await db.updateFolder(oldName, oldName, newLocation)
      } else {
            await db.updateFolder(oldName, newName, newLocation)}
      res.redirect('/folder')
})


router.post('/update/delete', async(req, res, next)=>{
      const {deleteFolder, nestedNewLocation} = req.body
      await db.deleteFolder(deleteFolder, nestedNewLocation)
       res.redirect('/folder')
})


module.exports =  router