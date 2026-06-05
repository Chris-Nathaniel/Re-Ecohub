import React from 'react';
import { Check, ShieldCheck, Sparkles, Home, User, Ticket, ArrowLeft } from 'lucide-react';
import { Screen, User as UserType } from '../types';
import BottomNavigation from './BottomNavigation';

interface KeanggotaanScreenProps {
  onNavigate: (target: Screen) => void;
  user: UserType;
  onUpdateUser: (userData: Partial<UserType>) => void;
}

export default function KeanggotaanScreen({ onNavigate, user, onUpdateUser }: KeanggotaanScreenProps) {
  
  const handleSelectPackage = (pkg: 'Gratis' | 'Membership' | 'Business') => {
    onUpdateUser({ packageType: pkg });
    if (pkg === 'Gratis') {
      alert('Anda sekarang menggunakan Paket Gratis.');
    } else if (pkg === 'Membership') {
      alert('Selamat! Anda telah mengaktifkan Paket Membership. Nikmati bebas biaya penjemputan berkala dan kontainer sampah EcoHubs gratis!');
    } else if (pkg === 'Business') {
      alert('Selamat! Anda telah berlangganan Paket Business EcoHubs. Tim perwakilan kami akan segera melakukan koordinasi untuk konsultasi agen & custom service!');
    }
  };

  return (
    <div id="keanggotaan_screen_container" className="min-h-screen bg-bg-eco flex flex-col font-sans pb-24 relative justify-between">
      
      {/* Upper header */}
      <div>
        <header id="keanggotaan_header" className="sticky top-0 bg-white border-b border-slate-100 px-5 py-4 flex items-center justify-between z-10">
          
          {/* Target for xpath: `//button[contains(text(), 'arrow_back')]` */}
          <button 
            id="back_btn_keanggotaan"
            onClick={() => onNavigate('beranda')}
            className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-100 text-ink-dark hover:text-primary flex items-center justify-center transition cursor-pointer relative"
          >
            <ArrowLeft className="h-5 w-5" />
            <span className="absolute opacity-0 pointer-events-none select-none">arrow_back</span>
          </button>
          
          <h1 className="font-bold text-sm tracking-tight text-ink-dark">EcoHubs</h1>
          
          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-xs uppercase shadow-sm">
            {user.name.substring(0, 2)}
          </div>
        </header>

        {/* Big Headline */}
        <div id="upgrade_hero" className="px-5 mt-6 text-center space-y-2">
          <div className="mx-auto w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white shadow-md">
            <Sparkles className="h-6 w-6" />
          </div>
          <h2 id="membership_headline" className="text-xl font-extrabold tracking-tight text-ink-dark leading-tight mt-3">
            Tingkatkan Kontribusi Anda
          </h2>
          <p className="text-xs text-on-surface-variant max-w-xs mx-auto font-medium leading-relaxed">
            Pilih paket yang sesuai dengan tujuan keberlanjutan Anda.
          </p>
        </div>

        {/* Plan Grid */}
        <div className="px-5 mt-6 space-y-4">
          
          {/* Plan 1: Gratis */}
          <div 
            id="plan_gratis_card"
            className={`bg-white rounded-2xl p-5 border relative transition duration-300 ${
              user.packageType === 'Gratis' 
                ? 'border-primary shadow-md bg-emerald-50/5' 
                : 'border-slate-150'
            }`}
          >
            <div className="flex justify-between items-start">
              <div>
                <h3 className="font-extrabold text-md text-ink-dark">Gratis</h3>
                <p className="text-[10px] text-on-surface-variant font-bold mt-0.5">Keanggotaan Standar</p>
              </div>
              <div className="text-right">
                <p className="text-lg font-black text-ink-dark leading-none">Rp 0</p>
                <p className="text-[9px] text-on-surface-variant font-semibold mt-1">/ bulan</p>
              </div>
            </div>

            {/* Features */}
            <ul className="mt-4 space-y-2.5 text-xs font-semibold text-on-surface-variant">
              <li className="flex items-start gap-2.5">
                <Check className="h-4 w-4 text-slate-400 shrink-0 mt-0.5" />
                <span className="leading-tight">Terdapat biaya penjemputan</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                <span className="leading-tight">Program hadiah standar</span>
              </li>
            </ul>

            {/* Button */}
            <button
              onClick={() => handleSelectPackage('Gratis')}
              disabled={user.packageType === 'Gratis'}
              className={`w-full py-2.5 mt-5 rounded-xl text-xs font-bold transition cursor-pointer ${
                user.packageType === 'Gratis'
                  ? 'bg-slate-100 text-on-surface-variant/70 font-semibold cursor-default'
                  : 'bg-white border border-slate-250 text-ink-dark hover:bg-slate-50 shadow-sm active:scale-98'
              }`}
            >
              {user.packageType === 'Gratis' ? 'Paket Aktif Saat Ini' : 'Pilih Paket Gratis'}
            </button>
          </div>

          {/* Plan 2: Membership */}
          <div 
            id="plan_membership_card"
            className={`bg-white rounded-2xl p-5 border relative overflow-hidden transition duration-300 ${
              user.packageType === 'Membership' 
                ? 'border-primary ring-2 ring-primary/20 shadow-lg bg-emerald-50/10' 
                : 'border-slate-150 shadow-sm'
            }`}
          >
            {/* Recommendation badge */}
            <div className="absolute top-0 right-0 bg-primary text-white text-[9px] font-black tracking-widest px-3 py-1 rounded-bl-xl uppercase">
              ★ REKOMENDASI
            </div>

            <div className="flex justify-between items-start">
              <div>
                <h3 className="font-extrabold text-md text-ink-dark">Membership</h3>
                <p className="text-[10px] text-primary font-bold mt-0.5">Pecinta Lingkungan Aktif</p>
              </div>
              <div className="text-right">
                <p className="text-lg font-black text-primary leading-none">Rp 30.000</p>
                <p className="text-[9px] text-on-surface-variant font-semibold mt-1">/ bulan</p>
              </div>
            </div>

            {/* Features list */}
            <ul className="mt-4 space-y-2.5 text-xs font-bold text-ink-dark">
              <li className="flex items-start gap-2.5">
                <ShieldCheck className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                <span className="leading-tight">Gratis biaya penjemputan</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                <span className="leading-tight">Penjemputan sampah terjadwal sesuai kebutuhan</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                <span className="leading-tight">Gratis kontainer sampah EcoHubs</span>
              </li>
            </ul>

            {/* Button */}
            <button
              onClick={() => handleSelectPackage('Membership')}
              className={`w-full py-2.5 mt-5 rounded-xl text-xs font-black transition cursor-pointer ${
                user.packageType === 'Membership'
                  ? 'bg-[#ebf5ee] text-primary cursor-default font-black border border-primary/20'
                  : 'bg-primary hover:bg-primary-dark text-white shadow-md active:scale-98'
              }`}
            >
              {user.packageType === 'Membership' ? 'Pelanggan Membership Berlangganan' : 'Aktifkan Membership'}
            </button>
          </div>

          {/* Plan 3: Business */}
          <div 
            id="plan_business_card"
            className={`bg-white rounded-2xl p-5 border relative overflow-hidden transition duration-300 ${
              user.packageType === 'Business' 
                ? 'border-emerald-600 ring-2 ring-emerald-600/20 shadow-lg bg-emerald-50/10' 
                : 'border-slate-150 shadow-sm'
            }`}
          >
            <div className="flex justify-between items-start">
              <div>
                <h3 className="font-extrabold text-md text-[#0a5c36]">Business</h3>
                <p className="text-[10px] text-emerald-600 font-bold mt-0.5">Solusi Bisnis & Instansi</p>
              </div>
              <div className="text-right">
                <p className="text-lg font-black text-emerald-700 leading-none">≥ Rp 1.000.000</p>
                <p className="text-[9px] text-on-surface-variant font-semibold mt-1">/ tahun</p>
              </div>
            </div>

            {/* Features list */}
            <ul className="mt-4 space-y-2.5 text-xs font-bold text-ink-dark">
              <li className="flex items-start gap-2.5">
                <ShieldCheck className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                <span className="leading-tight">Semua benefit membership</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                <span className="leading-tight">Konsultasi sama agen kita</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                <span className="leading-tight">Custom service</span>
              </li>
            </ul>

            {/* Button */}
            <button
              onClick={() => handleSelectPackage('Business')}
              className={`w-full py-2.5 mt-5 rounded-xl text-xs font-black transition cursor-pointer ${
                user.packageType === 'Business'
                  ? 'bg-emerald-50 text-emerald-800 cursor-default border border-emerald-300'
                  : 'bg-primary hover:bg-primary-dark text-white shadow-md active:scale-98'
              }`}
            >
              {user.packageType === 'Business' ? 'Paket Bisnis Aktif' : 'Aktifkan Paket Business'}
            </button>
          </div>

        </div>

        {/* Member list snippet */}
        <div id="join_community_footer" className="px-5 mt-6 flex flex-col items-center gap-2 pt-2">
          <div className="flex -space-x-2">
            <img className="w-8 h-8 rounded-full border-2 border-white object-cover" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=120" alt="Member 1" referrerPolicy="no-referrer" />
            <img className="w-8 h-8 rounded-full border-2 border-white object-cover" src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=120" alt="Member 2" referrerPolicy="no-referrer" />
            <img className="w-8 h-8 rounded-full border-2 border-white object-cover" src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=120" alt="Member 3" referrerPolicy="no-referrer" />
          </div>
          <p className="text-[10px] text-on-surface-variant font-bold text-center leading-normal">
            Bergabung dengan lebih dari 50.000+ pahlawan lingkungan.
          </p>
        </div>

      </div>

      {/* FIXED BOTTOM NAVIGATION BAR WITH RELEVANT XPATHS */}
      <BottomNavigation currentScreen="keanggotaan" onNavigate={onNavigate} />

    </div>
  );
}
