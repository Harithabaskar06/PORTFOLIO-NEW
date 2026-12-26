import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Outlet, ScrollRestoration, useLocation, useNavigate } from 'react-router';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { AppContext, reducedMotion } from '../app.js';
import AbilityCard from './AbilityCard.jsx';
import BackToTop from './BackToTop.jsx';
import Cord from './Cord.jsx';
import Dialog from './Dialog.jsx';
import Footer from './Footer.jsx';
import Header from './Header.jsx';
import HireForm from './HireForm.jsx';
import Loader from './Loader.jsx';

gsap.registerPlugin(ScrollTrigger);

export default function Layout() {
  const [mode, setMode] = useState(() => document.documentElement.dataset.mode);
  const [overlay, setOverlay] = useState(null); // null, 'hire' or 'card'
  const lenis = useRef(null);
  const veil = useRef(null);
  const { pathname } = useLocation();
  const navigate = useNavigate();

  const toggleMode = useCallback(() => setMode((m) => (m === 'dark' ? 'light' : 'dark')), []);
  const close = useCallback(() => setOverlay(null), []);

  useEffect(() => {
    document.documentElement.dataset.mode = mode;
    try {
      localStorage.setItem('mode', mode);
    } catch {
      // Storage can be unavailable in private browsing.
    }
  }, [mode]);

  useEffect(() => {
    if (reducedMotion()) return;
    const instance = new Lenis();
    const tick = (time) => instance.raf(time * 1000);
    instance.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    lenis.current = instance;
    return () => {
      gsap.ticker.remove(tick);
      instance.destroy();
      lenis.current = null;
    };
  }, []);

  // After a page change, lift the veil that a door may have dropped.
  useEffect(() => {
    setOverlay(null);
    lenis.current?.resize();
    ScrollTrigger.refresh();
    const tween = gsap.to(veil.current, { autoAlpha: 0, duration: 0.6, ease: 'power2.out' });
    return () => tween.kill();
  }, [pathname]);

  const app = useMemo(
    () => ({
      mode,
      toggleMode,
      navigate,
      veil,
      lenis,
      openHire: () => setOverlay('hire'),
      openCard: () => setOverlay('card'),
      scrollTo(target) {
        const el = target === 0 ? 0 : document.querySelector(target);
        if (lenis.current) lenis.current.scrollTo(el);
        else if (el === 0) scrollTo(0, 0);
        else el?.scrollIntoView();
      },
    }),
    [mode, toggleMode, navigate],
  );

  return (
    <AppContext value={app}>
      <a className="skip" href="#main">Skip to content</a>
      <Loader />
      <Cord />
      <Header />
      <main id="main" tabIndex={-1}>
        <Outlet />
      </main>
      <Footer />
      <BackToTop />
      <div className="veil" ref={veil} aria-hidden="true" />
      {overlay === 'hire' && (
        <Dialog className="hire-dialog" label="Hire me" onClose={close}>
          <HireForm onClose={close} />
        </Dialog>
      )}
      {overlay === 'card' && <AbilityCard onClose={close} />}
      {/* Every direct page load shares the key "default", so use the path there. */}
      <ScrollRestoration getKey={(l) => (l.key === 'default' ? l.pathname : l.key)} />
    </AppContext>
  );
}
