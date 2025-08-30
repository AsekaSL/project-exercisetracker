const express = require('express')
const app = express()
const mongoose = require('mongoose');
const cors = require('cors')
const User = require('./module/User.js');
const userRouter = require('./router/userRouter.js');
require('dotenv').config()

app.use(cors())
app.use(express.static('public'))
app.use(express.urlencoded({extended: true}));
app.use(express.json());

app.get('/', (req, res) => {
  res.sendFile(__dirname + '/views/index.html')
});

app.use('/api', userRouter);

const connect = async () => {

  const uri = "mongodb://localhost:27017/demoDb";

  try {
    await mongoose.connect(uri);
    console.log("Successfully connected to MongoDb")
  } catch (error) {
    console.log(error);
  }
}

connect();

const listener = app.listen(process.env.PORT || 3000, () => {
  console.log('Your app is listening on port ' + listener.address().port)
})
