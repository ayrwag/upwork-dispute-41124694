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
    <div className="bg-white/0 backdrop-blur-sm p-4  border-white/20 shadow-lg">
      <h3 className="text-md font-semibold text-gray-800 mb-4 flex items-center gap-2">
        <Sparkles className="w-5 h-5 text-blue-600" />
        Quick Actions
      </h3>
      
      <div className="space-y-3">
        {quickActions.map((action) => (
          <button
            key={action.id}
            onClick={action.onClick}
            className={`w-full ${action.bgColor} ${action.borderColor} border p-3 rounded-lg text-left transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]`}
          >
            <div className="flex items-center gap-3">
              <div className="text-2xl">{action.emoji}</div>
              <div className="flex-1">
                <div className="font-medium text-gray-800">{action.title}</div>
                <div className="text-sm text-gray-600">{action.description}</div>
              </div>
              <div className="text-gray-500">
                {action.icon}
              </div>
            </div>
          </button>
        ))}
      </div>
      
      <div className="mt-4 pt-3 border-t border-white/20">
        <p className="text-xs text-gray-500 text-center">
          Quick access to your daily tarot journey
        </p>
      </div>
    </div>
  );
};

export default DailyQuickActions; 