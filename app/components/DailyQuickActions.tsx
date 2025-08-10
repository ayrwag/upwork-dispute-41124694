'use client';
import React from 'react';
import { useRouter } from 'next/navigation';
import { Sparkles, Users, BookOpen, Calendar } from 'lucide-react';

const DailyQuickActions: React.FC = () => {
  const router = useRouter();

  const quickActions = [
    {
      id: 'daily-outlook',
      title: 'Get Your Daily Outlook',
      description: 'Daily guidance & insights',
      icon: <Sparkles className="w-5 h-5" />,
      bgColor: 'bg-blue-500/20 hover:bg-blue-500/30',
      borderColor: 'border-blue-300/50',
      onClick: () => router.push('/do'),
      emoji: '🔮'
    },
    {
      id: 'collective-card',
      title: 'View Collective Card',
      description: 'Today\'s community card',
      icon: <Users className="w-5 h-5" />,
      bgColor: 'bg-purple-500/20 hover:bg-purple-500/30',
      borderColor: 'border-purple-300/50',
      onClick: () => router.push('/community'),
      emoji: '👥'
    },
    {
      id: 'new-reading',
      title: 'Start New Reading',
      description: 'Choose your spread',
      icon: <BookOpen className="w-5 h-5" />,
      bgColor: 'bg-green-500/20 hover:bg-green-500/30',
      borderColor: 'border-green-300/50',
      onClick: () => router.push('/market'),
      emoji: '🃏'
    },
    {
      id: 'reading-history',
      title: 'My Reading History',
      description: 'Review past insights',
      icon: <Calendar className="w-5 h-5" />,
      bgColor: 'bg-amber-500/20 hover:bg-amber-500/30',
      borderColor: 'border-amber-300/50',
      onClick: () => router.push('/reading'),
      emoji: '📚'
    }
  ];

  return (
    <div className="bg-white/30 backdrop-blur-sm  border-white/20 shadow-lg pt-4 pb-8">
      <h3 className="text-sm font-semibold text-[var(--primary-color)] mb-4 flex items-center justify-center gap-2 -translate-x-2">
        <Sparkles className="w-5 h-5 text-[var(--primary-color)]" />
        Quick Actions
      </h3>
      
      <div className="">
        {quickActions.map((action) => (
          <button
            key={action.id}
            onClick={action.onClick}
            className={`w-full ${action.bgColor} ${action.borderColor} border p-3 text-left transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]`}
          >
            <div className="flex items-center gap-3">
              <div className="text-lg">{action.emoji}</div>
              <div className="flex-1">
                <div className="font-medium text-black text-center">{action.title}</div>
                <div className="text-sm text-black text-center">{action.description}</div>
              </div>
              <div className="text-black">
                {action.icon}
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default DailyQuickActions; 