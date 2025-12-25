const express = require('express');
const app = express();
const {connectDB} = require('./connect');
const urlRoutes = require('./routes/url');
const URL = require('./models/url');
const hostName = 'localhost';
const port = 3002;

app.use(express.json());

app.use('/url',urlRoutes);

connectDB('mongodb://localhost:27017/urlshortener')
  .then(() => {
    console.log('Connected to MongoDB');
  })
  .catch((err) => {
    console.error('Failed to connect to MongoDB', err);
});


app.get('/',(req,res)=>{
    res.send('Welcome to the URL Shortener Service!');
});

app.get('/:shortID',async (req,res)=>{
    const shortID = req.params.shortID;
    const entry = await URL.findOneAndUpdate({
      shortID
    },
    { $push: { visited: { timestamp: Date.now() } } },
    { new: true }
    );
    res.redirect(entry.originalURL);
});

app.listen(port,hostName, () => {
  console.log(`Server is running on http://${hostName}:${port}`);
});