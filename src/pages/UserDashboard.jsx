import { useAuth } from '../context/AuthContext';

export default function UserDashboard() {
  const { user } = useAuth();

  return (
    <div className="max-w-3xl mx-auto px-6 py-10">
      <h1 className="font-display font-900 text-3xl text-indigo mb-6">My Account</h1>

      <div className="bg-white rounded-xl border border-black/5 p-6">
        <p className="text-charcoal/50 text-sm">Name</p>
        <p className="font-600 text-indigo mb-4">{user?.name}</p>
        <p className="text-charcoal/50 text-sm">Email</p>
        <p className="font-600 text-indigo">{user?.email}</p>
      </div>

      {/*
        TODO (your exercise): Saved / Favorite Properties section.
        The User model already has a `savedProperties` array field ready for this.
        See the walkthrough in chat for the exact steps to build it.
      */}
      <div className="mt-6 bg-white rounded-xl border border-black/5 p-6 text-center text-charcoal/40">
        Your saved properties will appear here.
      </div>
    </div>
  );
}
