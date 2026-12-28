const {Router} = require('express')
const router = Router()
const db  = require('../db/queries')
const multer  = require('multer')
const upload = multer({ dest: 'uploads/' })

// req.user is undefined
router.get('/', async(req, res, next)=>{

      const allFiles = await db.allFiles()
      res.render('fileViews/file', {allFiles: allFiles})
})


router.get('/details/:name', async(req, res, next)=>{

      console.log(req.params.name)
      const details = await db.fileDetails(req.params.name)
      res.render('fileViews/details', {details:details})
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
      const allFiles = await db.allFiles()
      res.render('fileViews/createFile', {allFiles: allFiles, user:user})
})




router.get('/update', async(req, res, next)=>{
      const user = await req.user
      const allFiles = await db.allFiles()
      res.render('fileViews//updateFile', {allFiles: allFiles, user: user})
})



router.post('/create', async(req, res, next)=>{
      const user = await req.user
      const {name, location} = req.body
      db.createFile(name, location, user.name)
      res.redirect('/file')
})

// Add previously added context to the inputs
// My work currently here
router.post('/update', async(req, res, next)=>{
      const {oldName, newName, newLocation} = req.body
      if(!newName){
            await db.updateFile(oldName, oldName, newLocation)
      } else {
            await db.updateFile(oldName, newName, newLocation)}
      res.redirect('/file')
})


router.post('/update/delete', async(req, res, next)=>{
      const {deleteFile} = req.body
      await db.deleteFile(deleteFile)
       res.redirect('/file')
})


module.exports =  router