import { useState, useEffect } from 'react';
import { Link } from '@tanstack/react-router';
import { motion, AnimatePresence, MotionConfig } from 'framer-motion';
import { designs, WHATSAPP, type ShopDesign } from '../lib/catalog';

const colors: Record<string, string> = { Black: '#151515', Navy: '#14213d', Forest: '#1f3d2b' };

function Tee({ d, fill = '#151515' }: { d: ShopDesign; fill?: string }) {
  const line = (text: string, y: number, color: string) => (
    <text x="200" y={y} textAnchor="middle" fill={color} fontWeight="800" fontSize={text.length > 11 ? 21 : 28} fontFamily="sans-serif">{text}</text>
  );
  return (
    <svg viewBox="0 0 400 440" className="w-full h-auto" role="img" aria-label={d.title}>
      <path d="M128 35L70 56 12 137 82 179 105 141 92 412Q200 437 308 412L295 141 318 179 388 137 330 56 272 35Q200 78 128 35Z" fill={fill} stroke="#555" strokeWidth="3" />
      {line(d.top, 165, '#fff')}
      {d.art === 'donut' && <circle cx="200" cy="225" r="32" fill="none" stroke="#FF5FA2" strokeWidth="24" />}
      {line(d.bottom, d.art ? 305 : 215, d.accent)}
    </svg>
  );
}

export function Shop() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [open, setOpen] = useState<ShopDesign | null>(null);
  const [color, setColor] = useState('Black');
  const [size, setSize] = useState('M');

  useEffect(() => {
    if (!open) return;
    const close = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(null);
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', close);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', close);
    };
  }, [open]);

  const q = query.trim().toLowerCase();
  const shown = designs.filter(
    (d) => (category === 'All' || d.category === category) && `${d.title} ${d.category}`.toLowerCase().includes(q),
  );
  const chip = (on: boolean) => `shrink-0 rounded-full border px-4 py-2 text-sm ${on ? 'bg-orange-500 border-orange-500 text-black' : 'border-white/20 text-white'}`;
  const message = open ? `Order: design #${open.id} (${open.title}), ${color}, size ${size}` : '';

  return (
    <MotionConfig reducedMotion="user">
      <section id="shop" className="bg-neutral-950 px-4 py-8 text-white">
        <div className="mx-auto max-w-5xl">
          <h1 className="text-4xl font-black">WE PRINT <span className="text-orange-500">INDIA</span></h1>
          <p className="mt-1 text-white/60">Pick a design or make your own.</p>
          <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search designs…" aria-label="Search designs" className="mt-5 w-full rounded-xl border border-white/20 bg-white/5 px-4 py-3" />
          <div className="mt-3 flex gap-2 overflow-x-auto pb-2">
            {['All', ...new Set(designs.map((d) => d.category))].map((c) => (
              <button key={c} onClick={() => setCategory(c)} className={chip(category === c)}>{c}</button>
            ))}
          </div>
          <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-4">
            <Link to="/design" className="flex min-h-48 flex-col items-center justify-center rounded-2xl border-2 border-dashed border-orange-500 p-4 text-center">
              <span className="text-4xl text-orange-500">+</span>
              <strong>Make your own</strong>
            </Link>
            {shown.map((d) => (
              <motion.button key={d.id} onClick={() => setOpen(d)} whileTap={{ scale: 0.92 }} className="rounded-2xl bg-white/5 p-3">
                <motion.div layoutId={`tee-${d.id}`}><Tee d={d} /></motion.div>
                <span className="text-sm">{d.title}</span>
              </motion.button>
            ))}
          </div>
          {!shown.length && <p className="mt-6 text-center text-white/60">No design found. Try another word or make your own.</p>}
        </div>
        <AnimatePresence>
          {open && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 overflow-y-auto bg-black/95" onClick={() => setOpen(null)}>
              <div role="dialog" aria-modal="true" aria-label={open.title} onClick={(e) => e.stopPropagation()} className="mx-auto min-h-full w-full max-w-md p-5">
                <button onClick={() => setOpen(null)} className="block ml-auto text-3xl" aria-label="Close">×</button>
                <motion.div layoutId={`tee-${open.id}`} transition={{ type: 'spring', stiffness: 160, damping: 20 }}>
                  <motion.div initial={{ scale: 0.6 }} animate={{ scale: [0.6, 1.25, 1] }} transition={{ duration: 0.6 }}>
                    <Tee d={open} fill={colors[color]} />
                  </motion.div>
                </motion.div>
                <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}>
                  <h2 className="text-xl font-bold">{open.title}</h2>
                  <div className="mt-3 flex gap-2">{Object.keys(colors).map((c) => <button key={c} onClick={() => setColor(c)} className={chip(color === c)}>{c}</button>)}</div>
                  <div className="mt-3 flex flex-wrap gap-2">{['S', 'M', 'L', 'XL', 'XXL'].map((s) => <button key={s} onClick={() => setSize(s)} className={chip(size === s)}>{s}</button>)}</div>
                  {WHATSAPP ? (
                    <a href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`} target="_blank" rel="noreferrer" className="mt-4 block rounded-xl bg-green-500 py-3 text-center font-bold text-black">Order on WhatsApp</a>
                  ) : (
                    <p className="mt-4 rounded-xl bg-white/10 py-3 text-center">Ordering opens soon</p>
                  )}
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>
    </MotionConfig>
  );
}
