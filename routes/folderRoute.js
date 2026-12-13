const {Router} = require('express')
const router = Router()
const multer  = require('multer')
const upload = multer({ dest: 'uploads/' })



router.get('/', async(req, res, next)=>{
      res.render('folder', {mainFolder: {}});
})

const uploadMiddleware = upload.fields([{ name: 'avatar', maxCount: 1 }, { name: 'gallery', maxCount: 8 }])
router.post('/', uploadMiddleware,async(req, res, next)=>{
        const user = await req.user
      res.render('index', {user: user});
})


// Add links in the folder route to get to them
router.post('/create', async(req, res, next)=>{

      res.render('folder');
})

router.post('/update', async(req, res, next)=>{
      res.render('folder');
})


router.post('/delete', async(req, res, next)=>{
      res.render('folder');
})


module.exports =  router