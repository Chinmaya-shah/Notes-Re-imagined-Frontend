'use client';

import React, { useLayoutEffect, useRef } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { PageTransition, ListStagger } from '@/animations/pageTransitions';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function LandingPage() {
  const heroRef = useRef(null);

  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      gsap.fromTo('.hero-text', 
        { y: 100, opacity: 0, rotateX: 45 },
        { y: 0, opacity: 1, rotateX: 0, duration: 1.2, stagger: 0.1, ease: 'power4.out', transformOrigin: 'bottom center' }
      );
      gsap.fromTo('.hero-blob',
        { scale: 0.8, opacity: 0 },
        { scale: 1, opacity: 0.3, duration: 2, ease: 'sine.inOut', yoyo: true, repeat: -1 }
      );
      gsap.fromTo('.bento-item',
        { y: 50, opacity: 0, scale: 0.95 },
        { y: 0, opacity: 1, scale: 1, duration: 0.8, stagger: 0.1, ease: 'back.out(1.2)', scrollTrigger: '.bento-grid' }
      );
    }, heroRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={heroRef} className="min-h-screen bg-background text-on-background flex flex-col relative overflow-hidden font-body-md selection:bg-primary-container/20">
      
      {/* Decorative ambient blobs */}
      <div className="hero-blob absolute top-0 right-0 w-[80vw] h-[80vw] max-w-[800px] max-h-[800px] bg-primary-container rounded-full blur-[120px] opacity-20 -translate-y-1/2 translate-x-1/3" />
      <div className="hero-blob absolute bottom-0 left-0 w-[60vw] h-[60vw] max-w-[600px] max-h-[600px] bg-outline-variant rounded-full blur-[100px] opacity-30 translate-y-1/3 -translate-x-1/4" style={{ animationDelay: '-2s' }} />

      {/* Top Navigation */}
      <header className="relative z-20 flex justify-between items-center py-6 px-6 md:px-12 max-w-[1400px] mx-auto w-full">
        <div className="flex items-center gap-4 hero-text">
          <div className="w-12 h-12 rounded-2xl bg-primary-container flex items-center justify-center transform rotate-3 hover:rotate-0 transition-transform">
            <span className="material-symbols-outlined text-on-primary-container" style={{ fontVariationSettings: "'FILL' 1" }}>spa</span>
          </div>
          <span className="text-2xl font-bold font-h3 tracking-tight text-primary-container">Notes Re-Immagined</span>
        </div>
        <nav className="flex items-center gap-6 hero-text">
          <Link href="/login" className="hidden sm:block text-on-surface-variant hover:text-primary-container font-button transition-colors hover:-translate-y-0.5 transform inline-block">
            Log in
          </Link>
          <Link href="/register">
            <Button variant="primary" className="px-8 shadow-lg shadow-primary-container/20">Get Started</Button>
          </Link>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="relative z-10 flex flex-col items-center justify-center min-h-[85vh] px-6 text-center max-w-[1200px] mx-auto w-full gap-8">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary-container/20 bg-surface mb-8 hero-text shadow-sm">
          <span className="w-2 h-2 rounded-full bg-primary-container animate-pulse"></span>
          <span className="font-label-sm text-primary-container uppercase tracking-widest">Now in Public Beta</span>
        </div>
        
        <h1 className="font-h1 text-[64px] md:text-[100px] lg:text-[120px] leading-[0.95] mb-6 tracking-tighter text-primary-container hero-text" style={{ perspective: '1000px' }}>
          Your mind,<br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-container to-outline">beautifully organized.</span>
        </h1>
        
        <p className="font-body-lg text-[20px] md:text-[24px] text-on-surface-variant max-w-[700px] mx-auto mb-12 leading-relaxed hero-text">
          Experience the ultimate comfortable workspace. Notes Re-Immagined provides a clean, modern environment for daily organization to reduce cognitive load and keep you in deep focus.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 hero-text w-full sm:w-auto">
          <Link href="/register" className="w-full sm:w-auto">
            <Button size="lg" variant="primary" className="w-full sm:w-auto text-xl px-12 py-5 shadow-xl shadow-primary-container/20 rounded-2xl">
              Start Writing for Free
            </Button>
          </Link>
          <Link href="/login" className="w-full sm:w-auto">
            <Button size="lg" variant="secondary" className="w-full sm:w-auto text-xl px-12 py-5 shadow-md border border-outline-variant/30 rounded-2xl bg-surface">
              View Live Demo
            </Button>
          </Link>
        </div>
      </section>

      {/* Bento Grid Features */}
      <section className="py-32 px-6 max-w-[1400px] mx-auto w-full relative z-10 bento-grid">
        <div className="text-center mb-20 hero-text">
          <h2 className="font-h2 text-[48px] md:text-[64px] tracking-tight text-primary-container">Everything you need.</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 auto-rows-[300px]">
          
          {/* Large Feature 1 */}
          <div className="bento-item md:col-span-2 lg:col-span-2 row-span-2 rounded-[32px] bg-surface border border-outline-variant/20 p-10 flex flex-col justify-between shadow-[0_20px_50px_rgb(94,64,116,0.06)] hover:shadow-[0_30px_60px_rgb(94,64,116,0.12)] transition-shadow duration-500 overflow-hidden relative group">
            <div className="absolute inset-0 bg-gradient-to-br from-primary-container/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="relative z-10">
              <div className="w-16 h-16 rounded-2xl bg-primary-container flex items-center justify-center mb-8 shadow-lg shadow-primary-container/20">
                <span className="material-symbols-outlined text-on-primary-container text-3xl">center_focus_strong</span>
              </div>
              <h3 className="font-h3 text-4xl text-primary-container mb-4 tracking-tight">Deep Focus Mode</h3>
              <p className="font-body-lg text-on-surface-variant">The sidebar tucks away, the UI fades, and you are left with just your words. Perfect for distraction-free drafting.</p>
            </div>
            {/* Deep Focus Image */}
            <div className="relative z-10 mt-12 w-full h-48 rounded-t-2xl overflow-hidden border-t border-x border-outline-variant/30 transform group-hover:translate-y-[-10px] transition-transform duration-500 shadow-inner">
               <img src="/deep_focus.png" alt="Deep Focus Workspace" className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity duration-500" />
            </div>
          </div>

          {/* Medium Feature 1 */}
          <div className="bento-item md:col-span-1 lg:col-span-2 rounded-[32px] bg-primary-container p-10 flex flex-col justify-between shadow-xl shadow-primary-container/20 hover:scale-[1.02] transition-transform duration-500 group relative overflow-hidden">
             <div className="absolute inset-0 z-0">
               <img src="/cloud_sync.png" alt="Cloud Sync Devices" className="w-full h-full object-cover opacity-30 group-hover:opacity-40 transition-opacity duration-700 mix-blend-overlay" />
               <div className="absolute inset-0 bg-gradient-to-r from-primary-container to-primary-container/60" />
             </div>
             <div className="relative z-10 mt-auto">
                <h3 className="font-h3 text-3xl text-on-primary-container mb-4">Instant Cloud Sync</h3>
                <p className="font-body-md text-on-primary-container/80">Start writing on your laptop, continue on your phone. Changes sync instantly across all devices.</p>
             </div>
          </div>

          {/* Medium Feature 2 */}
          <div className="bento-item md:col-span-1 lg:col-span-1 rounded-[32px] bg-surface border border-outline-variant/20 p-8 flex flex-col justify-between shadow-[0_20px_50px_rgb(94,64,116,0.06)] group">
             <div className="w-14 h-14 rounded-full bg-primary-container/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
              <span className="material-symbols-outlined text-primary-container text-2xl">markdown</span>
            </div>
            <div>
              <h3 className="font-h3 text-2xl text-primary-container mb-3">Rich Markdown</h3>
              <p className="font-body-md text-on-surface-variant">Format as fast as you can type with full markdown support.</p>
            </div>
          </div>

          {/* Medium Feature 3 */}
          <div className="bento-item md:col-span-1 lg:col-span-1 rounded-[32px] bg-surface border border-outline-variant/20 p-8 flex flex-col justify-between shadow-[0_20px_50px_rgb(94,64,116,0.06)] group">
             <div className="w-14 h-14 rounded-full bg-primary-container/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
              <span className="material-symbols-outlined text-primary-container text-2xl">account_tree</span>
            </div>
            <div>
              <h3 className="font-h3 text-2xl text-primary-container mb-3">Smart Organize</h3>
              <p className="font-body-md text-on-surface-variant">Tagging and bi-directional linking.</p>
            </div>
          </div>

        </div>
      </section>

      {/* Use Cases with Generated Images */}
      <section className="py-32 px-6 max-w-[1400px] mx-auto w-full relative z-10">
        <h2 className="font-h2 text-[48px] md:text-[64px] text-center mb-20 text-primary-container tracking-tight hero-text">Built for the way you think.</h2>
        <div className="flex flex-col gap-24">
          
          <div className="flex flex-col lg:flex-row items-center gap-16 bento-item">
            <div className="flex-1 lg:pl-12 order-2 lg:order-1">
              <div className="w-16 h-16 rounded-2xl bg-surface border border-outline-variant/20 flex items-center justify-center mb-8 shadow-sm">
                <span className="material-symbols-outlined text-3xl text-primary-container">school</span>
              </div>
              <h3 className="font-h3 text-4xl md:text-5xl mb-6 text-primary-container tracking-tight">For Students & Researchers</h3>
              <p className="font-body-lg text-xl text-on-surface-variant mb-8 leading-relaxed">
                Compile lectures, link research papers, and organize study notes into a connected web of knowledge. The comfortable UI reduces eye strain during long, late-night study sessions.
              </p>
              <ul className="flex flex-col gap-4 font-body-md text-lg text-on-background">
                <li className="flex items-center gap-4"><span className="material-symbols-outlined text-primary-container text-2xl">check_circle</span> Bi-directional linking for complex topics</li>
                <li className="flex items-center gap-4"><span className="material-symbols-outlined text-primary-container text-2xl">check_circle</span> Embedded PDFs and media</li>
                <li className="flex items-center gap-4"><span className="material-symbols-outlined text-primary-container text-2xl">check_circle</span> Powerful search</li>
              </ul>
            </div>
            <div className="flex-1 w-full order-1 lg:order-2">
              <div className="relative w-full aspect-[4/3] rounded-[40px] p-4 bg-surface border border-outline-variant/30 shadow-[0_30px_60px_rgb(94,64,116,0.12)] overflow-hidden group">
                 <div className="absolute inset-0 bg-gradient-to-t from-primary-container/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 z-10 pointer-events-none" />
                 <img src="/student_notes.png" alt="Student Notes Dashboard" className="w-full h-full rounded-[24px] object-cover group-hover:scale-105 transition-transform duration-1000 ease-out" />
              </div>
            </div>
          </div>

          <div className="flex flex-col lg:flex-row-reverse items-center gap-16 bento-item">
            <div className="flex-1 lg:pr-12 order-2 lg:order-1">
              <div className="w-16 h-16 rounded-2xl bg-surface border border-outline-variant/20 flex items-center justify-center mb-8 shadow-sm">
                <span className="material-symbols-outlined text-3xl text-primary-container">work</span>
              </div>
              <h3 className="font-h3 text-4xl md:text-5xl mb-6 text-primary-container tracking-tight">For Professionals & Teams</h3>
              <p className="font-body-lg text-xl text-on-surface-variant mb-8 leading-relaxed">
                Keep track of meeting minutes, daily to-dos, and project specs in one place. The integrated task manager means action items never fall through the cracks.
              </p>
              <ul className="flex flex-col gap-4 font-body-md text-lg text-on-background">
                <li className="flex items-center gap-4"><span className="material-symbols-outlined text-primary-container text-2xl">check_circle</span> Actionable task extraction</li>
                <li className="flex items-center gap-4"><span className="material-symbols-outlined text-primary-container text-2xl">check_circle</span> Daily automated logs</li>
                <li className="flex items-center gap-4"><span className="material-symbols-outlined text-primary-container text-2xl">check_circle</span> Clean, presentation-ready exports</li>
              </ul>
            </div>
            <div className="flex-1 w-full order-1 lg:order-2">
              <div className="relative w-full aspect-[4/3] rounded-[40px] p-4 bg-surface border border-outline-variant/30 shadow-[0_30px_60px_rgb(94,64,116,0.12)] overflow-hidden group">
                 <div className="absolute inset-0 bg-gradient-to-t from-primary-container/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 z-10 pointer-events-none" />
                 <img src="/professional_notes.png" alt="Professional Dashboard" className="w-full h-full rounded-[24px] object-cover group-hover:scale-105 transition-transform duration-1000 ease-out" />
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* CTA Section */}
      <section className="py-40 px-6 max-w-[800px] mx-auto text-center relative z-10">
        <PageTransition>
          <div className="w-32 h-32 mx-auto rounded-[32px] bg-surface border border-outline-variant/20 shadow-[0_20px_50px_rgb(94,64,116,0.08)] flex items-center justify-center mb-12 transform rotate-12 hover:rotate-0 transition-transform duration-500">
            <span className="material-symbols-outlined text-6xl text-primary-container" style={{ fontVariationSettings: "'FILL' 1" }}>spa</span>
          </div>
          <h2 className="font-h1 text-[56px] md:text-[80px] leading-tight mb-8 text-primary-container tracking-tighter">Ready to reclaim your focus?</h2>
          <p className="font-body-lg text-[24px] text-on-surface-variant mb-12 leading-relaxed">
            Join thousands of users who have made Notes Re-Immagined their daily digital sanctuary.
          </p>
          <Link href="/register">
            <Button size="lg" variant="primary" className="text-2xl px-16 py-8 rounded-[24px] shadow-2xl shadow-primary-container/30 hover:-translate-y-2 transition-transform duration-300">
              Create Your Free Workspace
            </Button>
          </Link>
          <p className="mt-8 font-label-sm text-outline uppercase tracking-widest">No credit card required</p>
        </PageTransition>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-outline-variant/30 text-center relative z-10">
        <p className="font-body-md text-on-surface-variant">© 2026 Notes Re-Immagined. Built for Deep Cream Premium.</p>
      </footer>
    </div>
  );
}
