import React from 'react';
import { Activity, ShieldCheck, TrendingUp, Calendar } from 'lucide-react';

export const TreatmentPlan: React.FC = () => {
  return (
    <div className="space-y-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Phase 1 */}
        <div className="relative overflow-hidden group">
          <div className="absolute top-0 left-0 w-2 h-full bg-blue-500"></div>
          <div className="bg-white p-8 rounded-r-xl shadow-lg border border-slate-100 h-full transform transition hover:-translate-y-1">
            <div className="flex items-start justify-between mb-6">
              <div>
                <span className="inline-block px-3 py-1 bg-blue-100 text-blue-700 text-xs font-bold rounded-full mb-2">Phase 1</span>
                <h3 className="text-2xl font-bold text-slate-800">初期控制</h3>
              </div>
              <div className="p-3 bg-blue-50 rounded-full text-blue-600">
                <ShieldCheck size={32} />
              </div>
            </div>
            <p className="text-slate-600 mb-6">
              針對急性發炎與疼痛進行快速控制，避免代償動作產生。
            </p>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <div className="mt-1.5 w-2 h-2 rounded-full bg-blue-500 flex-shrink-0"></div>
                <span className="text-slate-700"><strong>高階儀器治療：</strong> 使用聚焦式震波、高能量雷射促進組織修復。</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="mt-1.5 w-2 h-2 rounded-full bg-blue-500 flex-shrink-0"></div>
                <span className="text-slate-700"><strong>專業徒手治療：</strong> 關節鬆動術、筋膜放鬆，增加關節活動度。</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Phase 2 */}
        <div className="relative overflow-hidden group">
          <div className="absolute top-0 left-0 w-2 h-full bg-green-500"></div>
          <div className="bg-white p-8 rounded-r-xl shadow-lg border border-slate-100 h-full transform transition hover:-translate-y-1">
            <div className="flex items-start justify-between mb-6">
              <div>
                <span className="inline-block px-3 py-1 bg-green-100 text-green-700 text-xs font-bold rounded-full mb-2">Phase 2</span>
                <h3 className="text-2xl font-bold text-slate-800">長期改善</h3>
              </div>
              <div className="p-3 bg-green-50 rounded-full text-green-600">
                <TrendingUp size={32} />
              </div>
            </div>
            <p className="text-slate-600 mb-6">
              建立身體耐受度，矯正錯誤動作模式，達到長期穩定不復發。
            </p>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <div className="mt-1.5 w-2 h-2 rounded-full bg-green-500 flex-shrink-0"></div>
                <span className="text-slate-700"><strong>醫療級運動處方：</strong> 客製化肌力訓練，強化股四頭肌與臀部肌群。</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="mt-1.5 w-2 h-2 rounded-full bg-green-500 flex-shrink-0"></div>
                <span className="text-slate-700"><strong>動作控制矯正：</strong> 修正走路步態、上下樓梯發力模式。</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Frequency Recommendation */}
      <div className="bg-slate-800 text-white rounded-2xl p-8 flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl">
        <div className="flex-1">
          <h4 className="text-2xl font-bold mb-2 flex items-center gap-2">
            <Calendar className="text-accent" />
            建議治療頻率
          </h4>
          <p className="text-slate-300">
            為了達到最佳的組織修復與神經肌肉適應，我們建議以下療程安排。
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
           <div className="bg-white/10 p-4 rounded-xl backdrop-blur-sm flex-1 text-center">
             <div className="text-3xl font-bold text-accent">1-2</div>
             <div className="text-sm text-slate-300">次 / 每週</div>
           </div>
           <div className="bg-white/10 p-4 rounded-xl backdrop-blur-sm flex-1 text-center">
             <div className="text-3xl font-bold text-accent">60</div>
             <div className="text-sm text-slate-300">分鐘 / 每次</div>
           </div>
           <div className="bg-white/10 p-4 rounded-xl backdrop-blur-sm flex-1 text-center">
             <div className="text-3xl font-bold text-accent">3-6</div>
             <div className="text-sm text-slate-300">個月持續</div>
           </div>
        </div>
      </div>
    </div>
  );
};