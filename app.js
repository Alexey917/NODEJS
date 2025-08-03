import http from 'http'
import express from 'express'
import booksRouter from './routes/books.js';
import authorRoute from './routes/authors.js';

export const books = [
  {
    author: "Marijn Haverbeken",
    title: "Eloquent JavaScript, Third Edition",
    year: "2019",
  }
]

const app = express();

app.use(express.json()); // научили распознавать json

// // наша (req, res, next) => {} это middleware. next это функция которая должна быть вызвана следующей
// app.get('/books', (req, res) => {
//   res.status(200).send(books);
// })

// app.post('/books', (req, res) => {
//   books.push(req.body);
//   res.status(201).send('Created!');
// })

// app.delete('/books', (req, res) => {
//   books.pop();
//   res.status(200).send('Delete!');
// })

app.use(booksRouter, authorRoute);

export default app;


// const server = http.createServer((request, response) => {
//   if(request.url === '/books' &&  request.method === 'GET') {
//     response.setHeader("Content-Type", "application/json");
//     response.write(JSON.stringify(books))
//     response.end()
//   } else if (request.url === '/books' && request.method === 'POST') {
//     let data = '';

//     request.on('data', chunk => {
//       data += chunk;
//     })

//     request.on('error', (e) => {
//       console.log(e);
//       response.statusCode = 500;
//       response.end('Server error!')
//     })

//     request.on("end", () => {
//         const item = {
//           ...JSON.parse(data),
//         }
//         books.push(item);
//         response.statusCode = 201 // сообщаем об успешном создании объекта
//         response.end('Created!')
//     })
//   } else if (request.url === '/books' && request.method === 'DELETE') {
//     books.pop();
//     response.statusCode = 200;
//     response.end('Deleted!');
//   } else {
//     response.statusCode = 404;
//     response.end('Not Found!');
//   }

// })

// server.listen(3000)