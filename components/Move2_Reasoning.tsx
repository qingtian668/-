
import React from 'react';

export const Move2_Reasoning: React.FC = () => {
  return (
    <div className="space-y-8">
      <div className="bg-white p-8 rounded-2xl shadow-sm border border-stone-200">
        <h2 className="text-2xl font-bold mb-4 text-center underline decoration-red-700 underline-offset-8">求证未知数 X 工作表</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border border-stone-300 rounded-lg overflow-hidden mt-8">
          {/* Column 1: Investigate */}
          <div className="border-r border-stone-300">
            <div className="bg-red-700 text-white p-3 text-center text-xs font-bold uppercase tracking-widest">第一阶段：调查</div>
            <div className="p-4 space-y-6">
              <div>
                <label className="text-[10px] font-bold text-stone-400 uppercase">紧急程度 (0-10)</label>
                <input type="number" className="w-full p-2 border-b border-stone-200 outline-none text-2xl font-serif" placeholder="10" />
              </div>
              <div>
                <label className="text-[10px] font-bold text-stone-400 uppercase">总影响 / 潜在损失</label>
                <textarea className="w-full p-2 bg-stone-50 mt-1 rounded text-sm min-h-[100px]" placeholder="整个业务的生死存亡..." />
              </div>
              <div>
                <label className="text-[10px] font-bold text-stone-400 uppercase">问题的真实原因</label>
                <div className="space-y-2 mt-1">
                    <input className="w-full p-2 bg-stone-100 text-xs rounded" placeholder="为什么？(第一层深度)" />
                    <input className="w-full p-2 bg-stone-100 text-xs rounded" placeholder="为什么？(第二层深度)" />
                    <input className="w-full p-2 bg-stone-100 text-xs rounded" placeholder="真相瞬间..." />
                </div>
              </div>
            </div>
          </div>

          {/* Column 2: Solve */}
          <div className="border-r border-stone-300">
            <div className="bg-red-700 text-white p-3 text-center text-xs font-bold uppercase tracking-widest">第二阶段：解决</div>
            <div className="p-4 space-y-6">
              <div>
                <label className="text-[10px] font-bold text-stone-400 uppercase">需要谁参与？</label>
                <textarea className="w-full p-2 bg-stone-50 mt-1 rounded text-sm min-h-[100px]" placeholder="财务总监, 法律团队..." />
              </div>
              <div>
                <label className="text-[10px] font-bold text-stone-400 uppercase">备选方案清单</label>
                <div className="space-y-2 mt-1">
                    <div className="flex gap-2 items-center"><span className="text-red-700 font-bold">1.</span> <input className="flex-1 p-2 bg-stone-50 text-xs rounded" placeholder="重新协商条款" /></div>
                    <div className="flex gap-2 items-center"><span className="text-red-700 font-bold">2.</span> <input className="flex-1 p-2 bg-stone-50 text-xs rounded" placeholder="市场转型" /></div>
                    <div className="flex gap-2 items-center"><span className="text-red-700 font-bold">3.</span> <input className="flex-1 p-2 bg-stone-50 text-xs rounded" placeholder="融资扩张" /></div>
                </div>
              </div>
              <div>
                <label className="text-[10px] font-bold text-stone-400 uppercase">潜在的负面后果</label>
                <textarea className="w-full p-2 bg-stone-50 mt-1 rounded text-sm min-h-[100px]" placeholder="短期现金流下降..." />
              </div>
            </div>
          </div>

          {/* Column 3: Implement */}
          <div>
            <div className="bg-red-700 text-white p-3 text-center text-xs font-bold uppercase tracking-widest">第三阶段：执行</div>
            <div className="p-4 space-y-6">
              <div>
                <label className="text-[10px] font-bold text-stone-400 uppercase">需要谁的认同？</label>
                <textarea className="w-full p-2 bg-stone-50 mt-1 rounded text-sm min-h-[100px]" placeholder="董事会, 核心团队..." />
              </div>
              <div>
                <label className="text-[10px] font-bold text-stone-400 uppercase">分配具体责任</label>
                <textarea className="w-full p-2 bg-stone-50 mt-1 rounded text-sm min-h-[100px]" placeholder="小李负责牵头谈判..." />
              </div>
              <div>
                <label className="text-[10px] font-bold text-stone-400 uppercase">新规章制度</label>
                <textarea className="w-full p-2 bg-stone-50 mt-1 rounded text-sm min-h-[100px]" placeholder="每周数据审计..." />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-stone-900 p-8 rounded-2xl text-white">
        <h3 className="text-xl font-bold mb-4">ITR 决策计算器</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-4 bg-stone-800 rounded-lg border border-stone-700">
                <span className="text-4xl font-serif text-red-500 font-bold block mb-2 italic">I</span>
                <p className="text-xs text-stone-400 font-bold uppercase">Investment (投入)</p>
                <p className="text-sm mt-1">资本成本是多少？</p>
                <input type="text" className="bg-transparent border-b border-stone-600 w-full mt-4 p-1 text-white font-bold" placeholder="¥ 0.00" />
            </div>
            <div className="p-4 bg-stone-800 rounded-lg border border-stone-700">
                <span className="text-4xl font-serif text-red-500 font-bold block mb-2 italic">T</span>
                <p className="text-xs text-stone-400 font-bold uppercase">Time (时间)</p>
                <p className="text-sm mt-1">执行需要多长时间？</p>
                <input type="text" className="bg-transparent border-b border-stone-600 w-full mt-4 p-1 text-white font-bold" placeholder="月 / 天" />
            </div>
            <div className="p-4 bg-stone-800 rounded-lg border border-stone-700">
                <span className="text-4xl font-serif text-red-500 font-bold block mb-2 italic">R</span>
                <p className="text-xs text-stone-400 font-bold uppercase">Return (回报)</p>
                <p className="text-sm mt-1">预期的回报价值是多少？</p>
                <input type="text" className="bg-transparent border-b border-stone-600 w-full mt-4 p-1 text-white font-bold" placeholder="¥ 0.00" />
            </div>
        </div>
      </div>
    </div>
  );
};
