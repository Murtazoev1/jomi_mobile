import { useEffect, useState } from 'react';
import { type Theme } from '../data/theme';

interface SplashScreenProps { onDone: () => void; theme: Theme; }

export function SplashScreen({ onDone, theme }: SplashScreenProps) {
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setFadeOut(true), 3800);
    const t2 = setTimeout(() => onDone(), 4300);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [onDone]);

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 9999,
      background: '#ffffff', // всегда белый фон
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      opacity: fadeOut ? 0 : 1,
      transition: 'opacity 0.5s ease',
    }}>
      <style>{`
        @keyframes fly-top    { 0%{transform:translateY(-700px);opacity:0} 100%{transform:translateY(0);opacity:1} }
        @keyframes fly-left   { 0%{transform:translateX(-700px);opacity:0} 100%{transform:translateX(0);opacity:1} }
        @keyframes fly-right  { 0%{transform:translateX(700px);opacity:0}  100%{transform:translateX(0);opacity:1} }
        @keyframes fly-bottom { 0%{transform:translateY(700px);opacity:0}  100%{transform:translateY(0);opacity:1} }
        @keyframes spin-logo  { 0%{transform:rotate(0deg)} 100%{transform:rotate(360deg)} }
        @keyframes rise-up    { 0%{transform:translateY(0)} 100%{transform:translateY(-18px)} }
        @keyframes text-in    { 0%{opacity:0;transform:translateY(20px)} 100%{opacity:1;transform:translateY(0)} }

        .sp-top    { animation: fly-top    0.65s cubic-bezier(.2,.8,.3,1.2) 0.3s both; }
        .sp-left   { animation: fly-left   0.65s cubic-bezier(.2,.8,.3,1.2) 0.4s both; }
        .sp-bottom { animation: fly-bottom 0.65s cubic-bezier(.2,.8,.3,1.2) 0.5s both; }
        .sp-right  { animation: fly-right  0.65s cubic-bezier(.2,.8,.3,1.2) 0.4s both; }
        .sp-spin {
          transform-box: view-box;
          transform-origin: 540px 489px;
          animation: spin-logo 1s cubic-bezier(.4,0,.2,1) 1.3s both;
        }
        .sp-rise   { animation: rise-up 0.5s cubic-bezier(.34,1.3,.64,1) 2.4s both; }
        .sp-text   { animation: text-in 0.6s cubic-bezier(.2,.8,.3,1.1) 2.9s both; opacity: 0; }
      `}</style>

      {/* SVG Logo with circles flying in from 4 sides */}
      <svg style={{ width: 220, height: 'auto', overflow: 'visible' }}
           viewBox="207 169 665 640" xmlns="http://www.w3.org/2000/svg">
        <g className="sp-rise">
          <g className="sp-spin">
            <circle className="sp-top"    cx="529" cy="341" r="171" fill={theme.c1} opacity="0.9"/>
            <circle className="sp-left"   cx="377" cy="496" r="170" fill={theme.c2} opacity="0.9"/>
            <circle className="sp-bottom" cx="527" cy="637" r="171" fill={theme.c3} opacity="0.9"/>
            <circle className="sp-right"  cx="700" cy="497" r="171" fill={theme.c4} opacity="0.9"/>
          </g>
        </g>
      </svg>

      {/* JOMI text */}
      <div className="sp-text" style={{
        fontFamily: 'Scripter, cursive',
        fontSize: 72,
        lineHeight: 1,
        color: '#111111', // всегда чёрный на белом фоне
        letterSpacing: 4,
        marginTop: 8,
      }}>
        JOMI
      </div>
      <div className="sp-text" style={{
        fontSize: 11, letterSpacing: 3,
        color: '#888888',
        textTransform: 'uppercase',
        marginTop: 6,
        animationDelay: '3.1s',
      }}>
        Journal of My Intelligence
      </div>
    </div>
  );
}
