import express from 'express'
import path from 'path'
const app = express();
app.use(express.json()) // middlewares are the function in express which is a framework of node js which has access to the req and res objects and can modify them also all clients req are first goes to middlewares then handlers or controllers 

// store all notes in memory database ...
let notes = []

// POST EndPoint to create Note and store in server
app.post('/notes', (req , res) => {
  let note = req.body.notes; // note mai sare notes hai in frontend 
  notes.push(note)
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