import { useEffect, useState } from 'react';
import { downloadPlanPdf, emailPlan } from '../services/api.js';
import Loader from '../components/Loader.jsx';

function Dashboard() {
  const [plan, setPlan] = useState(null);
  const [emailStatus, setEmailStatus] = useState('');
  const [loadingEmail, setLoadingEmail] = useState(false);
  const [loadingPdf, setLoadingPdf] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem('nf_last_plan');
    if (stored) {
      setPlan(JSON.parse(stored));
    }
  }, []);

  const handleDownloadPdf = async () => {
    if (!plan?._id) {
      setEmailStatus('PDF is only available for saved plans from logged-in users.');
      return;
    }
    setLoadingPdf(true);
    try {
      const { data } = await downloadPlanPdf(plan._id);
      const blob = new Blob([data], { type: 'application/pdf' });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'nutriforge-plan.pdf';
      link.click();
      window.URL.revokeObjectURL(url);
    } catch {
      setEmailStatus('Failed to download PDF');
    } finally {
      setLoadingPdf(false);
    }
  };

  const handleEmailPlan = async () => {
    if (!plan) return;
    const user = JSON.parse(localStorage.getItem('nf_user') || '{}');
    if (!user.email) {
      setEmailStatus('Login and ensure your account has a valid email.');
      return;
    }
    setLoadingEmail(true);
    setEmailStatus('');
    try {
      await emailPlan({ planId: plan._id, email: user.email });
      setEmailStatus('Plan emailed successfully.');
    } catch {
      setEmailStatus('Failed to email plan.');
    } finally {
      setLoadingEmail(false);
    }
  };

  if (!plan) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-10">
        <h1 className="text-2xl font-semibold mb-3">Your Dashboard</h1>
        <p className="text-sm text-muted">
          No plan found yet. Generate one from the Get Plan page and you&apos;ll see it here.
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-10 space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold mb-1">Your Indian gym diet plan</h1>
          <p className="text-sm text-muted">
            Crafted for your goal: <span className="text-accent">{plan.goalLabel}</span>
          </p>
        </div>
        <div className="text-xs text-right text-muted">
          <div>Total calories</div>
          <div className="text-white font-semibold">{plan.totalCalories} kcal</div>
          <div className="mt-1">Protein target</div>
          <div className="text-white font-semibold">{plan.protein} g</div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {['breakfast', 'lunch', 'dinner', 'snacks'].map((key) => (
          <div
            key={key}
            className="bg-surface border border-zinc-800 rounded-2xl p-4 text-sm"
          >
            <div className="uppercase tracking-wide text-[10px] text-muted mb-1">
              {key}
            </div>
            <p className="text-white whitespace-pre-line">
              {plan.mealPlan?.[key] || plan[key]}
            </p>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-3 items-center">
        <button
          onClick={handleDownloadPdf}
          disabled={loadingPdf}
          className="px-5 py-2 rounded-full bg-accent text-black text-sm font-semibold hover:bg-accentSoft transition disabled:opacity-60"
        >
          {loadingPdf ? 'Preparing PDF...' : 'Download PDF'}
        </button>
        <button
          onClick={handleEmailPlan}
          disabled={loadingEmail}
          className="px-5 py-2 rounded-full border border-zinc-700 text-sm text-muted hover:text-white hover:border-accent transition disabled:opacity-60"
        >
          {loadingEmail ? 'Sending...' : 'Email my plan'}
        </button>
        <button
          onClick={() => (window.location.href = '/get-plan')}
          className="text-xs text-muted underline underline-offset-4"
        >
          Edit preferences
        </button>
      </div>

      {emailStatus && (
        <div className="text-xs text-muted bg-surface border border-zinc-800 rounded-lg px-3 py-2">
          {emailStatus}
        </div>
      )}

      {(loadingEmail || loadingPdf) && <Loader />}
    </div>
  );
}

export default Dashboard;


