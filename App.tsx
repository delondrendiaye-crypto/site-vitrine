import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, BookOpen, Leaf, Sprout, Tractor, Users, BarChart3, Flag, ListTree, TreePine, Coins, CalendarRange, Scale, Lightbulb, TrendingUp, AlertTriangle, Droplets, Shield, Map as MapIcon, Camera, FlaskConical, Layers } from 'lucide-react';
import image1 from 'container:///mnt/data/src/assets/1b9f4a1011286d44-image1.jpeg';
import image2 from 'container:///mnt/data/src/assets/99db178d48a8e83b-image2.jpeg';
import image3 from 'container:///mnt/data/src/assets/31b9a32c8495f4bc-image3.png';
import image4 from 'container:///mnt/data/src/assets/12ea89e4cb251302-image4.jpeg';
import image5 from 'container:///mnt/data/src/assets/d0ca3f286b4f9894-image5.jpeg';
import image6 from 'container:///mnt/data/src/assets/2d26c4110e1329d8-image6.jpeg';
import image7 from 'container:///mnt/data/src/assets/d689d201db49b21e-image7.png';
import image8 from 'container:///mnt/data/src/assets/30c36bda96331a15-image8.jpeg';
import image12 from 'container:///mnt/data/src/assets/2143e1149500b944-image12.png';
import image13 from 'container:///mnt/data/src/assets/e5c0e82ecb0b38c8-image13.png';
import image14 from 'container:///mnt/data/src/assets/9d961ac38909748d-image14.png';
import image15 from 'container:///mnt/data/src/assets/3dfefcd4743e7ddb-image15.png';
import image16 from 'container:///mnt/data/src/assets/fb781c9ddab0ee72-image16.png';
import image17 from 'container:///mnt/data/src/assets/58d662a607b750a7-image17.jpeg';
import image18 from 'container:///mnt/data/src/assets/4872a9016a704416-image18.jpeg';
import image19 from 'container:///mnt/data/src/assets/876e5a881d3693b9-image19.jpeg';
import image20 from 'container:///mnt/data/src/assets/d2908a7cf372021b-image20.png';
import image21 from 'container:///mnt/data/src/assets/7364d61df1d4903e-image21.jpeg';
import image22 from 'container:///mnt/data/src/assets/a12dc665375f4eda-image22.jpeg';
import image23 from 'container:///mnt/data/src/assets/369536916772b039-image23.jpeg';
import image24 from 'container:///mnt/data/src/assets/a913b67059e52365-image24.jpeg';
import image25 from 'container:///mnt/data/src/assets/8e47bbbdacd3e77c-image25.png';
import image26 from 'container:///mnt/data/src/assets/6b99d9e9063037cd-image26.png';
import image27 from 'container:///mnt/data/src/assets/ad30fbd53a1b50c0-image27.jpeg';
import image28 from 'container:///mnt/data/src/assets/ed837474979f384d-image28.jpeg';
import image29 from 'container:///mnt/data/src/assets/a74c536014da08a1-image29.jpeg';
import image30 from 'container:///mnt/data/src/assets/41a8ff913346e8a1-image30.jpeg';
import image31 from 'container:///mnt/data/src/assets/07b25126303997c0-image31.jpeg';
import image32 from 'container:///mnt/data/src/assets/22384a3edd5e9943-image32.jpeg';
import image33 from 'container:///mnt/data/src/assets/02508369282ef1f6-image33.jpeg';
import image34 from 'container:///mnt/data/src/assets/353df5bce85e00c2-image34.jpeg';
import image35 from 'container:///mnt/data/src/assets/385d4191af1ca245-image35.png';
import sofiaNorthMap from 'container:///mnt/data/src/assets/ab55b17cf5337cd8-img-u7535383381795109935-1.png';
import makiMadinaMap from 'container:///mnt/data/src/assets/edeb6fd2b4425f30-img-u7535384146394634360-1.png';
import sofiaMainMap from 'container:///mnt/data/src/assets/52b55a8931192338-img-u7535388892100483307-1.png';

const TOTAL = 23;
const sommaire = [
  { n: 1, title: 'Page de garde avant', sub: 'SGO — Sabodala Gold Operations' },
  { n: 2, title: 'Ouverture — double page', sub: 'Couverture et page d\u2019ouverture en vis-à-vis' },
  { n: 3, title: 'Sommaire', sub: 'Accès direct à chaque chapitre' },
  { n: 4, title: 'Introduction & objectif global', sub: 'Pourquoi réhabiliter Sofia' },
  { n: 5, title: 'Diagnostic & préparation', sub: 'État initial et réception des WRD' },
  { n: 6, title: 'Reprofilage & topsoil', sub: 'Épandage et scarification' },
  { n: 7, title: 'Génie écologique', sub: 'Coupe de talus, vétiver, irrigation' },
  { n: 8, title: 'Zones & cartes SIG', sub: 'Sofia North, Sofia Main, Maki Madina' },
  { n: 9, title: 'Maki-Madina WRD — Carte SIG fournie (MKM-WRD 2026)', sub: 'Carte fournie en grand · Maki-Madina WRD' },
  { n: 10, title: 'Maki Madina — Chiffres SIG', sub: '8,67 ha · RNA · bilan SIG' },
  { n: 11, title: 'Sofia North WRD — Carte SIG fournie (SFN-WRD 2026)', sub: 'Carte fournie en grand · Sofia South : données botaniques conservées' },
  { n: 12, title: 'Sofia Main WRD — Carte SIG fournie (SFM-WRD 2026)', sub: 'Carte fournie en grand · Sofia Main WRD' },
  { n: 13, title: 'Planification, budget & Gantt', sub: 'Budget réel et calendrier mensuel' },
  { n: 14, title: 'Pépinières, matériel & bilan SIG', sub: '60 054 plants · 2 572 h-machine' },
  { n: 15, title: 'Résultats des plantations', sub: '22 984 plants · espèces et secteurs' },
  { n: 16, title: 'Distribution aux communautés', sub: '5 200 plants · 113 fiches · 8 villages' },
  { n: 17, title: 'Protection & surveillance', sub: 'Visites d\u2019auditeurs · WRD Sofia North' },
  { n: 18, title: 'Indicateurs & évolution 2019–2026', sub: 'Cumul 205,61 ha · 81 622 plants' },
  { n: 19, title: 'Annexe cartographique SIG', sub: 'Annexe 1 et planche complémentaire' },
  { n: 20, title: 'Annexe photos avant / pendant / après', sub: 'Planche photos du chantier' },
  { n: 21, title: 'Conclusion', sub: 'Bilan final 18/11/2026' },
  { n: 22, title: 'Quatrième de couverture', sub: 'Résultats acquis en résumé' },
  { n: 23, title: 'Page de garde arrière', sub: 'Fin — Merci' },
];

function Kpi({ value, label, small }: { value: string; label: string; small?: string }) {
  return (
    <div className="kpi rounded-2xl px-3 py-2.5 text-center shadow-md">
      <div className="font-display font-black leading-none" style={{ fontSize: 'clamp(1.15rem, 3.2vw, 1.7rem)' }}>{value}</div>
      <div className="mt-1 text-[11px] font-semibold uppercase tracking-wide opacity-90 leading-tight">{label}</div>
      {small && <div className="text-[10px] opacity-70 mt-0.5">{small}</div>}
    </div>
  );
}
function H({ children, icon }: { children: React.ReactNode; icon?: React.ReactNode }) {
  return (
    <h2 className="font-display font-black text-[var(--green)] flex items-center gap-2 leading-tight" style={{ fontSize: 'clamp(1.25rem, 3.4vw, 1.9rem)' }}>
      <span className="shrink-0 inline-flex h-8 w-8 items-center justify-center rounded-full text-white" style={{ background: 'var(--green)' }}>{icon}</span>
      {children}
    </h2>
  );
}
function P({ children, className }: { children: React.ReactNode; className?: string }) {
  return <p className={`text-[13px] sm:text-sm leading-relaxed text-[#2c4033] ${className ?? ''}`}>{children}</p>;
}
function Chip({ children }: { children: React.ReactNode }) {
  return <span className="chip inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold text-[var(--green)]">{children}</span>;
}
function Fig({ src, alt, caption, h = 'h-36 sm:h-44' }: { src: string; alt: string; caption: string; h?: string }) {
  return (
    <figure className="overflow-hidden rounded-2xl border border-[rgba(31,107,58,.25)] bg-white/60 shadow-sm">
      <img src={src} alt={alt} className={`w-full ${h} object-cover`} loading="lazy" />
      <figcaption className="px-2.5 py-1.5 text-[11px] leading-snug text-[#5a6b5e] italic">{caption}</figcaption>
    </figure>
  );
}
function FigDoc({ src, alt, caption, h = 'h-64 sm:h-80' }: { src: string; alt: string; caption: string; h?: string }) {
  return (
    <figure className="overflow-hidden rounded-2xl border border-[rgba(31,107,58,.3)] bg-white shadow-sm">
      <img src={src} alt={alt} className={`w-full ${h} object-contain bg-white`} loading="lazy" />
      <figcaption className="px-3 py-2 text-[11px] leading-snug text-[#5a6b5e] italic bg-white/80">{caption}</figcaption>
    </figure>
  );
}

function VegetalMotif() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <Leaf size={120} className="absolute -top-6 -left-6 opacity-[0.06]" style={{ color: 'var(--green)' }} />
      <Sprout size={100} className="absolute top-1/3 -right-5 opacity-[0.05]" style={{ color: 'var(--green)' }} />
      <TreePine size={110} className="absolute -bottom-4 left-1/4 opacity-[0.05]" style={{ color: 'var(--green)' }} />
      <Leaf size={80} className="absolute bottom-1/4 -right-4 opacity-[0.06]" style={{ color: 'var(--gold)' }} />
      <Sprout size={70} className="absolute top-2/3 left-6 opacity-[0.05]" style={{ color: 'var(--gold)' }} />
    </div>
  );
}

function PremiumCover() {
  const stats: [string, string][] = [
    ['57,35 ha', 'restaurés'],
    ['114,7 %', 'de la cible'],
    ['23 824', 'plants'],
    ['60 054', 'plants produits'],
  ];
  return (
    <section className="relative flex flex-col h-full min-h-[520px] sm:min-h-[600px] overflow-hidden rounded-[18px] text-[#fdf8ec]" style={{ background: '#143d24', border: '1px solid rgba(193,154,46,.65)', boxShadow: '0 24px 60px rgba(0,0,0,.55), inset 0 0 0 1px rgba(255,255,255,.08), inset 18px 0 32px rgba(0,0,0,.35)' }} aria-label="Couverture — L'Odyssée de la Réhabilitation Écologique, REHA Sofia 2026">
      <img src={image2} alt="Terrain réhabilité Sofia 2026" className="absolute inset-0 w-full h-full object-cover" />
      <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, rgba(10,25,16,.88) 0%, rgba(10,25,16,.45) 22%, rgba(10,25,16,0) 48%, rgba(20,61,36,.18) 68%, rgba(14,44,25,.92) 100%)' }} aria-hidden="true" />
      <div className="absolute inset-0" style={{ background: 'linear-gradient(115deg, rgba(193,154,46,.22), transparent 42%), linear-gradient(180deg, transparent 55%, rgba(193,154,46,.14) 100%)' }} aria-hidden="true" />
      <div className="absolute inset-y-0 left-0 w-[26px] pointer-events-none" style={{ background: 'linear-gradient(90deg, rgba(0,0,0,.42), rgba(255,250,230,.14) 55%, transparent)' }} aria-hidden="true" />
      <div className="absolute inset-0 rounded-[18px] pointer-events-none" style={{ boxShadow: 'inset 0 0 0 1px rgba(243,217,122,.45), inset 0 1px 0 rgba(255,255,255,.25)' }} aria-hidden="true" />
      <div className="relative z-10 flex flex-col h-full px-4 sm:px-7 pt-4 sm:pt-6 pb-3 sm:pb-4">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-[9px] sm:text-[11px] font-semibold uppercase leading-snug" style={{ letterSpacing: '0.28em', color: '#f3d97a', textShadow: '0 1px 8px rgba(0,0,0,.6)' }}>Sabodala Gold Operations — SGO</p>
            <div className="mt-1.5 h-px w-24 sm:w-32" style={{ background: 'linear-gradient(90deg,#c19a2e,transparent)' }} aria-hidden="true" />
          </div>
          <div className="shrink-0 h-11 w-11 sm:h-14 sm:w-14 rounded-full flex items-center justify-center font-display font-black text-sm sm:text-base" style={{ border: '1.5px solid rgba(243,217,122,.9)', color: '#f3d97a', background: 'rgba(14,35,22,.55)', backdropFilter: 'blur(6px)', boxShadow: '0 6px 18px rgba(0,0,0,.35)' }}>2026</div>
        </div>
        <div className="mt-auto text-center px-1">
          <p className="font-display font-bold uppercase" style={{ fontSize: 'clamp(0.72rem, 2vw, 0.95rem)', letterSpacing: '0.42em', color: '#f3d97a', textShadow: '0 2px 10px rgba(0,0,0,.55)' }}>L'Odyssée de la</p>
          <h1 className="font-display font-black leading-[0.95] mt-2 text-white" style={{ fontSize: 'clamp(2.35rem, 7.5vw, 4.6rem)', textShadow: '0 4px 22px rgba(0,0,0,.6), 0 1px 0 rgba(193,154,46,.35)' }}>Réhabilitation<br /><span style={{ color: '#f3d97a' }}>Écologique</span></h1>
          <div className="mt-3 sm:mt-4 flex items-center justify-center gap-3">
            <span className="h-px flex-1 max-w-[72px]" style={{ background: 'linear-gradient(90deg,transparent,#c19a2e)' }} aria-hidden="true" />
            <p className="font-display font-bold uppercase whitespace-nowrap" style={{ fontSize: 'clamp(0.78rem, 2.4vw, 1.05rem)', letterSpacing: '0.38em', color: '#ffffff', textShadow: '0 2px 10px rgba(0,0,0,.55)' }}>REHA Sofia 2026</p>
            <span className="h-px flex-1 max-w-[72px]" style={{ background: 'linear-gradient(90deg,#c19a2e,transparent)' }} aria-hidden="true" />
          </div>
          <p className="font-display italic mt-3 sm:mt-4 mx-auto max-w-[92%]" style={{ fontSize: 'clamp(0.92rem, 2.6vw, 1.2rem)', lineHeight: 1.35, color: 'rgba(253,248,236,.96)', textShadow: '0 2px 12px rgba(0,0,0,.6)' }}>Redonner vie aux terres minières, un hectare après l'autre.</p>
        </div>
        <div className="mt-4 sm:mt-5">
          <div className="rounded-2xl px-3 sm:px-5 py-3 sm:py-4" style={{ background: 'rgba(14,35,22,.42)', border: '1px solid rgba(243,217,122,.38)', backdropFilter: 'blur(14px)', WebkitBackdropFilter: 'blur(14px)', boxShadow: '0 14px 34px rgba(0,0,0,.38), inset 0 1px 0 rgba(255,255,255,.14)' }}>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-x-3 gap-y-3 text-center">
              {stats.map(([v, l]) => (
                <div key={l} className="min-w-0">
                  <div className="font-display font-black leading-none whitespace-nowrap" style={{ fontSize: 'clamp(1.15rem, 3.4vw, 1.75rem)', color: '#f3d97a', textShadow: '0 2px 10px rgba(0,0,0,.45)' }}>{v}</div>
                  <div className="mt-1 text-[9px] sm:text-[10px] font-bold uppercase leading-tight" style={{ letterSpacing: '0.14em', color: '#ffffff' }}>{l}</div>
                </div>
              ))}
            </div>
          </div>
          <p className="mt-2.5 text-center text-[10px] sm:text-[11px] leading-snug" style={{ color: 'rgba(253,248,236,.88)', textShadow: '0 1px 8px rgba(0,0,0,.6)' }}>Rapport de campagne — Site Minier de Sofia • Équipe Environnement</p>
        </div>
      </div>
    </section>
  );
}

function GardeAvant() {
  return <PremiumCover />;
}

function QuatriemeCouverture() {
  return (
    <section className="relative flex flex-col h-full min-h-[420px] sm:min-h-[520px] overflow-hidden rounded-xl text-[#fdf8ec]" style={{ background: 'linear-gradient(160deg,#1f6b3a 0%,#143d24 70%,#0e2c19 100%)', border: '1px solid rgba(193,154,46,.45)' }} aria-label="Quatrième de couverture">
      <figure className="relative overflow-hidden">
        <img src={image2} alt="Terrain réhabilité Sofia 2026" className="w-full h-44 sm:h-56 object-cover" />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg,transparent 55%,rgba(20,61,36,.92) 100%)' }} aria-hidden="true" />
      </figure>
      <div className="relative flex flex-col px-5 sm:px-6 pt-1 pb-4 flex-1">
        <h2 className="font-display font-black leading-tight" style={{ fontSize: 'clamp(1.2rem, 3.2vw, 1.7rem)' }}>Résultats acquis</h2>
        <ul className="mt-2.5 space-y-1.5 text-[13px] sm:text-sm leading-relaxed">
          <li className="flex gap-2"><Leaf size={14} className="shrink-0 mt-0.5" style={{ color: 'var(--gold)' }} /><span><b>57,35 ha restaurés</b> — 114,7 % de la cible de 50 ha</span></li>
          <li className="flex gap-2"><Sprout size={14} className="shrink-0 mt-0.5" style={{ color: 'var(--gold)' }} /><span><b>60 054 plants produits</b> en pépinière</span></li>
          <li className="flex gap-2"><TreePine size={14} className="shrink-0 mt-0.5" style={{ color: 'var(--gold)' }} /><span><b>23 824 plants opérationnels</b> mis en terre</span></li>
          <li className="flex gap-2"><Users size={14} className="shrink-0 mt-0.5" style={{ color: 'var(--gold)' }} /><span><b>5 200 plants distribués</b> dans 8 villages</span></li>
        </ul>
        <div className="mt-auto pt-3">
          <div className="w-full h-px opacity-40" style={{ background: 'var(--gold)' }} aria-hidden="true" />
          <p className="mt-2.5 text-center text-[11px] sm:text-xs font-semibold tracking-wide">REHA Sofia 2026 — Sabadola Gold Operations</p>
        </div>
      </div>
    </section>
  );
}

function GardeArriere() {
  return (
    <section className="relative flex flex-col h-full min-h-[420px] sm:min-h-[520px] overflow-hidden rounded-xl" style={{ background: 'linear-gradient(160deg,#fdf8ec 0%,#f3ead3 70%,#e9dcb8 100%)', border: '1px solid rgba(31,107,58,.35)' }} aria-label="Page de garde arrière">
      <VegetalMotif />
      <div className="absolute inset-3 rounded-lg pointer-events-none" style={{ border: '1px solid rgba(193,154,46,.55)' }} aria-hidden="true" />
      <div className="absolute inset-4 rounded-lg pointer-events-none" style={{ border: '1px solid rgba(31,107,58,.25)' }} aria-hidden="true" />
      <div className="relative flex flex-col items-center justify-center text-center px-6 flex-1 py-10">
        <div className="w-14 h-[2px] rounded-full mb-5" style={{ background: 'var(--gold)' }} aria-hidden="true" />
        <p className="font-display font-black text-[var(--green)]" style={{ fontSize: 'clamp(2.4rem, 6vw, 3.6rem)' }}>Fin</p>
        <div className="w-14 h-[2px] rounded-full mt-5" style={{ background: 'var(--gold)' }} aria-hidden="true" />
        <p className="mt-6 text-[11px] sm:text-xs text-[#5a6b5e] leading-relaxed">L'Odyssée de la Réhabilitation Écologique — REHA Sofia 2026</p>
        <p className="font-display italic mt-3 text-base sm:text-lg" style={{ color: '#8a6d14' }}>Merci</p>
        <Leaf size={16} className="mt-5" style={{ color: 'var(--gold)' }} />
      </div>
    </section>
  );
}

function PageBody({ page, onGo }: { page: number; onGo: (n: number) => void }) {
  if (page === 0) return <GardeAvant />;
  if (page === 21) return <QuatriemeCouverture />;
  if (page === 22) return <GardeArriere />;
  return <PageBodyInner page={page - 1} onGo={onGo} />;
}

function PageBodyInner({ page, onGo }: { page: number; onGo: (n: number) => void }) {
  if (page === 0) return (
    <section className="flex flex-col flex-1 -mx-4 sm:-mx-6 -my-1" aria-label="Page d'accueil — ouverture en double page">
      <div className="relative grid sm:grid-cols-2 gap-0 flex-1 min-h-[520px] sm:min-h-[560px]">
        <div className="absolute inset-y-0 left-1/2 hidden sm:block w-[3px] -translate-x-1/2 z-20 rounded-full" style={{ background: 'linear-gradient(180deg,transparent,rgba(193,154,46,.85),transparent)' }} aria-hidden="true" />
        {/* COUVERTURE PLEIN FORMAT */}
        <div className="min-h-[520px] sm:min-h-0 h-full">
          <PremiumCover />
        </div>
        {/* PAGE INTÉRIEURE — BIENVENUE */}
        <div className="relative flex flex-col px-5 sm:px-7 py-5 sm:py-7 min-w-0 rounded-r-[18px] rounded-l-[18px] sm:rounded-l-none" style={{ background: 'linear-gradient(165deg,#fffdf6 0%,#fdf8ec 60%,#f3ead3 100%)' }}>
          <div className="text-[11px] font-black tracking-[0.24em] uppercase" style={{ color: 'var(--gold)' }}>Bienvenue</div>
          <h2 className="font-display font-black text-[var(--ink)] leading-[1.02] mt-1" style={{ fontSize: 'clamp(1.7rem, 4vw, 2.6rem)' }}>Bienvenue<br />dans le <span style={{ color: 'var(--green)' }}>livre</span></h2>
          <p className="mt-2 text-[13px] sm:text-sm leading-relaxed text-[#2c4033]">De versant en versant, ce récit montre comment un site minier redevient une forêt : des sols stabilisés, des plants produits sur place et des villages associés à chaque saison.</p>
          <div className="mt-3 space-y-2.5">
            {[
              { t: 'Découvrir', d: 'Cartes SIG — Sofia North, Maki-Madina, Sofia Main', img: image31, icon: <MapIcon size={16} />, go: 7 },
              { t: 'Comprendre', d: 'Méthode, vétiver, irrigation', img: image8, icon: <Sprout size={16} />, go: 5 },
              { t: 'Mesurer', d: 'Résultats, budget, évolution 2019–2026', img: image25, icon: <BarChart3 size={16} />, go: 16 },
            ].map((b) => (
              <div key={b.t} className="flex items-center gap-3 rounded-2xl p-2.5" style={{ background: 'rgba(255,255,255,.75)', border: '1px solid rgba(31,107,58,.25)', boxShadow: '0 6px 16px rgba(90,65,15,.10)' }}>
                <img src={b.img} alt={b.t} className="h-14 w-14 sm:h-16 sm:w-16 shrink-0 rounded-xl object-cover" />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5 font-display font-black text-base sm:text-lg text-[var(--green)] leading-tight"><span className="inline-flex h-6 w-6 items-center justify-center rounded-full text-white shrink-0" style={{ background: 'var(--green)' }}>{b.icon}</span>{b.t}</div>
                  <p className="text-[11px] sm:text-xs leading-snug text-[#5a6b5e] mt-0.5">{b.d}</p>
                </div>
                <button onClick={(e) => { e.stopPropagation(); onGo(b.go); }} className="shrink-0 inline-flex items-center gap-1 rounded-full px-3.5 py-2 text-xs sm:text-sm font-black text-white shadow active:scale-95 transition" style={{ background: 'var(--green)' }}>Ouvrir <ChevronRight size={14} /></button>
              </div>
            ))}
          </div>
          <div className="mt-auto pt-4 flex flex-col items-center gap-1.5">
            <span className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs sm:text-sm font-black text-white shadow-lg" style={{ background: 'linear-gradient(150deg,#1f6b3a,#143d24)', border: '1px solid rgba(193,154,46,.6)' }}>Cliquez sur la page de droite pour tourner la page <span className="home-arrow inline-flex"><ChevronRight size={16} /></span></span>
            <span className="text-[10px] text-[#7a8a7e]">Sofia North · Sofia Main · Maki Madina — Mamakhono et Massawa</span>
          </div>
        </div>
      </div>
    </section>
  );
  if (page === 1) return (
    <section>
      <H icon={<ListTree size={16} />}>Sommaire</H>
      <p className="text-xs text-[#7a8a7e] mt-0.5 mb-2">Touchez un chapitre pour y feuilleter directement.</p>
      <div className="grid sm:grid-cols-2 gap-1.5">
        {sommaire.map((s) => (
          <button key={s.n} onClick={(e) => { e.stopPropagation(); onGo(s.n - 1); }} className="text-left rounded-xl px-3 py-2 transition active:scale-[0.98] hover:bg-white/70" style={{ background: 'rgba(255,255,255,.55)', border: '1px solid rgba(31,107,58,.18)' }}>
            <div className="flex items-baseline gap-2"><span className="font-display font-black" style={{ color: 'var(--gold)' }}>{String(s.n).padStart(2, '0')}</span><span className="font-bold text-sm leading-tight">{s.title}</span></div>
            <div className="text-[11px] mt-0.5 text-[#7a8a7e]">{s.sub}</div>
          </button>
        ))}
      </div>
      <div className="mt-2.5 grid grid-cols-3 gap-2"><Kpi value="23" label="pages" /><Kpi value="34" label="illustrations" /><Kpi value="2026" label="campagne" /></div>
    </section>
  );
  if (page === 2) return (
    <section>
      <H icon={<Flag size={16} />}>Introduction & objectif global</H>
      <div className="grid sm:grid-cols-[1.5fr_1fr] gap-3 mt-1.5">
        <div className="space-y-2">
          <P>La région Sofia, au nord-ouest de Madagascar, fait face à une érosion marquée des sols, à la dégradation des bassins versants et à la perte progressive du couvert forestier. Ces pressions menacent l'eau, les cultures et les moyens de subsistance des communautés rurales.</P>
          <P>Le programme <b>REHA Sofia 2026</b> répond par une réhabilitation écologique à grande échelle : stabiliser les versants, restaurer les zones dégradées, produire des plants localement et associer les villages à chaque étape.</P>
          <P>L'objectif global : <b>réhabiliter 50 hectares</b> de terres dégradées, restaurer la couverture végétale, sécuriser les sols et transférer les compétences aux communautés pour que la forêt vive après le chantier.</P>
        </div>
        <div className="space-y-2">
          <div className="kpi rounded-2xl p-3 text-center"><div className="font-display font-black text-3xl">50 ha</div><div className="text-[11px] uppercase tracking-wide opacity-90">cible initiale</div></div>
          <div className="rounded-2xl p-3 text-center" style={{ background: 'rgba(193,154,46,.14)', border: '1px solid rgba(193,154,46,.4)' }}><div className="font-display font-black text-3xl" style={{ color: '#8a6d14' }}>57,35 ha</div><div className="text-[11px] uppercase tracking-wide text-[#8a6d14]">restaurés SIG · 114,7 % · +7,35 ha</div></div>
        </div>
      </div>
      <div className="flex flex-wrap gap-1.5 mt-2.5"><Chip><Sprout size={12} /> Stabiliser les sols</Chip><Chip><TreePine size={12} /> Reboiser durablement</Chip><Chip><Users size={12} /> Impliquer 8 villages</Chip><Chip><Leaf size={12} /> Protéger l'eau</Chip></div>
    </section>
  );
  if (page === 3) return (
    <section>
      <H icon={<FlaskConical size={16} />}>Diagnostic & préparation</H>
      <P className="mt-1.5">Avant tout terrassement, l'équipe a dressé l'état initial des secteurs : pentes, érosion active, état des WRD miniers et accès. Cette phase conditionne le reprofilage, la réception des surfaces et le choix des techniques de revégétalisation.</P>
      <div className="grid sm:grid-cols-2 gap-2 mt-2">
        <FigDoc src={image3} alt="Diagnostic initial et préparation des secteurs" caption="Diagnostic initial et préparation des secteurs — relevés avant travaux." h="h-52 sm:h-64" />
        <Fig src={image4} alt="Reprofilage et réception des WRD miniers" caption="Reprofilage et réception des WRD miniers — surfaces réceptionnées avant végétalisation." h="h-52 sm:h-64" />
      </div>
      <div className="grid grid-cols-3 gap-2 mt-2"><Kpi value="≈ 37°" label="pentes initiales" small="cible 18°–20°" /><Kpi value="48,59 ha" label="reprofilés" small="préparation distincte" /><Kpi value="4 m" label="risbermes" small="validation géotechnique" /></div>
      <P className="mt-2 text-xs">Les <b>48,59 ha reprofilés</b> sont un indicateur de préparation : ils ne s'additionnent jamais au total restauré de <b>57,35 ha</b>.</P>
    </section>
  );
  if (page === 4) return (
    <section>
      <H icon={<Layers size={16} />}>Reprofilage & topsoil</H>
      <P className="mt-1.5">Après modelage des versants, le topsoil stocké est réépandu puis scarifié en courbes de niveau pour favoriser l'infiltration et l'accroche des semences et des plants.</P>
      <div className="grid sm:grid-cols-2 gap-2 mt-2">
        <Fig src={image5} alt="Épandage du topsoil après reprofilage" caption="Épandage du topsoil après reprofilage — 102 000 m³ réutilisés." h="h-52 sm:h-64" />
        <Fig src={image6} alt="Scarification superficielle en courbes de niveau" caption="Scarification superficielle en courbes de niveau après épandage du topsoil." h="h-52 sm:h-64" />
      </div>
      <div className="mt-2 rounded-2xl p-2.5" style={{ background: 'rgba(255,255,255,.6)', border: '1px solid rgba(31,107,58,.2)' }}>
        <div className="font-bold text-sm text-[var(--green)]">Technique réelle</div>
        <ul className="text-xs leading-relaxed text-[#2c4033] list-disc pl-4 mt-1 space-y-0.5">
          <li>Topsoil <b>102 000 m³</b>, épaisseur annoncée 20–30 cm, moyenne théorique ≈ <b>21,0 cm</b> sur 48,59 ha — fiches de réception à rapprocher.</li>
          <li><b>Polyter 45 g / plant</b>, 10 sacs. Semences : Pennisetum sp. 100 sacs (2 500 kg), Andropogon gayanus 10 sacs (20 kg), gombo 3 sacs (60 kg), hibiscus 2 sacs (50 kg).</li>
          <li>Scarification en courbes de niveau : retenir l'eau, limiter le ruissellement sur les risbermes.</li>
        </ul>
      </div>
    </section>
  );
  if (page === 5) return (
    <section>
      <H icon={<Sprout size={16} />}>Génie écologique</H>
      <P className="mt-1.5">Le dispositif type associe irrigation en crête, rangées de vétiver en courbes de niveau et plantations ligneuses sur les risbermes pour stabiliser durablement les talus réhabilités.</P>
      <FigDoc src={image7} alt="Coupe transversale type d'un talus réhabilité à Sofia" caption="Coupe transversale type d'un talus / WRD réhabilité à Sofia : irrigation en crête, rangées de vétiver, plantations ligneuses." h="h-72 sm:h-96" />
      <div className="grid sm:grid-cols-2 gap-2 mt-2">
        <Fig src={image8} alt="Dispositif biologique antiérosif à base de vétiver" caption="Dispositif biologique antiérosif à base de vétiver — 1 500 éclats, 20 cm × 20 cm." h="h-44 sm:h-52" />
        <div className="rounded-2xl p-3" style={{ background: 'rgba(255,255,255,.65)', border: '1px solid rgba(31,107,58,.25)' }}>
          <div className="font-bold text-sm text-[var(--green)]">Réseau d'irrigation & Polyter</div>
          <ul className="text-xs leading-relaxed text-[#2c4033] list-disc pl-4 mt-1 space-y-0.5">
            <li><b>20 cuves IBC</b> de 1 000 L = 20 000 L en crête.</li>
            <li>≈ <b>1 000 m</b> de tuyauterie gravitaire, 2 cycles / semaine en saison sèche.</li>
            <li><b>Polyter 45 g / plant</b>, 10 sacs, à la mise en terre.</li>
            <li>Vétiver : 2 rangées parallèles en courbes de niveau, ≈ 10 m entre rangées.</li>
          </ul>
        </div>
      </div>
      <div className="flex flex-wrap gap-1.5 mt-2"><Chip><Droplets size={12} /> 20 cuves IBC · 20 000 L</Chip><Chip><Sprout size={12} /> Vétiver 1 500 éclats</Chip><Chip><Leaf size={12} /> Polyter 45 g/plant</Chip></div>
    </section>
  );
  if (page === 6) return (
    <section>
      <H icon={<MapIcon size={16} />}>Zones & cartes SIG</H>
      <div className="grid grid-cols-3 gap-2 mt-1.5">
        <div className="rounded-2xl p-3 text-white" style={{ background: 'linear-gradient(150deg,#2e8b57,#1f6b3a)' }}><div className="text-[11px] uppercase tracking-wide opacity-85">Sofia North</div><div className="font-display font-black text-2xl sm:text-3xl">13,84 ha</div></div>
        <div className="rounded-2xl p-3 text-white" style={{ background: 'linear-gradient(150deg,#1f6b3a,#143d24)' }}><div className="text-[11px] uppercase tracking-wide opacity-85">Sofia Main</div><div className="font-display font-black text-2xl sm:text-3xl">34,84 ha</div></div>
        <div className="rounded-2xl p-3 text-white" style={{ background: 'linear-gradient(150deg,#c19a2e,#8a6d14)' }}><div className="text-[11px] uppercase tracking-wide opacity-90">Maki Madina</div><div className="font-display font-black text-2xl sm:text-3xl">8,67 ha</div></div>
      </div>
      <P className="mt-2"><b>Total SIG : 57,35 ha</b> = 38,27 ha de revégétalisation active + 19,08 ha de RNA. Sofia Main : <b>244 326 m²</b> de reprofilage et même superficie en revégétalisation active + <b>104 044 m²</b> de RNA.</P>
      <P className="mt-1"><b>Sofia South</b> : libellé botanique (<b>5 600 plants</b>), rattaché aux secteurs Sofia North et Sofia Main dans le bilan SIG.</P>
      <div className="grid sm:grid-cols-2 gap-2 mt-2">
        <Fig src={image19} alt="Zone de réhabilitation Sofia" caption="Zone de réhabilitation — état du site avant et pendant les travaux." />
        <div className="rounded-2xl overflow-hidden border border-[rgba(31,107,58,.2)] self-start">
          <table className="data w-full"><thead><tr><th>Pépinière</th><th>Plants produits</th><th>Part</th></tr></thead><tbody>
            <tr><td className="font-semibold">Mamakhono</td><td>40 779</td><td>67,9 %</td></tr>
            <tr><td className="font-semibold">Massawa</td><td>19 275</td><td>32,1 %</td></tr>
            <tr><td className="font-bold" style={{ color: 'var(--green)' }}>Total</td><td className="font-bold" style={{ color: 'var(--green)' }}>60 054</td><td className="font-bold" style={{ color: 'var(--green)' }}>100,1 % / 60 000</td></tr>
          </tbody></table>
        </div>
      </div>
      <button onClick={(e) => { e.stopPropagation(); onGo(11); }} className="w-full text-left rounded-2xl p-3 mt-2 transition active:scale-[0.99]" style={{ background: 'linear-gradient(150deg,#1f6b3a,#143d24)', color: '#fff', border: '1px solid rgba(193,154,46,.5)' }}><div className="text-[11px] uppercase tracking-wide opacity-90">Carte SIG — Sofia Main WRD, SFM-WRD 2026 Rehabilitation Map</div><div className="font-display font-black text-xl">Carte fournie en grand — page suivante</div><p className="text-xs opacity-90 mt-1">La carte de référence Sofia Main (24,4 ha reprofilés et revégétalisés + 10,4 ha de RNA) est présentée en pleine page à la page « Sofia Main WRD — Carte SIG fournie (SFM-WRD 2026) ». Aucune autre carte Sofia Main n'est reproduite dans le livre.</p></button>
      <button onClick={(e) => { e.stopPropagation(); onGo(10); }} className="w-full text-left rounded-2xl p-3 mt-2 transition active:scale-[0.99]" style={{ background: 'linear-gradient(150deg,#2e8b57,#1f6b3a)', color: '#fff', border: '1px solid rgba(193,154,46,.5)' }}><div className="text-[11px] uppercase tracking-wide opacity-90">Carte SIG — Sofia North WRD, SFN-WRD 2026 Rehabilitation Map</div><div className="font-display font-black text-xl">Carte fournie en grand — page suivante</div><p className="text-xs opacity-90 mt-1">La carte de référence Sofia North est présentée en pleine page à la page « Sofia North WRD — Carte SIG fournie (SFN-WRD 2026) ». Aucune autre carte Sofia North n'est reproduite dans le livre.</p></button>
      <div className="mt-2 rounded-2xl overflow-hidden border border-[rgba(31,107,58,.2)]">
        <table className="data w-full"><thead><tr><th>Production pépinière par espèce</th><th>Plants</th><th>Part</th></tr></thead><tbody>
          {[['Adansonia digitata','8 213','13,7 %'],['Acacia raddiana','7 377','12,3 %'],['Anacardium occidentale','5 259','8,8 %'],['Cassia sieberiana','5 247','8,7 %'],['Ceiba pentandra','5 130','8,5 %'],['Cordia myxa','4 699','7,8 %'],['Acacia nilotica','4 680','7,8 %'],['Diospyros mespiliformis','3 043','5,1 %'],['Terminalia mantaly','1 971','3,3 %'],['Detarium microcarpum','1 851','3,1 %'],['Senegalia mellifera','1 645','2,7 %'],['Delonix regia','1 580','2,6 %'],['Leucaena leucocephala','1 330','2,2 %'],['Piliostigma reticulatum','890','1,5 %'],['Ziziphus mauritiana','850','1,4 %'],['Tamarindus indica','760','1,3 %'],['Autres 15 essences','5 529','9,2 %']].map(([a,b,c])=>(<tr key={a}><td>{a}</td><td>{b}</td><td>{c}</td></tr>))}
        </tbody></table>
      </div>
    </section>
  );
  if (page === 7) return (
    <section>
      <H icon={<MapIcon size={16} />}>Maki-Madina WRD — Carte SIG fournie (MKM-WRD 2026)</H>
      <p className="text-xs text-[#7a8a7e] mt-0.5">Carte SIG — Maki-Madina WRD, MKM-WRD 2026 Rehabilitation Map — présentée en grand, en pleine page. Cette carte est celle de Maki Madina, distincte de la carte Sofia North WRD (SFN-WRD 2026).</p>
      <figure className="overflow-hidden rounded-2xl border border-[rgba(31,107,58,.35)] bg-white shadow-md mt-2">
        <img src={makiMadinaMap} alt="Carte SIG — Maki-Madina WRD, MKM-WRD 2026 Rehabilitation Map" className="w-full h-[380px] sm:h-[520px] object-contain bg-white" />
        <figcaption className="px-3 py-2 text-[11px] leading-snug text-[#5a6b5e] italic bg-white/85">Carte fournie — Maki-Madina WRD, MKM-WRD 2026 Rehabilitation Map, campagne 2026.</figcaption>
      </figure>
      <div className="mt-2 rounded-2xl p-2.5" style={{ background: 'rgba(255,255,255,.7)', border: '1px solid rgba(31,107,58,.25)' }}>
        <div className="font-bold text-sm text-[var(--green)]">Mentions reproduites de la carte fournie</div>
        <ul className="text-xs leading-relaxed text-[#2c4033] list-disc pl-4 mt-1 space-y-0.5">
          <li><b>Total Reprofiled = 8.67 Ha</b> · <b>Total Assisted Natural Regeneration (ANR) = 8.67 ha</b></li>
          <li><b>Surface = 8.67 Ha</b></li>
          <li>Légende : <b>MKM-Reprofiled</b> et <b>MKM-ARN</b></li>
          <li><b>Projection UTM WGS 84 Zone 28 N</b></li>
          <li><b>Author : Mor DIOP</b> · <b>Validation : Edward RUZIVE</b> · <b>Date : 15 / 11 / 2026</b></li>
          <li><b>Endeavour Mining - Sabodala Gold Operations S.A.</b></li>
        </ul>
        <div className="flex flex-wrap gap-1.5 mt-2"><Chip>Total Reprofiled = 8.67 Ha</Chip><Chip>Total Assisted Natural Regeneration (ANR) = 8.67 ha</Chip><Chip>Surface = 8.67 Ha</Chip><Chip>MKM-Reprofiled</Chip><Chip>MKM-ARN</Chip><Chip>UTM WGS 84 Zone 28 N</Chip></div>
      </div>
      <p className="text-xs leading-relaxed text-[#2c4033] mt-2">Carte fournie — Maki-Madina WRD, campagne 2026. Les valeurs inscrites sur la carte (8.67 Ha reprofilés, 8.67 ha en régénération naturelle assistée) sont celles de la carte elle-même.</p>
    </section>
  );
  if (page === 8) return (
    <section>
      <H icon={<MapIcon size={16} />}>Maki Madina — Chiffres SIG</H>
      <div className="grid grid-cols-2 gap-2 mt-1.5">
        <div className="rounded-2xl p-3 text-white" style={{ background: 'linear-gradient(150deg,#c19a2e,#8a6d14)' }}><div className="text-[11px] uppercase tracking-wide opacity-90">Maki Madina — unité SIG</div><div className="font-display font-black text-2xl sm:text-3xl">8,67 ha</div><div className="text-[11px] opacity-90 mt-0.5">15,1 % du total 57,35 ha</div></div>
        <div className="kpi rounded-2xl p-3 text-center"><div className="text-[11px] uppercase tracking-wide opacity-85">RNA totale (tous secteurs)</div><div className="font-display font-black text-2xl sm:text-3xl">19,08 ha</div><div className="text-[11px] opacity-80 mt-0.5">rappel bilan SIG</div></div>
      </div>
      <P className="mt-2">Maki Madina est l'une des trois unités cartographiques du bilan SIG final, avec <b>Sofia North (13,84 ha)</b> et <b>Sofia Main (34,84 ha)</b> : <b>13,84 + 34,84 + 8,67 = 57,35 ha</b> restaurés, soit <b>38,27 ha</b> de revégétalisation active + <b>19,08 ha</b> de RNA.</P>
      <P className="mt-1.5">La carte Maki Madina (page de gauche) documente le <b>reprofilage</b> et la <b>régénération naturelle assistée</b> du secteur en 2026. Les <b>48,59 ha reprofilés</b> restent un indicateur de préparation distinct, non additionné au total restauré.</P>
      <div className="mt-2 rounded-2xl overflow-hidden border border-[rgba(31,107,58,.2)]">
        <table className="data w-full"><thead><tr><th>Unité SIG</th><th>Surface</th><th>Part du total</th></tr></thead><tbody>
          <tr><td className="font-semibold">Sofia North</td><td>13,84 ha</td><td>24,1 %</td></tr>
          <tr><td className="font-semibold">Sofia Main</td><td>34,84 ha</td><td>60,7 %</td></tr>
          <tr><td className="font-bold" style={{ color: '#8a6d14' }}>Maki Madina</td><td className="font-bold" style={{ color: '#8a6d14' }}>8,67 ha</td><td className="font-bold" style={{ color: '#8a6d14' }}>15,1 %</td></tr>
          <tr><td className="font-bold" style={{ color: 'var(--green)' }}>Total SIG</td><td className="font-bold" style={{ color: 'var(--green)' }}>57,35 ha</td><td className="font-bold" style={{ color: 'var(--green)' }}>100 %</td></tr>
        </tbody></table>
      </div>
      <div className="mt-2 rounded-2xl p-2.5" style={{ background: 'rgba(193,154,46,.12)', border: '1px solid rgba(193,154,46,.4)' }}>
        <div className="font-bold text-sm" style={{ color: '#8a6d14' }}>Ventilation Maki Madina</div>
        <p className="text-xs leading-relaxed text-[#2c4033] mt-1">Ventilation détaillée selon bilan SIG du rapport — le rapport ne donne pas de ventilation Maki Madina par espèce ou par catégorie : aucun chiffre n'est inventé ici. Seuls l'unité de <b>8,67 ha</b>, le rappel RNA totale <b>19,08 ha</b> et le total <b>57,35 ha</b> sont repris.</p>
      </div>
      <div className="flex flex-wrap gap-1.5 mt-2"><Chip><MapIcon size={12} /> MKM-WRD 2026 — Maki Madina</Chip><Chip>Reprofilage + ANR 2026</Chip></div>
    </section>
  );
  if (page === 9) return (
    <section>
      <H icon={<MapIcon size={16} />}>Sofia North WRD — Carte SIG fournie (SFN-WRD 2026)</H>
      <p className="text-xs text-[#7a8a7e] mt-0.5">Carte SIG — Sofia North WRD, SFN-WRD 2026 Rehabilitation Map — présentée en grand, en pleine page. Cette carte n'est pas une carte de Maki Madina et n'est pas une carte de Sofia South.</p>
      <figure className="overflow-hidden rounded-2xl border border-[rgba(31,107,58,.35)] bg-white shadow-md mt-2">
        <img src={sofiaNorthMap} alt="Carte SIG — Sofia North WRD, SFN-WRD 2026 Rehabilitation Map" className="w-full h-[380px] sm:h-[520px] object-contain bg-white" />
        <figcaption className="px-3 py-2 text-[11px] leading-snug text-[#5a6b5e] italic bg-white/85">Carte SIG — Sofia North WRD, SFN-WRD 2026 Rehabilitation Map — carte fournie, reproduite en grand.</figcaption>
      </figure>
      <div className="mt-2 rounded-2xl p-2.5" style={{ background: 'rgba(255,255,255,.7)', border: '1px solid rgba(31,107,58,.25)' }}>
        <div className="font-bold text-sm text-[var(--green)]">Mentions reproduites de la carte fournie</div>
        <ul className="text-xs leading-relaxed text-[#2c4033] list-disc pl-4 mt-1 space-y-0.5">
          <li><b>Total Reprofiled = 16 Ha</b> · <b>Total Revegetated = 14 ha</b></li>
          <li><b>Surface = 5 Ha</b> et <b>Surface = 11 Ha</b></li>
          <li>Légende : <b>SFN-Reprofiled Area</b> et <b>SFN-Revegetation</b></li>
          <li><b>Projection UTM WGS 84 Zone 28 N</b></li>
          <li><b>Author : Mor DIOP</b> · <b>Validation : Edward RUZIVE</b> · <b>Date : 15 / 11 / 2026</b></li>
          <li><b>Endeavour Mining - Sabodala Gold Operations S.A.</b></li>
        </ul>
        <div className="flex flex-wrap gap-1.5 mt-2"><Chip>Total Reprofiled = 16 Ha</Chip><Chip>Total Revegetated = 14 ha</Chip><Chip>Surface = 5 Ha</Chip><Chip>Surface = 11 Ha</Chip><Chip>SFN-Reprofiled Area</Chip><Chip>SFN-Revegetation</Chip><Chip>UTM WGS 84 Zone 28 N</Chip></div>
      </div>
      <p className="text-xs leading-relaxed text-[#2c4033] mt-2">Carte fournie — Sofia North WRD, campagne 2026. Les valeurs inscrites sur la carte (16 ha reprofilés, 14 ha revégétalisés) sont celles de la carte elle-même.</p>
      <div className="mt-3 pt-2 border-t border-[rgba(31,107,58,.25)]">
        <h3 className="font-display font-black text-[var(--green)] flex items-center gap-2 leading-tight text-lg"><span className="shrink-0 inline-flex h-7 w-7 items-center justify-center rounded-full text-white" style={{ background: 'var(--green)' }}><Sprout size={14} /></span>Sofia South — Données botaniques conservées</h3>
      <div className="mt-1.5 rounded-2xl p-3" style={{ background: 'rgba(193,154,46,.14)', border: '1px solid rgba(193,154,46,.5)' }}>
        <div className="flex items-start gap-2"><AlertTriangle size={16} className="shrink-0 mt-0.5" style={{ color: '#8a6d14' }} /><p className="text-xs leading-relaxed text-[#2c4033]"><b>Sofia South : pas de carte SIG autonome dans le rapport</b> — la carte ci-dessus est Sofia North WRD, pas Sofia South. Le rapprochement Sofia South / Sofia North doit être confirmé par le service SIG.</p></div>
        <p className="text-[11px] text-[#7a8a7e] mt-1.5">Le bilan SIG final utilise <b>Sofia North, Sofia Main et Maki Madina</b> et ne présente <b>PAS Sofia South</b> comme secteur autonome. Aucune carte SIG n'est donc créée ou dessinée pour Sofia South dans ce livre.</p>
      </div>
      <div className="grid grid-cols-3 gap-2 mt-2"><Kpi value="5 600" label="plants Sofia South" small="sur 22 984 inventoriés" /><Kpi value="2" label="gardiens Sofia South" small="sur 4 au total" /><Kpi value="840" label="remplacements" small="non ventilés par secteur" /></div>
      <P className="mt-2">L'inventaire botanique recense <b>5 600 plants</b> pour le libellé <b>Sofia South</b>, rattaché dans le bilan SIG aux secteurs Sofia North et Sofia Main. La garde est assurée par <b>2 gardiens affectés à Sofia South</b> (sur 4 au total), présence <b>6 h 30 – 18 h 30, 7 j/7</b>. Les <b>840 plants de remplacement</b> (regarnissage, arrachages par babouins) <b>ne sont pas ventilés par secteur</b> dans le rapport.</P>
      <div className="mt-2 rounded-2xl overflow-hidden border border-[rgba(31,107,58,.2)]">
        <table className="data w-full"><thead><tr><th>Sofia South — espèces (registre source)</th><th>Plants</th></tr></thead><tbody>
          {[['Leucaena leucocephala','900'],['Acacia nilotica','1 375'],['Ziziphus mauritiana','875'],['Acacia mellifera / Senegalia mellifera','775'],['Cordia myxa','450'],['Ceiba pentandra','525'],['Adansonia digitata','200'],['Sterculia setigera','100'],['Cordyla pinnata','100'],['Sclerocarya birrea','150'],['Lannea acida','100'],['Khaya senegalensis','50']].map(([a,b])=>(<tr key={a}><td>{a}</td><td>{b}</td></tr>))}
          <tr><td className="font-bold" style={{ color: 'var(--green)' }}>Total Sofia South</td><td className="font-bold" style={{ color: 'var(--green)' }}>5 600</td></tr>
        </tbody></table>
      </div>
      <p className="text-[11px] text-[#7a8a7e] mt-1.5 italic">Page sans photo pour éviter tout doublon avec l'annexe photos : seuls le tableau espèces et l'encadré SIG sont présentés.</p>
      </div>
    </section>
  );
  if (page === 10) return (
    <section>
      <H icon={<MapIcon size={16} />}>Sofia Main WRD — Carte SIG fournie (SFM-WRD 2026)</H>
      <p className="text-xs text-[#7a8a7e] mt-0.5">Carte SIG — Sofia Main WRD, SFM-WRD 2026 Rehabilitation Map — présentée en grand, en pleine page. Cette carte est celle de Sofia Main, distincte de la carte Sofia North WRD (SFN-WRD 2026) et de la carte Maki-Madina WRD (MKM-WRD 2026).</p>
      <figure className="overflow-hidden rounded-2xl border border-[rgba(31,107,58,.35)] bg-white shadow-md mt-2">
        <img src={sofiaMainMap} alt="Carte SIG — Sofia Main WRD, SFM-WRD 2026 Rehabilitation Map" className="w-full h-[380px] sm:h-[520px] object-contain bg-white" />
        <figcaption className="px-3 py-2 text-[11px] leading-snug text-[#5a6b5e] italic bg-white/85">Carte fournie — Sofia Main WRD, SFM-WRD 2026 Rehabilitation Map, campagne 2026.</figcaption>
      </figure>
      <div className="mt-2 rounded-2xl p-2.5" style={{ background: 'rgba(255,255,255,.7)', border: '1px solid rgba(31,107,58,.25)' }}>
        <div className="font-bold text-sm text-[var(--green)]">Mentions reproduites de la carte fournie</div>
        <ul className="text-xs leading-relaxed text-[#2c4033] list-disc pl-4 mt-1 space-y-0.5">
          <li><b>Total Reprofiled and Revegetated = 24.4 Ha</b> · <b>Total ANR = 10.4 ha</b></li>
          <li>Légende : <b>Reprofiled and Revegetated</b> et <b>RNA</b></li>
          <li><b>Projection UTM WGS 84 Zone 28 N</b></li>
          <li><b>Author : Mor DIOP</b> · <b>Validation : Edward RUZIVE</b> · <b>Date : 15 / 11 / 2026</b></li>
          <li><b>Endeavour Mining - Sabodala Gold Operations S.A.</b></li>
        </ul>
        <div className="flex flex-wrap gap-1.5 mt-2"><Chip>Total Reprofiled and Revegetated = 24.4 Ha</Chip><Chip>Total ANR = 10.4 ha</Chip><Chip>Reprofiled and Revegetated</Chip><Chip>RNA</Chip><Chip>UTM WGS 84 Zone 28 N</Chip></div>
      </div>
      <p className="text-xs leading-relaxed text-[#2c4033] mt-2">Carte fournie — Sofia Main WRD, campagne 2026. Les valeurs inscrites sur la carte (24.4 Ha reprofilés et revégétalisés, 10.4 ha en régénération naturelle assistée) sont celles de la carte elle-même.</p>
    </section>
  );
  if (page === 11) return (
    <section>
      <H icon={<CalendarRange size={16} />}>Planification, budget & Gantt</H>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 mt-1.5">
        {[['Phase 1', 'Préparation', 'Accès, piquetage, nettoyage'], ['Phase 2', 'Terrassement', 'Modelage des sols, fosses'], ['Phase 3', 'Plantation', 'Mise en terre des plants'], ['Phase 4', 'Suivi', 'Entretien, regarnissage']].map(([p, t, d]) => (
          <div key={p} className="rounded-xl p-2 text-center" style={{ background: 'rgba(255,255,255,.6)', border: '1px solid rgba(31,107,58,.2)' }}><div className="text-[10px] font-bold uppercase tracking-wide" style={{ color: 'var(--gold)' }}>{p}</div><div className="font-bold text-sm text-[var(--green)]">{t}</div><div className="text-[10px] text-[#7a8a7e] leading-tight">{d}</div></div>
        ))}
      </div>
      <div className="grid grid-cols-2 gap-2 mt-2">
        <div className="kpi rounded-2xl p-2.5 text-center"><div className="flex items-center justify-center gap-1 text-[10px] uppercase tracking-wide opacity-85"><Coins size={12} /> Budget total</div><div className="font-display font-black text-lg sm:text-xl">696 527,85 $</div><div className="text-[10px] opacity-80">414 434 071 FCFA (1 $ = 595 FCFA)</div></div>
        <div className="rounded-2xl p-2.5 text-center" style={{ background: 'rgba(193,154,46,.14)', border: '1px solid rgba(193,154,46,.4)' }}><div className="text-[10px] uppercase tracking-wide" style={{ color: '#8a6d14' }}>Dépensé</div><div className="font-display font-black text-lg sm:text-xl" style={{ color: '#8a6d14' }}>442 412,00 $</div><div className="text-[10px] text-[#8a6d14]">63,5 % · solde 254 115,85 $ · 263 235 140 FCFA</div></div>
      </div>
      <div className="mt-2 rounded-2xl overflow-hidden border border-[rgba(31,107,58,.2)]">
        <table className="data w-full"><thead><tr><th>Budget réel</th><th>Budget</th><th>Dépensé</th><th>Solde</th><th>Exécution</th></tr></thead><tbody>
          <tr><td className="font-semibold">Réhabilitation</td><td>522 890,44 $</td><td>372 114,00 $</td><td>150 776,44 $</td><td>71,2 %</td></tr>
          <tr><td className="font-semibold">Pépinière / production</td><td>173 637,41 $</td><td>70 298,00 $</td><td>103 339,41 $</td><td>40,5 %</td></tr>
          <tr><td className="font-bold" style={{color:'var(--green)'}}>Total</td><td className="font-bold" style={{color:'var(--green)'}}>696 527,85 $</td><td className="font-bold" style={{color:'var(--green)'}}>442 412,00 $</td><td className="font-bold" style={{color:'var(--green)'}}>254 115,85 $</td><td className="font-bold" style={{color:'var(--green)'}}>63,5 %</td></tr>
        </tbody></table>
      </div>
      <P className="mt-1 text-xs">Les montants détaillés par activité ne sont pas ventilés dans la source : ils ne sont pas inventés ici.</P>
      <div className="mt-2 rounded-2xl p-2.5" style={{ background: 'rgba(255,255,255,.6)', border: '1px solid rgba(31,107,58,.2)' }}>
        <div className="text-[11px] font-bold uppercase tracking-wide text-[var(--green)] mb-1.5">Gantt réel du rapport</div>
        <div className="space-y-1.5">
          {[['Jan – Juin', '1 Production pépinières', '100%'], ['Avr – Juin', '2 Terrassement et topsoil · 48,59 ha reprofilés', '100%'], ['Juil – Sept', '3 Plantation / RNA et vétiver · 38,27 ha + 19,08 ha RNA', '100%'], ['Août – Sept', '4 Distribution villages · 8 villages', '100%'], ['Oct – Déc', '5 Irrigation IBC, pare-feux et garde', '80%']].map(([m, t, v]) => (
            <div key={m} className="flex items-center gap-2"><span className="w-20 shrink-0 text-[10px] font-semibold text-[#5a6b5e]">{m}</span><div className="flex-1 min-w-0"><div className="gantt-bar" style={{ width: v }} /></div><span className="w-40 shrink-0 text-[10px] text-[#5a6b5e] truncate">{t}</span></div>
          ))}
        </div>
      </div>
    </section>
  );
  if (page === 12) return (
    <section>
      <H icon={<Tractor size={16} />}>Pépinières, matériel & bilan SIG</H>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 mt-1.5">
        {[['D10 Dozer','1 259 h · 48,9 %'], ['Volvo ADT','963 h · 37,4 %'], ['Komatsu WA500','350 h · 13,6 %'], ['Grader','Pare-feux']].map(([m, r]) => (
          <div key={m} className="rounded-xl p-2 text-center" style={{ background: 'rgba(255,255,255,.6)', border: '1px solid rgba(31,107,58,.2)' }}><Tractor size={18} className="mx-auto text-[var(--green)]" /><div className="font-bold text-xs mt-0.5 leading-tight">{m}</div><div className="text-[10px] text-[#7a8a7e] leading-tight">{r}</div></div>
        ))}
      </div>
      <P className="mt-1.5"><b>2 572 heures-machine</b> : D10 reprofilage, risbermes, scarification ; Volvo ADT transport de <b>102 000 m³</b> de topsoil ; WA500 reprise et chargement.</P>
      <FigDoc src={image12} alt="Production de plants dans les pépinières" caption="Production de plants dans les pépinières — 60 054 plants (Mamakhono 40 779 · Massawa 19 275)." h="h-56 sm:h-72" />
      <div className="grid sm:grid-cols-2 gap-2 mt-2">
        <FigDoc src={image13} alt="Répartition des principales espèces ligneuses" caption="Répartition des principales espèces ligneuses — 22 984 plants inventoriés." h="h-48 sm:h-56" />
        <FigDoc src={image14} alt="Bilan SIG des interventions par catégorie et par secteur" caption="Bilan SIG des interventions par catégorie et par secteur — 57,35 ha restaurés." h="h-48 sm:h-56" />
      </div>
      <div className="mt-2 rounded-2xl p-2.5" style={{ background: 'rgba(255,255,255,.6)', border: '1px solid rgba(31,107,58,.2)' }}>
        <div className="font-bold text-sm text-[var(--green)]">Technique réelle</div>
        <ul className="text-xs leading-relaxed text-[#2c4033] list-disc pl-4 mt-1 space-y-0.5">
          <li>Pentes initiales ≈ <b>37°</b>, cible <b>18°–20°</b>, risbermes ≈ <b>4 m</b>, validation Mining / Géotechnique.</li>
          <li><b>Vétiver :</b> 1 500 éclats de <i>Chrysopogon zizanioides</i>, 2 rangées parallèles en courbes de niveau, 20 cm × 20 cm, ≈ 10 m entre rangées, flanc de Sofia Main.</li>
          <li><b>Irrigation :</b> 20 cuves IBC de 1 000 L = 20 000 L, ≈ 1 000 m de tuyauterie gravitaire, 2 cycles / semaine en saison sèche.</li>
          <li><b>Surveillance :</b> 4 gardiens (2 Sofia Main, 2 Sofia South), 6 h 30 – 18 h 30, 7 j/7, registres HSE / Sécurité.</li>
        </ul>
      </div>
    </section>
  );
  if (page === 13) return (
    <section>
      <H icon={<Sprout size={16} />}>Résultats des plantations</H>
      <P className="mt-1.5">L'inventaire botanique totalise <b>22 984 plants</b> mis en terre, auxquels s'ajoutent <b>840 remplacements</b> (regarnissage, arrachages par babouins) pour un volume opérationnel de <b>23 824 plants</b>.</P>
      <div className="grid sm:grid-cols-2 gap-2 mt-2">
        <FigDoc src={image15} alt="Répartition des plants ligneux par espèce et par secteur" caption="Répartition des plants ligneux par espèce et par secteur — 22 984 plants." h="h-52 sm:h-64" />
        <FigDoc src={image16} alt="Part des quatre principales espèces" caption="Part des quatre principales espèces — 17 425 plants, 75,8 % du total." h="h-52 sm:h-64" />
      </div>
      <div className="grid sm:grid-cols-2 gap-2 mt-2">
        <Fig src={image17} alt="Résultats de la phase de revégétalisation" caption="Résultats de la phase de revégétalisation — reprise des plants sur zone traitée." h="h-44 sm:h-52" />
        <Fig src={image18} alt="Épandage des herbacées sur zone reprofilée de Sofia Main" caption="Épandage des herbacées sur zone reprofilée de Sofia Main." h="h-44 sm:h-52" />
      </div>
      <div className="mt-2 rounded-2xl overflow-hidden border border-[rgba(31,107,58,.2)]">
        <table className="data w-full"><thead><tr><th>Espèces plantées (inventaire botanique)</th><th>Plants</th><th>Part</th></tr></thead><tbody>
          {[['Leucaena leucocephala','7 125','31,0 %'],['Acacia nilotica','5 035','21,9 %'],['Ziziphus mauritiana','2 730','11,9 %'],['Senegalia mellifera (libellé source Acacia mellifera)','2 535','11,0 %'],['Cordia myxa','1 514','6,6 %'],['Cordyla pinnata','770','—'],['Ceiba pentandra','715','—'],['Tamarindus indica','550','—'],['Adansonia digitata','525','—'],['Sterculia setigera','460','—'],['Anacardium occidentale','300','—'],['Parkia biglobosa','225','—'],['Sclerocarya birrea','150','—'],['Detarium microcarpum','100','—'],['Lannea acida','100','—'],['Delonix regia','50','—'],['Oxytenanthera abyssinica','50','—'],['Khaya senegalensis','50','—']].map(([a,b,c])=>(<tr key={a}><td>{a}</td><td>{b}</td><td>{c}</td></tr>))}
          <tr><td className="font-semibold">4 premières espèces</td><td className="font-bold" style={{color:'var(--green)'}}>17 425</td><td className="font-bold" style={{color:'var(--green)'}}>75,8 %</td></tr>
        </tbody></table>
      </div>
      <div className="grid grid-cols-3 gap-2 mt-2"><Kpi value="22 984" label="inventaire botanique" small="Main 17 384 · South 5 600" /><Kpi value="+840" label="remplacement" small="regarnissage, babouins" /><Kpi value="23 824" label="volume opérationnel" small="460 / 477 plants/ha" /></div>
    </section>
  );
  if (page === 14) return (
    <section>
      <H icon={<Users size={16} />}>Distribution aux communautés</H>
      <div className="grid grid-cols-3 gap-2 mt-1.5"><Kpi value="5 200" label="plants distribués" /><Kpi value="113" label="fiches bénéficiaires" small="pas forcément uniques" /><Kpi value="8" label="villages" /></div>
      <FigDoc src={image20} alt="Synthèse production pépinière et distribution" caption="Synthèse production pépinière 60 054 plants et distribution 5 200 plants dans 8 villages — totaux par village uniquement." h="h-56 sm:h-72" />
      <div className="grid sm:grid-cols-2 gap-2 mt-2">
        <Fig src={image21} alt="Mobilisation des populations riveraines lors de la remise des plants" caption="Mobilisation des populations riveraines lors de la remise des plants." />
        <Fig src={image22} alt="Remise des plants aux ménages bénéficiaires" caption="Remise des plants aux ménages bénéficiaires — août 2026." />
      </div>
      <P className="mt-2">Août 2026, après la Journée nationale de l'arbre. Fiches <b>N° 1 à 5, 23/08/2026</b>. Totaux <b>par village uniquement</b> — aucun nom ni téléphone n'est publié. Les 113 fiches ne correspondent pas nécessairement à des bénéficiaires uniques.</P>
      <div className="mt-1.5 rounded-2xl overflow-hidden border border-[rgba(31,107,58,.2)]">
        <table className="data w-full"><thead><tr><th>Village</th><th>Plants</th><th>Part</th><th>Essences signalées</th></tr></thead><tbody>
          {[['Sabodala','3 200','61,5 %','goyavier, Acacia mellifera, papayer, manguier'],['Mamakhono','1 031','19,8 %','goyavier, manguier, papayer, corossolier'],['Mandankholy','410','7,9 %','—'],['Bambaraya','232','4,5 %','goyavier, manguier'],['Dindifa','193','3,7 %','—'],['Dialakhotoba','89','1,7 %','manguier, goyavier'],['Madina Sabodala','35','0,7 %','goyavier, pékan, manguier'],['Khossanto','10','0,2 %','manguier, goyavier']].map(([v,p,pa,e]) => (<tr key={v}><td className="font-semibold">{v}</td><td>{p}</td><td>{pa}</td><td className="text-[11px]">{e}</td></tr>))}
          <tr><td className="font-bold" style={{ color: 'var(--green)' }}>Total — 8 villages</td><td className="font-bold" style={{ color: 'var(--green)' }}>5 200</td><td className="font-bold" style={{ color: 'var(--green)' }}>100 %</td><td className="font-bold" style={{ color: 'var(--green)' }}>113 fiches</td></tr>
        </tbody></table>
      </div>
      <div className="flex flex-wrap gap-1.5 mt-2"><Chip>≈ 46 plants par fiche</Chip><Chip><Leaf size={12} /> Agroforesterie & vergers</Chip></div>
    </section>
  );
  if (page === 15) return (
    <section>
      <H icon={<Shield size={16} />}>Protection & surveillance</H>
      <P className="mt-1.5">La protection du site repose sur la garde quotidienne, les pare-feux et les visites de contrôle. Les auditeurs ont constaté l'état du WRD Sofia North et les signes d'érosion à traiter.</P>
      <div className="grid sm:grid-cols-2 gap-2 mt-2">
        <Fig src={image23} alt="Visite des auditeurs sur le site réhabilité" caption="Visite des auditeurs — contrôle des zones réhabilitées." h="h-52 sm:h-64" />
        <Fig src={image24} alt="Érosion constatée dans le WRD Sofia North" caption="Érosion constatée dans le WRD Sofia North — traitée par le reprofilage et la revégétalisation." h="h-52 sm:h-64" />
      </div>
      <div className="grid sm:grid-cols-2 gap-2 mt-2">
        <div className="rounded-2xl p-2.5" style={{ background: 'rgba(255,255,255,.6)', border: '1px solid rgba(31,107,58,.2)' }}><div className="flex items-center gap-1.5 font-bold text-sm text-[var(--green)]"><Shield size={15} /> Garde</div><ul className="text-xs leading-relaxed text-[#2c4033] list-disc pl-4 mt-1 space-y-0.5"><li>4 gardiens (2 Sofia Main, 2 Sofia South), 6 h 30 – 18 h 30, 7 j/7.</li><li>Registres HSE / Sécurité tenus sur le site.</li></ul></div>
        <div className="rounded-2xl p-2.5" style={{ background: 'rgba(193,154,46,.12)', border: '1px solid rgba(193,154,46,.35)' }}><div className="flex items-center gap-1.5 font-bold text-sm" style={{ color: '#8a6d14' }}><Droplets size={15} /> Eau & pare-feux</div><ul className="text-xs leading-relaxed text-[#2c4033] list-disc pl-4 mt-1 space-y-0.5"><li>20 cuves IBC, ≈ 1 000 m de tuyauterie gravitaire.</li><li>2 cycles d'irrigation / semaine en saison sèche.</li></ul></div>
      </div>
    </section>
  );
  if (page === 16) return (
    <section>
      <H icon={<BarChart3 size={16} />}>Indicateurs & évolution 2019–2026</H>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 mt-1.5"><Kpi value="114,7 %" label="objectif ha" /><Kpi value="63,5 %" label="budget exécuté" /><Kpi value="23 824" label="plants opérationnels" /><Kpi value="46" label="plants / fiche" /></div>
      <FigDoc src={image25} alt="Évolution annuelle des superficies réhabilitées et des plants mis en terre" caption="Évolution annuelle des superficies réhabilitées et des plants mis en terre 2019–2026 — cumul 205,61 ha / 81 622 plants." h="h-56 sm:h-72" />
      <div className="grid sm:grid-cols-2 gap-2 mt-2">
        <div className="rounded-2xl p-2.5" style={{ background: 'rgba(255,255,255,.6)', border: '1px solid rgba(31,107,58,.2)' }}><div className="flex items-center gap-1.5 font-bold text-sm text-[var(--green)]"><TrendingUp size={15} /> Analyses</div><ul className="text-xs leading-relaxed text-[#2c4033] list-disc pl-4 mt-1 space-y-0.5"><li>Objectif surfacique dépassé : 57,35 ha pour 50 ha ciblés.</li><li>Production pépinière à 100,1 % de l'objectif.</li><li>Sous-consommation budgétaire : marge pour la suite.</li></ul></div>
        <div className="rounded-2xl p-2.5" style={{ background: 'rgba(193,154,46,.12)', border: '1px solid rgba(193,154,46,.35)' }}><div className="flex items-center gap-1.5 font-bold text-sm" style={{ color: '#8a6d14' }}><Lightbulb size={15} /> Solutions</div><ul className="text-xs leading-relaxed text-[#2c4033] list-disc pl-4 mt-1 space-y-0.5"><li>Renforcer l'entretien en saison sèche.</li><li>Suivi de survie plant par plant (T+6 / T+12).</li><li>Documenter eau, ensemencement et vétiver.</li></ul></div>
      </div>
      <div className="mt-2 rounded-2xl overflow-hidden border border-[rgba(31,107,58,.2)]">
        <table className="data w-full"><thead><tr><th>Historique corrigé</th><th>ha</th><th>Plants</th></tr></thead><tbody>
          {[['2019','15,20','19 752'],['2020','19,20','3 580'],['2021','7,32','2 562'],['2022','19,20','6 500'],['2023','39,70','7 883'],['2024','17,00','4 072'],['2025','30,64','13 449'],['2026','57,35','23 824']].map(([y,h,p])=>(<tr key={y}><td className="font-semibold">{y}</td><td>{h}</td><td>{p}</td></tr>))}
          <tr><td className="font-bold" style={{color:'var(--green)'}}>TOTAL cumulé</td><td className="font-bold" style={{color:'var(--green)'}}>205,61 ha</td><td className="font-bold" style={{color:'var(--green)'}}>81 622</td></tr>
        </tbody></table>
      </div>
      <P className="mt-1 text-xs">Le cumul 2019–2026 totalise <b>205,61 ha</b> et <b>81 622 plants</b>, avec 57,35 ha et 23 824 plants pour la seule année 2026.</P>
    </section>
  );
  if (page === 17) return (
    <section>
      <H icon={<MapIcon size={16} />}>Annexe cartographique SIG</H>
      <P className="mt-1.5">Les planches SIG ci-dessous complètent les cartes de Sofia Main et Sofia North : elles localisent l'ensemble des secteurs traités et servent de référence pour le suivi T+6 / T+12.</P>
      <FigDoc src={image26} alt="Carte SIG Annexe 1, secteurs traités" caption="Carte SIG Annexe 1 — secteurs traités : Sofia North, Sofia Main et Maki Madina (57,35 ha)." h="h-72 sm:h-96" />
      <FigDoc src={image35} alt="Carte et planche SIG complémentaire en annexe cartographique" caption="Planche SIG complémentaire en annexe cartographique — détail des interventions par secteur." h="h-72 sm:h-96" />
    </section>
  );
  if (page === 18) return (
    <section>
      <H icon={<Camera size={16} />}>Annexe photos avant / pendant / après</H>
      <P className="mt-1.5">Planche photos du chantier : chaque cliché apparaît une seule fois, dans l'ordre avant / pendant / après travaux.</P>
      <div className="grid grid-cols-2 gap-2 mt-2">
        <Fig src={image27} alt="Photo avant travaux" caption="Avant travaux — état initial du site." h="h-36 sm:h-44" />
        <Fig src={image28} alt="Photo pendant les travaux de terrassement" caption="Pendant travaux — terrassement et modelage." h="h-36 sm:h-44" />
        <Fig src={image29} alt="Photo pendant la plantation" caption="Pendant travaux — plantation des ligneux." h="h-36 sm:h-44" />
        <Fig src={image30} alt="Photo entretien du site" caption="Pendant travaux — entretien et protection." h="h-36 sm:h-44" />
        <Fig src={image31} alt="Photo après travaux, reprise de la végétation" caption="Après travaux — reprise de la végétation." h="h-36 sm:h-44" />
        <Fig src={image32} alt="Photo site réhabilité Sofia" caption="Après travaux — site réhabilité Sofia." h="h-36 sm:h-44" />
        <Fig src={image33} alt="Photo annexe avant et pendant travaux" caption="Annexe photos — avant / pendant travaux." h="h-36 sm:h-44" />
        <Fig src={image34} alt="Photo annexe après travaux" caption="Annexe photos — après travaux, suivi du site." h="h-36 sm:h-44" />
      </div>
    </section>
  );
  return (
    <section>
      <H icon={<Flag size={16} />}>Conclusion</H>
      <P className="mt-1.5">REHA Sofia 2026 a restauré <b>57,35 ha</b> — <b>38,27 ha</b> de revégétalisation active et <b>19,08 ha</b> de RNA — soit <b>114,7 %</b> de la cible de 50 ha. Les <b>48,59 ha reprofilés</b> ont préparé ces surfaces. Les pépinières ont produit <b>60 054 plants</b> (Mamakhono 40 779 · Massawa 19 275) et <b>23 824 plants opérationnels</b> sont en terre (22 984 inventoriés + 840 de remplacement).</P>
      <P className="mt-1.5">La stabilisation est acquise : <b>1 500 éclats de vétiver</b> en courbes de niveau, irrigation par <b>20 cuves IBC de 1 000 L</b> et environ <b>1 000 m de tuyauterie</b>. Les communautés ont reçu <b>5 200 plants</b> dans <b>8 villages</b> (113 fiches). Le budget de <b>696 527,85 $</b> a été exécuté à <b>442 412 $</b>, soit <b>63,5 %</b>. Depuis 2019, le cumul atteint <b>205,61 ha</b> et <b>81 622 plants</b>.</P>
      <div className="grid grid-cols-3 gap-2 mt-2"><Kpi value="57,35 ha" label="restaurés" small="114,7 % · cible 50 ha" /><Kpi value="23 824" label="plants en terre" small="22 984 + 840" /><Kpi value="63,5 %" label="budget exécuté" small="442 412 / 696 527,85 $" /></div>
      <div className="mt-2 rounded-2xl overflow-hidden border border-[rgba(31,107,58,.2)]">
        <table className="data w-full"><thead><tr><th>Récapitulatif final 18/11/2026</th><th>Valeur</th></tr></thead><tbody>
          <tr><td>Sofia North + Sofia Main + Maki Madina</td><td>13,84 + 34,84 + 8,67 = 57,35 ha</td></tr>
          <tr><td>Revégétalisation active + RNA</td><td>38,27 ha + 19,08 ha = 57,35 ha</td></tr>
          <tr><td>Reprofilage</td><td>48,59 ha</td></tr>
          <tr><td>Pépinières Mamakhono + Massawa</td><td>40 779 + 19 275 = 60 054 plants</td></tr>
          <tr><td>Plants opérationnels</td><td>22 984 + 840 = 23 824</td></tr>
          <tr><td>Vétiver & irrigation</td><td>1 500 éclats · 20 cuves IBC · ≈ 1 000 m</td></tr>
          <tr><td>Distribution</td><td>5 200 plants · 113 fiches · 8 villages</td></tr>
          <tr><td>Budget</td><td>696 527,85 $ · dépensé 442 412 $ (63,5 %)</td></tr>
          <tr><td>Cumul 2019–2026</td><td>205,61 ha · 81 622 plants</td></tr>
        </tbody></table>
      </div>
      <p className="text-center font-display italic text-[#5a6b5e] mt-2 text-sm">La restauration progressive de Sofia se poursuit, saison après saison, de versant en versant. — REHA Sofia 2026</p>
    </section>
  );
}

type Spread = { left: number | null; right: number | null; full?: boolean };
const SPREADS: Spread[] = [
  { left: 0, right: null, full: true },
  { left: 1, right: null, full: true },
  { left: 2, right: 3 },
  { left: 4, right: 5 },
  { left: 6, right: 7 },
  { left: 8, right: 9 },
  { left: 10, right: 11 },
  { left: 12, right: 13 },
  { left: 14, right: 15 },
  { left: 16, right: 17 },
  { left: 18, right: 19 },
  { left: 20, right: null },
  { left: 21, right: 22 },
];
function spreadForPage(n: number): number {
  if (n === 0) return 0;
  if (n === 1) return 1;
  if (n === 10 || n === 11) return 6;
  if (n === 20) return 11;
  if (n >= 21) return 12;
  if (n >= 12 && n <= 19) return Math.floor((n - 2) / 2) + 2;
  return Math.floor(n / 2) + 1;
}

type Flip = { dir: 'fwd' | 'back'; from: number; to: number; frontPage: number | null; backPage: number | null };

function BlankPage() {
  return <div className="h-full w-full flex items-center justify-center"><span className="text-[11px] tracking-[0.25em] uppercase text-[#a08c5a]">REHA Sofia 2026</span></div>;
}

function BookPageView({ pageIdx, side, onGo, onTurn, canTurn, label }: {
  pageIdx: number | null; side: 'left' | 'right'; onGo: (n: number) => void; onTurn?: () => void; canTurn: boolean; label: string;
}) {
  return (
    <div
      onClick={() => { if (canTurn && onTurn) onTurn(); }}
      className={`group relative flex-1 min-w-0 h-full flex flex-col paper-side ${side === 'left' ? 'page-left' : 'page-right'} ${canTurn ? 'cursor-pointer' : ''}`}
      role={canTurn ? 'button' : undefined}
      aria-label={canTurn ? label : undefined}
      title={canTurn ? label : undefined}
    >
      <div className="flex items-center justify-between px-4 sm:px-6 pt-2.5 pb-1 text-[10px] tracking-[0.18em] uppercase text-[#8a7a4a] shrink-0">
        <span className="font-bold">REHA Sofia 2026</span>
        <span className="truncate ml-2">{pageIdx != null ? sommaire[pageIdx].title : 'Fin'}</span>
      </div>
      <div className="scroll-thin flex-1 min-h-0 overflow-y-auto px-4 sm:px-6 pt-1 pb-2" onClick={(e) => e.stopPropagation()}>
        {pageIdx != null ? <PageBody page={pageIdx} onGo={onGo} /> : <BlankPage />}
      </div>
      <div className="flex items-center justify-between px-4 sm:px-6 py-1.5 text-[11px] text-[#8a7a4a] shrink-0">
        <span>{side === 'left' ? '←' : ''}</span>
        <span className="font-display font-bold">{pageIdx != null ? pageIdx + 1 : '—'}</span>
        <span>{side === 'right' ? '→' : ''}</span>
      </div>
      {canTurn && (
        <>
          <div className={`corner-lift ${side === 'right' ? 'corner-right' : 'corner-left'}`} aria-hidden="true" />
          <div className={`turn-hint ${side === 'right' ? 'right-3' : 'left-3'}`}>Cliquer pour tourner la page</div>
        </>
      )}
    </div>
  );
}

function LeafFace({ pageIdx, onGo, flip }: { pageIdx: number | null; onGo: (n: number) => void; flip?: boolean }) {
  return (
    <div className="absolute inset-0 paper-side flex flex-col overflow-hidden">
      <div className="flex items-center justify-between px-4 sm:px-6 pt-2.5 pb-1 text-[10px] tracking-[0.18em] uppercase text-[#8a7a4a] shrink-0">
        <span className="font-bold">REHA Sofia 2026</span>
        <span>{pageIdx != null ? pageIdx + 1 : '—'}</span>
      </div>
      <div className="flex-1 min-h-0 overflow-hidden px-4 sm:px-6 pt-1 pb-2 pointer-events-none">
        {pageIdx != null ? <PageBody page={pageIdx} onGo={onGo} /> : <BlankPage />}
      </div>
      <div className="leaf-shadow" aria-hidden="true" />
      {flip && <div className="absolute inset-0" style={{ background: 'linear-gradient(90deg, rgba(0,0,0,.18), transparent 30%)' }} aria-hidden="true" />}
    </div>
  );
}

export default function App() {
  const [spreadIdx, setSpreadIdx] = useState(0);
  const [mobilePage, setMobilePage] = useState(0);
  const [flip, setFlip] = useState<Flip | null>(null);
  const [isMobile, setIsMobile] = useState(() => typeof window !== 'undefined' ? window.innerWidth < 640 : false);
  const timer = useRef<number | null>(null);
  const SAFE_AREA_SHELL_STYLE = { boxSizing: 'border-box', paddingTop: 'var(--safe-area-inset-top)' } as const;
  const [bookmarkMsg, setBookmarkMsg] = useState('');
  const [savingBookmark, setSavingBookmark] = useState(false);
  const restoredRef = useRef(false);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const response = await fetch("actions", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ action: "records.list", args: { collection: "bookmarks", limit: 100 } }) });
        const payload = await response.json().catch(() => null);
        if (!response.ok || !payload || payload.error) return;
        const records = payload.data?.records ?? [];
        if (cancelled || restoredRef.current || !records.length) return;
        const last = records[records.length - 1];
        const page = typeof last?.value?.page === 'number' ? last.value.page : null;
        if (page != null && page >= 0 && page < TOTAL && page !== 0) {
          restoredRef.current = true;
          if (window.innerWidth < 640) setMobilePage(page); else setSpreadIdx(spreadForPage(page));
          setBookmarkMsg(`Signet : page ${page + 1}`);
        }
      } catch { /* backend indisponible en aperçu */ }
    })();
    return () => { cancelled = true; };
  }, []);

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 640);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const clearTimer = () => { if (timer.current != null) { window.clearTimeout(timer.current); timer.current = null; } };

  const goToPage = useCallback((n: number) => {
    clearTimer();
    setFlip(null);
    if (window.innerWidth < 640) setMobilePage(n);
    else setSpreadIdx(spreadForPage(n));
  }, []);

  const startFlip = useCallback((dir: 'fwd' | 'back') => {
    if (flip) return;
    if (window.innerWidth < 640) {
      const from = mobilePage;
      const to = dir === 'fwd' ? Math.min(TOTAL - 1, from + 1) : Math.max(0, from - 1);
      if (to === from) return;
      const f: Flip = { dir, from: -1, to: -1, frontPage: from, backPage: to };
      setFlip(f);
      timer.current = window.setTimeout(() => { setMobilePage(to); setFlip(null); }, 800);
      return;
    }
    const from = spreadIdx;
    const to = dir === 'fwd' ? Math.min(SPREADS.length - 1, from + 1) : Math.max(0, from - 1);
    if (to === from) return;
    const fromSpread = SPREADS[from];
    const toSpread = SPREADS[to];
    let frontPage: number | null = null;
    let backPage: number | null = null;
    if (dir === 'fwd') {
      frontPage = fromSpread.full ? null : fromSpread.right;
      backPage = toSpread.full ? null : toSpread.left;
    } else {
      backPage = fromSpread.full ? null : fromSpread.left;
      frontPage = toSpread.full ? null : toSpread.right;
    }
    setFlip({ dir, from, to, frontPage, backPage });
    timer.current = window.setTimeout(() => { setSpreadIdx(to); setFlip(null); }, 800);
  }, [flip, spreadIdx, mobilePage]);

  const next = useCallback(() => startFlip('fwd'), [startFlip]);
  const prev = useCallback(() => startFlip('back'), [startFlip]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'ArrowRight') next(); if (e.key === 'ArrowLeft') prev(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [next, prev]);

  useEffect(() => () => clearTimer(), []);

  const displaySpreadIdx = flip && flip.dir ? (isMobile ? spreadIdx : flip.to) : spreadIdx;
  const spread = SPREADS[Math.max(0, Math.min(SPREADS.length - 1, displaySpreadIdx))];

  const currentPage = isMobile ? mobilePage : (spread.left ?? spread.right ?? 0);
  const saveBookmark = async () => {
    if (savingBookmark) return;
    setSavingBookmark(true);
    setBookmarkMsg('');
    const page = currentPage;
    const idempotency_key = `bookmark-page-${page}-${Date.now()}`;
    try {
      const response = await fetch("actions", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ action: "records.create", args: { collection: "bookmarks", value: { page, title: sommaire[page].title }, idempotency_key } }) });
      const payload = await response.json().catch(() => null);
      if (!response.ok || !payload || payload.error) throw new Error(payload?.error ?? 'Enregistrement impossible');
      setBookmarkMsg(`Signet enregistré : page ${page + 1}`);
    } catch (e) {
      setBookmarkMsg(e instanceof Error ? e.message : 'Enregistrement impossible');
    } finally {
      setSavingBookmark(false);
    }
  };

  const onMobilePageClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (flip) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    if (x < rect.width * 0.35) prev(); else next();
  };

  return (
    <div data-safe-area-inset-root className="scene min-h-screen w-full flex flex-col items-center overflow-x-clip" style={SAFE_AREA_SHELL_STYLE}>
      <header data-safe-area-sticky-top className="sticky z-20 w-full max-w-6xl px-3 pt-1 pb-1 flex items-center justify-between gap-2" style={{ top: 'var(--safe-area-inset-top)' }}>
        <div className="flex items-center gap-2 text-[#fdf8ec] min-w-0">
          <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full overflow-hidden bg-white"><img src={image1} alt="Logo REHA Sofia" className="h-full w-full object-cover" /></span>
          <span className="text-[11px] sm:text-xs font-bold tracking-wide uppercase leading-tight">L'Odyssée de la Réhabilitation<span className="hidden sm:inline"> Écologique</span></span>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <span className="text-[#fdf8ec]/80 text-xs font-semibold">{isMobile ? `Page ${mobilePage + 1} / ${TOTAL}` : `Double page ${spreadIdx + 1} / ${SPREADS.length}`}</span>
          <button onClick={saveBookmark} disabled={savingBookmark} className="rounded-full px-3 py-1.5 text-xs font-bold shadow transition active:scale-95 disabled:opacity-50" style={{ background: 'var(--gold)', color: '#14231a' }}>{savingBookmark ? '…' : 'Signet'}</button>
        </div>
      </header>

      <main className="w-full max-w-6xl px-2 sm:px-4 pt-1 pb-2 flex-1 flex flex-col min-h-0">
        <div className="book-scene flex-1 min-h-0 flex items-center justify-center py-2 sm:py-4">
          {isMobile ? (
            <div className="book-single relative w-full max-w-md h-full min-h-[420px]" style={{ perspective: '1600px' }}>
              <div className="absolute -inset-3 rounded-[26px] book-drop" aria-hidden="true" />
              <div onClick={onMobilePageClick} className="relative h-full cursor-pointer" role="button" aria-label="Cliquer pour tourner la page" title="Cliquer pour tourner la page">
                <div className="h-full flex flex-col paper-side page-single">
                  <div className="flex items-center justify-between px-4 pt-2.5 pb-1 text-[10px] tracking-[0.18em] uppercase text-[#8a7a4a] shrink-0">
                    <span className="font-bold">REHA Sofia 2026</span>
                    <span className="truncate ml-2">{sommaire[mobilePage].title}</span>
                  </div>
                  <div className="scroll-thin flex-1 min-h-0 overflow-y-auto px-4 pt-1 pb-2" onClick={(e) => e.stopPropagation()}>
                    <PageBody page={mobilePage} onGo={goToPage} />
                  </div>
                  <div className="flex items-center justify-between px-4 py-1.5 text-[11px] text-[#8a7a4a] shrink-0">
                    <span>←</span><span className="font-display font-bold">{mobilePage + 1}</span><span>→</span>
                  </div>
                  <div className="corner-lift corner-right" aria-hidden="true" />
                  <div className="turn-hint right-3">Cliquer pour tourner la page</div>
                </div>
              </div>
              {flip && (
                <div className={`flip-leaf-single ${flip.dir === 'fwd' ? 'leaf-fwd-single' : 'leaf-back-single'}`} aria-hidden="true">
                  <div className="leaf-face leaf-front"><LeafFace pageIdx={flip.frontPage} onGo={goToPage} /></div>
                  <div className="leaf-face leaf-back"><LeafFace pageIdx={flip.backPage} onGo={goToPage} /></div>
                </div>
              )}
            </div>
          ) : (
            <div className="book-open relative w-full h-full min-h-[460px]" style={{ perspective: '2200px' }}>
              <div className="absolute -inset-4 rounded-[30px] book-drop" aria-hidden="true" />
              <div className="relative flex h-full">
                {spread.full ? (
                  <div className="relative flex-1 h-full flex flex-col paper-side page-full">
                    <div className="flex items-center justify-between px-5 pt-2.5 pb-1 text-[10px] tracking-[0.18em] uppercase text-[#8a7a4a] shrink-0">
                      <span className="font-bold">REHA Sofia 2026</span>
                      <span className="truncate ml-2">{spread.left != null ? sommaire[spread.left].title : 'Ouverture'}</span>
                    </div>
                    <div className="scroll-thin flex-1 min-h-0 overflow-y-auto px-5 pt-1 pb-2" onClick={(e) => e.stopPropagation()}>
                      <PageBody page={spread.left ?? 0} onGo={goToPage} />
                    </div>
                    <div className="flex items-center justify-between px-5 py-1.5 text-[11px] text-[#8a7a4a] shrink-0">
                      <span>←</span><span className="font-display font-bold">{spread.left != null ? spread.left + 1 : '—'}</span><span>→</span>
                    </div>
                    <div className="spine-center" aria-hidden="true" />
                    <div onClick={() => next()} className="absolute inset-y-0 right-0 w-1/2 cursor-pointer" role="button" aria-label="Cliquer pour tourner la page" title="Cliquer pour tourner la page">
                      <div className="corner-lift corner-right" aria-hidden="true" />
                      <div className="turn-hint right-3">Cliquer pour tourner la page</div>
                    </div>
                  </div>
                ) : (
                  <>
                    <BookPageView pageIdx={spread.left} side="left" onGo={goToPage} onTurn={() => prev()} canTurn={spreadIdx > 0 && !flip} label="Cliquer pour revenir à la page précédente" />
                    <BookPageView pageIdx={spread.right} side="right" onGo={goToPage} onTurn={() => next()} canTurn={spreadIdx < SPREADS.length - 1 && !flip} label="Cliquer pour tourner la page" />
                    <div className="spine-center" aria-hidden="true" />
                  </>
                )}
              </div>
              {flip && !spread.full && (
                <div className={`flip-leaf ${flip.dir === 'fwd' ? 'leaf-fwd' : 'leaf-back'}`} aria-hidden="true">
                  <div className="leaf-face leaf-front"><LeafFace pageIdx={flip.frontPage} onGo={goToPage} flip /></div>
                  <div className="leaf-face leaf-back"><LeafFace pageIdx={flip.backPage} onGo={goToPage} flip /></div>
                </div>
              )}
              {flip && spread.full && (
                <div className={`flip-leaf ${flip.dir === 'fwd' ? 'leaf-fwd' : 'leaf-back'}`} aria-hidden="true">
                  <div className="leaf-face leaf-front"><LeafFace pageIdx={flip.frontPage} onGo={goToPage} flip /></div>
                  <div className="leaf-face leaf-back"><LeafFace pageIdx={flip.backPage} onGo={goToPage} flip /></div>
                </div>
              )}
            </div>
          )}
        </div>

        <nav className="flex items-center justify-between gap-2 pt-2 pb-1">
          <button onClick={prev} disabled={isMobile ? mobilePage === 0 : spreadIdx === 0} className="inline-flex items-center gap-1 rounded-full px-4 py-2.5 text-sm font-bold text-white shadow-lg transition active:scale-95 disabled:opacity-35 disabled:shadow-none" style={{ background: 'var(--green)' }}><ChevronLeft size={17} /> Page précédente</button>
          <div className="hidden sm:flex items-center gap-1">{SPREADS.map((_, i) => (<button key={i} onClick={() => { clearTimer(); setFlip(null); setSpreadIdx(i); }} aria-label={`Double page ${i + 1}`} className="h-2.5 rounded-full transition-all" style={{ width: i === spreadIdx ? 26 : 10, background: i === spreadIdx ? 'var(--gold)' : 'rgba(255,255,255,.35)' }} />))}</div>
          <button onClick={next} disabled={isMobile ? mobilePage === TOTAL - 1 : spreadIdx === SPREADS.length - 1} className="inline-flex items-center gap-1 rounded-full px-4 py-2.5 text-sm font-bold shadow-lg transition active:scale-95 disabled:opacity-35 disabled:shadow-none" style={{ background: 'var(--gold)', color: '#14231a' }}>Page suivante <ChevronRight size={17} /></button>
        </nav>
        <p className="text-center text-[11px] text-white/50 pb-1">Cliquez sur la page de droite pour tourner · cliquez sur la page de gauche pour revenir · flèches ← → au clavier{bookmarkMsg ? ` · ${bookmarkMsg}` : ''}</p>
      </main>
    </div>
  );
}
