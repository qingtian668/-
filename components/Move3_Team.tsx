
import React from 'react';

export const Move3_Team: React.FC = () => {
  const team = [
    { name: 'Alice Terlecky', role: '首席运营官', type: '雄狮', language: '优质时间', equity: 5 },
    { name: 'Ian Benedict', role: '首席财务官', type: '雄狮', language: '肯定的言语', equity: 3 },
    { name: 'Mario Aguilar', role: '创意总监', type: '雄狮', language: '服务行动', equity: 2 },
    { name: 'Hoot Sarraf', role: '行政助理', type: '绵羊', language: '身体接触', equity: 0 },
  ];

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-2xl font-bold">你的核心团队</h2>
          <p className="text-stone-500 text-sm">“你可以失去绵羊，但绝对不能失去雄狮。”</p>
        </div>
        <button className="px-4 py-2 bg-stone-900 text-white text-sm rounded font-bold hover:bg-stone-800">
          + 招募人才
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {team.map(member => (
          <div key={member.name} className="bg-white p-6 rounded-xl border border-stone-200 shadow-sm flex gap-4">
            <div className={`w-16 h-16 rounded-full flex items-center justify-center text-2xl ${member.type === '雄狮' ? 'bg-orange-100' : 'bg-stone-100'}`}>
              {member.type === '雄狮' ? '🦁' : '🐑'}
            </div>
            <div className="flex-1">
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="font-bold text-lg">{member.name}</h4>
                  <p className="text-xs text-stone-500 font-bold uppercase tracking-wider">{member.role}</p>
                </div>
                <span className={`px-2 py-1 rounded text-[10px] font-bold ${member.type === '雄狮' ? 'bg-orange-100 text-orange-700' : 'bg-stone-100 text-stone-600'}`}>
                  {member.type}
                </span>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-4">
                <div>
                  <p className="text-[10px] text-stone-400 font-bold uppercase">爱的语言</p>
                  <p className="text-xs font-semibold text-stone-700">{member.language}</p>
                </div>
                <div>
                  <p className="text-[10px] text-stone-400 font-bold uppercase">持股比例</p>
                  <p className="text-xs font-semibold text-red-700">{member.equity}%</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white p-8 rounded-2xl border-2 border-dashed border-stone-300 text-center">
        <h3 className="text-lg font-bold mb-2">寻找你的军师 (Consigliere)</h3>
        <p className="text-stone-500 text-sm max-w-md mx-auto mb-6">
          每一个伟大的企业家都需要一个信任的顾问，即使真相刺耳，他也会直言不讳。
        </p>
        <div className="flex justify-center gap-4">
          {['冷静斯多葛型', '严谨分析型', '同理情感型'].map(type => (
            <button key={type} className="px-4 py-2 border border-stone-200 rounded-lg text-sm hover:border-red-700 hover:text-red-700 transition-all font-semibold">
              选择 {type}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
