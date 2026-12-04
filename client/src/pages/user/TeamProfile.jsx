import React, { useEffect, useMemo, useRef } from 'react';
import { Link, useParams } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useTranslation } from 'react-i18next';
import { whenReady } from '../../utils/pageReveal';
import { useDynamicTranslation } from '../../hooks/useDynamicTranslation';
import NotFound from './NotFound.jsx';
import { REGIONAL_TEAMS, TEAM_REGION_LABELS, getTeamMember } from '../../constants/team.js';

gsap.registerPlugin(ScrollTrigger);

/**
 * `/team/:slug`: one team member's profile (photo, role, written bio), plus
 * the rest of their regional team. Profiles come from REGIONAL_TEAMS in
 * constants/team.js; an unknown slug renders NotFound.
 *
 * The bio is English source text. For other languages it goes through the
 * same runtime translation as the rest of the site's content, so each
 * paragraph and bullet is flattened into its own field (b0, b1, … / p0, …).
 */
const TeamProfile = () => {
  const { slug } = useParams();
  const { t } = useTranslation();
  const containerRef = useRef(null);
  const person = getTeamMember(slug);

  const { flat, fields } = useMemo(() => {
    if (!person) return { flat: null, fields: [] };
    const f = { role: person.role, location: person.location };
    person.bio.forEach((para, i) => { f[`b${i}`] = para; });
    (person.points || []).forEach((pt, i) => { f[`p${i}`] = pt; });
    if (person.pointsTitle) f.pointsTitle = person.pointsTitle;
    if (person.quote) f.quote = person.quote;
    return { flat: f, fields: Object.keys(f) };
  }, [person]);

  const { translatedData } = useDynamicTranslation(flat, fields, `team_profile_${slug}`);
  const tr = translatedData || flat || {};

  const colleagues = person ? REGIONAL_TEAMS[person.region].filter((m) => m.slug !== person.slug) : [];
  const { translatedData: trColleagues } = useDynamicTranslation(colleagues, ['role'], `team_colleagues_${slug}`);

  useEffect(() => {
    if (!person) return;
    document.title = `${person.name} — ${person.role} — Mindstec Distribution`;
    window.scrollTo(0, 0);
  }, [person]);

  useEffect(() => {
    if (!person) return undefined;
    let stopIntro = () => {};

    const ctx = gsap.context(() => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        gsap.set('.tp-intro, .reveal', { opacity: 1, y: 0 });
        return;
      }
      const intro = gsap.timeline({ paused: true, defaults: { ease: 'power3.out' } });
      intro
        .fromTo('.tp-crumb', { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.6 })
        .fromTo('#tpName .w', { yPercent: 115 }, { yPercent: 0, duration: 1.2, ease: 'power4.out' }, '-=0.35')
        .fromTo('.tp-intro', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.8, stagger: 0.08 }, '-=0.8')
        .fromTo('.tp-photo', { opacity: 0, scale: 0.96 }, { opacity: 1, scale: 1, duration: 1 }, '-=1');
      stopIntro = whenReady(() => intro.play());

      gsap.utils.toArray('.reveal').forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 90%', once: true },
          }
        );
      });
    }, containerRef);

    return () => {
      stopIntro();
      ctx.revert();
    };
  }, [person]);

  if (!person) return <NotFound />;

  const regionLabel = t(
    `navbar.regions.${person.region.replace(/-/g, '_')}`,
    TEAM_REGION_LABELS[person.region] || person.region
  );
  const points = (person.points || []).map((_, i) => tr[`p${i}`]);

  return (
    <main id="top" ref={containerRef} className="tp">
      {/* HERO */}
      <section className="tp-hero">
        <nav className="tp-crumb" aria-label="Breadcrumb">
          <Link to="/about">{t('navbar.about', 'About')}</Link>
          <span aria-hidden="true">/</span>
          <Link to="/about#team">{t('about.team.label', 'Team')}</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{person.name}</span>
        </nav>

        <div className="tp-hero-layout">
          <div className="tp-hero-main">
            <span className="label label--red tp-intro">
              {regionLabel}
              {tr.location && tr.location !== regionLabel ? ` · ${tr.location}` : ''}
            </span>
            <h1 className="display" id="tpName">
              <span className="line-mask"><span className="w">{person.name}</span></span>
            </h1>
            <p className="tp-role tp-intro">{tr.role}</p>
          </div>

          <div className="tp-photo">
            <img src={person.photo} alt={`Portrait of ${person.name}`} />
          </div>
        </div>
      </section>

      {/* BIO */}
      <section className="tp-bio" aria-label={t('about.team.profile_label', 'Profile')}>
        <span className="label label--red">{t('about.team.profile_label', 'Profile')}</span>
        <div className="tp-bio-body">
          {person.bio.map((_, i) => (
            <p key={i} className="reveal">{tr[`b${i}`]}</p>
          ))}

          {points.length > 0 && (
            <div className="tp-points reveal">
              {tr.pointsTitle && <h2>{tr.pointsTitle}</h2>}
              <ul>
                {points.map((pt, i) => <li key={i}>{pt}</li>)}
              </ul>
            </div>
          )}

          {tr.quote && <blockquote className="tp-quote reveal">“{tr.quote}”</blockquote>}
        </div>
      </section>

      {/* COLLEAGUES */}
      {colleagues.length > 0 && (
        <section className="team tp-more" aria-label={t('about.team.more_label', 'More from the team')}>
          <div className="section-head">
            <div>
              <span className="label label--red">{t('about.team.more_label', 'More from the team')}</span>
              <h2 className="display" style={{ marginTop: '16px' }}>
                {t('about.team.more_title', 'The {{region}} team', { region: regionLabel })}
              </h2>
            </div>
          </div>
          <div className="team-grid">
            {(trColleagues || colleagues).map((m) => (
              <Link className="member member--link reveal" key={m.id} to={`/team/${m.slug}`}>
                <div className="photo">
                  <img src={m.photo} alt={`Portrait of ${m.name}`} loading="lazy" />
                </div>
                <div className="m-line"></div>
                <h3>{m.name}</h3>
                <div className="m-role">{m.role}</div>
                <span className="m-more">
                  {t('about.team.view_profile', 'View profile')} <span aria-hidden="true">→</span>
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}
    </main>
  );
};

export default TeamProfile;
