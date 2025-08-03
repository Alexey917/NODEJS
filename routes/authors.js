import express from 'express';

const authorRoute = express.Router()

const getAuthorsFromService = async () => {
  // const response = axios.get("https://someservice.com:8443/api/authors")

  const response = axios.get("https://localhost:8443/api/authors")
  return response.data;
}

const getAuthors = async (req, res) => {
  const authors = await getAuthorsFromService();
  res.status(200).send(authors)
}

authorRoute.get("/authors", getAuthors)

export default authorRoute;