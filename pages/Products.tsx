
import React, { useState } from 'react';
import { ProductItem } from '../types';

const Products: React.FC = () => {
  const [filter, setFilter] = useState<string>('All');

  const products: ProductItem[] = [
    {
      id: '1',
      name: 'Super Charger V4',
      description: 'Ultra-fast, intelligent charging infrastructure tailored for Pakistan\'s grid. Features smart load balancing and app connectivity.',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCEdECVrMnuNaEkWcqw_pt0loqlkrS2Hygc-I1-0_sfdatB9_dYgHt4Z2aZLJGeYQFdoIwu-qQ1UhquHM-rKkgIudl1zeR38UVeKqSgJw1hYo8B_-mtlOA8Y6Rapt9RQYI93gdcH-dS6Mz_Yr84tl9fp0r_FJxPh0xBo0igY9JX9jScyz9gODlC6GQhaWU-rvglqIXEgAYgDr7gvb765aCsZLn6poib_xfnBU7cOyIDpElvdgWcPlsbepWvYnzSP17sLqbBvwBUrqM',
      category: 'EV',
      features: ['120kW Fast Charge', 'IP65 Weatherproof', 'App Control'],
      isFocus: true
    },
    {
      id: '2',
      name: 'High-Density Battery Pack',
      description: 'Long-range modular battery solutions for industrial and transport applications.',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDvTSJ1tByJQw4SIH1PvrYCQmQiHBIiABento7R2jGpHob8N4DrrRC1sdpGt4XpDzox62AUFwCSOMp4FgJdY7OzecaWt6cZU7QQZJVveuoYqX_zX1Mns8GEU_N3J6Yn6RbBUG3FkAxYDp-7HnoZmrfbGxRbT7PTemuAGAxZJDz5f-XLWCnOQxwQCVKnjS6zom64_IHM0qYRlawkPLBa8lppD9sEP49A22TLrqlxaoNNS5BquG_Cb-Z62CsJjJvCEMyySBCdEUEGwOQ',
      category: 'Battery',
      features: ['Modular Design', 'Heat Resistant'],
    },
    {
      id: '3',
      name: 'Industrial ESS',
      description: 'Large scale energy storage for stabilizing factory power supplies.',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBMyyYXsKvXBQuPPKHGLDLiNlACgN9ZnOsCMHDaTmJZHlAF2v2UfXYUshLK4Q4sS6TELvUVH9qJSd_xC6G6_trIlp5ExmcZxN7dhQEPFUm_KYDzL4PlmCIjGuXx8LnYDB1IQ16DZyqeNKIyWXRXxR0hv3SiTu2ehQqyLYsjkk2hnVBWiAnAiS2OorPzPho7EnSQxOVXXcUbh3PMJSyeQCjDamlzyvuKw3ovoT55SA8RuW_aI06KY4t6vhHm_uiuKJVEZyVqCfzCeyY',
      category: 'Battery',
      features: ['Grid Balancing', 'Auto-Transfer'],
    },
    {
      id: '4',
      name: 'Bifacial Solar Panels',
      description: 'High efficiency dual-side panels optimized for Pakistan\'s intense sunlight.',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAmQt925Q6NA6yzTYr6OT32TiOCj3k1TxsUR8S0DdC3Ai33RCCdBm08IPhils3QQbpe3NImng5unb43fBf4SO-asVdH61vkipTVKzoyMCK7t-vmq-fcCztJlafoMaRQO3AmEhYJHixqxRWZElxunnv7VMR5kgOap6Nsw-wWetlP3w-eIDlDFtDp9xsdyILEdgXLdGawG4CufO54y_bbxyrwf2VO9bbcVMRFd5Leg_uzYkQ-JNkRnP7g2BHB1FqPePhGvLsOmxo3YAw',
      category: 'Solar',
      features: ['22.5% Efficiency', 'Heat Resilient'],
    },
    {
      id: '5',
      name: 'Smart Hybrid Inverter',
      description: 'Intelligence at the core of your energy grid. Net-metering ready.',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA18zjsNDWMlUg9pdbntJOpio29DA-ye1vK9kqBinR47how7ZAZbMWKLexVENBeWbbJYl8Tv5U0cxn5y1zm_I8rAoVdIR9bMoHuGNZLktP4r-KdSzSGr5svTPiK-hqYR_XijmS4yaPseIb3eH0-JOsIV7BRKofRQxFW7Omtetqw5u3Yn9Z7IFMYpi5sAVRJ1o-Mda-obtQ3jdHcnb04khS9PlUp9w7nJ_wurBBcs2Yeix5Sg4cKYI2l98uL-5i7CTTEj3edAMzcJ_c',
      category: 'Solar',
      features: ['App Monitoring', 'Net-Metering Support'],
    }
  ];

  const filteredProducts = filter === 'All' ? products : products.filter(p => p.category === filter);

  return (
    <div className="w-full min-h-screen bg-background-light py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-16 border-b border-indigo-100 pb-12">
          <div className="max-w-2xl">
            <h1 className="text-5xl md:text-7xl font-display font-black text-deep-indigo leading-tight mb-6">
              Green <span className="text-accent">Technology</span> Hub
            </h1>
            <p className="text-lg text-gray-500">Discover our high-performance infrastructure engineered for Pakistan's climate.</p>
          </div>
          <div className="flex gap-2 p-1 bg-white rounded-2xl shadow-sm border border-indigo-100">
            {['All', 'EV', 'Solar', 'Battery'].map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-6 py-2.5 rounded-xl text-sm font-bold transition-all ${filter === cat ? 'bg-primary text-white shadow-lg' : 'text-gray-500 hover:bg-indigo-50'}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((p) => (
            <div 
              key={p.id} 
              className={`group bg-white rounded-3xl overflow-hidden border border-indigo-50 shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 ${p.isFocus ? 'lg:col-span-2' : ''}`}
            >
              <div className="grid md:grid-cols-1 h-full">
                <div className={`relative ${p.isFocus ? 'h-[300px] md:h-[400px]' : 'h-64'} overflow-hidden`}>
                  <img src={p.image} alt={p.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-black uppercase text-primary border border-primary/20">{p.category} Solution</div>
                </div>
                <div className="p-8">
                  <h3 className={`font-bold text-deep-indigo group-hover:text-primary transition-colors ${p.isFocus ? 'text-3xl' : 'text-xl'}`}>{p.name}</h3>
                  <p className="text-gray-500 mt-4 leading-relaxed">{p.description}</p>
                  <div className="flex flex-wrap gap-2 mt-6">
                    {p.features.map((f, i) => (
                      <span key={i} className="px-3 py-1 bg-indigo-50 rounded-lg text-xs font-bold text-primary-light">#{f}</span>
                    ))}
                  </div>
                  <button className="mt-8 bg-deep-indigo text-white px-8 py-3 rounded-xl font-bold hover:bg-primary transition-all shadow-lg w-full md:w-auto">
                    View Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Products;
