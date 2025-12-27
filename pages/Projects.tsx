
import React, { useState } from 'react';

const Projects: React.FC = () => {
  const [sliderPos, setSliderPos] = useState(50);

  const projects = [
    {
      title: 'Capital City EV Superhub',
      location: 'Islamabad, PK',
      date: 'Completed Oct 2023',
      desc: 'Converted a key commercial parking zone in Blue Area into Islamabad\'s largest rapid charging station powered by overhead solar canopies.',
      before: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDhwSOgppsHkHeCtxkjsWlxJdvjdmJDzcxG7x7JyU45pefdZI_rZjh3N0a5_POtNcdKuzKhQhxI3Wc5oV296EGyb_cufCYDsSeyHcm7b7q_NOCSystIlbOW-4YTiepGzDbgVl1tpF3cWz47tixFPjnaglyOSYX1VXt50HM3lTOmWBpQUeNHQVMzAHwDtc0hmlvCn-DnFaQIPMxG8YxKB3g0Icyqk_Ys7vTyOzvQcsaEZaLfvZ2-Lq54vUgA7WuMKVknsaKUbUtwhvE',
      after: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBLb2B4b1OhY8T6mNfrl5kNb_ca9LYIUDRuD_5EfVSR3RZhL8AXuHrAWEr9V8gZ-2lBP6zajDmvVzH4rTrKvaTsavhsRYEHzYi_PLIsqTFZY4iPBllRYW8pB29j8gyy22sLEftM-Pqv_6dnY1Lq70N9NbJLeD9s1Om9i5vkCc5yT32oGi1OeDHGuukIuPb2Zef8MTnYgrkXLoxyZd0WWiuXvZql7xw0jEmilNnvyuxu_vqQ0LE2EyeRu-wcOz8NsYck8RlpjO_IYHI',
      stats: [{ v: '350kW', l: 'Capacity' }, { v: '100%', l: 'Solar' }, { v: '-450T', l: 'CO2 Saved' }]
    },
    {
      title: 'Punjab Industrial Array',
      location: 'Bahawalpur, PK',
      date: 'Completed Jan 2024',
      desc: 'Massive scale solar implementation for a textile giant. Mitigating load-shedding risks for the manufacturing plant.',
      before: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDAheQp9DF_qqGpXAYaw0bxQcfx6-_hQCgUHExh7Rw7XHAHV3H7Ze4LhWDX4Zrs1l34_4PJf0za4Uvm9bEGCG-SsMN9NcPlfPzXd3SsNb4UQMcWmABQhlVwlkzKcTJiRv_YDTMhe3LEUGxUXc7HZTNWsuyRvi2bUtcK7BYwr5hULNMLvZojVvFvOYS-90p6bRXBA62km1mxqQq0t4r6NEcay4A9mWuYKfoLxfiL8XPImwPj06kuQZu4Mvl9hZrf5vfyRx-ZUROH6pU',
      after: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBOhBu-R2EEGPUXda-fEwQYgj9lY3Ga_OzaBkEGWba_BTTY6rnhhMGSiwvWZw8T9l2piJi11q3h-b-BabuKx6MUr1KoJadJmUHOKs6_0ljpKSwikvA69TGf1_WSWxuK84Lx6do8gti9WUThUViWxtX-0WfWbeo3YVsjZCH-m100WGPvuR5IioS4WwsTA-UPip3UxzKwsFX_fhLeqVikKC6qZEz_rPXnolebwAz7TzcBaeQBz44q0N2sy2oyXj6vYu029jnOZueIWOY',
      stats: [{ v: '5000+', l: 'Panels' }, { v: '20MWh', l: 'Storage' }, { v: '8 Mo', l: 'Timeline' }]
    }
  ];

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSliderPos(Number(e.target.value));
  };

  return (
    <div className="w-full min-h-screen bg-background-light py-20 px-6">
      <div className="max-w-7xl mx-auto flex flex-col gap-24">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto">
          <span className="text-accent font-bold tracking-widest uppercase text-xs mb-4 block">Proven Results</span>
          <h1 className="text-4xl md:text-6xl font-display font-black text-deep-indigo mb-6">Electrifying the Nation</h1>
          <p className="text-lg text-gray-500 leading-relaxed">From Karachi to Khyber, we are upgrading Pakistan's infrastructure with next-generation energy solutions.</p>
        </div>

        {/* Project Comparison Blocks */}
        {projects.map((proj, i) => (
          <div key={i} className="flex flex-col gap-12">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
              <div className="max-w-2xl">
                <div className="flex items-center gap-2 text-primary font-bold text-sm tracking-widest uppercase mb-4">
                  <span className="material-symbols-outlined text-accent">location_on</span>
                  {proj.location} <span className="mx-2">•</span> {proj.date}
                </div>
                <h2 className="text-4xl md:text-5xl font-bold text-deep-indigo mb-4">{proj.title}</h2>
                <p className="text-gray-500 text-lg leading-relaxed">{proj.desc}</p>
              </div>
              <button className="bg-white border border-indigo-100 hover:border-primary text-primary font-bold px-8 py-4 rounded-xl shadow-sm transition-all flex items-center gap-2">
                Case Study <span className="material-symbols-outlined">arrow_forward</span>
              </button>
            </div>

            {/* Slider Component */}
            <div className="relative w-full aspect-[16/9] md:aspect-[21/9] rounded-3xl overflow-hidden shadow-2xl group cursor-ew-resize">
              <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url("${proj.after}")` }}>
                <div className="absolute top-6 right-6 bg-accent text-white px-6 py-2 rounded-full font-bold text-sm shadow-lg z-20">AFTER</div>
              </div>
              <div 
                className="absolute inset-0 bg-cover bg-center border-r-4 border-white shadow-xl" 
                style={{ 
                  backgroundImage: `url("${proj.before}")`, 
                  width: `${sliderPos}%` 
                }}
              >
                <div className="absolute top-6 left-6 bg-deep-indigo/80 backdrop-blur-md text-white px-6 py-2 rounded-full font-bold text-sm shadow-lg">BEFORE</div>
              </div>
              {/* Invisible range input for control */}
              <input 
                type="range" 
                min="0" 
                max="100" 
                value={sliderPos} 
                onChange={handleSliderChange}
                className="absolute inset-0 w-full h-full opacity-0 z-40 cursor-ew-resize"
              />
              <div 
                className="absolute inset-y-0 pointer-events-none z-30 flex items-center justify-center transition-all"
                style={{ left: `${sliderPos}%`, transform: 'translateX(-50%)' }}
              >
                <div className="w-12 h-12 rounded-full bg-white text-primary flex items-center justify-center shadow-2xl ring-4 ring-primary/20">
                  <span className="material-symbols-outlined font-bold">compare_arrows</span>
                </div>
              </div>
              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-black/50 backdrop-blur-md text-white px-6 py-2 rounded-full text-xs font-bold pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity">
                Drag to Compare
              </div>
            </div>

            {/* Project Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {proj.stats.map((stat, j) => (
                <div key={j} className="p-8 rounded-3xl bg-white border border-indigo-50 shadow-sm flex items-center gap-6 group hover:border-accent transition-all">
                  <div className="size-16 rounded-2xl bg-indigo-50 flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-white transition-colors">
                    <span className="material-symbols-outlined text-4xl">bolt</span>
                  </div>
                  <div>
                    <p className="text-3xl font-bold text-deep-indigo">{stat.v}</p>
                    <p className="text-gray-500 font-bold uppercase tracking-widest text-xs">{stat.l}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Projects;
