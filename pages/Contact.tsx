
import React from 'react';

const Contact: React.FC = () => {
  return (
    <div className="w-full bg-background-light py-20 px-6 overflow-hidden relative">
      {/* Decorative Blobs */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-primary/10 rounded-full blur-[100px] -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent/10 rounded-full blur-[100px] translate-x-1/2 translate-y-1/2"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-12 gap-16 items-start">
          <div className="lg:col-span-6 flex flex-col gap-10">
            <div className="flex flex-col gap-4">
              <span className="text-accent font-bold tracking-widest uppercase text-xs">Get in touch</span>
              <h1 className="text-5xl md:text-7xl font-display font-black text-deep-indigo leading-tight tracking-tight">
                Connect with <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">INDIGOST</span>
              </h1>
              <p className="text-lg text-gray-600 max-w-lg leading-relaxed">Fueling Pakistan's green revolution. Reach out for EV Charging Stations, Solar Solutions, or Commercial Partnerships.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                { label: 'Call Us', icon: 'call', bg: 'hover:bg-primary' },
                { label: 'Email Us', icon: 'mail', bg: 'hover:bg-accent' },
                { label: 'WhatsApp', icon: 'chat', bg: 'hover:bg-[#25D366]' }
              ].map((link, i) => (
                <a key={i} href="#" className={`group bg-white p-6 rounded-[2rem] border border-indigo-50 shadow-sm transition-all flex flex-col items-center justify-center gap-3 ${link.bg} hover:text-white`}>
                  <div className={`size-12 rounded-full bg-indigo-50 text-primary flex items-center justify-center transition-colors group-hover:bg-white/20 group-hover:text-white`}>
                    <span className="material-symbols-outlined">{link.icon}</span>
                  </div>
                  <span className="font-bold">{link.label}</span>
                </a>
              ))}
            </div>

            <div className="flex flex-col gap-6">
              <div className="relative w-full h-72 rounded-[2rem] overflow-hidden shadow-2xl border-4 border-white group">
                <img 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAFKxSOWAALCFZClt4BAuabcn45MmwYJNtL9hKrwKbPv4VMT7UfdBj_LSICPGJ5cCrOw8pCx4gR_2www_2RD5UdxSIFkKtbllKMs5Jhnac7fbRaSgDq2Et7ZNegt8P7tHW5IFX426mGm6ZVP78bJDxKszHfOsEfXltbZSpAwcXVqQEQMOJl5F4oJXgIEKn6Vj9tMM2KOyFEZe6TukZicNXBFjEg5VUyxL2QfCAMGPpWUw0feMZCk365FJqbvZ-NXI465-VXdUuNFqI" 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="relative flex h-8 w-8">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-8 w-8 bg-accent items-center justify-center text-white shadow-xl">
                      <span className="material-symbols-outlined text-sm">location_on</span>
                    </span>
                  </span>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="bg-white p-3 rounded-2xl shadow-sm border border-indigo-50 text-accent">
                  <span className="material-symbols-outlined text-3xl">business</span>
                </div>
                <div>
                  <h4 className="text-xl font-bold text-deep-indigo">Head Office</h4>
                  <p className="text-gray-500">Blue Area, Jinnah Avenue<br/>Islamabad, Pakistan 44000</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="bg-white p-10 md:p-12 rounded-[3rem] shadow-2xl border border-indigo-50 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-primary via-accent to-primary"></div>
              <h3 className="text-3xl font-bold text-deep-indigo mb-2">Send us a message</h3>
              <p className="text-gray-500 mb-10 text-sm">We typically reply within 2 hours during business hours.</p>
              
              <form className="flex flex-col gap-6" onSubmit={(e) => e.preventDefault()}>
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-bold text-deep-indigo ml-1">Full Name</label>
                  <div className="relative group">
                    <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary transition-colors">person</span>
                    <input className="w-full h-14 pl-12 pr-6 rounded-2xl bg-indigo-50/50 border border-indigo-100 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all font-medium" placeholder="Ahmed Khan" />
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-sm font-bold text-deep-indigo ml-1">Email Address</label>
                  <div className="relative group">
                    <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary transition-colors">mail</span>
                    <input className="w-full h-14 pl-12 pr-6 rounded-2xl bg-indigo-50/50 border border-indigo-100 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all font-medium" placeholder="ahmed@example.com" type="email" />
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-sm font-bold text-deep-indigo ml-1">Inquiry Type</label>
                  <div className="relative group">
                    <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary transition-colors">category</span>
                    <select className="w-full h-14 pl-12 pr-6 rounded-2xl bg-indigo-50/50 border border-indigo-100 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all font-medium appearance-none">
                      <option>EV Charging Installation</option>
                      <option>Home Solar Solutions</option>
                      <option>Commercial Solar Projects</option>
                      <option>Dealership Inquiry</option>
                    </select>
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-sm font-bold text-deep-indigo ml-1">Message</label>
                  <textarea className="w-full p-6 rounded-2xl bg-indigo-50/50 border border-indigo-100 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all font-medium h-32 resize-none" placeholder="Tell us about your requirements..."></textarea>
                </div>

                <button className="h-14 bg-deep-indigo hover:bg-primary text-white font-bold rounded-2xl transition-all shadow-xl hover:shadow-primary/30 flex items-center justify-center gap-2 group mt-2">
                  Send Inquiry <span className="material-symbols-outlined group-hover:translate-x-2 transition-transform">send</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
