const User = require('../module/User.js');
const Exercise = require('../module/Exercises.js');


const addUser = async (req, res) => {
  const {username} = req.body;
  try {
    const user = new User({
      username
    });
    const result = await user.save();
    res.send(result);
  } catch (error) {
    res.send({error})
  }
}

const getUsers = async (req,res) => {
  try {
    const users = await User.find({}).select("_id username");
    if(!users) {
      res.send("No Users")
    }else{
      res.send(users);
    }
  } catch (error) {
    
  }
}

const addExercise = async (req, res) => {
  const {_id} = req.params;
  const {description, duration, date} = req.body;

  try {
    const user = await User.findById(_id);
    if(!user) {
      res.send({error: "Colud not find user"})
    }else {
      const exercisesObj = new Exercise({
        user_id: user._id,
        description, duration, 
        date: date ? new Date(date) : new Date()
      })

      const exercises = await exercisesObj.save();

      res.send(
        {
          _id: user._id,
          username: user.username,
          description: exercises.description,
          duration: exercises.duration,
          date: new Date(exercises.date).toDateString()
        }
      );

    }
  } catch (error) {
    res.send({error})
  }

}

const getLoggs = async (req, res) => {
  const {_id} = req.params;
  const {from, to, limit} = req.query;
  
  try {
    const user = await User.findById(_id);
    if(!user) {
      res.send("Cold not find User");
    }else{
      
      let dateObj = {};
      if(from) {
        dateObj["$gte"] = new Date(from);
      }
      
      if(to) {
        dateObj["$lte"] = new Date(to)
      }
      
      let filter = {
        user_id: _id
      }

      if (from || to) {
        filter.date = dateObj;
      }

      const exercises = await Exercise.find(filter).limit(+limit ?? 500)
      

      const log = exercises.map(e => ({
        description: e.description,
        duration: e.duration,
        date: new Date(e.date).toDateString()
      }))


      res.json({
        username: user.username,
        count: exercises.length,
        _id: user._id,
        log
      })

    }
  } catch (error) {
    
  }

}

exports.addUser = addUser;
exports.getUsers = getUsers;
exports.addExercise = addExercise;
exports.getLoggs = getLoggs;