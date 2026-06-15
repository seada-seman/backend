const express = require('express')

const app = express();

app.use (express.json())

app.get('/',(req,res) => {
    return res.send('Hello World!')
})
app.get('/about',(req,res) => {
    return res.send('welcome to about!!!')
})
app.post('/',(req, res) => {
    return res.send('login completed')
})
app.put('/',(req, res) => {
    return res.send('user updated')
})
app.delete('/',(req, res) => {
    return res.send('user deleted')
})

// Params
app.delete('/users/:id',(req, res) => {
    return res.send(' user deleted with ID ' + req.params.id )
})

// Query
app.get('/search',(req, res) => {
    return res.send(`searching ` + req.query.q + ' and ' + req.query.z)
})

//body
app.post('/users',(req,res)=>{
    const user = req.body
    return res.send("user created with full name: "+ user.firstname +" " + user.lastname )
})
app.listen(3000,()=>{
    console.log("Server started on port 3000")
})