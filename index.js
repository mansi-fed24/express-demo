const express = require('express');
const app = express();
app.use(express.json()) //when u sent data from frontend to backend through JSON(body)

app.get('/', (req, res) => {
    res.send('welcome!');
});

app.get('/news', (req, res) => {
    res.send({status:1,msg:"this is news page"})
});

app.get("/news/:id", (req, res) => {
    let currentId=req.params.id
    res.send("News Details API")
})

app.post("/login", (req, res) => {
      console.log(req.body) //object
      res.send(
        {
            status:1,
            msg:"Login API", 
            bodyData:req.body, 
            queryData:req.query
        }
    )
})

app.listen(8000, () => console.log('Listening on port 8000...'));
