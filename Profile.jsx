function Profile() {
  const user =
    typeof window !== 'undefined'
      ? JSON.parse(localStorage.getItem('nf_user') || '{}')
      : {};

  return (
    <div className="max-w-3xl mx-auto px-4 py-12 space-y-6">
      <h1 className="text-2xl font-heading font-semibold mb-2">Profile</h1>
      <p className="text-sm text-textSecondary">
        Basic profile shell. You can later wire this to your user API to edit height,
        weight, goals and preferences.
      </p>
      <div className="bg-card border border-accent/60 rounded-2xl p-6 text-sm space-y-2">
        <div>
          <span className="text-textSecondary text-xs">Name</span>
          <div>{user.name || '—'}</div>
        </div>
        <div>
          <span className="text-textSecondary text-xs">Email</span>
          <div>{user.email || '—'}</div>
        </div>
      </div>
    </div>
  );
}

export default Profile;

