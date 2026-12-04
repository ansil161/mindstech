import React, { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { whenReady } from '../../utils/pageReveal';
import Button from '../../components/common/Button/Button.jsx';
import { useTranslation } from 'react-i18next';
import { useRegion } from '../../context/RegionContext.jsx';
import { getPublicRegionData } from '../../api/regionApi.js';
import { getPublicTeamMembers } from '../../api/teamApi.js';
import { teamForRegion } from '../../constants/team.js';
import { Link } from 'react-router-dom';
import { useDynamicTranslation } from '../../hooks/useDynamicTranslation';

gsap.registerPlugin(ScrollTrigger);

const renderWords = (str) => {
  return str.split(/(\s+)/).map((word, i) => {
    if (/^\s+$/.test(word)) return word;
    return <span key={i} className="st-w">{word}</span>;
  });
};

const FALLBACK_CONTACT = {
  phone: '+918045256922',
  phone_display: '+91 80 4525 6922',
  email: 'india@mindstec.com',
};

const About = () => {
  const { t } = useTranslation();
  const { regionSlug } = useRegion();
  const containerRef = useRef(null);

  // Backend (CMS) members only. The rendered roster is the static list from
  // constants/team.js merged with these, so the grid is never empty while the
  // request is in flight or if it fails.
  const [team, setTeam] = useState([]);
  const [contactInfo, setContactInfo] = useState(null);

  const mergedTeam = useMemo(() => teamForRegion(regionSlug, team), [regionSlug, team]);

  // The cache key has to follow the roster: the static-only list and the
  // merged list are different datasets and must not share a cached translation.
  const { translatedData: translatedTeam } = useDynamicTranslation(
    mergedTeam,
    ['name', 'role'],
    `about_team_${mergedTeam.map((m) => m.id).join('.')}`
  );
  const { translatedData: translatedContact } = useDynamicTranslation(
    contactInfo,
    ['office_name', 'address'],
    `about_contact_${regionSlug}`
  );

  // Team members are shared across every region, so this fetches once on mount.
  useEffect(() => {
    let cancelled = false;
    const fetchTeam = async () => {
      try {
        const res = await getPublicTeamMembers();
        if (!cancelled) setTeam(Array.isArray(res.data) ? res.data : []);
      } catch (err) {
        // The static roster is already on screen, so a failure only means the
        // CMS additions are missing — log it rather than replace the grid.
        console.error('Failed to load team members:', err);
      }
    };
    fetchTeam();
    return () => { cancelled = true; };
  }, []);

  useEffect(() => {
    let cancelled = false;
    const fetchRegionData = async () => {
      try {
        const res = await getPublicRegionData(regionSlug);
        if (!cancelled) {
          setContactInfo(Array.isArray(res.data.contact_info) ? res.data.contact_info[0] : (res.data.contact_info || null));
        }
      } catch (err) {
        console.error('Failed to load region data:', err);
        if (!cancelled) {
          setContactInfo(null);
        }
      }
    };
    fetchRegionData();
    return () => { cancelled = true; };
  }, [regionSlug]);

  const contact = translatedContact || contactInfo;
  const telHref = (contact?.phone_display || contact?.phone || '').replace(/[^+\d]/g, '');
  const telLabel = contact?.phone_display || contact?.phone || '';
  const email = contact?.email || '';

  // Read once so the ink-in effect below and the markup stay in sync.
  const storyP1 = t('about.story.p1');
  const storyP2 = t('about.story.p2');

  useEffect(() => {
    let stopIntro = () => {};
    const ctx = gsap.context(() => {
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduceMotion) {
        gsap.set('.reveal', { opacity: 1, y: 0 });
        gsap.set('.reveal-img', { clipPath: 'inset(0 0 0% 0)' });
        return;
      }

      // Hero Intro Timeline Animation. paused: fromTo applies the hidden state
      // immediately (no flash) but the intro only plays once the active loader
      // has revealed the page — see whenReady().
      const intro = gsap.timeline({ paused: true, defaults: { ease: 'power3.out' } });
      intro.fromTo('#aheroH .w',
          { yPercent: 115, rotate: 2 },
          { yPercent: 0, rotate: 0, duration: 1.4, stagger: 0.1, ease: 'power4.out' })
        .fromTo('#aheroSide',
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 1.0 },
          '-=.8')
        .fromTo('.ahero-meta',
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.8 },
          '-=.6');
      stopIntro = whenReady(() => intro.play());

      // Hero image parallax
      gsap.fromTo('#aheroImg', { yPercent: -8 }, {
        yPercent: 8,
        ease: 'none',
        scrollTrigger: {
          trigger: '.ahero-visual',
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        }
      });

      // Scroll reveals for sections. fromTo, not to: no CSS supplies a hidden
      // start state, so a `to` tween animated 1 -> 1 and never moved anything.
      gsap.utils.toArray('.reveal').forEach((el) => {
        gsap.fromTo(el,
          { opacity: 0, y: 36 },
          {
            opacity: 1,
            y: 0,
            duration: 1.2,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              once: true,
            }
          }
        );
      });

      gsap.utils.toArray('.reveal-img').forEach((el) => {
        // clip-path has no CSS start value, and `none` cannot interpolate to an
        // inset — so establish the closed state before the tween.
        gsap.set(el, { clipPath: 'inset(0 0 100% 0)' });
        gsap.to(el, {
          clipPath: 'inset(0 0 0% 0)',
          duration: 1.2,
          ease: 'power4.inOut',
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            once: true,
          }
        });
      });

      // Section-head cascade — every other page has this; About was the only
      // one missing it.
      gsap.utils.toArray('.section-head').forEach((head) => {
        gsap.fromTo(head.querySelectorAll('h2, .label, .side'),
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            stagger: 0.08,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: head,
              start: 'top 84%',
              once: true,
            }
          }
        );
      });

      // CTA masked headline — the .line-mask/.w spans already existed in the
      // markup with no tween driving them.
      gsap.fromTo('#ctaH .w', { yPercent: 110 }, {
        yPercent: 0,
        duration: 1.1,
        stagger: 0.1,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: '#contact',
          start: 'top 72%',
          once: true,
        }
      });

      // CTA background parallax
      gsap.fromTo('.cta-bg img', { yPercent: -6 }, {
        yPercent: 6,
        ease: 'none',
        scrollTrigger: {
          trigger: '.cta',
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        }
      });
    }, containerRef);

    return () => { stopIntro(); ctx.revert(); };
  }, []);

  // The team grid grows from a one-line placeholder to a full grid after the
  // async fetch, which shifts every trigger below it. Re-measure without
  // replaying anything.
  useEffect(() => {
    const grid = document.getElementById('teamGrid');

    const ctx = gsap.context(() => {
      // Only cards not yet revealed: the static roster renders first and the
      // CMS members arrive later, and replaying the whole grid would flash it.
      const cards = gsap.utils.toArray('.member:not([data-revealed])');

      // Bail before creating anything when the roster has not arrived. This is
      // load-bearing: the previous version called gsap.fromTo() with a selector
      // that matched nothing on the first pass, which still built a
      // `once: true` ScrollTrigger against the empty grid — one that could fire
      // and destroy itself before a single card existed.
      if (!cards.length) return;

      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        gsap.set(cards, { opacity: 1, y: 0 });
        cards.forEach((c) => c.setAttribute('data-revealed', ''));
        return;
      }

      const reveal = () => gsap.to(cards, {
        onStart: () => cards.forEach((c) => c.setAttribute('data-revealed', '')),
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.09,
        ease: 'power2.out',
        overwrite: 'auto',
      });

      gsap.set(cards, { opacity: 0, y: 44 });

      // If the grid is already on screen there is no scroll left to wait for.
      // Binding a trigger to an element the visitor has already reached is
      // exactly what left the cards at opacity 0 with nothing in CSS to
      // restore them — .member carries no opacity of its own, so a trigger
      // that never fires is a permanently invisible team section.
      const rect = grid ? grid.getBoundingClientRect() : null;
      if (rect && rect.top < window.innerHeight * 0.92) {
        reveal();
        return;
      }

      ScrollTrigger.create({
        trigger: '#teamGrid',
        start: 'top 92%',
        once: true,
        onEnter: reveal,
      });
    }, containerRef);

    // The portraits are lazy-loaded and resize their rows as they land, moving
    // every trigger below the grid. Re-measure when they actually settle
    // instead of guessing with a fixed delay; the timeout stays as a floor for
    // the case where every image is already cached.
    const pending = grid
      ? Array.from(grid.querySelectorAll('img')).filter((img) => !img.complete)
      : [];
    let settled = 0;
    const onSettle = () => {
      settled += 1;
      if (settled >= pending.length) ScrollTrigger.refresh();
    };
    pending.forEach((img) => {
      img.addEventListener('load', onSettle, { once: true });
      img.addEventListener('error', onSettle, { once: true });
    });

    const timer = setTimeout(() => ScrollTrigger.refresh(), 120);

    return () => {
      ctx.revert();
      clearTimeout(timer);
      pending.forEach((img) => {
        img.removeEventListener('load', onSettle);
        img.removeEventListener('error', onSettle);
      });
    };
  }, [translatedTeam]);

  // Story word ink-in. The .st-w spans render at #3A3A3A (index.css:1181) and
  // depend on this tween to reach readable contrast — same treatment as the
  // statement paragraph on Home. It lives in its own effect because renderWords
  // rebuilds those spans on every language change, so the tween has to rebind to
  // the new nodes; keeping it out of the main effect avoids replaying the hero
  // intro at the same time.
  useEffect(() => {
    const ctx = gsap.context(() => {
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduceMotion) {
        gsap.set('#storyText .st-w', { opacity: 1, color: '#FAFAFA' });
        return;
      }

      gsap.fromTo('#storyText .st-w',
        { opacity: 0.18 },
        {
          opacity: 1,
          color: (i, el) => (el.parentElement && el.parentElement.tagName === 'EM') ? '#CC0001' : '#FAFAFA',
          stagger: 0.4,
          ease: 'none',
          scrollTrigger: {
            trigger: '#storyText',
            start: 'top 78%',
            end: 'bottom 60%',
            scrub: true,
          }
        }
      );
    }, containerRef);

    const timer = setTimeout(() => ScrollTrigger.refresh(), 100);
    return () => { ctx.revert(); clearTimeout(timer); };
  }, [storyP1, storyP2]);

  return (
    <main id="top" ref={containerRef}>
      {/* HERO */}
      <section className="ahero" aria-label="About Mindstec Distribution">
        <h1 className="display" id="aheroH">
          <span className="line-mask"><span className="w">{t('about.hero.line1')}</span></span>
          <span className="line-mask"><span className="w">{t('about.hero.line2')}</span></span>
          <span className="line-mask"><span className="w"><em>{t('about.hero.line3')}</em></span></span>
        </h1>
        <div className="ahero-side" id="aheroSide">
          <span className="label label--red" style={{ display: 'block', marginBottom: '18px' }}>{t('about.hero.label')}</span>
          <p>{t('about.hero.brief')}</p>
          <Button href="#team" className="btn">
            <span>{t('about.hero.meet_team_btn')}</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M12 5v14M6 13l6 6 6-6" />
            </svg>
          </Button>
        </div>
      </section>

      <div className="ahero-meta">
        {(t(`about.hero_facts.${regionSlug}`, { returnObjects: true, defaultValue: t('about.hero_facts.default', { returnObjects: true }) }) || []).map((fact, i) => (
          <div className="fact" key={i}>
            <b>{fact.bold}</b>
            <span>{fact.sub}</span>
          </div>
        ))}
      </div>

      <div className="ahero-visual reveal-img" aria-hidden="true">
        <img src="/assets/img/unsplash-1497366811353-6870744d04b2-w1400.jpg" alt="" id="aheroImg" loading="lazy" />
      </div>

      {/* STORY */}
      <section className="story" aria-label="Our story">
        <div>
          <div className="story-text" id="storyText">
            <p>{renderWords(storyP1)}</p>
            <p>{renderWords(storyP2)}</p>
          </div>
          <div className="story-more reveal">
            <p>{t('about.story.more_p1')}</p>
            <p>{t('about.story.more_p2')}</p>
          </div>
        </div>
        <div className="story-visual reveal-img" aria-hidden="true">
          <figure className="sv1">
            <img src="/assets/img/unsplash-1516035069371-29a1b244cc32-w1400.jpg" alt="" loading="lazy" />
          </figure>
          <figure className="sv2">
            <img src="/assets/img/unsplash-1558494949-ef010cbdcc31-w1400.jpg" alt="" loading="lazy" />
          </figure>
        </div>
      </section>

      {/* PILLARS */}
      <section className="pillars" aria-label="What we do">
        <div className="section-head">
          <div>
            <span className="label label--red">{t('about.pillars.label')}</span>
            <h2 className="display" style={{ marginTop: '16px' }}>{t('about.pillars.title_main')} <em>{t('about.pillars.title_em')}</em></h2>
          </div>
        </div>
        <div className="pillar-list">
          <div className="pillar reveal">
            <span className="num">01</span>
            <h3>{t('about.pillars.p1_title')}</h3>
            <p>{t('about.pillars.p1_desc')}</p>
          </div>
          <div className="pillar reveal">
            <span className="num">02</span>
            <h3>{t('about.pillars.p2_title')}</h3>
            <p>{t('about.pillars.p2_desc')}</p>
          </div>
          <div className="pillar reveal">
            <span className="num">03</span>
            <h3>{t('about.pillars.p3_title')}</h3>
            <p>{t('about.pillars.p3_desc')}</p>
          </div>
        </div>
      </section>

      {/* VISION / MISSION */}
      <section className="vm-wrap" aria-label="Vision and mission" style={{ padding: '0 0 clamp(80px,10vw,140px)' }}>
        <div className="vm">
          <div className="vm-cell reveal">
            <span className="num">01</span>
            <h3>{t('about.vm.vision_title')} <em>{t('about.vm.vision_em')}</em></h3>
            <p>{t('about.vm.vision_desc')}</p>
          </div>
          <div className="vm-cell reveal">
            <span className="num">02</span>
            <h3>{t('about.vm.mission_title')} <em>{t('about.vm.mission_em')}</em></h3>
            <p>{t('about.vm.mission_desc')}</p>
          </div>
        </div>
      </section>

      {/* TEAM */}
      <section className="team" id="team">
        <div className="section-head">
          <div>
            <span className="label label--red">{t('about.team.label')}</span>
            <h2 className="display" style={{ marginTop: '16px' }} dangerouslySetInnerHTML={{__html: t('about.team.title_main') + ' <em>' + t('about.team.title_em') + '</em>'}}></h2>
          </div>
          <p className="lede side">{t('about.team.lede')}</p>
        </div>
        <div className="team-grid" id="teamGrid">
          {translatedTeam.map((member, i) => {
            const card = (
              <>
                <div className="photo">
                  <span className="m-index">{String(i + 1).padStart(2, '0')}</span>
                  <img src={member.photo} alt={`Portrait of ${member.name}`} loading="lazy" />
                </div>
                <div className="m-line"></div>
                <h3>{member.name}</h3>
                <div className="m-role">{member.role}</div>
                {member.slug && (
                  <span className="m-more">
                    {t('about.team.view_profile', 'View profile')} <span aria-hidden="true">→</span>
                  </span>
                )}
              </>
            );
            // Members with a written bio get a profile page (/team/:slug).
            return member.slug ? (
              <Link className="member member--link" key={member.id || i} to={`/team/${member.slug}`}>
                {card}
              </Link>
            ) : (
              <div className="member" key={member.id || i}>{card}</div>
            );
          })}
        </div>
      </section>

      {/* CTA */}
      <section className="cta" id="contact">
        <div className="cta-bg" aria-hidden="true">
          <img src="/assets/uploads/2025/03/cta-bg.jpg" alt="" loading="lazy" />
        </div>
        <div className="cta-inner">
          <span className="label label--red">{t('about.cta.label')}</span>
          <h2 className="display" id="ctaH" style={{ marginTop: '20px' }}>
            <span className="line-mask"><span className="w">{t('about.cta.title_main1')}</span></span>
            <span className="line-mask"><span className="w"><em>{t('about.cta.title_main2')}</em></span></span>
          </h2>
          <div className="cta-row reveal">
            <div className="cta-actions">
              <Button to="/contact?s=reseller" className="btn btn--solid">
                <span>{t('about.cta.btn1')}</span>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M7 17L17 7M9 7h8v8" />
                </svg>
              </Button>
              <Button to="/contact" className="btn"><span>{t('about.cta.btn2')}</span></Button>
            </div>
            <div className="cta-contacts">
              <div className="c-item">
                <span>{t('contact_info.label')}</span>
                <a href={`tel:${telHref}`}>{telLabel}</a>
              </div>
              <div className="c-item">
                <span>{t('contact_info.email_label')}</span>
                <a href={`mailto:${email}`}>{email}</a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default About;
