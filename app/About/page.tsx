import React from 'react';

const App = () => {
  // Komponen SVG Ikon agar kode bersih
  const Icons = {
    Trophy: () => (
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>
    ),
    Star: () => (
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
    ),
    Zap: () => (
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
    ),
    User: () => (
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
    ),
    Instagram: () => (
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
    ),
    Twitter: () => (
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>
    ),
    Mail: () => (
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
    )
  };

  return (
    <div className="min-h-screen bg-[#0a0f1d] text-slate-200 selection:bg-sky-500/30 font-sans overflow-x-hidden">
      {/* Container Utama */}
      <main className="max-w-6xl mx-auto px-6 py-12 md:py-24">
        
        <div className="flex flex-col lg:flex-row gap-12 items-center lg:items-stretch">
          
          {/* Sisi Kiri: Profil Visual */}
          <div className="w-full lg:w-2/5 flex flex-col">
            <div className="relative group rounded-3xl overflow-hidden bg-gradient-to-br from-sky-500 to-indigo-600 p-1 shadow-2xl shadow-sky-500/10">
              <div className="bg-[#0f172a] rounded-[calc(1.5rem-1px)] overflow-hidden">
                {/* Area Foto (Placeholder) */}
                <div className="h-[400px] w-full bg-slate-800 flex items-center justify-center relative overflow-hidden group-hover:bg-slate-700 transition-colors duration-500">
                  <div className="text-slate-600 opacity-30 transform group-hover:scale-110 transition-transform duration-700">
                    <Icons.User />
                  </div>
                  
                  {/* Overlay Badge */}
                  <div className="absolute bottom-4 left-4 right-4 flex gap-2">
                    <div className="bg-black/40 backdrop-blur-md border border-white/10 px-4 py-2 rounded-full flex items-center gap-2">
                      <span className="flex items-center justify-center text-yellow-400">
                        <Icons.Zap />
                      </span>
                      <span className="text-[10px] font-black text-white uppercase tracking-[0.2em]">Visual Approved</span>
                    </div>
                  </div>
                </div>

                {/* Info Singkat Dibawah Foto */}
                <div className="p-8 text-center border-t border-white/5 bg-gradient-to-b from-transparent to-black/20">
                  <h1 className="text-3xl font-bold text-white mb-2 tracking-tight">Nama Kamu</h1>
                  <p className="text-sky-400 font-semibold tracking-wide uppercase text-xs">18 Tahun • Champion Mindset</p>
                </div>
              </div>
            </div>

            {/* Statistik/Quick Info */}
            <div className="grid grid-cols-2 gap-4 mt-6">
              <div className="bg-slate-900/80 border border-white/5 p-5 rounded-2xl text-center backdrop-blur-sm">
                <span className="block text-3xl font-black text-white">18</span>
                <span className="text-[10px] text-slate-500 uppercase font-black tracking-widest mt-1">Umur</span>
              </div>
              <div className="bg-slate-900/80 border border-white/5 p-5 rounded-2xl text-center backdrop-blur-sm">
                <span className="block text-3xl font-black text-white">PRO</span>
                <span className="text-[10px] text-slate-500 uppercase font-black tracking-widest mt-1">Skill Raket</span>
              </div>
            </div>
          </div>

          {/* Sisi Kanan: Detail Konten */}
          <div className="w-full lg:w-3/5 flex flex-col justify-center">
            <header className="mb-10 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 bg-sky-500/10 text-sky-400 px-5 py-1.5 rounded-full text-xs font-black mb-6 border border-sky-500/20 uppercase tracking-widest">
                Pardon My Confidence <span className="text-lg leading-none">😉</span>
              </div>
              <h2 className="text-5xl md:text-7xl font-black text-white leading-[1.1] mb-8 tracking-tighter">
                Muda, Berbakat, <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-indigo-400 to-purple-500">
                  Dan Punya Gaya.
                </span>
              </h2>
              <p className="text-lg text-slate-400 leading-relaxed max-w-xl mx-auto lg:mx-0">
                Halo! Saya seorang pemuda berusia 18 tahun yang percaya bahwa penampilan yang menarik adalah bonus dari disiplin diri. Di luar kesibukan, saya adalah penakluk lapangan raket yang haus akan kemenangan.
              </p>
            </header>

            {/* Kartu Hobi & Karakter */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12">
              {/* Kartu 1 */}
              <div className="group bg-slate-900/40 hover:bg-slate-800/60 border border-white/5 p-8 rounded-[2rem] transition-all duration-300 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-5 text-white">
                   <Icons.Trophy />
                </div>
                <div className="w-14 h-14 bg-sky-500/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-sky-500 group-hover:text-white transition-all duration-500 text-sky-400">
                  <Icons.Trophy />
                </div>
                <h4 className="text-xl font-bold text-white mb-3">Master Raket</h4>
                <p className="text-sm text-slate-500 leading-relaxed">
                  Badminton atau Tenis? Saya kuasai keduanya. Lapangan adalah panggung di mana kecepatan dan strategi bersatu.
                </p>
              </div>

              {/* Kartu 2 */}
              <div className="group bg-slate-900/40 hover:bg-slate-800/60 border border-white/5 p-8 rounded-[2rem] transition-all duration-300 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-5 text-white">
                   <Icons.Star />
                </div>
                <div className="w-14 h-14 bg-indigo-500/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-indigo-500 group-hover:text-white transition-all duration-500 text-indigo-400">
                  <Icons.Star />
                </div>
                <h4 className="text-xl font-bold text-white mb-3">Visual Sharp</h4>
                <p className="text-sm text-slate-500 leading-relaxed">
                  Menjaga penampilan bukan soal kesombongan, tapi soal profesionalitas dan rasa percaya diri dalam melangkah.
                </p>
              </div>
            </div>

            {/* Footer / Social Links */}
            <div className="flex flex-col sm:flex-row items-center gap-8 pt-10 border-t border-white/5">
              <button className="w-full sm:w-auto px-10 py-4 bg-white text-black font-black rounded-2xl hover:bg-sky-400 hover:text-white transition-all duration-300 shadow-xl shadow-white/5 active:scale-95 uppercase text-sm tracking-widest">
                Ajak Mabar
              </button>
              
              <div className="flex gap-6">
                <a href="#" className="group flex items-center justify-center w-12 h-12 rounded-xl border border-white/10 hover:border-sky-500/50 hover:bg-sky-500/5 transition-all">
                  <span className="text-slate-500 group-hover:text-sky-400 transition-colors"><Icons.Instagram /></span>
                </a>
                <a href="#" className="group flex items-center justify-center w-12 h-12 rounded-xl border border-white/10 hover:border-sky-500/50 hover:bg-sky-500/5 transition-all">
                  <span className="text-slate-500 group-hover:text-sky-400 transition-colors"><Icons.Twitter /></span>
                </a>
                <a href="#" className="group flex items-center justify-center w-12 h-12 rounded-xl border border-white/10 hover:border-sky-500/50 hover:bg-sky-500/5 transition-all">
                  <span className="text-slate-500 group-hover:text-sky-400 transition-colors"><Icons.Mail /></span>
                </a>
              </div>
            </div>
          </div>

        </div>
      </main>

      {/* Dekorasi Background */}
      <div className="fixed top-0 right-0 -z-10 w-[600px] h-[600px] bg-sky-600/10 blur-[150px] rounded-full pointer-events-none opacity-50" />
      <div className="fixed bottom-0 left-0 -z-10 w-[500px] h-[500px] bg-indigo-600/10 blur-[120px] rounded-full pointer-events-none opacity-50" />
    </div>
  );
};

export default App;