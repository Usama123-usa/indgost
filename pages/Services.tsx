
import React from 'react';

const Services: React.FC = () => {
  const services = [
    { icon: 'ev_station', title: 'EV Installation', desc: 'Certified installation of residential and commercial EV chargers compatible with all major imported and local EV models.' },
    { icon: 'solar_power', title: 'Solar Integration', desc: 'Seamless integration of solar PV systems with hybrid inverters and battery backup for uninterrupted power.' },
    { icon: 'handyman', title: 'Smart Maintenance', desc: '24/7 remote monitoring and rapid response on-site maintenance across major cities in Pakistan.' },
    { icon: 'bolt', title: 'Grid Upgrades', desc: 'Custom engineering solutions for balancing industrial loads and overcoming voltage fluctuations.' },
    { icon: 'home_iot_device', title: 'Energy Management', desc: 'Smart app-based monitoring for real-time tracking of consumption and generation.' },
    { icon: 'engineering', title: 'Full Deployment', desc: 'End-to-end execution of utility-scale projects from permits to commercial power-on.' },
  ];

  return (
    <div className="w-full">
      {/* Header */}
      <section className="py-24 bg-white border-b border-indigo-50">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <span className="text-accent font-bold tracking-widest uppercase text-xs mb-4 block">Our Solutions</span>
          <h1 className="text-4xl md:text-6xl font-display font-black text-deep-indigo mb-6">Complete Energy Lifecycle</h1>
          <p className="text-xl text-gray-500 max-w-2xl mx-auto leading-relaxed">Expert services designed for the local climate and grid conditions, ensuring maximum reliability.</p>
        </div>
      </section>

      {/* Grid */}
      <section className="py-20 max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <div key={i} className="bg-white p-10 rounded-3xl border border-indigo-50 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all group">
              <div className="size-16 rounded-2xl bg-indigo-50 text-primary flex items-center justify-center mb-8 group-hover:bg-primary group-hover:text-white transition-colors duration-500">
                <span className="material-symbols-outlined text-4xl">{service.icon}</span>
              </div>
              <h3 className="text-2xl font-bold text-deep-indigo mb-4">{service.title}</h3>
              <p className="text-gray-500 leading-relaxed mb-8">{service.desc}</p>
              <a href="#" className="flex items-center gap-2 text-accent font-bold hover:gap-4 transition-all">
                Learn More <span className="material-symbols-outlined">arrow_forward</span>
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Box */}
      <section className="py-20 px-6">
        <div className="max-w-5xl mx-auto rounded-[3rem] overflow-hidden relative shadow-2xl">
          <div 
            className="absolute inset-0 bg-cover bg-center" 
            style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCA_o-Sutec4MkxHDIAh_-p8Ord0tWmzYyWVQ1Sd_f-ZqiXmpx8INQJTh1_a2lvvfltNs9hpR3vppMb166PsQiGnkEn-kr6OQopa6yBqqWCqhuBKNpHAYyRZxdEhTsye0yIMNAetMtp1FxiC-KpNs_N_jIpddK1sXs1gkwbyENt0FkrZXngahz54JJvsN9ga4N8lJbs3pScyZ27UgRjWhzRXVp94U6PXu-XpL_eKWZayWtJTtw8Be6cbKSQO4MWthu4Oy3h2ym4yL8")' }}
          ></div>
          <div className="absolute inset-0 bg-gradient-to-r from-primary-dark/95 via-primary-dark/80 to-accent-dark/70"></div>
          <div className="relative p-12 md:p-20 text-white flex flex-col md:flex-row items-center justify-between gap-12">
            <div className="max-w-xl">
              <h2 className="text-4xl font-bold mb-6">Ready to switch to Green Energy?</h2>
              <p className="text-indigo-100 text-lg">Get a customized solar or EV charging plan for your business or home today. Our experts are ready to assist.</p>
            </div>
            <div className="shrink-0 flex gap-4 flex-col sm:flex-row w-full md:w-auto">
              <button className="bg-accent hover:bg-white hover:text-accent text-white font-bold py-4 px-10 rounded-xl transition-all shadow-lg text-center">Contact Sales</button>
              <button className="bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20 text-white font-bold py-4 px-10 rounded-xl transition-all text-center">Download Catalog</button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
