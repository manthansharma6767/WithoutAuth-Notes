import express from 'express'
import path from 'path'
import { json } from 'express';
const app = express();
app.use(express.json()) // middlewares are the function in express which is a framework of node js which has access to the req and res objects and can modify them also all clients req are first goes to middlewares then handlers or controllers 

// store all notes in memory database ...
let notes = []
let users = []

app.post("/signup", (req , res) => {
  let username = req.body.username;
  let password = req.body.password;

  let userExists = users.find(user => user.username === username)

  if (userExists) {
    res.status(403).json({
      message:"User Already Exists with that name"
    })
  }

  users.push({
    username: username,
    password : password
  })


  res.json({
    message : "You Have SignedUppp !!!!!"
  })
})

app.post("signin", (req , req ) => {
  let username = req.body.username;
  let password = req.body.password;

  let userExists = users.find(user => user.username === username)

  if (!userExists) {
    res.status(403).json(
      {
        message : "Incorrect Credentials"
      }
    )
    return;
  }


    // json web tokens
    const token = jwt.sign({
      username : username
    } , "manthan123")
    res.json({
      token : token
    })

    
  }
})

// POST EndPoint to create Note and store in server
app.post('/notes', (req, res) => {

  const token = req.headers.token

  if (!token) {
    res.status(403).send({
      message : "You are not Logged In"
    })
    return
  }

  if (!username) {
    res.status(403).send({
      message : "Malware username"
    })
    return
  }


  

  





  
  let note = req.body.notes; // note mai sare notes hai in frontend 
  notes.push(note )
  res.send(
    {
      message : "Done"
    }
  )
})

// GET EndPoint to Fetch all the notes from server
app.get('/notes', (req , res) => {
  res.json(
    {
      notes
    }
  )
})



app.get('/', (req, res) => {
  res.sendFile(path.join(import.meta.dirname, 'index.html'));
});
app.listen(3000);