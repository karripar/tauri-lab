import { Button } from '@/components/ui/button';
import { useStore } from '@/stores/DBStore';
import { useEffect, useState } from 'react';
import { NavLink } from 'react-router';

const Home = () => {
  const { faces, votes, deleteAllFromDB, isReady} = useStore();
  const [result, setResult] = useState({ positives: 0, negatives: 0 });

  const handleResetDatabase = () => {
    deleteAllFromDB();
    setResult({ positives: 0, negatives: 0 });
  };

  useEffect(() => {
    const pos = votes.filter((vote) => vote.vote === 'Thumb_Up').length;
    const neg = votes.filter((vote) => vote.vote === 'Thumb_Down').length;
    setResult({ positives: pos, negatives: neg });
  }, [isReady]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100 text-slate-900 p-6 space-y-10">

      {/* Hero */}
      <div className="text-center space-y-3">
        <h1 className="text-4xl font-bold tracking-tight bg-gradient-to-r from-indigo-600 to-cyan-500 bg-clip-text text-transparent">
          Face Voting Dashboard
        </h1>
        <p className="text-slate-500">Real-time overview of your dataset</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
        <StatCard
          title="Faces in Database"
          value={faces?.length ?? 'X'}
        />
        <StatCard
          title="Votes in Database"
          value={votes?.length ?? 'Y'}
        />
      </div>

      {/* Results */}
      <div className="max-w-4xl mx-auto bg-white/70 backdrop-blur-xl border border-slate-200 rounded-2xl p-6 shadow-lg">
        <h3 className="text-xl font-semibold mb-4">Results</h3>
        <div className="grid grid-cols-2 gap-4">
          <ResultBox label="Positives" value={0} color="emerald" />
          <ResultBox label="Negatives" value={0} color="rose" />
        </div>
      </div>

      {/* Actions */}
      <div className="max-w-4xl mx-auto bg-white/70 backdrop-blur-xl border border-slate-200 rounded-2xl p-6 shadow-lg">
        <h3 className="text-xl font-semibold mb-6 text-center">Actions</h3>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <NavLink to="/face">
            <Button className="w-full sm:w-auto px-8 py-6 text-base font-semibold bg-gradient-to-r from-indigo-600 to-cyan-500 text-white hover:opacity-90 transition-all shadow-md">
              Start Voting
            </Button>
          </NavLink>

          <Button
            variant="outline"
            className="w-full sm:w-auto px-8 py-6 text-base font-semibold border-slate-300 hover:bg-slate-100"
            onClick={handleResetDatabase}
          >
            Reset Database
          </Button>
        </div>
      </div>
    </div>
  );
};

/* ---------- Small components ---------- */

const StatCard = ({ title, value }: { title: string; value: number | string }) => (
  <div className="relative overflow-hidden rounded-2xl bg-white/70 backdrop-blur-xl border border-slate-200 p-6 shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all">
    <div className="absolute inset-0 bg-gradient-to-br from-indigo-100 to-cyan-100 opacity-60" />
    <p className="relative text-sm text-slate-500">{title}</p>
    <p className="relative text-4xl font-bold mt-2">{value}</p>
  </div>
);

const ResultBox = ({
  label,
  value,
  color,
}: {
  label: string;
  value: number;
  color: 'emerald' | 'rose';
}) => (
  <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 text-center">
    <p className="text-sm text-slate-500">{label}</p>
    <p className={`text-3xl font-bold mt-1 text-${color}-500`}>
      {value}
    </p>
  </div>
);

export default Home;
