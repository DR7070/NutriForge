import mongoose from 'mongoose';

const preferencesSchema = new mongoose.Schema(
  {
    likes: { type: String },
    dislikes: { type: String },
    allergies: { type: String },
    workoutTiming: { type: String }
  },
  { _id: false }
);

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: false },
    age: { type: Number },
    gender: { type: String },
    height: { type: Number },
    weight: { type: Number },
    goal: { type: String, enum: ['bulk', 'cut', 'maintain'] },
    dietType: { type: String, enum: ['veg', 'non-veg', 'eggetarian'] },
    gymDaysPerWeek: { type: Number },
    dailyBudget: { type: Number },
    preferences: preferencesSchema
  },
  { timestamps: true }
);

const User = mongoose.model('User', userSchema);

export default User;


