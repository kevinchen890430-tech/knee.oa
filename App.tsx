import React, { useState, useEffect } from 'react';
import { Section } from './components/Section';
import { KneeSimulation } from './components/KneeSimulation';
import { Comparison } from './components/Comparison';
import { TreatmentPlan } from './components/TreatmentPlan';
import { Menu, X, ArrowRight, Instagram, Phone, MapPin, AlertCircle, TrendingDown } from 'lucide-react';

const App: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  // Scroll spy to highlight nav items
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'mechanism', 'symptoms', 'comparison', 'treatment', 'contact'];
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top >= 0 && rect.top <= 300) {
            setActiveSection(section);
            break;
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'mechanism', label: '成因與機制' },
    { id: 'symptoms', label: '症狀風險' },
    { id: 'comparison', label: '健保 vs 自費' },
    { id: 'treatment', label: '治療方案' },
    { id: 'contact', label: '諮詢預約' },
  ];

  const scrollToSection = (id: string) => {
    setIsMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md shadow-sm border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex-shrink-0 flex items-center gap-2 cursor-pointer" onClick={() => scrollToSection('home')}>
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white font-bold text-xl">K</div>
              <span className="font-bold text-xl text-slate-800">Dr. Kevin Chen</span>
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className={`text-sm font-medium transition-colors hover:text-primary ${
                    activeSection === link.id ? 'text-primary' : 'text-slate-600'
                  }`}
                >
                  {link.label}
                </button>
              ))}
              <button 
                onClick={() => scrollToSection('contact')}
                className="bg-primary text-white px-4 py-2 rounded-full text-sm font-bold hover:bg-secondary transition-colors"
              >
                立即預約
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-slate-600 hover:text-primary p-2">
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-slate-100">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className="block w-full text-left px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:text-primary hover:bg-slate-50"
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-24 pb-12 md:pt-32 md:pb-24 px-4 bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="max-w-7xl mx-auto text-center">
          <span className="inline-block py-1 px-3 rounded-full bg-blue-100 text-blue-700 text-sm font-bold mb-6">
            物理治療師 Dr. Kevin Chen 專業指引
          </span>
          <h1 className="text-4xl md:text-6xl font-black text-slate-900 mb-6 leading-tight">
            找回膝蓋的<span className="text-primary">健康與活力</span><br/>
            退化性關節炎全攻略
          </h1>
          <p className="text-lg md:text-xl text-slate-600 mb-8 max-w-2xl mx-auto">
            別讓膝蓋疼痛限制了您的人生。深入了解成因、風險與最佳治療方案，重啟無痛生活。
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={() => scrollToSection('mechanism')}
              className="px-8 py-4 bg-primary text-white rounded-full font-bold text-lg hover:bg-secondary transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
            >
              開始了解 <ArrowRight size={20} />
            </button>
            <button 
              onClick={() => scrollToSection('contact')}
              className="px-8 py-4 bg-white text-slate-700 border border-slate-200 rounded-full font-bold text-lg hover:bg-slate-50 transition-all"
            >
              預約諮詢
            </button>
          </div>
        </div>
      </section>

      {/* Mechanism Section */}
      <Section id="mechanism" title="退化性關節炎成因" subtitle="透過互動模型了解關節如何隨著時間與壓力產生變化">
        <KneeSimulation />
      </Section>

      {/* Symptoms & Risks Section */}
      <Section id="symptoms" title="症狀與潛在風險" subtitle="忽視早期訊號可能導致不可逆的傷害" dark>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Symptoms List */}
          <div className="bg-slate-800 p-8 rounded-2xl border border-slate-700">
             <h3 className="text-2xl font-bold mb-6 text-white flex items-center gap-2">
               <AlertCircle className="text-yellow-500" /> 常見症狀
             </h3>
             <ul className="space-y-4">
               {[
                 "上下樓梯無力或疼痛",
                 "久坐站起時關節僵硬",
                 "膝蓋活動時有喀喀聲響",
                 "關節腫脹積水",
                 "無法完全伸直或彎曲"
               ].map((item, idx) => (
                 <li key={idx} className="flex items-center gap-3 text-slate-300">
                   <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center text-accent font-bold text-sm">
                     {idx + 1}
                   </div>
                   {item}
                 </li>
               ))}
             </ul>
          </div>

          {/* Risks of No Treatment */}
          <div className="bg-red-900/20 p-8 rounded-2xl border border-red-900/50 relative overflow-hidden">
             <div className="absolute top-0 right-0 p-32 bg-red-600 rounded-full filter blur-[100px] opacity-20"></div>
             <h3 className="text-2xl font-bold mb-6 text-white flex items-center gap-2">
               <TrendingDown className="text-red-500" /> 未積極治療的惡化風險
             </h3>
             <div className="space-y-6 relative z-10">
               <div className="bg-slate-900/50 p-4 rounded-xl">
                 <h4 className="text-red-400 font-bold mb-2">肌肉嚴重萎縮</h4>
                 <p className="text-slate-400 text-sm">因為疼痛不敢動，導致肌肉流失，關節更不穩定，形成惡性循環。</p>
               </div>
               <div className="bg-slate-900/50 p-4 rounded-xl">
                 <h4 className="text-red-400 font-bold mb-2">關節變形 (O型腿)</h4>
                 <p className="text-slate-400 text-sm">內側軟骨磨損嚴重，導致膝蓋向外彎曲，影響外觀與行走能力。</p>
               </div>
               <div className="bg-slate-900/50 p-4 rounded-xl">
                 <h4 className="text-red-400 font-bold mb-2">最終需人工關節置換</h4>
                 <p className="text-slate-400 text-sm">當軟骨磨損殆盡，骨頭直接摩擦，手術將成為唯一選擇。</p>
               </div>
             </div>
          </div>
        </div>
      </Section>

      {/* Comparison Section */}
      <Section id="comparison" title="健保 vs 自費治療" subtitle="選擇適合您的治療方案，投資健康是最好的決定">
        <Comparison />
      </Section>

      {/* Treatment Plan Section */}
      <Section id="treatment" title="最佳治療方案建議" subtitle="從症狀控制到功能重建的完整康復之路">
        <TreatmentPlan />
      </Section>

      {/* Contact Section */}
      <Section id="contact" title="我要諮詢預約" subtitle="立即行動，讓專業團隊協助您找回行動力" className="bg-gradient-to-t from-slate-100 to-white">
        <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden">
          <div className="flex flex-col md:flex-row">
            <div className="md:w-1/2 p-8 md:p-12 bg-primary text-white flex flex-col justify-center">
              <h3 className="text-3xl font-bold mb-6">掃描預約</h3>
              <p className="mb-8 text-blue-100 leading-relaxed">
                加入我們的官方 Line 或追蹤 Instagram，獲得第一手衛教資訊與線上諮詢服務。
              </p>
              
              <div className="bg-white p-4 rounded-2xl w-48 h-48 mx-auto md:mx-0 shadow-inner flex items-center justify-center">
                <img 
                  src="https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=https://url.alyp.in/JiBOZ5ItT" 
                  alt="Dr. Kevin Chen Reservation QR Code" 
                  className="w-full h-full object-contain"
                />
              </div>
              <p className="mt-4 text-center md:text-left text-sm text-blue-200">
                掃描 QR Code 立即預約
              </p>
            </div>

            <div className="md:w-1/2 p-8 md:p-12 flex flex-col justify-center space-y-6">
               <a 
                 href="https://instagram.com/dr.kevinchen_official" 
                 target="_blank" 
                 rel="noopener noreferrer"
                 className="group flex items-center gap-4 p-4 rounded-xl border border-slate-100 shadow-sm hover:shadow-md hover:bg-pink-50 transition-all cursor-pointer"
               >
                 <div className="bg-pink-500 text-white p-3 rounded-full group-hover:scale-110 transition-transform">
                   <Instagram size={24} />
                 </div>
                 <div>
                   <h4 className="font-bold text-slate-800">追蹤 Instagram</h4>
                   <p className="text-slate-500 text-sm">@dr.kevinchen_official</p>
                 </div>
               </a>

               <a href="tel:0223259711" className="flex items-center gap-4 p-4 rounded-xl border border-slate-100 shadow-sm bg-slate-50 hover:bg-slate-100 transition-colors">
                 <div className="bg-primary text-white p-3 rounded-full">
                   <Phone size={24} />
                 </div>
                 <div>
                   <h4 className="font-bold text-slate-800">預約諮詢專線</h4>
                   <p className="text-slate-500 text-sm">02 2325 9711</p>
                 </div>
               </a>

               <div className="flex items-center gap-4 p-4 rounded-xl border border-slate-100 shadow-sm bg-slate-50">
                 <div className="bg-primary text-white p-3 rounded-full">
                   <MapPin size={24} />
                 </div>
                 <div>
                   <h4 className="font-bold text-slate-800">診所地址</h4>
                   <p className="text-slate-500 text-sm">臺北市大安區信義路四段273號4樓</p>
                 </div>
               </div>

               <div className="mt-8 border-t border-slate-100 pt-8">
                 <h4 className="font-bold text-slate-800 mb-2">為什麼選擇 Dr. Kevin?</h4>
                 <ul className="space-y-2 text-sm text-slate-600">
                   <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-accent rounded-full"></div> 完整的評估系統</li>
                   <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-accent rounded-full"></div> 客製化運動處方</li>
                   <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-accent rounded-full"></div> 專屬的一對一治療</li>
                 </ul>
               </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-12 text-center">
        <div className="max-w-7xl mx-auto px-4">
           <p className="mb-4 text-white font-bold text-lg">Dr. Kevin Chen 物理治療師</p>
           <p className="text-sm">© {new Date().getFullYear()} All Rights Reserved. 衛教資訊僅供參考，實際症狀請諮詢專業醫療人員。</p>
        </div>
      </footer>
    </div>
  );
};

export default App;