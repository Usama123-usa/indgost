
import React from 'react';
import { Link } from 'react-router-dom';
import { PARTNERS, APP_STATS } from '../constants';

const Home: React.FC = () => {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative w-full min-h-[90vh] flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 w-full h-full z-0 transform scale-105" 
          style={{ 
            backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuA3Qxh3UpSy3S-BOiBRCQ_oHcGn0jB23VbqrNgiYY15pqrub48dRF8STWUM-gaycBf3Zhu0TtcIvCWTW6gDgMX7ZAtjuguD-y39RceIJ5j-evxIdZfAJG4eFnMp6-x6h_CXlxjs8QmW93EZk-Q_gH3monhN9ZcG6gl0zz6I9Hz3fW22qtF4eEDP0POt6n3NbbnAGgJYPP1Yyd6LT-IieoCa1dUzoSUk-g5zPGhCB3du7NbwRIsuYRmAlLgSePJBclt18-yYVicVLYA')",
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        ></div>
        <div className="absolute inset-0 z-10 hero-gradient-overlay"></div>
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-primary/30 rounded-full blur-[100px] animate-pulse"></div>
        <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-background-light to-transparent z-20"></div>

        <div className="relative z-20 w-full max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center py-20">
          <div className="flex flex-col gap-8 text-white">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-deep-indigo/50 border border-indigo-400/30 w-fit backdrop-blur-md shadow-lg">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-accent"></span>
              </span>
              <span className="text-xs font-bold tracking-wide uppercase text-indigo-100">Pakistan's Fastest Charging Network</span>
            </div>
            <h1 className="text-5xl lg:text-7xl font-display font-bold leading-[1.05] tracking-tight">
              Electrifying <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-emerald-200">Pakistan's</span> <br/>
              Future Journey.
            </h1>
            <p className="text-lg lg:text-xl text-indigo-100 font-light leading-relaxed max-w-lg border-l-4 border-accent pl-6">
              From Karachi to Khyber, INDIGOST is building the backbone of sustainable transportation. World-class EV charging & smart solar solutions tailored for the nation.
            </p>
            <div className="flex flex-wrap gap-4 mt-4">
              <Link to="/projects" className="bg-accent hover:bg-accent-hover text-white h-14 px-8 rounded-lg font-bold text-base transition-all shadow-[0_0_20px_rgba(16,185,129,0.4)] flex items-center gap-2 group">
                Find a Station
                <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">location_on</span>
              </Link>
              <Link to="/services" className="bg-white/5 hover:bg-white/10 backdrop-blur-md border border-white/20 text-white h-14 px-8 rounded-lg font-bold text-base transition-all flex items-center gap-2 hover:border-accent/50">
                Solar for Business
                <span className="material-symbols-outlined text-yellow-300">solar_power</span>
              </Link>
            </div>
            <div className="flex items-center gap-6 mt-6 pt-6 border-t border-white/10 text-sm font-medium text-indigo-200">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-accent text-lg">verified</span>
                <span>Licensed by NEPRA</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-accent text-lg">engineering</span>
                <span>IEC Certified</span>
              </div>
            </div>
          </div>

          <div className="hidden lg:flex flex-col justify-center items-end relative h-full">
            <div className="glass-panel p-6 rounded-2xl w-96 mb-6 mr-8 transform translate-y-4 animate-float-slow border-l-4 border-l-accent">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="text-white font-bold text-lg">Super Charger V3</h3>
                  <p className="text-indigo-300 text-xs">Islamabad M-2 Interchange</p>
                </div>
                <div className="px-2 py-1 rounded bg-green-500/20 text-green-300 text-[10px] font-bold border border-green-500/30">
                  AVAILABLE
                </div>
              </div>
              <div className="flex items-end gap-2 mb-2">
                <span className="text-5xl font-display font-bold text-white">120</span>
                <span className="text-xl text-accent font-bold mb-2">kW</span>
              </div>
              <div className="w-full bg-indigo-900/50 rounded-full h-2 mb-4">
                <div className="bg-gradient-to-r from-accent to-emerald-300 h-2 rounded-full w-3/4 animate-pulse"></div>
              </div>
              <div className="grid grid-cols-2 gap-4 text-center">
                <div className="bg-indigo-900/30 rounded-lg p-2">
                  <span className="material-symbols-outlined text-white mb-1">timer</span>
                  <p className="text-indigo-200 text-[10px]">15 mins to 80%</p>
                </div>
                <div className="bg-indigo-900/30 rounded-lg p-2">
                  <span className="material-symbols-outlined text-white mb-1">payments</span>
                  <p className="text-indigo-200 text-[10px]">PKR 65/unit</p>
                </div>
              </div>
            </div>
            <div className="absolute top-20 right-0 glass-panel p-4 rounded-xl flex items-center gap-3 animate-bounce shadow-xl">
              <div className="size-10 rounded-full bg-accent flex items-center justify-center text-white shadow-lg">
                <span className="material-symbols-outlined">bolt</span>
              </div>
              <div>
                <p className="text-[10px] text-indigo-200 uppercase font-bold">Energy Delivered</p>
                <p className="text-xl text-white font-display font-bold">4.2 GWh</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Brand Marquee */}
      <section className="py-16 bg-white border-b border-indigo-50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 mb-10 text-center">
          <span className="text-accent font-bold text-sm tracking-widest uppercase mb-2 block">Collaboration</span>
          <h2 className="text-3xl font-display font-bold text-deep-indigo">Powering Pakistan Together</h2>
        </div>
        <div className="relative w-full">
          <div className="flex overflow-hidden space-x-12 animate-marquee whitespace-nowrap py-4">
            {PARTNERS.concat(PARTNERS).map((partner, i) => (
              <div key={i} className="flex items-center justify-center bg-indigo-50 w-56 h-24 rounded-xl border border-indigo-100 grayscale hover:grayscale-0 transition-all duration-300 group cursor-default">
                <span className="text-2xl font-bold text-gray-500 group-hover:text-deep-indigo">{partner}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-background-light relative">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-display font-bold text-deep-indigo mb-6">Why Choose <span className="text-primary">INDIGOST?</span></h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                We aren't just installing chargers; we are engineering an ecosystem. Designed specifically for the voltage fluctuations and environmental conditions of Pakistan.
              </p>
              <div className="space-y-6">
                {[
                  { icon: 'speed', title: 'Ultra-Fast Charging', desc: '120kW+ DC Fast Chargers on Motorways (M-2, M-1, M-5).', color: 'text-primary' },
                  { icon: 'solar_power', title: 'Green Energy Mix', desc: 'Hybrid stations powered by solar, reducing grid dependency by 40%.', color: 'text-accent' },
                  { icon: 'support_agent', title: '24/7 Local Support', desc: 'Dedicated Urdu & English support centers in Lahore and Karachi.', color: 'text-primary-light' }
                ].map((item, i) => (
                  <div key={i} className="flex gap-4 group">
                    <div className="shrink-0 size-14 rounded-xl bg-white border border-indigo-100 flex items-center justify-center shadow-sm group-hover:scale-110 group-hover:border-primary/30 transition-all duration-300">
                      <span className={`material-symbols-outlined text-3xl ${item.color}`}>{item.icon}</span>
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-deep-indigo group-hover:text-primary transition-colors">{item.title}</h4>
                      <p className="text-gray-500 text-sm mt-1">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-primary to-accent rounded-3xl blur-2xl opacity-20 transform rotate-3"></div>
              <div className="bg-white rounded-3xl p-8 shadow-xl border border-indigo-50 relative overflow-hidden group">
                <h3 className="text-2xl font-bold text-deep-indigo mb-6">Our Impact</h3>
                <div className="grid grid-cols-2 gap-6">
                  {APP_STATS.map((stat, i) => (
                    <div key={i} className="p-4 rounded-xl bg-indigo-50/50 hover:bg-indigo-50 transition-colors">
                      <p className={`text-3xl font-bold ${stat.color} mb-1`}>{stat.value}</p>
                      <p className="text-[10px] text-gray-500 font-semibold uppercase">{stat.label}</p>
                    </div>
                  ))}
                  <div className="col-span-2 p-4 rounded-xl bg-gray-50 hover:bg-white border border-transparent hover:border-gray-200 transition-all">
                    <div className="flex justify-between items-center mb-2">
                      <p className="text-sm font-bold text-gray-700">Customer Satisfaction</p>
                      <span className="text-accent font-bold">4.9/5</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-accent h-2 rounded-full w-[98%]"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision CTA */}
      <section className="py-24 bg-deep-indigo text-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10" style={{ backgroundImage: "radial-gradient(#4338ca 1px, transparent 1px)", backgroundSize: "30px 30px" }}></div>
        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10 text-center">
          <span className="inline-block py-1 px-3 rounded-full bg-white/10 border border-white/20 text-accent text-[10px] font-bold tracking-widest uppercase mb-6">Vision 2030</span>
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">Connecting the Nation</h2>
          <p className="text-xl text-indigo-200 max-w-3xl mx-auto mb-12">
            Our vision creates a seamless electric corridor from the Arabian Sea to the Karakoram. No range anxiety, just pure driving pleasure.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
            {[
              { icon: 'map', title: 'Urban Densification', desc: 'Deploying fast chargers every 5km in major metropolitan areas.' },
              { icon: 'add_road', title: 'Highway Electrification', desc: 'Complete coverage of M-Line motorways and N-5 National Highway.' },
              { icon: 'home_iot_device', title: 'Smart Home Integration', desc: 'Bringing affordable 7kW AC chargers to Pakistani households.' }
            ].map((vision, i) => (
              <div key={i} className="bg-white/5 backdrop-blur-sm border border-white/10 p-8 rounded-2xl hover:bg-white/10 transition-all group">
                <div className="size-12 bg-primary rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <span className="material-symbols-outlined text-white">{vision.icon}</span>
                </div>
                <h3 className="text-xl font-bold mb-3">{vision.title}</h3>
                <p className="text-indigo-200 text-sm leading-relaxed">{vision.desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-16">
            <Link to="/contact" className="bg-white text-deep-indigo hover:bg-indigo-50 px-10 py-4 rounded-full font-bold text-lg transition-all shadow-xl inline-block">
              Join the Revolution
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
