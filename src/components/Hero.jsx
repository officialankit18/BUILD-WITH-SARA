import React from 'react';
import { templates } from './catalog';
import { price } from './pricing';

export default function Hero({ onExplore }) {
  return (
    <section id="home" className="bg-[#f7f5f0] px-5 pb-12 pt-28 md:py-36">
      <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-2">
        <div>
          <h1 className="max-w-lg text-5xl font-semibold leading-[1.02] tracking-tight text-slate-900 md:text-7xl">A portfolio for the work you do.</h1>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-slate-700">Choose a design and share your projects. Build With Sara will shape them into a personal website you can send to your next client.</p>
          <p className="mt-5 font-semibold">Designs from {price(Math.min(...templates.map(t => t.offerPrice)))}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a className="rounded-xl bg-slate-900 px-5 py-3 font-semibold text-white" href="#templates">See designs &amp; prices</a>
            <a className="rounded-xl border border-slate-400 px-5 py-3 font-semibold" href="https://wa.me/917007495359" target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a>
          </div>
        </div>
        <figure className="rounded-2xl border border-stone-300 bg-white p-3 shadow-lg">
          <img src="/templates/editorial.webp" alt="Editorial portfolio with a cream background and two selected writing projects" width="960" height="650" className="w-full rounded-lg"/>
          <figcaption className="flex items-center justify-between gap-2 px-2 pt-3 text-sm"><span>Editorial Writer</span><button onClick={onExplore} className="py-2 font-bold text-primary">Explore previews →</button></figcaption>
        </figure>
      </div>
    </section>
  );
}
