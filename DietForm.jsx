import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { generatePlan, saveUserProfile } from '../services/api.js';
import Loader from '../components/Loader.jsx';

const initialState = {
  name: '',
  email: '',
  age: '',
  gender: 'male',
  height: '',
  weight: '',
  goal: 'bulk',
  dietType: 'veg',
  gymDaysPerWeek: '4',
  dailyBudget: '',
  likes: '',
  dislikes: '',
  allergies: '',
  workoutTiming: 'morning'
};

function DietForm() {
  const [form, setForm] = useState(initialState);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const profilePayload = {
        name: form.name,
        email: form.email,
        age: Number(form.age),
        gender: form.gender,
        height: Number(form.height),
        weight: Number(form.weight),
        goal: form.goal,
        dietType: form.dietType,
        gymDaysPerWeek: Number(form.gymDaysPerWeek),
        dailyBudget: Number(form.dailyBudget),
        preferences: {
          likes: form.likes,
          dislikes: form.dislikes,
          allergies: form.allergies,
          workoutTiming: form.workoutTiming
        }
      };

      const { data: planData } = await generatePlan(profilePayload);
      // Save user+plan in backend (if authenticated, backend will link via token)
      await saveUserProfile(profilePayload);

      localStorage.setItem('nf_last_plan', JSON.stringify(planData.plan));
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to generate plan');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <h1 className="text-2xl font-semibold mb-2">Tell us about you</h1>
      <p className="text-sm text-muted mb-6">
        Answer a few questions so NutriForge can craft a personalized Indian gym diet
        plan for you.
      </p>
      <form
        onSubmit={handleSubmit}
        className="bg-surface border border-zinc-800 rounded-2xl p-6 space-y-5"
      >
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs text-muted mb-1">Name</label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              required
              className="w-full bg-background border border-zinc-700 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-accent"
            />
          </div>
          <div>
            <label className="block text-xs text-muted mb-1">Email</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              required
              className="w-full bg-background border border-zinc-700 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-accent"
            />
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs text-muted mb-1">Age</label>
            <input
              type="number"
              min="12"
              max="80"
              name="age"
              value={form.age}
              onChange={handleChange}
              required
              className="w-full bg-background border border-zinc-700 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-accent"
            />
          </div>
          <div>
            <label className="block text-xs text-muted mb-1">Gender</label>
            <select
              name="gender"
              value={form.gender}
              onChange={handleChange}
              className="w-full bg-background border border-zinc-700 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-accent"
            >
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </select>
          </div>
          <div>
            <label className="block text-xs text-muted mb-1">Gym days / week</label>
            <input
              type="number"
              min="1"
              max="7"
              name="gymDaysPerWeek"
              value={form.gymDaysPerWeek}
              onChange={handleChange}
              required
              className="w-full bg-background border border-zinc-700 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-accent"
            />
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs text-muted mb-1">Height (cm)</label>
            <input
              type="number"
              min="120"
              max="220"
              name="height"
              value={form.height}
              onChange={handleChange}
              required
              className="w-full bg-background border border-zinc-700 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-accent"
            />
          </div>
          <div>
            <label className="block text-xs text-muted mb-1">Weight (kg)</label>
            <input
              type="number"
              min="30"
              max="200"
              name="weight"
              value={form.weight}
              onChange={handleChange}
              required
              className="w-full bg-background border border-zinc-700 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-accent"
            />
          </div>
          <div>
            <label className="block text-xs text-muted mb-1">Daily food budget (₹)</label>
            <input
              type="number"
              min="100"
              name="dailyBudget"
              value={form.dailyBudget}
              onChange={handleChange}
              required
              className="w-full bg-background border border-zinc-700 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-accent"
            />
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs text-muted mb-1">Goal</label>
            <select
              name="goal"
              value={form.goal}
              onChange={handleChange}
              className="w-full bg-background border border-zinc-700 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-accent"
            >
              <option value="bulk">Bulk</option>
              <option value="cut">Cut</option>
              <option value="maintain">Maintain</option>
            </select>
          </div>
          <div>
            <label className="block text-xs text-muted mb-1">Diet type</label>
            <select
              name="dietType"
              value={form.dietType}
              onChange={handleChange}
              className="w-full bg-background border border-zinc-700 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-accent"
            >
              <option value="veg">Veg</option>
              <option value="non-veg">Non-Veg</option>
              <option value="eggetarian">Eggetarian</option>
            </select>
          </div>
          <div>
            <label className="block text-xs text-muted mb-1">Workout timing</label>
            <select
              name="workoutTiming"
              value={form.workoutTiming}
              onChange={handleChange}
              className="w-full bg-background border border-zinc-700 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-accent"
            >
              <option value="morning">Morning</option>
              <option value="evening">Evening</option>
              <option value="night">Night</option>
            </select>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs text-muted mb-1">Foods you like</label>
            <textarea
              name="likes"
              value={form.likes}
              onChange={handleChange}
              rows={3}
              className="w-full bg-background border border-zinc-700 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-accent"
              placeholder="e.g. paneer, dal, dosa, eggs"
            />
          </div>
          <div>
            <label className="block text-xs text-muted mb-1">Foods you dislike</label>
            <textarea
              name="dislikes"
              value={form.dislikes}
              onChange={handleChange}
              rows={3}
              className="w-full bg-background border border-zinc-700 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-accent"
              placeholder="e.g. broccoli, mushrooms"
            />
          </div>
          <div>
            <label className="block text-xs text-muted mb-1">Allergies</label>
            <textarea
              name="allergies"
              value={form.allergies}
              onChange={handleChange}
              rows={3}
              className="w-full bg-background border border-zinc-700 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-accent"
              placeholder="e.g. peanuts, milk"
            />
          </div>
        </div>

        {error && (
          <div className="text-xs text-red-400 bg-red-500/10 border border-red-500/40 rounded-md px-3 py-2">
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full mt-2 px-4 py-3 rounded-full bg-accent text-black font-semibold hover:bg-accentSoft transition disabled:opacity-60"
        >
          {loading ? 'Crafting your plan...' : 'Generate my Indian gym diet plan'}
        </button>
      </form>
      {loading && <Loader />}
    </div>
  );
}

export default DietForm;


