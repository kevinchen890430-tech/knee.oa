import React from 'react';
import { ComparisonItem } from '../types';
import { DollarSign, Clock, Zap, Stethoscope, AlertOctagon, Microscope } from 'lucide-react';

const comparisonData: ComparisonItem[] = [
  {
    category: "單一病症花費",
    nhi: "6000~8000 元起（長期累積）。易難根治，反覆治療花費不斷。每次掛號+儀器約幾百元。",
    selfPay: "約 10000~20000 元/6~10 次。中等症狀約 6~10 次療程，一週一次。",
    icon: <DollarSign size={24} />
  },
  {
    category: "治療核心",
    nhi: "初階儀器治療為主（電療、熱療、牽引）。",
    selfPay: "涵蓋徒手、運動與高階儀器治療（徒手治療、動作矯正、阻力訓練、聚焦式震波、高能量雷射）。",
    icon: <Zap size={24} />
  },
  {
    category: "時間成本",
    nhi: "80~100 小時（每天復健）。包含排隊候診、機器療程。",
    selfPay: "6~10 小時（一週一次）。可提前預約，節省等待時間。",
    icon: <Clock size={24} />
  },
  {
    category: "治療模式",
    nhi: "一對多（一位治療師同時顧多位病人）。",
    selfPay: "一對一（專屬治療師全程陪同與治療）。",
    icon: <UserGroupIcon />
  },
  {
    category: "問題評估",
    nhi: "針對疼痛部位進行暫時症狀緩解。",
    selfPay: "全身性評估，尋找疼痛發生的根源，並針對疼痛根源治療。",
    icon: <Microscope size={24} />
  },
  {
    category: "隱藏風險",
    nhi: "沒治療好，身體代償持續造成反覆慢性傷病，運動表現下降。",
    selfPay: "有效解決全身根本性問題，降低再次受傷的風險，提升運動表現。",
    icon: <AlertOctagon size={24} />
  },
];

function UserGroupIcon() {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
    )
}

export const Comparison: React.FC = () => {
  return (
    <div className="overflow-hidden bg-white rounded-xl shadow-xl border border-slate-200">
      <div className="hidden md:grid grid-cols-12 bg-slate-800 text-white p-4 font-bold text-lg">
        <div className="col-span-2 text-center">比較項目</div>
        <div className="col-span-5 text-center border-r border-slate-600">健保物理治療 (NHI)</div>
        <div className="col-span-5 text-center text-accent">自費物理治療 (Self-pay)</div>
      </div>

      <div className="divide-y divide-slate-100">
        {comparisonData.map((item, index) => (
          <div key={index} className="grid grid-cols-1 md:grid-cols-12 p-6 hover:bg-slate-50 transition-colors gap-4 md:gap-0">
            
            {/* Mobile Header for Category */}
            <div className="md:col-span-2 flex md:flex-col items-center justify-start md:justify-center md:text-center font-bold text-slate-700 gap-3">
              <div className="p-2 bg-slate-100 rounded-full text-primary">
                {item.icon}
              </div>
              <span className="text-lg">{item.category}</span>
            </div>

            {/* NHI Content */}
            <div className="md:col-span-5 md:border-r md:border-slate-200 md:px-6 flex flex-col justify-center">
              <span className="md:hidden font-bold text-xs text-slate-400 uppercase tracking-wider mb-1">健保物理治療</span>
              <p className="text-slate-600 leading-relaxed">{item.nhi}</p>
            </div>

            {/* Self-Pay Content */}
            <div className="md:col-span-5 md:px-6 flex flex-col justify-center bg-amber-50/50 md:bg-transparent -mx-6 px-6 py-4 md:py-0 md:mx-0 rounded-lg md:rounded-none mt-2 md:mt-0">
              <span className="md:hidden font-bold text-xs text-amber-600 uppercase tracking-wider mb-1">自費物理治療</span>
              <p className="text-slate-800 font-medium leading-relaxed">{item.selfPay}</p>
            </div>
          </div>
        ))}
      </div>
      
      <div className="bg-slate-50 p-4 text-center text-sm text-slate-500">
        * 實際費用與療程次數須依個案評估狀況而定
      </div>
    </div>
  );
};