export const footerEmeraldCss = `
/* Approved emerald footer — inline on every generated page. */
.footer.footer-emerald {
  --footer-ink:#f0f8f4;--footer-lime:#a9dfbf;--footer-line:#77b7a052;
  color:var(--footer-ink);background:#042c22;overflow:hidden;
}
.footer-emerald .footer-top {
  position:relative;isolation:isolate;
  background:radial-gradient(ellipse at 31% 5%,#074632 0%,transparent 67%),#03291f;
  padding:clamp(28px,3vw,48px) 0 clamp(30px,3.35vw,52px);
  border-bottom:0;
}
.footer-emerald .footer-top::before {display:none;}
.footer-emerald .footer-panel-art {
  position:absolute;z-index:-1;inset:0 auto 0 max(0px,calc((100% - 1504px)/2));
  width:min(100%,1504px);height:100%;max-width:none;pointer-events:none;
}
.footer-emerald .footer-top::after {
  content:"";position:absolute;inset:auto 0 0;height:1px;pointer-events:none;
  background:
    radial-gradient(ellipse at 24% 50%,#baffeb,transparent 11%),
    radial-gradient(ellipse at 52% 50%,#70e5bb,transparent 6%),
    radial-gradient(ellipse at 88% 50%,#68dcb3,transparent 7%),
    linear-gradient(90deg,#138b6d,#53d9aa 25%,#198264 42%,#1b7a60);
  box-shadow:0 0 7px #29d9a25c;
}
.footer-emerald .footer-brand {color:#edf9f3;align-self:center;}
.footer-emerald .footer-brand .brand {width:min(95%,325px);margin-bottom:13px;}
.footer-emerald .footer-brand img {display:block;width:100%;height:auto;}
.footer-emerald .footer-brand p {color:#e1f4e9;font-size:clamp(.75rem,.98vw,.97rem);line-height:1.5;}
.footer-emerald .footer-cta {
  display:inline-flex;align-items:center;justify-content:space-between;gap:clamp(24px,2.4vw,36px);
  min-height:54px;padding:.6em 1.82em;
  color:#f2faf5;background:linear-gradient(180deg,#0b523a,#022a20 88%);
  border:1.5px solid #cdebdc;border-radius:999px;
  box-shadow:0 6px 16px #001c1550,inset 0 1px 0 #c4f4d322;
  font-size:clamp(1.05rem,1.35vw,1.3rem);font-weight:550;
  text-decoration:none!important;transition:background .22s ease,border-color .22s ease,box-shadow .22s ease;
}
.footer-emerald .footer-cta svg {width:24px;height:24px;flex:none;transition:transform .22s ease;}
.footer-emerald .footer-cta:hover {background:linear-gradient(180deg,#187b56,#09503a);border-color:#e0f6e8;box-shadow:0 0 16px #67d4aa32,0 6px 16px #001c1550;}
.footer-emerald .footer-cta:hover svg {transform:translateX(3px);}
.footer-emerald .footer-grid {gap:clamp(20px,2.8vw,42px) clamp(24px,3.6vw,54px);}
.footer-emerald .footer-columns {grid-template-columns:minmax(0,.92fr) minmax(0,1.2fr) minmax(0,1.28fr) minmax(0,.92fr);}
.footer-emerald .footer-column {padding-inline:clamp(9px,1.2vw,20px);}
.footer-emerald .footer-column:first-child {padding-inline-start:0;}
.footer-emerald .footer-column:last-child {padding-inline-end:0;}
.footer-emerald .footer-column + .footer-column {border-inline-start:1px solid var(--footer-line);}
.footer-emerald h2 {color:#f2f8f4;font-size:clamp(.76rem,.96vw,.95rem);font-weight:650;letter-spacing:.15em;}
.footer-emerald h2::after {width:40px;height:3px;border-radius:3px;background:#a6e2bf;box-shadow:0 0 7px #a6e2bf20;}
.footer-emerald .footer-links,.footer-emerald .footer-contacts,.footer-emerald .footer-messengers {font-size:clamp(.85rem,1.08vw,1.08rem);gap:5px;line-height:1.35;}
.footer-emerald .footer-links a,.footer-emerald .footer-contacts a {
  position:relative;min-height:32px;box-sizing:border-box;text-decoration:none!important;
  border:1px solid transparent;border-radius:999px;transition:background .2s ease,border-color .2s ease,color .2s ease,box-shadow .2s ease;
}
.footer-emerald .footer-links a {padding:5px 17px 5px 8px;margin-inline-start:-8px;}
.footer-emerald .footer-links a::after {
  content:"";position:absolute;right:9px;top:50%;width:7px;height:7px;
  border-top:1.5px solid #d5f3df;border-right:1.5px solid #d5f3df;
  transform:translate(-3px,-50%) rotate(45deg);opacity:0;transition:opacity .2s ease,transform .2s ease;
}
.footer-emerald .footer-contacts a {padding:4px 3px;}
.footer-emerald .footer-contacts svg {color:#a7dfbf;flex:0 0 19px;width:19px;height:19px;}
.footer-emerald .footer-links a:is(:hover,:focus-visible),.footer-emerald .footer-contacts a:is(:hover,:focus-visible) {
  color:#fff;background:linear-gradient(180deg,#08734c,#064c32 56%,#0a8153);border-color:#53d8969c;box-shadow:inset 0 1px 5px #85f1b85c,inset 0 -2px 6px #38d88955,0 1px 8px #2fd3922c;text-decoration:none!important;
}
.footer-emerald .footer-links a:is(:hover,:focus-visible)::after {opacity:1;transform:translate(0,-50%) rotate(45deg);}
.footer-emerald .footer-messengers {gap:9px;}
.footer-emerald .footer-messengers li {margin:0;min-height:0;display:block;}
.footer-emerald .footer-messenger-pill {
  --messenger-color:#4bc4e7;--messenger-bg:#0d3949;
  display:flex;align-items:center;justify-content:center;gap:8px;
  width:100%;min-height:36px;padding:6px 8px;box-sizing:border-box;
  color:#f1f6f7;border:1px solid var(--messenger-color);border-radius:999px;
  background:linear-gradient(150deg,var(--messenger-bg),#032b26 120%);box-shadow:inset 0 0 8px color-mix(in srgb,var(--messenger-color) 12%,transparent);
  font-size:clamp(.8rem,1vw,.99rem);font-weight:500;line-height:1.2;text-decoration:none!important;
  transition:background .22s ease,box-shadow .22s ease,transform .22s ease;
}
.footer-emerald .messenger-whatsapp {--messenger-color:#74d59a;--messenger-bg:#06452e;}
.footer-emerald .messenger-max {--messenger-color:#a194f4;--messenger-bg:#1e2755;}
.footer-emerald .footer-messenger-pill svg {color:var(--messenger-color);width:20px;height:20px;flex:0 0 20px;}
.footer-emerald a.footer-messenger-pill:hover {box-shadow:0 0 14px color-mix(in srgb,var(--messenger-color) 35%,transparent);transform:translateY(-1px);}
.footer-emerald .footer-messenger-pill[aria-disabled="true"] {cursor:default;}
.footer-emerald .legal {border-top:0;}
.footer-emerald .legal a,.footer-emerald .legal button {text-decoration:none!important;border-radius:5px;}
.footer-emerald .legal a:hover,.footer-emerald .legal button:hover {color:#d5f4e1;background:#ffffff0b;}
.footer-emerald :is(a,button):focus-visible {outline:2px solid #c0efd6;outline-offset:3px;}
@media (min-width:951px){
  .footer-emerald .footer-brand {align-self:start;}
}
@media (max-width:1120px) and (min-width:951px){
  .footer-emerald .footer-grid {grid-template-columns:minmax(0,.85fr) minmax(0,2.6fr);gap:24px;}
  .footer-emerald .footer-panel-art {width:86%;}
  .footer-emerald .footer-column {padding-inline:8px;}
  .footer-emerald .footer-links,.footer-emerald .footer-contacts {font-size:.83rem;}
  .footer-emerald .footer-contacts svg {width:16px;height:16px;flex-basis:16px;}
  .footer-emerald .footer-messenger-pill {font-size:.79rem;gap:5px;padding-inline:5px;}
  .footer-emerald .footer-messenger-pill svg {width:16px;height:16px;flex-basis:16px;}
}
@media(max-width:950px){
  .footer-emerald .footer-top {padding-top:0;}
  .footer-emerald .footer-panel-art {display:none;}
  .footer-emerald .footer-brand::before {
    display:block;clip-path:polygon(0 0,100% 0,88% 100%,0 100%);
    background:
      radial-gradient(ellipse at 17% 5%,#25c49a78,transparent 53%),
      radial-gradient(ellipse at 70% 100%,#1faf8763,transparent 50%),
      linear-gradient(150deg,#064c38,#022e24);
  }
  .footer-emerald .footer-brand .brand {width:min(84%,265px);}
}
@media(max-width:640px){
  .footer-emerald .footer-brand::before {clip-path:polygon(0 0,100% 0,100% 91%,0 100%);}
  .footer-emerald .footer-columns {grid-template-columns:minmax(0,1.15fr) minmax(0,.85fr);gap:22px 14px;}
  .footer-emerald .footer-column {padding:0;}
  .footer-emerald .footer-column + .footer-column {border:0;}
  .footer-emerald .footer-links a,.footer-emerald .footer-contacts a {min-height:38px;border-radius:12px;}
  .footer-emerald .footer-cta {min-height:48px;font-size:1rem;}
  .footer-emerald .footer-contacts svg {margin-top:3px;}
  .footer-emerald .legal {padding-inline-end:52px;}
  .footer-emerald .footer-messenger-pill {min-height:39px;}
}
@media(prefers-reduced-motion:reduce){.footer-emerald *,.footer-emerald *::after{transition:none!important;} .footer-emerald a.footer-messenger-pill:hover,.footer-emerald .footer-cta:hover svg{transform:none;}}
`;
