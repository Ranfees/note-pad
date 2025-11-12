const express = require('express')
const { dirname } = require('path')
const app = express()
const port = 3000

app.set('view engine','ejs');
app.use(express.urlencoded())

const array=[]

app.use(express.static('static'))

app.get('/', (req, res) => {
  res.sendFile(__dirname+'/home.html')
})

app.post('/add', (req, res) => {
  array.push(req.body.notes)
  return res.redirect('/')
})

app.get('/notes',(req,res)=>{
  return res.json(array)
})

app.get('/delete',(req,res)=>{
  let index=req.query.index
  array.splice(index,1)
  return res.redirect('/')
})

app.use((req, res) => {
  res.redirect('/');
});


app.listen(port)

