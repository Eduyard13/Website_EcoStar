export const homeTrustCss = `
.trust-v2 {
  --t-green: #117419;
  --t-ink: #202625;
  position: relative;
  isolation: isolate;
  overflow: hidden;
  color: var(--t-ink);
  background: linear-gradient(135deg, #f1f3f2, #f6f7f6 50%, #edf2ef);
}
.trust-v2::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: -1;
  pointer-events: none;
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1440 620' preserveAspectRatio='xMidYMin slice'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0' y1='0' x2='1' y2='1'%3E%3Cstop stop-color='%23b3dfb9' stop-opacity='.58'/%3E%3Cstop offset='1' stop-color='%23edf5ef' stop-opacity='.08'/%3E%3C/linearGradient%3E%3C/defs%3E%3Cpath d='M1300 0C1160 40 1040 130 940 270L1440 160V0Z' fill='url(%23g)'/%3E%3Cpath d='M1440 22C1260 42 1150 145 1060 250L1440 210Z' fill='url(%23g)' stroke='white' stroke-opacity='.75' stroke-width='2'/%3E%3C/svg%3E") right top / min(100%, 1920px) auto no-repeat;
}
.trust-v2-inner {
  width: min(90.5%, 1730px);
  margin-inline: auto;
  padding-block: clamp(24px, 2.45vw, 46px) clamp(30px, 3.2vw, 62px);
  container-type: inline-size;
}
.trust-v2-kicker {
  display: flex;
  align-items: center;
  gap: 12px;
  margin: 0 0 clamp(10px, 1.1cqw, 20px) 1.7%;
  font-size: clamp(.85rem, 1.5cqw, 1.55rem);
  font-weight: 650;
  line-height: 1.2;
  text-transform: uppercase;
}
.trust-v2-kicker::before {
  content: "";
  width: clamp(32px, 3.4cqw, 60px);
  height: 3px;
  border-radius: 3px;
  background: var(--t-green);
}
.trust-v2 h2 {
  margin: 0 0 clamp(20px, 1.9cqw, 36px) 1.7%;
  color: #303331;
  font-size: clamp(1.75rem, 4.02cqw, 4.15rem);
  line-height: 1.04;
  letter-spacing: -.022em;
}
.trust-v2 h2 > span { display: block; color: var(--t-green); }
.trust-v2-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 5px clamp(13px, 1.35cqw, 24px);
  padding: 0;
  margin: 0;
  list-style: none;
}
.trust-v2-card {
  --card-inset: clamp(14px, 1.55cqw, 28px);
  display: grid;
  grid-row: span 4;
  grid-template-rows: subgrid;
  min-width: 0;
  margin: 0;
  padding-bottom: clamp(14px, 1.75cqw, 27px);
  overflow: hidden;
  border: 1px solid #fff;
  border-radius: clamp(16px, 1.8cqw, 32px);
  background: linear-gradient(#fff, #f8f9f8);
  box-shadow: 0 12px 24px #263e2c15, 0 2px 6px #263e2c06;
}
.trust-v2-photo {
  width: 100%;
  aspect-ratio: 2.04;
  object-fit: cover;
  --trust-fade: linear-gradient(to bottom, #000 87%, transparent);
  -webkit-mask-image: var(--trust-fade);
  mask-image: var(--trust-fade);
}
.trust-v2-card h3 {
  margin: -.25em var(--card-inset) 0;
  color: #171d19;
  font-size: clamp(1.02rem, 2.04cqw, 2.15rem);
  line-height: 1.08;
  letter-spacing: -.047em;
}
.trust-v2-card:first-child h3 { font-size: clamp(1.38rem, 2.6cqw, 2.8rem); }
.trust-v2-number { color: var(--t-green); }
.trust-v2-card p {
  margin: .35em var(--card-inset) .75em;
  font-size: clamp(.87rem, 1.37cqw, 1.48rem);
  line-height: 1.32;
}
.trust-v2-note {
  display: flex;
  justify-self: start;
  align-self: end;
  align-items: center;
  gap: .55em;
  min-width: 0;
  max-width: calc(100% - var(--card-inset) * 2);
  margin-inline: var(--card-inset);
  padding: .65em .8em;
  border-radius: 999px;
  background: #e8f7e9;
  color: #086014;
  font-size: clamp(.77rem, 1.17cqw, 1.24rem);
  font-weight: 700;
  letter-spacing: -.026em;
  line-height: 1.25;
}
.trust-v2-note svg { flex: 0 0 1.35em; width: 1.35em; height: 1.35em; }
@media (max-width: 900px) {
  .trust-v2-inner { width: calc(100% - 40px); }
  .trust-v2-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); row-gap: 9px; }
  .trust-v2-card h3 { font-size: clamp(1.3rem, 3cqw, 1.9rem); }
  .trust-v2-card p { font-size: .96rem; }
  .trust-v2-note { font-size: .85rem; }
}
@media (max-width: 560px) {
  .trust-v2-inner { width: calc(100% - 32px); }
  .trust-v2-kicker, .trust-v2 h2 { margin-inline-start: 0; }
  .trust-v2-grid { grid-template-columns: minmax(0, 1fr); grid-auto-rows: auto; gap: 16px; }
  .trust-v2-card { grid-row: auto; grid-template-rows: auto auto auto auto; gap: 6px; }
}
`;
