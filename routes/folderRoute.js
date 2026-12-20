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
      const allFolders = await db.allFolders(user.name)
      res.render('createFolder', {allFolders: allFolders})
})



router.get('/update', async(req, res, next)=>{
      const user = await req.user
      const allFolders = await db.allFolders(user.name)
      res.render('updateFolder', {allFolders: allFolders})
})



router.post('/create', async(req, res, next)=>{
      
      const {name, location} = req.body
      db.createFolder(name, location)
      res.redirect('/folder')
})

// Add previously added context to the inputs
// My work currently here
router.post('/update', async(req, res, next)=>{
      const {oldName, newName, newLocation} = req.body

      await db.updateFolder(oldName, newName, newLocation)
      res.redirect('/folder')
})



// Make it a button instead of a route
router.post('/delete', async(req, res, next)=>{
       res.redirect('/folder')
})


module.exports =  router