const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const ExercisesSchema = new Schema({
    user_id: {type: String, requird: true},
    description: String,
    duration: Number,
    date: Date
});

const Exercises = mongoose.model("Exercise", ExercisesSchema);

module.exports = Exercises;