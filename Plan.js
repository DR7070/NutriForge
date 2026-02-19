import mongoose from 'mongoose';

const mealPlanSchema = new mongoose.Schema(
  {
    breakfast: String,
    lunch: String,
    dinner: String,
    snacks: String
  },
  { _id: false }
);

const planSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    mealPlan: mealPlanSchema,
    totalCalories: Number,
    protein: Number
  },
  { timestamps: true }
);

const Plan = mongoose.model('Plan', planSchema);

export default Plan;


