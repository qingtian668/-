
import React from 'react';

export const Move5_PowerPlays: React.FC = () => {
  return (
    <div className="space-y-8">
      <div className="bg-stone-900 text-white p-12 rounded-3xl overflow-hidden relative">
        <div className="relative z-10">
          <h2 className="text-4xl font-bold mb-4">击败行业巨人 (Goliath)</h2>
          <p className="text-stone-400 text-lg max-w-2xl mb-8">
            “我不是一个生意人，我自己就是一门生意。” 行业巨头往往因为习惯了胜利而变得迟钝。利用你的速度和独特的叙事方式来颠覆行业。
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
                <h4 className="text-red-500 font-bold uppercase tracking-widest text-xs">叙事掌控</h4>
                <div className="space-y-2">
                    <div className="flex items-center gap-3 p-3 bg-stone-800 rounded border border-stone-700">
                        <span className="text-xl">🤳</span>
                        <p className="text-sm">大胆展示：利用社交媒体定义你的品牌故事。</p>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-stone-800 rounded border border-stone-700">
                        <span className="text-xl">📢</span>
                        <p className="text-sm">宣扬胜利：展现自信而非自大，以此建立信任。</p>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-stone-800 rounded border border-stone-700">
                        <span className="text-xl">🎯</span>
                        <p className="text-sm">保持专注：不要被竞争对手的噪音所干扰。</p>
                    </div>
                </div>
            </div>
            <div className="space-y-4">
                <h4 className="text-red-500 font-bold uppercase tracking-widest text-xs">黑道法则式的博弈</h4>
                <div className="space-y-2">
                    <div className="flex items-center gap-3 p-3 bg-stone-800 rounded border border-stone-700">
                        <span className="text-xl">🍝</span>
                        <p className="text-sm">关键会谈：以生死攸关的心态准备每一场核心会议。</p>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-stone-800 rounded border border-stone-700">
                        <span className="text-xl">🤝</span>
                        <p className="text-sm">战略联盟：当愿景需要时，将对手转化为合作伙伴。</p>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-stone-800 rounded border border-stone-700">
                        <span className="text-xl">⚖️</span>
                        <p className="text-sm">掌握筹码：对交易需求最少的人拥有最大的话语权。</p>
                    </div>
                </div>
            </div>
          </div>
        </div>
        {/* Background chess piece visual */}
        <div className="absolute right-0 bottom-0 opacity-10 translate-y-1/4 translate-x-1/4 select-none">
          <span className="text-[300px]">♚</span>
        </div>
      </div>

      <div className="bg-white p-8 rounded-2xl border border-stone-200 shadow-sm">
        <h3 className="text-xl font-bold mb-6">市场征服清单</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
                '识别你的行业巨头',
                '寻找他们的阿喀琉斯之踵 (自满)',
                '专注于专业化领域 (蓝海战略)',
                '初期保持低调',
                '行动速度超过官僚系统的反应',
                '给出一个他们无法拒绝的提议',
                '建立明确的荣誉法则',
                '通过计算风险将遗憾降至最低'
            ].map((check, i) => (
                <div key={i} className="flex items-center gap-3 group cursor-pointer">
                    <div className="w-5 h-5 rounded-md border-2 border-stone-200 flex items-center justify-center group-hover:border-red-700 transition-colors">
                        <div className="w-2.5 h-2.5 bg-red-700 rounded-sm scale-0 group-hover:scale-100 transition-transform"></div>
                    </div>
                    <span className="text-sm text-stone-700 font-medium">{check}</span>
                </div>
            ))}
        </div>
      </div>

      <div className="bg-red-700 text-white p-8 rounded-2xl text-center">
        <h3 className="text-2xl font-bold mb-2 italic">将军 (Checkmate)</h3>
        <p className="text-red-100 mb-6 max-w-md mx-auto">“现在是确定你接下来几步棋的时候了。最起码列出五步。如果你想向大师一样思考，挑战自己列出十五步。”</p>
        <button className="px-10 py-4 bg-white text-red-700 rounded-full font-bold shadow-xl hover:bg-stone-50 transition-all uppercase tracking-widest text-sm">
          执行宏伟蓝图
        </button>
      </div>
    </div>
  );
};
