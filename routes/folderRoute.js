const {Router} = require('express')
const router = Router()
const db  = require('../db/queries')
const multer  = require('multer')
const upload = multer({ dest: 'uploads/' })


router.get('/', async(req, res, next)=>{
      const user = await req.user
      const nestedInMain =(
            await Promise.all([
            db.openMainFolders(),
            db.openMainFiles()
            ])
            ).flat()

      res.render('folderViews/folder',
          {nestedInMain: nestedInMain, user:user})
})



router.get('/create', async(req, res, next)=>{
      const user = req.user
      const allFolders = await db.allFolders()
      res.render('folderViews/createFolder', {allFolders: allFolders, user:user})
})



router.get('/update', async(req, res, next)=>{
      const user = await req.user
      const allFolders = await db.allFolders()

      res.render('folderViews/updateFolder', {allFolders: allFolders, user: user})
})



router.post('/create', async(req, res, next)=>{
      const user = req.user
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


router.post('/main', upload.single('avatar'), async function (req, res, next){
      console.log(req.file)
      
      await db.createFile(req.file, req.params.name ,req.user.name)

      res.redirect('/folder');
})


router.get('/:name', async function(req, res, next){

      const nestedFolders =(
      await Promise.all([
      db.openFolders(req.params.name),
      db.openFiles(req.params.name)
      ])
      ).flat();

      res.render('folderViews/opened', {nestedFolders: nestedFolders, files: req.files})
})

router.post('/:name', upload.single('avatar'), async function (req, res, next){
      console.log(req.file)
      
      await db.createFile(req.file, req.params.name ,req.user.name)

      res.redirect(`/folder/${encodeURIComponent(req.params.name)}`);
})


module.exports =  router