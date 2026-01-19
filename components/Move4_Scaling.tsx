
import React from 'react';

export const Move4_Scaling: React.FC = () => {
  return (
    <div className="space-y-8">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold">实现指数级增长的规模扩张</h2>
        <p className="text-stone-500 mt-2 italic">“我不怕由一只羊率领的一群狮子，我怕的是由一只狮子率领的一群羊。” —— 亚历山大大帝</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-0.5 bg-stone-200 hidden md:block"></div>
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-0.5 h-full bg-stone-200 hidden md:block"></div>

        {/* Quadrant 1: Innovation */}
        <div className="bg-red-800 text-white p-8 rounded-2xl shadow-lg relative z-1">
          <span className="text-xs font-bold uppercase tracking-widest opacity-60">指数级增长</span>
          <h3 className="text-xl font-bold mt-2 mb-4">创新营销战役</h3>
          <ul className="text-sm space-y-2 text-red-100 list-disc pl-4">
            <li>零首付会员制 (Bally)</li>
            <li>准时绩效奖金 (Continental)</li>
            <li>10万英里质保承诺 (Hyundai)</li>
            <li>Amazon Prime 会员启动</li>
          </ul>
        </div>

        {/* Quadrant 2: Leadership */}
        <div className="bg-red-900 text-white p-8 rounded-2xl shadow-lg relative z-1">
          <span className="text-xs font-bold uppercase tracking-widest opacity-60">指数级增长</span>
          <h3 className="text-xl font-bold mt-2 mb-4">领导力开发</h3>
          <ul className="text-sm space-y-2 text-red-100 list-disc pl-4">
            <li>识别下三个核心“雄狮”</li>
            <li>90天核心领导层培训计划</li>
            <li>将默会知识手册化</li>
            <li>物理近距离指导 (影子计划)</li>
          </ul>
        </div>

        {/* Quadrant 3: Systems */}
        <div className="bg-orange-600 text-white p-8 rounded-2xl shadow-lg relative z-1">
          <span className="text-xs font-bold uppercase tracking-widest opacity-60">线性增长</span>
          <h3 className="text-xl font-bold mt-2 mb-4">运营系统优化</h3>
          <ul className="text-sm space-y-2 text-orange-50 list-disc pl-4">
            <li>收紧技术管线</li>
            <li>缩短5分钟的处理时长</li>
            <li>自动化冗余步骤</li>
            <li>类似《点球成金》的数据化追踪</li>
          </ul>
        </div>

        {/* Quadrant 4: Sales */}
        <div className="bg-amber-500 text-white p-8 rounded-2xl shadow-lg relative z-1">
          <span className="text-xs font-bold uppercase tracking-widest opacity-60">线性增长</span>
          <h3 className="text-xl font-bold mt-2 mb-4">业务拓展与销售</h3>
          <ul className="text-sm space-y-2 text-amber-50 list-disc pl-4">
            <li>向新垂直领域扩张</li>
            <li>将成交率提高至 50%</li>
            <li>消除季节性业绩波动</li>
            <li>建立战略供应商联盟</li>
          </ul>
        </div>
      </div>

      <div className="bg-white p-6 rounded-xl border border-stone-200 mt-12">
        <h3 className="font-bold mb-4">七步时间压缩系统</h3>
        <div className="flex flex-wrap gap-2">
            {['1. 选择流程', '2. 列出步骤', '3. 去除冗余', '4. 简化步骤', '5. 压力测试', '6. 快速迭代', '7. 持续精进'].map((step, i) => (
                <div key={i} className="flex-1 min-w-[120px] p-3 bg-stone-50 rounded border border-stone-200 text-center">
                    <p className="text-[10px] font-bold text-stone-600">{step}</p>
                </div>
            ))}
        </div>
      </div>
    </div>
  );
};
