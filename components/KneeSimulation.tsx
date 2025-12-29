import React, { useState } from 'react';
import { AlertTriangle, Activity, User, Info } from 'lucide-react';

export const KneeSimulation: React.FC = () => {
  const [stage, setStage] = useState(0);

  // Calculate visual properties based on stage (0-100)
  const cartilageThickness = Math.max(2, 12 - (stage * 0.12));
  const inflammationOpacity = Math.min(1, stage / 80);
  const boneRoughness = stage > 50 ? (stage - 50) / 10 : 0;
  const jointSpace = Math.max(5, 20 - (stage * 0.15));

  const getStageLabel = (val: number) => {
    if (val < 25) return "健康關節 (Healthy)";
    if (val < 50) return "早期退化 (Early OA)";
    if (val < 75) return "中期退化 (Moderate OA)";
    return "晚期退化 (Severe OA)";
  };

  return (
    <div className="flex flex-col lg:flex-row gap-8 items-center justify-center">
      <div className="w-full lg:w-1/2 bg-slate-50 rounded-2xl p-8 shadow-inner">
        <div className="aspect-square relative flex items-center justify-center overflow-hidden bg-white rounded-xl border border-slate-200">
           {/* Interactive SVG Visualization */}
           <svg viewBox="0 0 200 300" className="w-full h-full max-h-[400px]">
              {/* Femur (Upper Bone) */}
              <path 
                d="M 60,10 Q 100,-10 140,10 L 130,120 Q 100,140 70,120 Z" 
                fill="#e2e8f0" 
                stroke="#475569" 
                strokeWidth="2"
              />
              {/* Femur Cartilage */}
              <path 
                d={`M 70,120 Q 100,${140 + cartilageThickness} 130,120 Q 100,140 70,120`}
                fill="#93c5fd"
                opacity={1 - (stage/150)} // Fades out
              />
              
              {/* Tibia (Lower Bone) */}
              <path 
                d={`M 70,${130 + jointSpace} Q 100,${145 + jointSpace} 130,${130 + jointSpace} L 140,280 Q 100,300 60,280 Z`} 
                fill="#e2e8f0" 
                stroke="#475569" 
                strokeWidth="2"
              />
              
              {/* Inflammation Halo (Red glow) */}
              <circle cx="100" cy={130 + (jointSpace/2)} r="40" fill="url(#inflammationGradient)" opacity={inflammationOpacity} />
              
              {/* Bone Spurs (Osteophytes) - appear at high stages */}
              {stage > 60 && (
                <>
                  <path d="M 65,120 L 55,125 L 68,130 Z" fill="#cbd5e1" />
                  <path d="M 135,120 L 145,125 L 132,130 Z" fill="#cbd5e1" />
                </>
              )}

              <defs>
                <radialGradient id="inflammationGradient">
                  <stop offset="0%" stopColor="red" stopOpacity="0.6" />
                  <stop offset="100%" stopColor="red" stopOpacity="0" />
                </radialGradient>
              </defs>
           </svg>

           {/* Labels overlay */}
           <div className="absolute top-4 left-4 bg-white/80 p-2 rounded text-sm font-bold text-slate-700">
              大腿骨 (Femur)
           </div>
           <div className="absolute bottom-4 left-4 bg-white/80 p-2 rounded text-sm font-bold text-slate-700">
              小腿骨 (Tibia)
           </div>
           {stage > 30 && (
             <div className="absolute top-1/2 right-4 transform -translate-y-1/2 bg-red-100 text-red-700 p-2 rounded text-xs font-bold animate-pulse">
                發炎反應
             </div>
           )}
        </div>
        
        <div className="mt-6">
          <label className="flex justify-between font-bold text-slate-700 mb-2">
            <span>退化程度控制: {stage}%</span>
            <span className="text-primary">{getStageLabel(stage)}</span>
          </label>
          <input 
            type="range" 
            min="0" 
            max="100" 
            value={stage} 
            onChange={(e) => setStage(Number(e.target.value))}
            className="w-full h-3 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-primary"
          />
          <p className="text-sm text-slate-500 mt-2">
            拖動滑桿查看關節間隙變窄、軟骨磨損與骨刺增生的過程。
          </p>
        </div>
      </div>

      <div className="w-full lg:w-1/2 space-y-6">
        <h3 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
          <Activity className="text-accent" />
          成因機制與危險因子
        </h3>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="bg-white p-4 rounded-lg shadow-md border-l-4 border-red-500">
            <div className="flex items-center gap-2 mb-2 text-red-600 font-bold">
              <User size={20} />
              <h4>年齡與體重</h4>
            </div>
            <p className="text-slate-600 text-sm">隨著年齡增長軟骨修復能力下降；體重過重增加關節負擔，加速磨損。</p>
          </div>
          
          <div className="bg-white p-4 rounded-lg shadow-md border-l-4 border-orange-500">
            <div className="flex items-center gap-2 mb-2 text-orange-600 font-bold">
              <AlertTriangle size={20} />
              <h4>過度使用與職業傷害</h4>
            </div>
            <p className="text-slate-600 text-sm">長期蹲跪、搬重物或高衝擊運動，導致微小創傷累積。</p>
          </div>

          <div className="bg-white p-4 rounded-lg shadow-md border-l-4 border-yellow-500">
            <div className="flex items-center gap-2 mb-2 text-yellow-600 font-bold">
              <Info size={20} />
              <h4>肌力不足</h4>
            </div>
            <p className="text-slate-600 text-sm">大腿股四頭肌無力，無法有效吸收衝擊，導致關節直接受力。</p>
          </div>

          <div className="bg-white p-4 rounded-lg shadow-md border-l-4 border-blue-500">
            <div className="flex items-center gap-2 mb-2 text-blue-600 font-bold">
              <Activity size={20} />
              <h4>舊傷未癒</h4>
            </div>
            <p className="text-slate-600 text-sm">曾經韌帶斷裂或半月板損傷，會改變關節力學，提早發生退化。</p>
          </div>
        </div>
      </div>
    </div>
  );
};