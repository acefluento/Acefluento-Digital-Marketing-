<template>
  <section class="city-hero" aria-labelledby="hero-title">
    <div class="hero-copy">
      <p class="hero-location">Web design &amp; lead generation in Cleveland, Ohio</p>
      <h1 id="hero-title">Turn website visits<br />into <em>booked calls.</em></h1>
      <p class="hero-summary">
        We build websites and automate follow-up for assisted living communities,
        churches, and local service businesses so every inquiry has a next step.
      </p>
      <div class="hero-actions">
        <a href="#contact" class="btn-primary">
          Book a free strategy call
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M4 12h16m-7-7 7 7-7 7" />
          </svg>
        </a>
        <a href="#work" class="work-link">See our work <span aria-hidden="true">↓</span></a>
      </div>
    </div>
    <img class="skyline" src="/cleveland.svg" alt="" width="1600" height="360" />
  </section>
</template>

<style scoped>
.city-hero {
  overflow: hidden;
  text-align: center;
  background: radial-gradient(ellipse at 50% 108%, #444590, transparent 68%), #0f172a;
}
.hero-copy {
  position: relative;
  z-index: 1;
  padding: clamp(8rem, 16vh, 11rem) 1rem 0;
}
.hero-location {
  font-weight: 600;
  font-size: clamp(.72rem, 1.2vw, .88rem);
  color: #c5d7ff;
  letter-spacing: .035em;
}
.hero-location::before {
  content: '';
  display: inline-block;
  width: .48rem;
  height: .48rem;
  margin-right: .65rem;
  border-radius: 50%;
  background: #ff7169;
  box-shadow: 0 0 14px #ff5864;
  vertical-align: .1em;
}
h1 {
  margin: 1.5rem auto;
  font-size: clamp(1.85rem, 9.6vw, 6.4rem);
  font-weight: 800;
  line-height: 1.02;
  letter-spacing: -.065em;
}
em {
  color: #ff847d;
  font-style: normal;
}
.hero-summary {
  max-width: 39rem;
  margin: auto;
  color: #d0d9ec;
  font-size: clamp(1rem, 1.55vw, 1.2rem);
  line-height: 1.65;
  text-wrap: pretty;
}
.hero-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: .5rem 2rem;
  margin-top: 2rem;
}
.hero-actions a {
  display: inline-flex;
  align-items: center;
  gap: .75rem;
  min-height: 48px;
  font-weight: 600;
}
.hero-actions .btn-primary {
  padding: 1.05rem 1.55rem;
  background: #d2253e;
  box-shadow: inset 0 1px #ffffff40, 0 8px 30px #d7263d36;
}
.hero-actions .btn-primary:hover { background: #b91c2e; }
.work-link:hover { text-decoration: underline; }
.hero-actions a:focus-visible { outline: 3px solid white; outline-offset: 5px; }
.skyline {
  display: block;
  position: relative;
  left: 50%;
  transform: translateX(-50%);
  width: 100%;
  min-width: 820px;
  max-width: none;
  height: auto;
  margin-top: -2vw;
}
@media (max-width: 540px) {
  .hero-copy { padding-top: 7rem; }
  .hero-actions { flex-direction: column; margin-top: 1.5rem; }
  .skyline { margin-top: 0; }
}
</style>
