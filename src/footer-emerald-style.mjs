export const footerEmeraldCss = `
.footer.footer-emerald {
  --footer-ink: #f0f8f2;
  --footer-line: #329c747d;
  color: var(--footer-ink);
  background: #03291e;
  overflow: hidden;
}
.footer-emerald .footer-top {
  position: relative;
  isolation: isolate;
  background: radial-gradient(ellipse at 38% 3%, #054831 0%, transparent 67%), #01291c;
  padding: clamp(32px, 3.05vw, 72px) 0 clamp(36px, 3.62vw, 86px);
  border-bottom: 0;
}
.footer-emerald .footer-top::before { display: none; }
.footer-emerald .footer-panel-art {
  position: absolute;
  z-index: -1;
  inset: 0;
  width: 100%;
  height: 100%;
  max-width: none;
  pointer-events: none;
}
.footer-emerald .footer-top::after {
  content: "";
  position: absolute;
  inset: auto 0 0;
  height: 1px;
  pointer-events: none;
  background:
    radial-gradient(ellipse at 23.8% 50%, #dbfff2, transparent 8%),
    radial-gradient(ellipse at 52% 50%, #93f4d0, transparent 8%),
    radial-gradient(ellipse at 87% 50%, #70ddb7, transparent 7%),
    linear-gradient(90deg, #19936c, #45cda2 25%, #15866b 44%, #479580);
  box-shadow: 0 0 6px #49d8a391;
}
.footer-emerald .footer-brand { color: #eef9f4; }
.footer-emerald .footer-brand .brand { width: min(96%, 325px); margin-bottom: 13px; }
.footer-emerald .footer-brand p { color: #f0faf4; font-size: clamp(.78rem, 1.01vw, 1.32rem); line-height: 1.4; }
.footer-emerald .footer-cta {
  display: inline-flex;
  align-items: center;
  justify-content: space-between;
  gap: clamp(22px, 2vw, 48px);
  min-height: clamp(47px, 4.2vw, 88px);
  padding: .5em 1.53em;
  color: #fff;
  background: linear-gradient(175deg, #0b5940, #03432f 48%, #02291d);
  border: 1.5px solid #d5e8d0;
  border-radius: 999px;
  box-shadow: inset 0 1px 5px #a5e3b426, 0 5px 16px #001c1559;
  font-size: clamp(1.02rem, 1.48vw, 2rem);
  font-weight: 500;
  text-decoration: none;
  transition: background .2s ease, box-shadow .2s ease;
}
.footer-emerald .footer-cta svg { width: 1.28em; height: 1.28em; flex: none; }
.footer-emerald .footer-cta:hover {
  background: linear-gradient(175deg, #146c4c, #064531 54%, #02291d);
  box-shadow: inset 0 1px 6px #a5e3b438, 0 5px 16px #001c1559;
}
.footer-emerald .footer-column + .footer-column { border-inline-start: 1px solid var(--footer-line); }
.footer-emerald h2 {
  color: #f3fbf4;
  font-size: clamp(.77rem, 1.18vw, 1.56rem);
  font-weight: 670;
  letter-spacing: .13em;
  margin-bottom: clamp(8px, .75vw, 16px);
}
.footer-emerald h2::after {
  width: clamp(30px, 3.05vw, 64px);
  height: 3px;
  margin-top: clamp(8px, .62vw, 13px);
  border-radius: 3px;
  background: #a1e2aa;
}
.footer-emerald .footer-links,
.footer-emerald .footer-contacts,
.footer-emerald .footer-messengers {
  font-size: clamp(.88rem, 1.24vw, 1.6rem);
  line-height: 1.26;
  gap: 0;
}
.footer-emerald .footer-links a,
.footer-emerald .footer-contacts a {
  position: relative;
  min-height: clamp(32px, 2.43vw, 51px);
  border: 1px solid transparent;
  border-radius: 999px;
  text-decoration: none;
  transition: background .16s ease, border-color .16s ease, box-shadow .16s ease;
}
.footer-emerald .footer-links a {
  --nav-inset: clamp(9px, 1.68vw, 34px);
  margin-inline-start: calc(-1 * var(--nav-inset));
  padding: 5px clamp(19px, 1.9vw, 38px) 5px var(--nav-inset);
}
.footer-emerald .footer-links a::after {
  content: "";
  position: absolute;
  right: clamp(9px, 1.05vw, 22px);
  top: 50%;
  width: .43em;
  height: .43em;
  border-top: 2px solid #c0f1b6;
  border-right: 2px solid #c0f1b6;
  transform: translateY(-50%) rotate(45deg);
  opacity: 0;
  transition: opacity .16s ease;
}
.footer-emerald .footer-contacts a { padding: 4px 2px; gap: clamp(7px, 1vw, 24px); }
.footer-emerald .footer-contacts svg {
  color: #b6e497;
  width: clamp(17px, 1.55vw, 32px);
  height: clamp(17px, 1.55vw, 32px);
  flex-basis: clamp(17px, 1.55vw, 32px);
}
.footer-emerald .footer-links a:is(:hover, :focus-visible),
.footer-emerald .footer-contacts a:is(:hover, :focus-visible) {
  color: #fff;
  background: linear-gradient(180deg, #138655, #08643e 35%, #045337 66%, #108753);
  border-color: #52d29178;
  box-shadow: inset 0 1px 5px #7fefb055, inset 0 -2px 6px #46e8a055, 0 1px 9px #0f9f6455;
  text-decoration: none;
}
.footer-emerald .footer-links a:is(:hover, :focus-visible)::after { opacity: 1; }
.footer-emerald .footer-messengers { gap: clamp(7px, .64vw, 14px); }
.footer-emerald .footer-messengers li { display: block; min-height: 0; }
.footer-emerald .footer-messenger-pill {
  --messenger-color: #56cada;
  --messenger-icon: #54c9e8;
  --messenger-bg: #064154;
  display: grid;
  grid-template-columns: auto 1fr;
  align-items: center;
  gap: clamp(7px, .7vw, 16px);
  width: min(100%, clamp(120px, 11.35vw, 233px));
  min-height: clamp(33px, 2.48vw, 52px);
  padding: 4px clamp(8px, 1.4vw, 30px);
  color: #f1f8f8;
  border: 1px solid var(--messenger-color);
  border-radius: 999px;
  background: linear-gradient(155deg, var(--messenger-bg), #042a22);
  box-shadow: inset 0 0 9px color-mix(in srgb, var(--messenger-color) 25%, transparent);
  font-size: clamp(.8rem, 1.1vw, 1.45rem);
  font-weight: 500;
  line-height: 1.2;
  text-decoration: none;
}
.footer-emerald .messenger-whatsapp {
  --messenger-color: #5bd38a;
  --messenger-icon: #e4f7ed;
  --messenger-bg: #065735;
}
.footer-emerald .messenger-max {
  --messenger-color: #a39af4;
  --messenger-icon: #d6cbfb;
  --messenger-bg: #242d64;
}
.footer-emerald .footer-messenger-pill svg {
  color: var(--messenger-icon);
  width: clamp(18px, 1.65vw, 35px);
  height: clamp(18px, 1.65vw, 35px);
}
.footer-emerald a.footer-messenger-pill:hover {
  text-decoration: none;
  box-shadow: 0 0 12px color-mix(in srgb, var(--messenger-color) 32%, transparent);
}
.footer-emerald .footer-messenger-pill[aria-disabled="true"] { cursor: default; }
.footer-emerald .legal { border-top: 0; }
.footer-emerald .legal a:hover, .footer-emerald .legal button:hover { color: #d5f4e1; background: #ffffff0b; text-decoration: none; }
.footer-emerald :is(a, button):focus-visible { outline: 2px solid #c0efd6; outline-offset: 3px; }

@media (min-width: 951px) {
  .footer-emerald .footer-grid {
    width: 100%;
    padding-inline: 3% 2.2%;
    grid-template-columns: 30.25% minmax(0, 1fr);
    gap: clamp(20px, 2.1vw, 45px) 0;
  }
  .footer-emerald .footer-brand { margin-block-start: -.78vw; }
  .footer-emerald .footer-brand .brand { width: min(96%, 22.7vw); }
  .footer-emerald .footer-cta { min-width: 21.6vw; }
  .footer-emerald .footer-columns { grid-template-columns: 19.8% 28.4% 28.6% minmax(0, 1fr); }
  .footer-emerald .footer-column { padding-inline: 2.38vw clamp(13px, 1.32vw, 28px); }
  .footer-emerald .footer-column:first-child { padding-inline-start: 0; }
  .footer-emerald .footer-column:nth-child(2) { padding-inline-end: 0; }
  .footer-emerald .footer-column:nth-child(2) .footer-links a { padding-inline-end: 24px; }
  .footer-emerald .footer-column:last-child { padding-inline-end: 0; }
}
@media (min-width: 951px) and (max-width: 1120px) {
  .footer-emerald .footer-column { padding-inline-start: 1.6vw; }
  .footer-emerald .footer-links a { --nav-inset: 10px; }
  .footer-emerald .footer-messenger-pill { padding-inline: 8px; }
}
@media (max-width: 950px) {
  .footer-emerald .footer-top { padding-top: 0; }
  .footer-emerald .footer-panel-art { display: none; }
  .footer-emerald .footer-messenger-pill { padding-inline: 8px; }
  .footer-emerald .footer-brand::before {
    display: block;
    clip-path: polygon(0 0, 100% 0, 88% 100%, 0 100%);
    background:
      radial-gradient(ellipse at 17% 5%, #20d49780, transparent 50%),
      radial-gradient(ellipse at 76% 100%, #16bd876a, transparent 48%),
      linear-gradient(150deg, #075842, #022a20);
  }
  .footer-emerald .footer-brand .brand { width: min(84%, 265px); }
  .footer-emerald .footer-column { padding-inline: 10px; }
  .footer-emerald .footer-column:first-child { padding-inline-start: 0; }
  .footer-emerald .footer-column:last-child { padding-inline-end: 0; }
}
@media (max-width: 640px) {
  .footer-emerald .footer-brand::before { clip-path: polygon(0 0, 100% 0, 100% 91%, 0 100%); }
  .footer-emerald .footer-column { padding: 0; }
  .footer-emerald .footer-column + .footer-column { border: 0; }
  .footer-emerald .footer-links a, .footer-emerald .footer-contacts a { min-height: 38px; border-radius: 12px; }
  .footer-emerald .footer-messenger-pill { min-height: 36px; }
  .footer-emerald .legal { padding-inline-end: 52px; }
}
@media (prefers-reduced-motion: reduce) {
  .footer-emerald .footer-cta,
  .footer-emerald .footer-links a,
  .footer-emerald .footer-links a::after,
  .footer-emerald .footer-contacts a { transition: none; }
}
`;
