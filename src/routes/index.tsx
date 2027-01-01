import { createFileRoute } from '@tanstack/react-router';
import { MoveUpRight } from 'lucide-react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { useRef } from 'react';
import asset from '../assets/studio-shirt.asset.json';
import { pageHead } from '../lib/seo';
import { Shop } from '../components/shop';

export const Route = createFileRoute('/')({
  component: Home,
  head: () => pageHead('Your idea. Wear it.', 'Custom T-shirt printing for India. Pick a design or put your own on a tee.'),
});

function Home() {
  return (
    <main>
      <Shop />
      <Craft />
      <Layers />
    </main>
  );
}

function Craft() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1, 1.55, 1.85]);
  const x = useTransform(scrollYProgress, [0, 0.5, 1], [0, -55, 45]);
  const y = useTransform(scrollYProgress, [0, 1], [0, 110]);
  return (
    <section ref={ref} id="craft" className="craft-scroll">
      <div className="craft-pin">
        <div className="craft-copy">
          <span className="eyebrow">IT’S IN THE DETAILS</span>
          <h2>FEEL THE<br />DIFFERENCE.</h2>
          <span className="subtle-label"><MoveUpRight size={14} /> SCROLL TO EXPLORE</span>
        </div>
        <div className="craft-image">
          <motion.img src={asset.url} alt="Close view of the shirt fabric and print" loading="lazy" style={reduce ? {} : { scale, x, y }} />
        </div>
      </div>
    </section>
  );
}

function Layers() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const spread = useTransform(scrollYProgress, [0, 0.25, 0.5, 0.7, 1], [0, 0, 1, 0, 0]);
  const y1 = useTransform(spread, (v) => -110 * v);
  const y2 = useTransform(spread, (v) => -35 * v);
  const y3 = useTransform(spread, (v) => 45 * v);
  const y4 = useTransform(spread, (v) => 120 * v);
  const layers = [
    { label: '01 — COTTON FABRIC', y: y1, cls: 'cotton' },
    { label: '02 — PRINT BASE', y: y2, cls: 'base' },
    { label: '03 — YOUR DESIGN', y: y3, cls: 'design' },
    { label: '04 — INK FINISH', y: y4, cls: 'finish' },
  ];
  return (
    <section ref={ref} className="layers-section">
      <div className="layers-stage">
        <div className="layer-base"><img src={asset.url} alt="The layers of a printed T-shirt" loading="lazy" /></div>
        {layers.map((layer) => (
          <motion.div className={`print-layer ${layer.cls}`} key={layer.label} style={reduce ? {} : { y: layer.y }}>
            <div className="layer-sheet">{layer.cls === 'design' && <span>✳</span>}</div>
            <span className="layer-label">{layer.label}</span>
          </motion.div>
        ))}
      </div>
      <div className="layers-copy">
        <span className="eyebrow">BUILT LAYER BY LAYER</span>
        <h2>MORE THAN<br />MEETS THE <em>TEE.</em></h2>
      </div>
    </section>
  );
}
