/**
 * The leadership roster behind the "Team" section on the About page.
 *
 * Portraits live in `public/team/` (see team.txt there for the source list).
 * This is the baseline the section always renders, so the page never shows an
 * empty grid while the CMS is unreachable or unpopulated. Members published
 * through the admin Team tab (/admin/public/team/) are merged on top — see
 * `mergeTeam` below.
 */

const photo = (file) => encodeURI(`/team/${file}`);

export const STATIC_TEAM = [
  { id: 'static-1', name: 'Syed Abdul Wahab', role: 'Founder & CEO', photo: `${photo('01 - Syed Abdul Wahab.jpeg')}?v=2` },
  { id: 'static-2', name: 'Sabarishan N.', role: 'Managing Director', photo: photo('02 - Sabarishan N.jpg') },
  { id: 'static-3', name: 'Manasa Iyer', role: 'Admin & Finance Director', photo: photo('03 - Manasa Iyer.jpeg') },
  { id: 'static-4', name: 'Karthikeyan Sekar', role: 'Regional Manager, Sales - South', photo: photo('04 - Karthikeyan Sekar.jpeg') },
  { id: 'static-5', name: 'Sneha Shenoy', role: 'HR Operations Manager', photo: photo('05 - Sneha Shenoy.png') },
  { id: 'static-6', name: 'Karthikeyan Selvaraj', role: 'Country Head, Projects & Service Support', photo: photo('06 - Karthikeyan Selvaraj.png') },
  { id: 'static-7', name: 'Flavia Robert', role: 'Finance & Administration Manager', photo: photo('07 - Flavia Robert.png') },
  { id: 'static-8', name: 'Sajid Ali Kazi', role: 'Regional Sales Manager', photo: photo('08 - Sajid Ali Kazi.png') },
];

const nameKey = (name) => (name || '').toLowerCase().replace(/[^a-z]/g, '');

/**
 * Static roster first, then backend members. A backend member whose name
 * matches a static one replaces it in place (keeping the static photo if the
 * CMS entry has none), so adding someone in the admin never duplicates a card.
 */
export const mergeTeam = (staticTeam, apiTeam) => {
  const merged = staticTeam.map((m) => ({ ...m }));
  const indexByName = new Map(merged.map((m, i) => [nameKey(m.name), i]));

  apiTeam.forEach((member) => {
    const i = indexByName.get(nameKey(member.name));
    if (i === undefined) {
      merged.push(member);
    } else {
      merged[i] = { ...member, photo: member.photo || merged[i].photo };
    }
  });

  return merged;
};

/**
 * Regional teams, each with a profile page at /team/:slug.
 *
 * Bios come from each office's team write-up (Nov 2026). `bio` is a list of
 * paragraphs; `points` is an optional bullet list shown after them. Photos are
 * cropped to the cards' 3:4 frame in public/team/<region>/.
 */
const regionalPhoto = (region, slug) => `/team/${region}/${slug}.jpg`;

const member = (region, location, slug, name, role, bio, extra = {}) => ({
  id: `${region}-${slug}`,
  slug,
  name,
  role,
  region,
  location,
  photo: regionalPhoto(region, slug),
  bio,
  ...extra,
});

export const REGIONAL_TEAMS = {
  'middle-east': [
    member('middle-east', 'UAE', 'aftab-ali', 'Aftab Ali', 'Country Manager – UAE, Oman & Bahrain', [
      'Aftab Ali is the Country Manager – UAE, Oman & Bahrain at Mindstec, responsible for regional sales, business development, and strategic relationships with manufacturers, system integrators, consultants, and end users.',
      'With over 10 years of experience in the AV industry across integration and distribution, he specializes in control room solutions, video walls, room booking systems, AV integration, and solution design, with a strong focus on responsive support, practical problem-solving, and delivering customer-driven technology solutions.',
    ]),
    member('middle-east', 'UAE', 'vikram-karamveer', 'Vikram Karamveer, CTS-I, CTS-D, CTS', 'Head of Design and Services', [
      'As Head of Design and Services at Mindstec, I lead how our AV solutions are designed, delivered, and supported, from the first system concept through commissioning and long-term service. I bring more than nineteen years of experience across the UAE, India, and Qatar in AV system design, project delivery, and technology integration for environments where reliability and precision truly matter. Over the years, I’ve designed and delivered solutions involving audiovisual systems, PA/VA systems, IPTV platforms, control rooms, and complex multi-vendor setups.',
      'My approach is grounded in AVIXA’s CTS, CTS-D, and CTS-I certifications, which cover the full lifecycle of an AV system: general technology knowledge, system design, and installation. Together they reflect both my technical depth and my commitment to structured, high-quality delivery, and I make sure every design that leaves our team is clear, buildable, and built to standard.',
      'I work closely with consultants, end users, and contractors, often stepping into the role of strategist and advisor. I help clients turn design concepts into practical, operational solutions that perform reliably in real-world conditions, and I make sure the systems we design are sustainable, easy to operate, and supported well beyond handover.',
      'My experience includes projects for high-security facilities, public spaces, corporate environments, government entities, and other large-scale organizations. Whatever the project, my goal is the same: identify risks early, keep every stakeholder aligned, and maintain clear communication from start to finish. I’m known for simplifying complex challenges and spotting potential issues before they become problems.',
      'Overall, I bring a blend of design expertise, service focus, and regional experience that helps organizations build reliable, future-ready AV environments.',
    ]),
    member('middle-east', 'KSA & Egypt', 'hazem-mohammed-arab', 'Hazem Mohammed Arab', 'Sales & Project Management – KSA & Egypt', [
      'I deliver impactful AV/IT solutions for government and enterprise clients across the region. My expertise spans system design, cost-optimized BOMs, branded documentation, and event strategy, ensuring every project is both technically sound and visually compelling.',
      'Clients rely on me for my ability to combine technical precision with strategic storytelling, producing solutions that are budget-conscious, scalable, and client-ready.',
    ], {
      pointsTitle: 'Core competencies',
      points: [
        'Tailored AV/IT designs that maximize performance while reducing costs',
        'Bilingual (English/Arabic) documentation that meets legal and corporate standards',
        'Strategic event planning and booth branding that elevate client presence',
        'Proven success in sports halls, command centers, and enterprise installations',
      ],
      quote: 'Detail-oriented, strategic, and visually driven consultant delivering cost-effective, client-ready AV/IT solutions.',
    }),
    member('middle-east', 'UAE', 'komal-sevak', 'CA Komal Sevak', 'Head of Finance', [
      'Ms. Komal Sevak is a Chartered Accountant from India with more than 15 years of experience spanning finance, advisory, taxation, and professional services. She combines a strong technical grounding in accounting and tax with a track record of advising businesses and individuals on financial strategy, governance, and compliance.',
      'As Head of Finance at Mindstec Distribution FZCO, Ms. Komal provides strategic leadership across the Group’s financial planning, reporting, risk management, and performance analysis. She plays a key role in strengthening financial governance and enabling informed decision-making aligned with the Group’s long-term objectives.',
      'Before joining Mindstec, Ms. Komal served as Managing Partner of a Mumbai-based Chartered Accountancy firm. In this role, she advised businesses and individuals across management consultancy, internal and external audits, cross-border transfer pricing, corporate taxation, tax planning, and FEMA regulations.',
    ], {
      pointsTitle: 'Qualifications',
      points: ['Bachelor of Commerce (B.Com)', 'Chartered Accountant (CA), India'],
    }),
  ],

  africa: [
    member('africa', 'South Africa', 'kivesh-naidoo', 'Kivesh Naidoo', 'Regional Director - Sub Saharan Africa', [
      'With over 15 years of experience in the audio-visual industry, Kivesh Naidoo has built his career from the ground up, beginning in hands-on installation and cable-pulling, and progressing through technical implementation to system design, presales, and strategic sales. His exposure across residential, corporate, and live staging environments provides him with a comprehensive, end-to-end understanding of AV technologies and client requirements.',
      'Joining Mindstec in 2023 as a technical resource, Kivesh has grown into a leadership role through his expertise in presales and solution development. He now leads a dynamic team focused on delivering innovative, value-driven solutions while strengthening long-term partner and customer relationships through technical excellence and strategic insight.',
    ]),
    member('africa', 'South Africa', 'nicci-leigh-appalsamy', 'Nicci-Leigh Appalsamy', 'Office Manager', [
      'Having joined Mindstec Distribution SA in 2016, Nicci has grown to oversee business commercials and executive administrative support, ensuring smooth operations across multiple areas.',
      'She is the primary coordinator of local and international shipments, prepares accurate quotes for the sales team, handles day-to-day accounting, and welcomes client visits with professionalism and warmth. Her focus is on attention to detail, clear communication, and proactive problem-solving.',
      'Anticipating needs and streamlining workflows are key to Nicci’s contribution: supporting the business’s growth, enhancing client satisfaction, and improving team efficiency, while diligently ensuring the company’s operations run seamlessly.',
    ]),
    member('africa', 'South Africa', 'minal-nagar', 'Minal Nagar', 'Presales Engineer', [
      'Minal, a graduate in Sound and Electronics Engineering, brings over 6 years of experience across the audio-visual industry and client experience environments. He began his professional journey in AV integration, building a strong foundation in solution planning, stakeholder engagement, and practical delivery.',
      'Over the years, he has developed a reputation for understanding customer needs quickly and translating them into clear, value-driven outcomes. His expertise includes corporate collaboration spaces, education environments, and mission-critical control room projects.',
      'With a creative and technical background, Minal is passionate about client experience, storytelling, and simplifying complex requirements into solutions that deliver real value and have a lasting impact.',
    ]),
    member('africa', 'South Africa', 'elvis-mohale', 'Elvis Mohale', 'Technical and Support Engineer', [
      'Elvis brings over 10 years of experience in the audio-visual industry. He joined Mindstec Distribution SA in 2017, where he has continuously expanded his expertise across a wide range of audio and visual solutions.',
      'Working closely with manufacturers and system integrators, Elvis is recognised for his ability to solve complex challenges by providing industry-leading technical designs, deployments, and support. His passion for the AV industry, combined with his commitment to Mindstec Distribution, drives his vision for “Technology of the Future”.',
    ]),
  ],

  europe: [
    member('europe', 'Europe', 'valentina-wagner', 'Valentina Wagner', 'Managing Director – Europe', [
      'Valentina builds bridges between people, brands, and markets. Backed by her wide-ranging partner network, she cultivates deep, sustainable collaborations between manufacturers and the markets they aim to reach.',
      'From her Munich offices, Valentina oversees Mindstec’s European operations while driving the company’s international growth. Providing cross-cultural leadership, Valentina works closely with the Mindstec team to strengthen the company’s presence across Eastern Europe.',
      'With an entrepreneurial mindset honed over a decade in the ProAV industry, Valentina’s expertise centers on the Command & Control Room sector. Her strength: a strategic, proactive approach to developing business opportunities.',
    ]),
    member('europe', 'Poland', 'lukasz-trokanowski', 'Łukasz Trokanowski', 'Sales Director', [
      'Łukasz crafts audiovisual solutions for environments where reliability, precision, and workplace ergonomics count most. His strong point: translating sophisticated customer requirements into workable, scalable solutions, and technology into real-world value.',
      'With the subject-matter expertise of a systems integrator and sales engineer, and a decade of field experience, Łukasz helps executive teams, technical directors, and decision-makers make sound technology decisions that boost operational efficiency, system dependability, and security.',
      'Łukasz covers the entire project lifecycle: from needs analysis and technology selection to system architecture design, and from integration and configuration to post-deployment support. Whether it’s conference rooms, complex monitoring centers, control rooms, or complex multi-vendor setups.',
    ]),
    member('europe', 'Poland', 'iwona-cieslinska', 'Iwona Cieślińska', 'Sales & Office Administrator', [
      'Knowledgeable, circumspect, and approachable, Iwona maintains the essential administrative infrastructure supporting Mindstec’s day-to-day operations.',
      'Drawing on two decades of experience with corporate and public sector environments, she ensures Mindstec’s offices support staff, business partners, and customers smoothly, effectively, and reliably wherever they’re based.',
      'Iwona combines a strong international perspective, gained from working for international companies in both the UK and Poland, with extensive expertise in finance, operations, administration, procurement, and management.',
      'Her structured, analytical mindset, organizational skills, and ability to manage complex tasks and responsibilities have made her a trusted go-to for stakeholders within and beyond the company.',
    ]),
    member('europe', 'Poland', 'martyn-konoplov', 'Martyn Konoplov', 'Sales Assistant', [
      'With a quick eye and the ability to keep all the balls in the air with flair, Martyn is Mindstec’s man in the middle – placed firmly between the warehouse, the sales team, and a wide net of customers.',
      'Supporting sales and day-to-day operations, Martyn develops product demonstrations, prepares quotes, and keeps track of customer and project needs.',
      'His hands-on approach, sound understanding of the processes involved, and expertise in warehouse management, packaging, and logistics ensure shipments are prepared, handled, and dispatched in a way our customers have come to trust and rely on.',
    ]),
  ],
};

/** Display name for each region's team, used on profile pages. */
export const TEAM_REGION_LABELS = {
  'middle-east': 'Middle East',
  africa: 'Africa',
  europe: 'Europe',
  india: 'India',
};

/** A team member with a profile page, by slug, or undefined. */
export const getTeamMember = (slug) =>
  Object.values(REGIONAL_TEAMS).flat().find((m) => m.slug === slug);

/**
 * Global shows only the leadership listed here (matched by name). Add names
 * to show more people on Global.
 */
const GLOBAL_TEAM = ['Syed Abdul Wahab', 'Sabarishan N.'];

/** Shown at the top of every region's team, not just Global and India. */
const EVERY_REGION_TEAM = ['Syed Abdul Wahab'];

/**
 * The roster for a region's About page:
 *   global          leadership only (GLOBAL_TEAM)
 *   middle-east,    EVERY_REGION_TEAM, then that office's team (REGIONAL_TEAMS)
 *   africa, europe
 *   india           the India roster (STATIC_TEAM)
 *   anything else   leadership, as Global
 * CMS members (admin Team tab) are merged into the India roster as before.
 */
export const teamForRegion = (regionSlug, apiTeam = []) => {
  const india = mergeTeam(STATIC_TEAM, apiTeam);
  if (REGIONAL_TEAMS[regionSlug]) {
    // Leaders in EVERY_REGION_TEAM head every regional roster as well.
    const everywhere = new Set(EVERY_REGION_TEAM.map(nameKey));
    const regional = REGIONAL_TEAMS[regionSlug];
    const leads = india.filter(
      (m) => everywhere.has(nameKey(m.name)) && !regional.some((r) => nameKey(r.name) === nameKey(m.name)),
    );
    return [...leads, ...regional];
  }
  if (regionSlug === 'india') return india;
  const allowed = new Set(GLOBAL_TEAM.map(nameKey));
  return india.filter((m) => allowed.has(nameKey(m.name)));
};
