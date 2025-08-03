import request  from "supertest"
import app from "../app.js"

describe('/books', () => {
  it('should return 200', async () => {
    await request(app)
    .get('/books')
    .expect(200)
  })

  it('should return 201', async () => {
    await request(app)
    .post("/books")
    .send({
      author: "Marijn Haverbeken",
      title: "Eloquent JavaScript, Third Edition",
      year: "2019",
    })
    .expect(201)
  })

  it('should 200 and array should contain 2 items', async () => {
    const res = await request(app).get("/books")
    expect(res.body.length).toBe(2)
  })
})