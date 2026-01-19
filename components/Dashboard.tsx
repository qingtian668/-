
import React from 'react';
import { MoveType } from '../types';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { name: '1月', value: 30 },
  { name: '2月', value: 45 },
  { name: '3月', value: 40 },
  { name: '4月', value: 65 },
  { name: '5月', value: 80 },
  { name: '6月', value: 115 },
];

interface DashboardProps {
  onSelectMove: (move: MoveType) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ onSelectMove }) => {
  const masteries = [
    { title: '第一步：掌控自我', progress: 85, color: 'bg-blue-500', value: MoveType.KNOW_YOURSELF },
    { title: '第二步：决策推理', progress: 40, color: 'bg-emerald-500', value: MoveType.REASONING },
    { title: '第三步：团队构建', progress: 60, color: 'bg-orange-500', value: MoveType.TEAM_BUILDING },
    { title: '第四步：规模扩张', progress: 20, color: 'bg-red-500', value: MoveType.SCALING },
    { title: '第五步：巅峰博弈', progress: 10, color: 'bg-purple-500', value: MoveType.POWER_PLAYS },
  ];

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-stone-200">
          <h2 className="text-xl font-bold mb-6">商业增长动力</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" />
                <YAxis hide />
                <Tooltip />
                <Line type="monotone" dataKey="value" stroke="#b91c1c" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-between mt-4">
            <p className="text-stone-500 text-sm italic">“动力是你最好的朋友，直到你失去它。”</p>
            <div className="flex gap-4">
              <div className="text-right">
                <p className="text-xs text-stone-400 font-bold uppercase">线性增长</p>
                <p className="font-bold text-emerald-600">+12%</p>
              </div>
              <div className="text-right">
                <p className="text-xs text-stone-400 font-bold uppercase">指数飞跃</p>
                <p className="font-bold text-red-600">待解锁...</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-stone-900 text-white p-6 rounded-xl shadow-lg flex flex-col justify-between">
          <div>
            <h2 className="text-lg font-bold mb-2">黄金法则</h2>
            <p className="text-stone-400 text-sm leading-relaxed">
              “以他人想要被对待的方式对待他人。”
              <br/><br/>
              将重心从利己转向利他，是你实现终极杠杆的关键。
            </p>
          </div>
          <button 
            onClick={() => onSelectMove(MoveType.KNOW_YOURSELF)}
            className="w-full mt-6 py-3 bg-red-700 hover:bg-red-600 rounded font-bold transition-colors"
          >
            开始身份审计
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        {masteries.map((m) => (
          <button
            key={m.title}
            onClick={() => onSelectMove(m.value)}
            className="bg-white p-4 rounded-lg border border-stone-200 text-left hover:shadow-md transition-all group"
          >
            <p className="text-xs font-bold text-stone-400 uppercase mb-2">MOVE {masteries.indexOf(m) + 1}</p>
            <h3 className="font-bold text-sm mb-4 leading-tight min-h-[2.5rem] group-hover:text-red-700">{m.title.split('：')[1]}</h3>
            <div className="w-full bg-stone-100 h-1.5 rounded-full overflow-hidden">
              <div className={`${m.color} h-full`} style={{ width: `${m.progress}%` }}></div>
            </div>
            <p className="text-[10px] text-stone-400 mt-2 font-bold">{m.progress}% 掌控度</p>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-stone-200">
          <h2 className="text-lg font-bold mb-4">商业导师团</h2>
          <div className="flex flex-wrap gap-3">
             {['爱因斯坦', '肯尼迪', '马可·奥勒留', '林肯', '图派克', '塞纳', '米尔顿·弗里德曼', '马丁·路德·金', '亚里士多德'].map(mentor => (
               <div key={mentor} className="px-3 py-1 bg-stone-100 border border-stone-200 rounded text-xs font-medium text-stone-700">
                 {mentor}
               </div>
             ))}
             <div className="px-3 py-1 bg-red-50 border border-red-200 rounded text-xs font-bold text-red-700 italic">
               + 虚位以待 (是你吗？)
             </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-stone-200 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold mb-1">你的下一步</h2>
            <p className="text-stone-500 text-sm italic">第12步：通过社交媒体掌控话语权</p>
          </div>
          <span className="text-3xl">♟️</span>
        </div>
      </div>
    </div>
  );
};
