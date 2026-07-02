import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { FiFolder, FiMail, FiStar } from 'react-icons/fi';

const Dashboard = () => {
  const { admin } = useAuth();

  const stats = [
    { title: 'Total Projects', value: '3', icon: <FiFolder className="text-blue-500" /> },
    { title: 'Unread Messages', value: '5', icon: <FiMail className="text-emerald-500" /> },
    { title: 'Total Skills', value: '15', icon: <FiStar className="text-amber-500" /> },
  ];

  return (
    <div>
      <h1 className="text-3xl font-bold text-textPrimary mb-2">Welcome back, {admin?.username}</h1>
      <p className="text-textSecondary mb-10">Here's an overview of your portfolio metrics.</p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        {stats.map((stat, index) => (
          <div key={index} className="bg-background p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-4">
            <div className="w-14 h-14 bg-surface rounded-xl flex items-center justify-center text-2xl">
              {stat.icon}
            </div>
            <div>
              <p className="text-sm font-semibold text-textSecondary uppercase tracking-wider">{stat.title}</p>
              <h3 className="text-3xl font-bold text-textPrimary">{stat.value}</h3>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-background p-8 rounded-2xl border border-gray-100 shadow-sm">
        <h2 className="text-xl font-bold text-textPrimary mb-6">Quick Actions</h2>
        <div className="flex gap-4 flex-wrap">
          <button className="px-5 py-2.5 bg-primary/10 text-primary font-medium rounded-lg hover:bg-primary/20 transition-colors">
            + Add New Project
          </button>
          <button className="px-5 py-2.5 bg-surface text-textPrimary border border-gray-200 font-medium rounded-lg hover:bg-gray-100 transition-colors">
            View Messages
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
