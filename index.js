const {app} = require('./lib/prisma.js')


app.set('view engine', 'ejs');

app.get('/', (req, res, next)=>{
    res.send('index')
})

app.listen(3000, (err)=>{

if(err){
    console.log(err)
}

console.log('Listening on port 3000')
})