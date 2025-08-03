import express from 'express';
import { books } from '../app.js';

const booksRouter = express.Router();

const getBooks = (req, res) => {
  res.status(200).send(books)
}

const postBooks = (req, res) => {
  books.push(req.body)
  res.status(201).send('Created!')
}

const deleteBooks = (req, res) => {
  books.pop()
  res.status(200).send('Delete!')
}

booksRouter.get("/books", getBooks)
booksRouter.post("/books", postBooks)
booksRouter.delete("/books", deleteBooks)

export default booksRouter;