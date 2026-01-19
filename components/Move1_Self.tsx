
import React from 'react';

export const Move1_Self: React.FC = () => {
  const auditQuestions = [
    "你认为世界是如何看待你的？",
    "“公开的你”与“私下的你”有什么不同？",
    "在什么条件下能产生“最好的你”？",
    "你是否觉得自己有权在不劳而获的情况下获得回报？",
    "你的个性在多大程度上是难以相处的？"
  ];

  return (
    <div className="max-w-4xl mx-auto bg-white p-10 rounded-2xl shadow-sm border border-stone-200">
      <div className="text-center mb-10">
        <span className="text-red-700 text-xs font-bold tracking-widest uppercase">第一步</span>
        <h2 className="text-3xl font-bold mt-2">个人身份审计</h2>
        <p className="text-stone-500 mt-4 max-w-lg mx-auto">
          “通过了解自己来成就自己。”第一步是关于自我意识，这是所有领导力的基础。
        </p>
      </div>

      <div className="space-y-8">
        {auditQuestions.map((q, i) => (
          <div key={i} className="space-y-3">
            <label className="block text-sm font-bold text-stone-700">
              {i + 1}. {q}
            </label>
            <textarea 
              className="w-full p-4 bg-stone-50 border border-stone-200 rounded-lg focus:ring-2 focus:ring-red-700 focus:border-transparent transition-all outline-none"
              rows={3}
              placeholder="请进行最残酷的诚实自省..."
            />
          </div>
        ))}
      </div>

      <div className="mt-12 flex justify-between items-center border-t border-stone-100 pt-8">
        <div className="flex gap-2">
            <span className="px-3 py-1 bg-stone-100 text-[10px] font-bold rounded uppercase">步骤 1 / 25</span>
        </div>
        <button className="px-8 py-3 bg-red-700 text-white rounded font-bold hover:bg-red-800 transition-colors">
          进入下一阶段
        </button>
      </div>
    </div>
  );
};
