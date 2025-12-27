
import React from 'react';

const Media: React.FC = () => {
  const items = [
    { title: 'Punjab Solar Park Expansion', loc: 'Cholistan Desert', type: 'Project', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBFcm3jtZrodSHMcgFctyjV5tvsqJKSEdsl5JQFd-nrHEYZA-66MyLhwr4Ku3Qw2q1s226g_Bqj_znV-nUOLR26DXWJD8neCStUpp7EmDsiYlNCTyOsoXeMl2f6zNamAf8k1_xDK3ztN39GslIHmpl28ahzinuoxfvSqESyQofAmRW8ysu7ry4djqlAmQ6C0YUmL2ej4kAVEs4xE6eB0M29Uwv_NNEKB3WaH_KmMTwLk2R6JhGxHRG50fIDqvkbEKiVAG1Jth2lLC4', colSpan: true },
    { title: 'Fast Charging Lahore', loc: 'Gulberg', type: 'Update', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAG0sChLVrApGYY4BX8rG4HYtJiWQaB9ekZtzOlsr5_G96t_mWr4Lu54gSnLJLwBn6pw_RFIsW2SHbJ4vi84UxB-w8hBXzrlghPYWFvTAQMuqT2JzBNgldMUIPSvA05pJHJxkaSCj0c5rZkHszwMG6SNzYzwrWomSnA-gEl4JlWPjKsKmp-gbjAGYiiEvDOTErtiajF7Kc5cL8QZ2pKvySErjzJQonL10s__5NdGqx009anyLwl-74o6JeU_fRsXCrBn249qG1mqU4' },
    { title: 'Solar Roof Solutions', loc: 'Faisalabad', type: 'Case', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBMX_V6PEFJkd3ypV5NptbA3F6dU1edS5eftjVez8lhSGzzKhhxVjgNbqrBFzwdiv-oAjcCd98SvZPhsK3tF5zA9T8PFhmgvhQiUiLv7LBnHyj1ULUFfH0P6Ymk2dpaWCEZbluIe89I08xbDyE4RmGdRCPW3MvbqWy2nX9qxXBb29muyo2nnAS-MvYTC3fyk5WwftCbwt8pGncX-lBvLGkXE3hki7sD6feDSZSdPHsl1oiTExWM0KpOTNywuxqhG0Q4JCL4vn5SI0I' },
    { title: 'Smart Grid Tech Demo', loc: 'National Highway', type: 'Video', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCM831VKaQnvbP8sEjXJDFeCbcD1R1tAci2Zjzkq8CbQ-SyNHTb_f1EIJI8qZ4kr8DglhyH0M1S1663egu6ip_40XsLn5k0tilRkxAgZTxlIrjRmeoyp2TAYeZiZ4P5ZvIZOYs9d96CQsiBq7gjDZWj3A6ZHZdn1pbeRSyxHY9KyzqOzEqbxl264PhXIi3WE5jrbyTRexozqX5wIg6zHTP3WBI3aUaNF_atOFKhHBRjVA1ZRL8CxrzZ9HO0U5x6qHggQK9lvuSncnM', colSpan: true },
  ];

  return (
    <div className="w-full min-h-screen bg-background-light py-20 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Banner */}
        <div className="relative rounded-3xl overflow-hidden shadow-2xl mb-16 h-[500px]">
          <img 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDILX0EfJH00u9dPiZdZlnnSffR7qj44O3gFkrvD83PcdOkRDcR7XTY5O9hZqmYdjsW5H5qFmi7H2zXYaKNWEoONgMVtwo8oqRv3M4gGgXt24U-xiwhLDxMYeCYwL3eYoxq2Ej4gjRfD5Ep2Zdy9atSZdxdXQphZNpXfsDEn8B7XSDPvuTYy1Y0AJscbrFNKOXxrij2OBeRi19BttXM_v9ZAUovX43IvQ5wXctpbIguxCEfknmgNMdPjAOS1Cm0UTAA_YFUlzdjH2c" 
            className="absolute inset-0 w-full h-full object-cover" 
          />
          <div className="absolute inset-0 bg-gradient-to-t from-deep-indigo via-deep-indigo/40 to-transparent"></div>
          <div className="relative z-10 h-full flex flex-col justify-center items-center text-center p-8 gap-6">
            <span className="bg-accent/20 backdrop-blur-sm border border-accent/40 text-accent font-bold px-4 py-1.5 rounded-full text-xs uppercase tracking-widest">Media Hub</span>
            <h1 className="text-5xl md:text-7xl font-display font-black text-white leading-tight">Green Energy Stories</h1>
            <p className="text-xl text-indigo-100 max-w-2xl mx-auto">Witness the transition to sustainable mobility from Lahore to Karachi.</p>
            <button className="bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/30 text-white rounded-full px-8 py-3 font-bold transition-all flex items-center gap-3">
              <span className="material-symbols-outlined">play_circle</span> Watch Our Vision
            </button>
          </div>
        </div>

        {/* Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item, i) => (
            <div key={i} className={`group relative rounded-[2rem] overflow-hidden shadow-lg h-[400px] transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl ${item.colSpan ? 'lg:col-span-2' : ''}`}>
              <img src={item.img} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-deep-indigo via-transparent to-transparent"></div>
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="w-20 h-20 rounded-full bg-accent text-white flex items-center justify-center shadow-2xl">
                  <span className="material-symbols-outlined text-4xl">play_arrow</span>
                </div>
              </div>
              <div className="absolute bottom-0 left-0 p-8 w-full">
                <div className="flex items-center gap-2 mb-2">
                  <span className="bg-primary text-white text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-widest">{item.type}</span>
                  <span className="text-indigo-200 text-xs">{item.loc}</span>
                </div>
                <h3 className="text-2xl font-bold text-white leading-tight">{item.title}</h3>
              </div>
            </div>
          ))}
          
          {/* Review Card */}
          <div className="bg-white p-8 rounded-[2rem] flex flex-col justify-between shadow-sm border border-indigo-50">
            <div className="text-accent flex gap-1 mb-6">
              {[1, 2, 3, 4, 5].map(n => <span key={n} className="material-symbols-outlined fill-current">star</span>)}
            </div>
            <p className="text-deep-indigo text-lg italic leading-relaxed font-medium mb-8">
              "INDIGOST transformed our corporate fleet efficiency in Islamabad. The transition to solar was seamless."
            </p>
            <div className="flex items-center gap-4">
              <div className="size-12 rounded-full overflow-hidden bg-indigo-50 border-2 border-accent">
                <img src="https://picsum.photos/100" className="w-full h-full object-cover" />
              </div>
              <div>
                <p className="font-bold text-deep-indigo">Ayesha Ahmed</p>
                <p className="text-xs text-gray-500 font-bold uppercase tracking-widest">CEO, Logistics PK</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Media;
