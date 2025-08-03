import express from 'express'

const fakeDate = [
  { "author": "1", },
  { "author": "2", },
  { "author": "3", },
  { "author": "4", },
  { "author": "5", },
  { "author": "6", },
  { "author": "7", },
  { "author": "8", },
  { "author": "9", },
  { "author": "10", },
  { "author": "11", },
  { "author": "12", },
]

const app = express();

app.get('/authors', (req, res) => {
  res.status(200).send(fakeDate)
})

app.listen(8443);