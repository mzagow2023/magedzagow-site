// The career city: every landmark is one chapter, and the slider builds the city year by year.
{
  const $ = s => document.querySelector(s);
  const calm = () => 'still' in document.documentElement.dataset;

  // c, r = plot column and row. tag = short label on the model.
  const MARKS = [
    { id: 'tanta', k: 'study', main: 1, y: 2004, c: 1, r: 2, tag: 'Tanta University', t: 'Tanta University', p: 'Tanta, Egypt', d: 'I earned my Bachelor of Architecture here with honours in 2004, and my master’s in 2010. In between and afterwards I worked here as a teaching assistant, computer lab director and lecturer.', img: 35, cap: 'Student dormitory, Tanta', go: '#career' },
    { id: 'kku', k: 'project', main: 1, y: 2005, c: 2, r: 2, tag: 'King Khalid University', t: 'King Khalid University', p: 'Abha, Saudi Arabia', d: 'I was part of the team that designed this university city in the mountains of Abha. The project ran from 2005 to 2023.', img: 25, go: '#work' },
    { id: 'najran', k: 'project', main: 1, y: 2005, c: 1, r: 4, tag: 'Najran Airport', t: 'Najran Airport', p: 'Najran, Saudi Arabia', d: 'I worked on the design of the terminal from 2005 to 2007, while at Zuhair Fayez Partnership in Jeddah.', img: 105, go: '#work' },
    { id: 'elmax', k: 'comp', main: 1, y: 2006, c: 1, r: 3, tag: 'El-Max', t: 'El-Max district', p: 'Alexandria, Egypt', d: 'This proposal won first place in the competition to develop a fishing neighbourhood. It used art to engage a community at risk of losing its livelihood.', img: 58, go: '#recognition' },
    { id: 'museum', k: 'comp', main: 1, y: 2006, c: 2, r: 4, tag: 'Prehistory Museum', t: 'Prehistory Museum', p: 'South Korea', d: 'The International Union of Architects recognised this competition design with a certificate of appreciation.', img: 98, go: '#recognition' },
    { id: 'kfh', k: 'project', main: 1, y: 2007, c: 1, r: 1, tag: 'King Faisal Hospital', t: 'King Faisal University Hospital', p: 'Saudi Arabia', d: 'I was part of the design team for this teaching hospital from 2007 to 2014. Its terraced wards carry planting up the full height of the building.', img: 67, go: '#work' },
    { id: 'school', k: 'comp', main: 1, y: 2008, c: 3, r: 4, tag: 'Smart School', t: 'Smart School', p: 'Egypt', d: 'This design won second place in the Ministry of Education’s competition for a model school.', img: 87, go: '#recognition' },
    { id: 'ramses', k: 'comp', main: 1, y: 2010, c: 2, r: 1, tag: 'Ramses Square', t: 'Ramses Square', p: 'Cairo, Egypt', d: 'This entry reached the top ten in the international competition for Ramses Square and Khedivial Cairo, and received a certificate of appreciation from the Prime Minister.', img: 63, go: '#recognition' },
    { id: 'matrouh', k: 'comp', main: 1, y: 2010, c: 5, r: 3, tag: 'Marsa Matrouh', t: 'Hotel and tourist village', p: 'Marsa Matrouh, Egypt', d: 'This design won second place in the competition for a hotel and tourist village on the Mediterranean coast.', img: 41, go: '#recognition' },
    { id: 'iit', k: 'study', main: 1, y: 2012, c: 4, r: 2, tag: 'IIT Chicago', t: 'Illinois Institute of Technology', p: 'Chicago, USA', d: 'I completed my Ph.D. in Architecture here in 2016 and taught for five years. My research asked how the pattern of facilities in a neighbourhood shapes the lives of its residents.', go: '#research' },
    { id: 'chicago', k: 'project', main: 1, y: 2016, c: 4, r: 1, tag: 'Chicago practice', t: 'Practice in Chicago', p: 'ZPDA and Harding Partners', d: 'Licensed in the United States and a member of the AIA, I worked as a project architect at ZPDA and then as an associate architect at Harding Partners.', go: '#career' },
    { id: 'taibah', k: 'project', main: 1, y: 2017, c: 3, r: 2, tag: 'Taibah Hospital', t: 'Taibah University Hospital', p: 'Madinah, Saudi Arabia', d: 'I was part of the design team for this teaching hospital from 2017 to 2019.', img: 71, go: '#work' },
    { id: 'galala', k: 'study', main: 1, y: 2020, c: 3, r: 3, tag: 'Galala programme', t: 'Architectural Design & Digital Architecture', p: 'Galala University, Egypt', d: 'I founded this programme, wrote its curriculum and directed it for six years.', photo: 'g/ct2.jpg', go: '#programme' },
    { id: 'zip', k: 'study', main: 1, y: 2020, c: 5, r: 2, tag: '32,000 ZIP codes', t: '32,000 ZIP codes', p: 'United States', d: 'I used machine learning to study mixed-use development across the United States, and how it relates to access, transport, safety, social cohesion and carbon emissions. The work is now an open atlas called PlaceMix.', photo: 'img/atlas-all.webp', cap: 'Map of everyday places across the United States', go: '#placemix' },
    { id: 'bazar', k: 'project', main: 1, y: 2022, c: 2, r: 3, tag: 'Bazar Abbas', t: 'Bazar Abbas, Port Said Recovery Lab', p: 'Port Said, Egypt', d: 'We turned a historic market into a working laboratory for urban recovery. The project won a Big 5 Egypt Impact Award in 2025.', photo: 'img/bazar-card.jpg', cap: 'Bazar Abbas before and after restoration', go: '#bazar' },
    { id: 'taif', k: 'project', main: 1, y: 2023, c: 5, r: 1, tag: 'Taif University', t: 'Taif University', p: 'Taif, Saudi Arabia', d: 'I was part of the design team for this university campus.', img: 83, go: '#work' },
    { id: 'sdsn', k: 'collab', main: 1, y: 2025, c: 6, r: 2, tag: 'UN SDSN Egypt', t: 'UN SDSN Egypt', p: 'Egypt', d: 'I am founder and deputy chair of the Egyptian chapter of the UN Sustainable Development Solutions Network. The model’s seventeen columns stand for the seventeen goals.', go: '#recognition' },
    { id: 'yale', k: 'study', main: 1, y: 2026, c: 6, r: 1, tag: 'Yale and Fulbright', t: 'Yale School of Architecture', p: 'New Haven, USA', d: 'I am a Fulbright Egyptian Scholar for 2026–2027 and a visiting fellow at Yale.', go: '#career' },
    // Projects. "u" marks portfolio work whose exact year is not confirmed: y only sets when it appears.
    { id: 'bank', k: 'project', y: 2005, c: 0, r: 0, tag: 'Riyad Bank', t: 'Riyad Bank', p: 'Saudi Arabia', d: 'I was part of the design team from 2005 to 2007, while at Zuhair Fayez Partnership.', go: '#work' },
    { id: 'library', k: 'project', u: 1, y: 2010, c: 1, r: 0, tag: 'Jeddah Library', t: 'Jeddah Library', p: 'Jeddah, Saudi Arabia', d: 'A glass hall sits between angled wings of timber and metal, raised above a stepped plaza.', img: 100, go: '#work' },
    { id: 'transport', k: 'project', y: 2020, c: 2, r: 0, tag: 'Ministry of Transport', t: 'Ministry of Transport', p: 'Saudi Arabia', d: 'I was part of the design team for the ministry’s building from 2020 to 2022.', go: '#work' },
    { id: 'beirut', k: 'comp', u: 1, y: 2013, c: 3, r: 0, tag: 'House of Art, Beirut', t: 'House of Art and Culture', p: 'Beirut, Lebanon', d: 'In this competition entry, a grand public stair climbs through a sculpted white volume that opens to the life of the city.', img: 95, go: '#work' },
    { id: 'neuro', k: 'project', y: 2022, c: 4, r: 0, tag: 'Neurosurgery Hospital', t: 'Brain and Neurosurgery Hospital', p: 'Tanta University, Egypt', d: 'I worked on the design of the university’s specialist hospital for brain and neurosurgery.', go: '#work' },
    { id: 'tower', k: 'project', u: 1, y: 2011, c: 5, r: 0, tag: 'Tourist tower', t: 'Tourist tower', p: 'Jeddah, Saudi Arabia', d: 'This slender tower lifts a viewing level high above the coast.', img: 110, go: '#work' },
    { id: 'dallas', k: 'project', y: 2017, c: 6, r: 0, tag: 'Dallas offices', t: 'Administrative building', p: 'Dallas, USA', d: 'I was part of the design team for this administrative building in Texas.', go: '#work' },
    { id: 'water', k: 'project', u: 1, y: 2008, c: 7, r: 0, tag: 'Water tower', t: 'Water tower', p: 'Jeddah, Saudi Arabia', d: 'Here infrastructure becomes a landmark: a sculpted drum raised on a ring of columns.', img: 111, go: '#work' },
    { id: 'living', k: 'comp', y: 2014, c: 8, r: 0, tag: 'Living Building', t: 'Living Building Challenge', p: 'Chicago, USA', d: 'This entry won an honour prize in the Living Building Challenge competition.', go: '#recognition' },
    { id: 'housing', k: 'comp', y: 2005, c: 0, r: 1, tag: 'Social housing', t: 'Social Housing Competition', p: 'Cairo University, Egypt', d: 'This work won first place in the university’s social housing competition, 2005 to 2007.', go: '#recognition' },
    { id: 'plan', k: 'comp', y: 2004, c: 0, r: 2, tag: 'Urban planning', t: 'Urban planning competition', p: 'International Union of Architects', d: 'I represented Egypt at the International Union of Architects and won first place.', go: '#recognition' },
    { id: 'muscat', k: 'project', u: 1, y: 2009, c: 3, r: 1, tag: 'Muscat centre', t: 'Commercial centre', p: 'Muscat, Oman', d: 'Shops and courtyards gather around a tall tensile spire.', img: 12, go: '#work' },
    { id: 'panter', k: 'project', y: 2017, c: 7, r: 1, tag: 'Panter School', t: 'Panter Elementary School', p: 'Chicago, USA', d: 'I worked with the Chicago team on the design of this LEED elementary school.', go: '#work' },
    { id: 'obour', k: 'comp', y: 2006, c: 0, r: 3, tag: 'Obour centre', t: 'Commercial centre', p: 'Obour City, Egypt', d: 'This design won first place in the competition for a new commercial centre.', go: '#recognition' },
    { id: 'prefab', k: 'comp', u: 1, y: 2012, c: 0, r: 4, tag: 'Prefab house', t: 'Prefabricated house', p: 'Cairo, Egypt', d: 'This house, made from prefabricated parts, won second prize in its competition.', img: 45, go: '#work' },
    { id: 'psplan', k: 'project', y: 2023, c: 4, r: 3, tag: 'Port Said plan', t: 'Port Said urban development plan', p: 'Port Said, Egypt', d: 'I worked on the city’s urban development plan from 2023 to 2026.', go: '#bazar' },
    { id: 'ajman', k: 'project', u: 1, y: 2012, c: 5, r: 4, tag: 'Ajman Center', t: 'Ajman Center', p: 'Ajman, United Arab Emirates', d: 'This exhibition centre combines a domed hall, arcades and a palm-lined court.', img: 113, go: '#work' },
    { id: 'sport', k: 'project', u: 1, y: 2007, c: 6, r: 4, tag: 'Abha sports centre', t: 'Sports centre', p: 'Abha, Saudi Arabia', d: 'The stadium and its courts are cut into the mountain terrain.', img: 116, go: '#work' },
    { id: 'bus', k: 'project', u: 1, y: 2011, c: 7, r: 3, tag: 'Al Ain bus station', t: 'Al Ain bus station', p: 'Al Ain, United Arab Emirates', d: 'Waiting halls fan out in a half circle around a central drop-off, beneath sweeping green roofs.', go: '#work' },
    { id: 'mosque', k: 'project', u: 1, y: 2010, c: 8, r: 3, tag: 'Mosque', t: 'Mosque', p: 'Portfolio design', d: 'Stepped volumes, small domes and twin minarets rise from a palm-lined plaza.', img: 119, go: '#work' },
    { id: 'social', k: 'project', y: 2017, c: 8, r: 4, tag: 'Chicago social centre', t: 'Social centre', p: 'Chicago, USA', d: 'I was part of the design team for this community building in Chicago.', go: '#work' },

    // Licences
    { id: 'leed', k: 'licence', y: 2011, c: 8, r: 1, q: 0, tag: 'LEED AP', t: 'LEED Accredited Professional', p: 'U.S. Green Building Council', d: 'I have been a LEED Accredited Professional, specialising in sustainable building, since 2011.', go: '#career' },
    { id: 'aia', k: 'licence', y: 2016, c: 8, r: 1, q: 1, tag: 'U.S. licence and AIA', t: 'Licensed architect, AIA', p: 'United States', d: 'I am licensed to practise architecture in the United States and a member of the American Institute of Architects.', go: '#career' },
    { id: 'ncarb', k: 'licence', y: 2016, c: 8, r: 1, q: 2, tag: 'NCARB', t: 'NCARB certificate', p: 'National Council of Architectural Registration Boards', d: 'I hold the certificate of the national council that brings together the architectural licensing boards of the United States.', go: '#career' },
    { id: 'health', k: 'licence', y: 2021, c: 8, r: 1, q: 3, tag: 'Healthcare consultant', t: 'Healthcare design consultant', p: 'Egyptian Syndicate of Engineers', d: 'The syndicate recognises me as a consultant in the design of hospitals and healthcare buildings.', go: '#career' },

    // Collaborations
    { id: 'uchicago', k: 'collab', y: 2014, c: 7, r: 2, q: 0, tag: 'University of Chicago', t: 'Urban Scenes', p: 'University of Chicago, USA', d: 'I am a research fellow in a group that studies how the character of places shapes city life.', go: '#research' },
    { id: 'delta', k: 'collab', y: 2019, c: 7, r: 2, q: 1, tag: 'TU Berlin', t: 'Delta Technical-Urban Partnership', p: 'TU Berlin, Mansoura and Tanta universities', d: 'This German-Egyptian partnership works on environmental, social and urban quality in the Nile Delta. It is funded by DAAD.', go: '#research' },
    { id: 'hamburg', k: 'collab', y: 2019, c: 7, r: 2, q: 2, tag: 'HafenCity Hamburg', t: 'German and Egyptian cities through machine learning', p: 'HafenCity University Hamburg and UCL', d: 'As principal investigator, I used machine learning to compare how German and Egyptian cities work. The project was funded by DAAD.', go: '#research' },
    { id: 'ntu', k: 'collab', y: 2022, c: 7, r: 2, q: 3, tag: 'Nottingham Trent', t: 'Students as changemakers', p: 'Nottingham Trent University, UK', d: 'I was principal investigator for this British Council project, in which students proposed what universities should do for climate-resilient communities.', pop: 'ru' },
    { id: 'dresden', k: 'collab', y: 2024, c: 8, r: 2, q: 0, tag: 'TU Dresden', t: 'Inclusive universities', p: 'TU Dresden, Germany', d: 'Two projects funded by DAAD focused on inclusive design in the curriculum and on accessible campuses.', pop: 'ri' },
    { id: 'cambridge', k: 'collab', y: 2024, c: 8, r: 2, q: 1, tag: 'Cambridge', t: 'EAUC Leadership Lab', p: 'University of Cambridge, UK', d: 'I am an alumnus of the 2024 leadership lab on sustainability in education.', go: '#career' },
    { id: 'kassel', k: 'collab', y: 2025, c: 8, r: 2, q: 2, tag: 'Kassel and Tunis', t: 'KassMENA', p: 'University of Kassel and ENAU Tunis', d: 'This €200,000 project, funded by DAAD, works towards a sustainable future for cultural heritage in Germany, Tunisia and Egypt.', pop: 'rk' },
    { id: 'roorkee', k: 'collab', y: 2026, c: 8, r: 2, q: 3, tag: 'ARCH4HEALTH', t: 'ARCH4HEALTH Global', p: 'TU Dresden and IIT Roorkee', d: 'Partners on three continents are working together on inclusive, health-centred architecture.', pop: 'rh' },

    // Activities
    { id: 'talks', k: 'activity', y: 2019, c: 6, r: 3, q: 0, tag: 'Public talks', t: 'How to be a licensed architect abroad', p: 'Studio 34, Cairo', d: 'This open talk drew 2,000 attendees and began a series on practice, healthcare design and AI.', go: '#recognition' },
    { id: 'german', k: 'activity', y: 2019, c: 6, r: 3, q: 1, tag: 'German Architecture Day', t: 'First German Architecture Day in Egypt', p: 'German University in Cairo', d: 'I was an organiser of the day and gave an open lecture on urban technology.', go: '#recognition' },
    { id: 'fathy', k: 'activity', y: 2020, c: 6, r: 3, q: 2, tag: 'Hassan Fathy archive', t: 'Architecture Research Center for Heritage', p: 'Galala University, Egypt', d: 'I founded this centre, which cares for the special collection of the architect Hassan Fathy.', pop: 'lh' },
    { id: 'code', k: 'activity', y: 2020, c: 6, r: 3, q: 3, tag: 'Urban Reform Code', t: 'National Urban Reform Code', p: 'Ministry of Culture, Egypt', d: 'I have served on the code’s committee since 2020. I also head the architecture committee of Dakahlia Governorate.', go: '#recognition' },
    { id: 'earth', k: 'activity', y: 2024, c: 4, r: 4, q: 0, tag: 'Rammed earth', t: 'Rammed earth on campus', p: 'Galala University, Egypt', d: 'Students, architects and engineers built a wall together from compacted earth.', pop: 're', photo: 'g/re2.jpg' },
    { id: 'redsea', k: 'activity', y: 2024, c: 4, r: 4, q: 1, tag: 'Red Sea school', t: 'Climate resilience in the Red Sea', p: 'Winter school, Galala', d: 'Participants spent a week on GIS, climate modelling and field work, with DAAD and the University of Kassel.', pop: 'rr', photo: 'g/rr1.jpg' },
    { id: 'abroad', k: 'activity', y: 2023, c: 4, r: 4, q: 2, tag: 'Students abroad', t: 'Taking students abroad', p: 'Europe, India and Tunisia', d: 'Our students have made thirteen trips since 2023, to cities from Nottingham and Berlin to Rome, and to India and Tunisia.', go: '#programme', photo: 'g/tr1.jpg' },
    { id: 'lines', k: 'activity', y: 2025, c: 4, r: 4, q: 3, tag: 'Lines of Legacy', t: 'Lines of Legacy', p: 'Bayt Yakan, Old Cairo', d: 'This exhibition celebrated the art of hand-drawn architecture.', pop: 'xl', photo: 'g/xl1.jpg' },
    { id: 'aifab', k: 'activity', y: 2025, c: 7, r: 4, q: 0, tag: 'AI to Fabrication', t: 'AI to Fabrication', p: 'With the University of Liverpool', d: 'In four days, students went from an AI-generated model to a fabricated object.', pop: 'rf', photo: 'g/rf1.jpg' },
    { id: 'cdw', k: 'activity', y: 2025, c: 7, r: 4, q: 1, tag: 'Cairo Design Week', t: 'Cairo Design Week', p: 'Heliopolis, Cairo', d: 'The programme had its own pavilion here in 2025. I also gave an open talk in 2024 and joined a panel in 2026.', pop: 'xc', photo: 'g/xc1.jpg' },
    { id: 'mahalla', k: 'activity', y: 2025, c: 7, r: 4, q: 2, tag: 'The Mahalla book', t: 'The Mahalla book', p: 'El-Mahalla El-Kubra, Egypt', d: 'The book follows a hundred years of the Misr Spinning and Weaving Company as a story of modern Egypt.', pop: 'lb', photo: 'g/lb1.jpg' },
    { id: 'big5', k: 'comp', y: 2025, c: 7, r: 4, q: 3, tag: 'Big 5 award', t: 'Big 5 Egypt Impact Award', p: 'Cairo, Egypt', d: 'Bazar Abbas was named Conservation and Heritage Initiative of the Year.', photo: 'img/bazar-award.jpg', go: '#bazar' }
  ];
  const KINDS = { project: 'Projects', comp: 'Competitions and awards', collab: 'Collaborations', licence: 'Licences', activity: 'Activities', study: 'Teaching and research' };
  const ROLES = [
    [2004, 'Architecture graduate of Tanta, and architect at Zuhair Fayez Partnership, Jeddah'],
    [2006, 'Architect at Zuhair Fayez Partnership, with a run of competition wins'],
    [2009, 'Senior architect at UNIT arch group, Cairo'],
    [2012, 'Doctoral researcher and teacher at IIT, Chicago'],
    [2016, 'Ph.D., U.S. licence and project architect at ZPDA, Chicago'],
    [2017, 'Associate architect at Harding Partners, Chicago'],
    [2018, 'Lecturer at Tanta University and the Arab Academy'],
    [2019, 'MBA from Illinois, and principal at UNIT arch group'],
    [2020, 'Founder and director of the architecture programme at Galala University'],
    [2022, 'Leader of the Port Said Recovery Lab at Bazar Abbas'],
    [2024, 'Associate professor at Galala University'],
    [2025, 'Deputy chair of UN SDSN Egypt, and a Big 5 award'],
    [2026, 'Fulbright Egyptian Scholar'],
    [2027, 'Visiting fellow at the Yale School of Architecture']
  ];

  const stage = $('#stage'), tags = $('#tags'), card = $('#card'), range = $('#year'), out = $('#yearout'), role = $('#role'), play = $('#play');
  let year = 2027, chosen = null, kind = '', refresh = () => {}, frame = () => {};

  function setYear(v) {
    year = v;
    range.value = v;
    const whole = Math.floor(v);
    out.textContent = whole;
    role.textContent = ROLES.filter(r => r[0] <= whole).pop()[1];
    range.setAttribute('aria-valuetext', `${whole}. ${role.textContent}`);
    refresh();
  }

  function choose(id) {
    chosen = MARKS.find(m => m.id === id) || null;
    card.hidden = !chosen;
    $('#hero').classList.toggle('open', !!chosen);
    if (chosen) {
      const m = chosen;
      const pic = m.photo || (m.img && `img/${m.img}s.jpg`);
      $('#cardimg').hidden = !pic;
      if (pic) { $('#cardimg').src = pic; $('#cardimg').alt = m.cap || m.t; }
      $('#cardt').textContent = m.t;
      $('#cardp').textContent = m.u ? m.p : `${m.p}, ${m.y}`;
      $('#cardd').textContent = m.d;
      $('#cardgo').href = m.go || '#programme';
      if (m.pop) $('#cardgo').dataset.p = m.pop; else delete $('#cardgo').dataset.p;
      $('#cardgo').textContent = { '#work': 'See the projects', '#programme': 'See the programme', '#research': 'See the research', '#career': 'See the career', '#recognition': 'See the awards', '#bazar': 'See the project', '#placemix': 'See the atlas' }[m.go] || 'Read the story';
      if (year < m.y) setYear(m.y);
      if (innerWidth < 900) card.scrollIntoView({ block: 'nearest', behavior: calm() ? 'auto' : 'smooth' });
    }
    refresh();
  }
  // step through the chapters in order of time, inside the chosen filter
  const TIME = MARKS.map((m, i) => [m, i]).sort((a, b) => a[0].y - b[0].y || a[1] - b[1]).map(x => x[0]);
  const step = d => { const l = TIME.filter(m => !kind || m.k === kind), i = l.indexOf(chosen); choose(l[(i + d + l.length) % l.length].id); };
  $('#cprev').addEventListener('click', () => step(-1)); $('#cnext').addEventListener('click', () => step(1));
  $('#kinds').innerHTML = `<button type="button" aria-pressed="true" data-k="">All ${MARKS.length}</button>` + Object.entries(KINDS).map(([k, n]) => `<button type="button" aria-pressed="false" data-k="${k}">${n} ${MARKS.filter(m => m.k === k).length}</button>`).join('');
  $('#kinds').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    kind = b.dataset.k;
    document.querySelectorAll('#kinds button').forEach(x => x.setAttribute('aria-pressed', x === b));
    if (timer) stop();
    if (chosen && kind && chosen.k !== kind) choose(null);
    frame(); if (kind) setYear(2027); else refresh();
  });
  $('#cardgo').addEventListener('click', () => { if (chosen && chosen.id === 'abroad') self.showPart(0); });
  const shut = () => { const m = chosen; choose(null); if (m.el) { m.el.tabIndex = 0; m.el.focus({ preventScroll: true }); } };
  $('#cardx').addEventListener('click', shut);
  addEventListener('keydown', e => { if (e.key === 'Escape' && chosen) shut(); });

  // Playing the years
  let timer = 0;
  function stop() { cancelAnimationFrame(timer); timer = 0; play.textContent = 'Build it again'; }
  function run() {
    choose(null);
    const t0 = performance.now(), span = 11000;
    play.textContent = 'Pause';
    const step = now => {
      const k = Math.min(1, Math.max(0, (now - t0) / span));
      setYear(2004 + 23 * k);
      if (k < 1) timer = requestAnimationFrame(step); else { setYear(2027); stop(); }
    };
    timer = requestAnimationFrame(step);
  }
  play.addEventListener('click', () => timer ? stop() : run());
  range.addEventListener('keydown', e => { const d = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key]; if (d) { e.preventDefault(); if (timer) stop(); setYear(Math.min(2027, Math.max(2004, Math.round(year) + d))); } });
  range.addEventListener('input', () => { if (timer) stop(); setYear(+range.value); });
  setYear(2027);

  // the same chapters in words, for anyone who would rather read
  $('#citylist').innerHTML = Object.entries(KINDS).map(([k, n]) => `<h3>${n}</h3><ul>${TIME.filter(m => m.k === k).map(m => `<li><b>${m.t}</b><small>${m.u ? m.p : `${m.p}, ${m.y}`}</small>${m.d}</li>`).join('')}</ul>`).join('');

  // Label buttons exist even without 3D, so the chapters stay reachable
  for (const m of MARKS) {
    const b = m.el = document.createElement('button');
    b.type = 'button'; b.textContent = m.tag; b.className = 'tag';
    b.addEventListener('click', () => { if (timer) stop(); choose(m.id); });
    tags.append(b);
  }

  function build3d() {
    const T = THREE, W = 0xffffff;
    const gl = new T.WebGLRenderer({ canvas: $('#city'), alpha: true, antialias: true });
    gl.outputEncoding = T.sRGBEncoding;
    gl.shadowMap.enabled = true;
    gl.shadowMap.type = T.PCFSoftShadowMap;
    gl.shadowMap.autoUpdate = false;
    const scene = new T.Scene(), cam = new T.PerspectiveCamera(20, 1, 10, 500);
    scene.add(new T.HemisphereLight(0xffffff, 0xe0684e, .72));
    const sun = new T.DirectionalLight(0xfff3e0, .62);
    sun.position.set(-62, 80, 38); sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -.0006; sun.shadow.normalBias = .03;
    Object.assign(sun.shadow.camera, { left: -66, right: 66, top: 58, bottom: -58, near: 1, far: 220 });
    scene.add(sun);

    const white = new T.MeshLambertMaterial({ color: W });
    const shade = new T.MeshLambertMaterial({ color: 0xf0c3b6 });
    const dark = new T.MeshLambertMaterial({ color: 0x6e1a10 });
    const lit = new T.MeshLambertMaterial({ color: new T.Color(0xffcf33).convertSRGBToLinear() });
    const two = white.clone(); two.side = T.DoubleSide;
    const faint = new T.MeshLambertMaterial({ color: 0xe58a76 });

    const ground = new T.Mesh(new T.PlaneGeometry(400, 400), new T.ShadowMaterial({ color: 0x4a0d05, opacity: .42 }));
    ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; scene.add(ground);
    const flat = (w, d, x, z, col, y) => { const m = new T.Mesh(new T.PlaneGeometry(w, d), new T.MeshBasicMaterial({ color: new T.Color(col).convertSRGBToLinear() })); m.rotation.x = -Math.PI / 2; m.position.set(x, y, z); scene.add(m); };
    flat(122, 3.6, 0, 2, 0x8d2112, .02);                                   // the canal
    const PX = c => (c - 4) * 10.4, PZ = r => [-26.6, -16, -5.4, 9.4, 20][r];

    // small kit of parts
    let G;
    const add = (geo, x, y, z, mat = white) => { const m = new T.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; m.userData.base = mat; G.add(m); return m; };
    const box = (x, y, z, w, h, d, mat, ry = 0) => { const m = add(new T.BoxGeometry(w, h, d), x, y + h / 2, z, mat); m.rotation.y = ry; return m; };
    const cyl = (x, y, z, r1, h, r2 = r1, mat, seg = 32) => add(new T.CylinderGeometry(r2, r1, h, seg), x, y + h / 2, z, mat);
    const vault = (x, y, z, r, len, axis = 'z', sy = 1) => { const m = add(new T.CylinderGeometry(r, r, len, 28, 1, false, 0, Math.PI), x, y, z); if (axis === 'z') m.rotation.set(Math.PI / 2, 0, Math.PI / 2, 'XYZ'); m.rotation.set(0, 0, 0); m.geometry.rotateY(-Math.PI / 2); m.geometry.rotateX(Math.PI / 2); if (axis === 'x') m.geometry.rotateY(Math.PI / 2); m.geometry.computeBoundingBox(); if (m.geometry.boundingBox.max.y < .01) m.geometry.rotateZ(Math.PI); m.scale.y = sy; return m; };
    const prism = (pts, depth, x, y, z, ry = 0, mat) => { const s = new T.Shape(pts.map(p => new T.Vector2(...p))); const g = new T.ExtrudeGeometry(s, { depth, bevelEnabled: false }); g.translate(0, 0, -depth / 2); const m = add(g, x, y, z, mat); m.rotation.y = ry; return m; };

    const tree = (x, y, z) => { cyl(x, y, z, .08, .6, .08, dark, 6); add(new T.SphereGeometry(.48, 10, 8), x, y + .95, z, shade); };
    const MODEL = {
      tanta() { box(-3, 0, 0, 1.6, 3.4, 6); box(3, 0, 0, 1.6, 3.4, 6); box(0, 0, -2.2, 4.6, 2.8, 1.6); box(0, 0, -.6, 3.4, 1, 1.4, shade); for (let i = 0; i < 5; i++) box(-1.8 + i * .9, .3, -1.35, .22, 2.3, .2, dark); },
      kku() { for (let i = 0; i < 7; i++) { const a = Math.PI * (.06 + i * .147); box(Math.cos(a) * 3.1, 0, -Math.sin(a) * 3.1 + 1, 1.25, 1.3 + (i % 2) * .5, 1.9, white, a); } cyl(3.1, 0, 2.3, 1, 4.6); cyl(3.1, 4.6, 2.3, .75, .5, .75, shade); box(-3, 0, 2.8, .45, 5, .45); cyl(-3, 5, 2.8, .3, .8, 0); cyl(0, 0, 1.4, 1, .15, 1, dark); },
      najran() { box(0, 0, 0, 8.4, .9, 2.6, shade); for (const x of [-2.9, 0, 2.9]) vault(x, .9, 0, 1.55, 3.6, 'z', .62); cyl(3.6, 0, -2.6, .35, 3.6); cyl(3.6, 3.6, -2.6, .55, .7, .85); box(0, .02, 2.9, 8, .06, .7, dark); for (const x of [-2, 1.4]) { box(x, .2, 2.9, 1.7, .28, .28); box(x, .25, 2.9, .4, .1, 1.7); } },
      elmax() { const h = [[-3, -1.6, 1.6], [-1.6, -2.3, 2.3], [-.2, -1.5, 1.4], [1.1, -2.4, 2.9], [-2.6, .4, 1.1], [-.9, .3, 1.7], [.6, .2, 1]]; h.forEach(([x, z, k]) => box(x, 0, z, 1.25, k, 1.3, k > 2 ? shade : white)); cyl(3, 0, 0, .85, 4.4, .5); cyl(3, 4.4, 0, .7, .2, .7, dark); cyl(3, 4.6, 0, .4, .7); cyl(3, 5.3, 0, .5, .5, 0); for (let i = 0; i < 4; i++) { box(-3 + i * 1.8, .05, 2.8, 1.1, .2, .4, dark, .3); } },
      museum() { [[0, 0, 7.6, .5, 7], [.5, -.4, 6, .5, 5.6], [.9, -.9, 4.6, .5, 4.2]].forEach(([x, z, w, h, d], i) => box(x, i * .5, z, w, h, d, i % 2 ? shade : white, .25 * i)); for (const [x, z, a, l, k] of [[-1, .6, .5, 6, 1.5], [1.4, -1, -.45, 5, 2.2], [.6, 1.6, 1.15, 4.4, 1.2]]) prism([[-l / 2, 0], [l / 2, 0], [l / 2, k], [-l / 2, .3]], 1.05, x, 1.2, z, a); },
      kfh() { for (let i = 0; i < 7; i++) { box(0, i * 1.05, 0, 6.8 - i * .62, .85, 4.2 - i * .22); box(0, i * 1.05 + .85, 0, 6.3 - i * .62, .2, 3.7 - i * .22, dark); } box(0, 0, -1.2, 1.9, 9, 1.7); box(0, 0, 3, 7.8, .9, 1.3, shade); },
      school() { box(0, 0, -2.8, 7.4, 2, 1.2); for (const x of [-2.9, 0, 2.9]) { box(x, 0, .2, 1.3, 1.7, 5); box(x, 1.7, .2, 1, .25, 4.4, shade); } box(1.45, 0, 1.6, 1.8, .9, 1, shade); cyl(-1.45, 0, .8, .55, .5, .55, dark); },
      ramses() { box(0, 0, -1.6, 7.6, 1.8, 2.2); vault(0, 1.8, -1.6, 1.15, 7.6, 'x', 1); box(-3.2, 0, .2, 1.1, 4.6, 1.1); cyl(-3.2, 4.6, .2, .78, .9, 0, shade, 4).rotation.y = Math.PI / 4; for (let i = 0; i < 4; i++) box(.9, .02, .8 + i * .8, 6.2, .07, .2, dark); box(1.6, .1, 1.6, 3.6, .5, .5); box(0, .1, 3.2, 3.4, .5, .5); },
      matrouh() { for (let i = 0; i < 6; i++) box(-3.1 + i * 1.24, 0, -1.9, .22, 1.3, .22, shade); box(0, 1.3, -1.9, 7.4, 2, 1.9); for (let i = 0; i < 9; i++) box(-3.2 + i * .8, 1.6, -.93, .3, 1.4, .06, dark); cyl(-.6, 0, 1.8, 2.1, .28); cyl(-.6, .28, 1.8, 1.8, .03, 1.8, dark); for (const [x, z] of [[2.5, .8], [3.2, 2.4], [2, 3]]) cyl(x, 0, z, .8, 1.5, 0, white, 8); },
      iit() { box(0, 0, 0, 8, .35, 4.6, shade); box(0, .35, 0, 7.4, 1.7, 4.1, dark); box(0, 2.05, 0, 7.8, .28, 4.5); for (let i = 0; i < 4; i++) { const x = -3 + i * 2; box(x, 2.33, 0, .2, .55, 4.9); box(x, 0, 2.4, .2, 2.6, .2); box(x, 0, -2.4, .2, 2.6, .2); } for (let i = 0; i < 13; i++) box(-3.6 + i * .6, .35, 2.07, .07, 1.7, .07); box(0, 0, 3, 2.8, .18, 1.1); },
      chicago() { const q = [[-.7, -.7, 9.2], [.7, -.7, 7.4], [-.7, .7, 11.4], [.7, .7, 8.6]]; q.forEach(([x, z, h]) => box(x - 1.6, 0, z - 1, 1.36, h, 1.36)); cyl(-2.5, 11.4, -.5, .07, 2.2, .04); cyl(-2, 11.4, -.1, .07, 1.7, .04); box(2, 0, -1.8, 1.9, 6.4, 1.9, shade); prism([[-1, 0], [1, 0], [1, 7.3], [-1, 5.9]], 1.6, 2.4, 0, 1.6); cyl(-.4, 0, 2.7, .85, 4.8, .85, white, 24); for (let i = 0; i < 8; i++) cyl(-.4, .5 + i * .55, 2.7, 1, .16, 1, shade, 24); },
      taibah() { [[8, .8, 5.6], [7.2, .8, 4.6], [6.4, .8, 3.8]].forEach(([w, h, d], i) => box(0, i * .8, 1 - i * .5, w, h, d, i % 2 ? white : shade)); box(0, 2.4, -1, 5.8, 3, 1.8); box(-2.6, 2.4, -.2, 1.3, 3.5, 2.5); box(2.6, 2.4, -.2, 1.3, 3.5, 2.5); box(0, 2.4, 0, 1.7, 2.6, .6, dark); },
      galala() { box(0, 0, 0, 8.6, .7, 8, shade); for (let i = 0; i < 20; i++) box(-1.5, .7 + i * .44, -1.2, 3.1 - i * .05, .32, 3.1 - i * .05, white, i * .085); const f = [[0, 0], [1, 1.5], [2, .5], [3, 1.8], [4, .7], [4, 0]]; prism(f.map(([x, y]) => [x - 2, y]), 2.6, 1.9, .7, 2.2, 0); box(2.6, .7, -2.1, 2.2, 1.7, 2.4); for (let i = 0; i < 4; i++) box(1.8 + i * .55, 2.4, -2.1, .12, .5, 2.4, dark); },
      zip() { for (let i = 0; i < 11; i++) for (let j = 0; j < 11; j++) { const a = Math.hypot(i - 3.5, j - 6) / 3, b = Math.hypot(i - 8, j - 3) / 2.1, h = .2 + 4.4 * Math.exp(-a * a) + 3 * Math.exp(-b * b) + ((i * 7 + j * 13) % 5) * .09; box((i - 5) * .76, 0, (j - 5) * .76, .56, h, .56, h > 2.4 ? white : shade); } },
      bazar() { box(0, 0, 0, 8, .25, 6, shade); for (const z of [-1, 1]) { for (let i = 0; i < 9; i++) box(-3.7 + i * .925, .25, z * 2.6, .24, 1.7, .24); box(0, 1.95, z * 2.6, 7.7, .3, .5); box(0, .25, z * 1.8, 7.4, 2.2, .7, dark); } prism([[-2.9, 0], [2.9, 0], [1.1, 1], [-1.1, 1]], 7.8, 0, 2.3, 0, Math.PI / 2); prism([[-1, 0], [1, 0], [0, .9]], 6.6, 0, 3.55, 0, Math.PI / 2); box(0, 3.2, 0, 6.6, .4, 1.5, dark); box(4, .25, 0, .4, 3.6, 2.4); cyl(4.05, 2.9, 0, .1, .01); },
      taif() { box(0, 0, 0, 7.8, .25, 4.6, shade); for (let i = 0; i < 9; i++) for (const z of [-1.9, 1.9]) box(-3.5 + i * .875, .25, z, .13, 2, .13); box(0, 2.25, 0, 8, .26, 4.7); box(0, .25, 0, 6.2, 1.8, 2.6, dark); box(3, 0, -3.3, 1, 8, .8); box(3, 6.6, -2.88, .5, .8, .06, dark); },
      sdsn() { cyl(0, 0, 0, 4.1, .3, 4.1, shade, 48); for (let i = 0; i < 17; i++) { const a = i / 17 * Math.PI * 2; box(Math.cos(a) * 3.3, .3, Math.sin(a) * 3.3, .72, 2.2 + 2.1 * (1 + Math.sin(a * 2 + .6)) / 2, .72, i % 2 ? shade : white, -a); } cyl(0, .3, 0, 1.3, .9); add(new T.SphereGeometry(1.3, 28, 14, 0, 7, 0, Math.PI / 2), 0, 1.2, 0); },
      yale() { for (const [x, z, h] of [[-2.9, -2, 6.4], [2.9, -2, 7.4], [-2.9, 2, 5.4], [2.9, 2, 6]]) { box(x, 0, z, 1.4, h, 1.4); for (let i = -2; i < 3; i++) box(x + i * .28, 0, z + .74, .1, h, .1, shade); } [[.5, 5.6, 4.9], [1.9, 6.4, 4.2], [3.4, 5.2, 5.2], [4.9, 5.9, 3.8]].forEach(([y, w, d], i) => box(0, y, 0, w, .75, d)); box(0, 0, 0, 4.8, 5.3, 3.2, dark); },
      bank() { box(0, 0, 0, 7.6, .8, 6, shade); box(-1, .8, 0, 4.4, 6.4, 4.4); for (let i = 0; i < 6; i++) box(-1, 1.5 + i, 2.22, 3.9, .5, .06, dark); cyl(2.4, .8, .6, 1.3, 4.2); cyl(2.4, 5, .6, 1.5, .3, 1.5, shade); },
      library() { for (let i = 0; i < 4; i++) box(0, i * .3, 1 - i * .25, 8.4 - i * .5, .3, 6 - i * .5, i % 2 ? white : shade); box(0, 1.2, -.3, 2, 5, 3.4, dark); box(-1.2, 1.2, -.3, .4, 5.6, 3.8); box(1.2, 1.2, -.3, .4, 5.6, 3.8); prism([[-4, 1.1], [-1, .6], [-1, 2.6], [-4, 2.9]], 2.8, 0, 1.2, 0); prism([[1.2, .4], [4, 1.2], [4, 3.2], [1.2, 2.6]], 2.8, 0, 1.2, 0); },
      transport() { box(0, 0, 0, 8.2, .6, 6.4, shade); box(-2, .6, -.4, 2.4, 6.6, 4.4); box(2, .6, -.4, 2.4, 6.6, 4.4); box(0, 5, -.4, 2, 1.4, 3.6, shade); box(0, 2.2, -.4, 2, 1, 3.6, shade); for (const x of [-2, 2]) for (let i = 0; i < 5; i++) box(x, 1.3 + i * 1.15, 1.82, 1.9, .5, .06, dark); },
      beirut() { box(0, 0, 0, 8, .3, 6, shade); prism([[-3.8, 0], [1, 0], [3, 4.6], [-.4, 5.6], [-3.8, 3.2]], 3, 0, 1.4, -1.2); for (let i = 0; i < 8; i++) box(3.4 - i * .45, .3, 1.7, .45, .35 + i * .42, 2.2, i % 2 ? shade : white); for (let i = 0; i < 5; i++) box(-3.4 + i * .8, .3, .3, .14, 1.2, .14, dark); },
      neuro() { box(0, 0, .6, 8, 1, 5.6, shade); for (const a of [0, 2.09, 4.19]) { const m = box(Math.cos(a) * 1.7, 1, Math.sin(a) * 1.7 - .2, 3.6, 4.2, 1.7); m.rotation.y = -a; } cyl(0, 1, -.2, 1.5, 5.4); cyl(0, 6.4, -.2, 1, .2, 1, dark); box(0, 6.62, -.2, 1.3, .06, .35); box(0, 6.62, -.2, .35, .06, 1.3); },
      tower() { cyl(0, 0, 0, 3.4, .5, 3.4, shade); cyl(0, .5, 0, 1.1, 8.4, .55); for (const a of [0, 2.09, 4.19]) { const m = box(Math.cos(a) * 1.15, .5, Math.sin(a) * 1.15, .28, 9, .8); m.rotation.y = -a; } cyl(0, 8.6, 0, .8, .9, 1.9); cyl(0, 9.5, 0, 1.9, .5, 1.5, dark); cyl(0, 10, 0, 1.3, .5, .3); cyl(0, 10.5, 0, .1, 2.6, .02); },
      dallas() { box(0, 0, 0, 8, .5, 6, shade); box(-.9, .5, 0, 5.2, 4.4, 4); for (let i = 0; i < 9; i++) box(-3.2 + i * .58, .8, 2.02, .2, 3.8, .06, dark); box(2.9, .5, .3, 1.8, 6, 3, shade); box(-.9, 4.9, 0, 5.8, .25, 4.6); },
      water() { cyl(0, 0, 0, 3.6, .4, 3.6, shade); for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283; box(Math.cos(a) * 2.3, .4, Math.sin(a) * 2.3, .36, 3.6, .36); } cyl(0, .4, 0, .9, 3.6, .9, dark); cyl(0, 4, 0, 2.5, 3.2, 2.8); for (let i = 0; i < 3; i++) cyl(0, 4.6 + i * .8, 0, 2.72 + i * .05, .2, 2.72 + i * .05, shade); prism([[-2.4, 0], [0, 0], [0, 1], [-2.4, 2.6]], 2.4, 0, 7.2, 0, .6); },
      living() { box(0, 0, 0, 7.6, .4, 6, shade); box(0, .4, -.2, 5.6, 3.6, 3.6); for (let i = 0; i < 4; i++) box(-2 + i * 1.33, .8, 1.63, .8, 2.6, .06, dark); prism([[-3.6, 0], [3.6, 1.7], [3.6, 2], [-3.6, .3]], 5.4, 0, 4, -.2); for (let i = 0; i < 5; i++) tree(-3.2 + i * 1.6, .4, 2.5); },
      housing() { for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) { const h = 2.2 + ((i + j) % 3) * .9; box(-2.7 + i * 2.7, 0, -1.9 + j * 3.8, 2, h, 2.1, (i + j) % 2 ? shade : white); box(-2.7 + i * 2.7, h, -2.2 + j * 3.8, 1, .7, 1.1); box(-2.7 + i * 2.7, .5, -.82 + j * 3.8, 1.2, .9, .06, dark); } tree(-1.3, 0, 0); tree(1.4, 0, 0); },
      plan() { box(0, 0, 0, 8, .35, 8, shade); for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) if (i !== j) box(-3 + i * 1.5, .35, -3 + j * 1.5, 1, .4 + 2.2 * Math.exp(-((i - 3) ** 2 + (j - 1) ** 2) / 3), 1); const d = box(0, .36, 0, 10, .05, .5, dark); d.rotation.y = -Math.PI / 4; },
      muscat() { box(-2.6, 0, -.6, 2.6, 2.6, 4.4); box(2.6, 0, -.6, 2.6, 2.6, 4.4); box(0, 0, -2.4, 3, 1.8, 1.6, shade); for (const x of [-2.6, 2.6]) { box(x, .2, 1.63, .9, 1.7, .06, dark); box(x, 2.6, .8, 2.9, .3, 1.8, shade); } const p = add(new T.LatheGeometry([[2.5, 0], [1.3, 1], [.7, 2.6], [.35, 4.8], [.1, 7.4], [0, 8]].map(q => new T.Vector2(...q)), 8), 0, 1.4, .8, two); cyl(0, 0, .8, .14, 11); },
      panter() { box(0, 0, -1.6, 8, 2.2, 2.4); box(-2.8, 0, 1, 2.2, 1.6, 3, shade); box(1.8, 0, 1.2, 3.8, 2.8, 2.6); for (let i = 0; i < 7; i++) box(-3.4 + i * 1.1, .7, -.37, .6, .9, .06, dark); for (let i = 0; i < 3; i++) box(.7 + i * 1.1, .5, 2.52, .7, 1.7, .06, dark); tree(-.6, 0, 1); tree(-.6, 0, 2.6); },
      obour() { cyl(-2, 0, .6, 2.2, 3, 2.5); cyl(-2, 3, .6, 2.7, .3, 2.7, shade); box(1.9, 0, -.6, 4.4, 2.2, 4); box(1.9, 2.2, -.6, 4.8, .3, 4.4, shade); for (let i = 0; i < 5; i++) box(.3 + i * .8, .3, 1.42, .5, 1.5, .06, dark); box(3.4, 0, 2.6, .5, 5, .5); },
      prefab() { const c = [[0, 0, 0], [1, 0, 0], [0, 1, 0], [-1, 0, 1], [0, 0, 1], [1, 1, 1], [0, 2, 0], [-1, 1, 1]]; c.forEach(([x, y, z], i) => box(x * 2.3, y * 1.75, z * 2.3 - 1, 2.1, 1.6, 2.1, i % 3 === 1 ? shade : white)); c.slice(3, 6).forEach(([x, y]) => box(x * 2.3, y * 1.75 + .4, 2.37, 1.1, .8, .06, dark)); },
      psplan() { box(0, 0, 0, 8.4, .25, 7.4, shade); for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) { const x = -3 + i * 2, z = -2.4 + j * 2.2; box(x, .25, z, 1.4, .9 + ((i * 5 + j * 3) % 4) * .35, 1.5); box(x, .25, z + .8, 1.5, .5, .14, dark); } cyl(3.5, .25, 3, .5, 3.2, .35); cyl(3.5, 3.45, 3, .45, .7, 0, shade); },
      ajman() { box(-2, 0, 0, 4, 1.4, 5.6); box(2.2, 0, 0, 3.4, 2.2, 3.4); const d = add(new T.SphereGeometry(1.5, 28, 14, 0, 7, 0, Math.PI / 2), 2.2, 2.2, 0); for (let i = 0; i < 6; i++) box(-3.6 + i * .7, .1, 2.82, .35, 1, .06, dark); for (let i = 0; i < 3; i++) box(1.2 + i, .1, 1.72, .6, 1.5, .06, dark); for (let i = 0; i < 4; i++) tree(-3.2 + i * 1.1, 1.4, -.8 + (i % 2)); },
      sport() { const o = (r1, r2, h, y, m) => { const g = add(new T.CylinderGeometry(r2, r1, h, 40, 1, true), 0, y + h / 2, 0, two); g.scale.set(1.25, 1, .9); return g; }; const f = cyl(0, 0, 0, 2.4, .12, 2.4, dark, 40); f.scale.set(1.25, 1, .9); for (let i = 0; i < 4; i++) { o(2.4 + i * .4, 2.4 + i * .4, .5, i * .5); const r = add(new T.RingGeometry(2.4 + i * .4, 2.8 + i * .4, 40), 0, .5 + i * .5, 0, shade); r.rotation.x = -Math.PI / 2; r.scale.set(1.25, .9, 1); } o(3.6, 3.9, 2.5, 0); for (let i = 0; i < 2; i++) box(i ? 4.4 : -4.4, 0, -2.6, .25, 5, .25); },
      bus() { cyl(0, 0, -.6, 1.7, 2.6); cyl(0, 2.6, -.6, 2.1, .25, 2.1, shade); for (let i = 0; i < 7; i++) { const a = .25 + i * .44; const m = box(Math.cos(a) * 3.1, .9, Math.sin(a) * 3.1 - .6, 2.3, .18, 1); m.rotation.y = -a; cyl(Math.cos(a) * 3.8, 0, Math.sin(a) * 3.8 - .6, .09, .9); if (i % 2) { const b = box(Math.cos(a) * 3.3, .05, Math.sin(a) * 3.3 - .6, 1.5, .6, .5, dark); b.rotation.y = -a; } } },
      mosque() { box(0, 0, 0, 7.6, .3, 7.2, shade); box(-.6, .3, -1, 4.6, 2.2, 4); box(-.6, 2.5, -1, 3.2, .9, 2.8); add(new T.SphereGeometry(1.2, 28, 14, 0, 7, 0, Math.PI / 2), -.6, 3.4, -1); for (let i = 0; i < 4; i++) box(-2.3 + i * 1.13, .4, 1.02, .6, 1.5, .06, dark); box(2.8, .3, 1.6, .8, 6.6, .8); cyl(2.8, 6.9, 1.6, .4, 1.3, 0); box(-3.2, .3, 2.4, .8, 6.6, .8); cyl(-3.2, 6.9, 2.4, .4, 1.3, 0); },
      social() { vault(0, .9, -1, 2, 7.4, 'x', .6); box(0, 0, -1, 7.4, .9, 4); box(0, 0, 2.2, 4, 1.5, 2, shade); for (let i = 0; i < 4; i++) box(-1.4 + i * .95, .3, 3.22, .5, .9, .06, dark); tree(-3.1, 0, 2.6); tree(3.1, 0, 2.6); },

      leed() { cyl(0, 0, 0, 3.4, .8, 3.4, shade); cyl(0, .8, 0, 2.5, 2, 2.5); cyl(0, 2.8, 0, 1.6, 2, 1.6, shade); for (let i = 0; i < 9; i++) { const a = i * .698; tree(Math.cos(a) * 2.9, .8, Math.sin(a) * 2.9); } for (let i = 0; i < 5; i++) { const a = i * 1.256; tree(Math.cos(a) * 2, 2.8, Math.sin(a) * 2); } cyl(0, 4.8, 0, .2, 1.6, .2); add(new T.SphereGeometry(1.5, 20, 14), 0, 7, 0); },
      aia() { box(0, 0, 0, 7.4, .6, 7.4, shade); cyl(0, .6, 0, 3, 1.5); cyl(0, 2.1, 0, 2.6, .6, 1, shade); cyl(0, 2.7, 0, .8, 3.4, .6); add(new T.SphereGeometry(1.35, 24, 16), 0, 7, 0); },
      ncarb() { box(0, 0, 0, 7, .6, 4, shade); box(0, .6, 0, 6, 7.6, .9); box(0, 1.1, .5, 5, 6.6, .1, dark); for (let i = 0; i < 4; i++) box(-.3, 6 - i * 1, .6, 3.6 - (i % 2), .35, .1); cyl(1.6, 1.3, .6, .8, .3).rotation.x = 0; box(1.6, 1.5, .62, 1.3, 1.3, .14, lit); },
      health() { box(0, 0, 0, 7.4, .6, 7.4, shade); box(0, .6, 0, 2.3, 5.6, 6.6); box(0, .6, 0, 6.6, 5.6, 2.3); box(0, 6.2, 0, 1.2, .2, 4.4, dark); box(0, 6.2, 0, 4.4, .2, 1.2, dark); },

      uchicago() { box(0, 0, 0, 7.6, .5, 5, shade); box(-.8, .5, 0, 5, 3, 3); prism([[-1.7, 0], [1.7, 0], [0, 1.9]], 5, -.8, 3.5, 0, Math.PI / 2); box(2.7, .5, 0, 1.9, 6.4, 1.9); for (const [x, z] of [[1.95, -.75], [3.45, -.75], [1.95, .75], [3.45, .75]]) cyl(x, 6.9, z, .25, 1.4, 0); for (let i = 0; i < 4; i++) box(-2.7 + i * 1.2, 1, 1.52, .5, 1.8, .06, dark); },
      delta() { for (let i = 0; i < 6; i++) { cyl(-3 + i * 1.2, 0, 1, .3, 4); cyl(-3 + i * 1.2, 0, -1, .3, 4); } box(0, 4, 0, 7.6, 1, 3.2); box(0, 5, 0, 4, .9, 2.2, shade); box(0, 5.9, 0, 1.8, 1, 1.4); },
      hamburg() { box(0, 0, 0, 7.6, 3, 4, dark); prism([[-3.8, 0], [3.8, 0], [3.8, 4], [2.2, 2.6], [.4, 3.8], [-1.4, 2.4], [-3.8, 5]], 3.9, 0, 3, 0); for (let i = 0; i < 6; i++) box(-3.1 + i * 1.25, 3.6, 1.97, .6, 1.2, .06, dark); },
      ntu() { box(0, 0, 0, 7.4, .5, 5.4, shade); box(0, .5, -.6, 6.6, 3.2, 3.4); box(0, 3.7, -.6, 2.4, 1.2, 2.4, shade); cyl(0, 4.9, -.6, 1, .9); add(new T.SphereGeometry(1, 22, 12, 0, 7, 0, Math.PI / 2), 0, 5.8, -.6); for (let i = 0; i < 6; i++) cyl(-2.5 + i, .5, 1.6, .22, 2.8); box(0, 3.3, 1.6, 6, .5, .8); },
      dresden() { cyl(0, 0, 0, 2.9, 3.6, 2.9, white, 8); cyl(0, 3.6, 0, 3.1, .3, 3.1, shade, 8); const b = add(new T.SphereGeometry(2.3, 26, 16, 0, 7, 0, Math.PI / 2), 0, 3.9, 0); b.scale.y = 1.35; cyl(0, 6.9, 0, .6, 1.2); cyl(0, 8.1, 0, .6, .7, 0, shade); for (const a of [.78, 2.36, 3.93, 5.5]) cyl(Math.cos(a) * 2.9, 0, Math.sin(a) * 2.9, .5, 5.2, .4); },
      cambridge() { box(0, 0, 0, 3.6, 4.4, 7); prism([[-1.8, 0], [1.8, 0], [0, 1.2]], 7, 0, 4.4, 0); for (const x of [-1.9, 1.9]) for (const z of [-3.4, 3.4]) { cyl(x, 0, z, .45, 6.6, .4, white, 8); cyl(x, 6.6, z, .45, 1.4, 0, shade, 8); } for (let i = 0; i < 5; i++) for (const x of [-1.83, 1.83]) box(x, .8, -2.4 + i * 1.2, .06, 3, .6, dark); },
      kassel() { box(0, 0, 0, 8, .5, 5, shade); box(0, .5, -.4, 7, 2.6, 3); box(0, .5, .6, 2.6, 3.4, 2.4); prism([[-1.5, 0], [1.5, 0], [0, 1.1]], 2.6, 0, 3.9, .6); for (let i = 0; i < 4; i++) cyl(-.95 + i * .63, .5, 2, .16, 3.2); for (const x of [-2.5, 2.5]) for (let i = 0; i < 3; i++) box(x - .7 + i * .7, 1.1, 1.13, .35, 1.3, .06, dark); add(new T.SphereGeometry(.9, 20, 12, 0, 7, 0, Math.PI / 2), -2.7, 3.1, -.6); },
      roorkee() { for (const [x, z, h] of [[-2.2, 1.2, 4], [2.2, 1.2, 5.2], [0, -2, 6.4]]) { cyl(x, 0, z, 1.7, h); cyl(x, h, z, 1.7, .2, 1.7, dark); box(x, h + .2, z, 1.6, .15, .45); box(x, h + .2, z, .45, .15, 1.6); } const r = add(new T.TorusGeometry(2.6, .28, 8, 30), 0, 3, .1, shade); r.rotation.x = Math.PI / 2; },

      talks() { for (let i = 0; i < 5; i++) { const g = add(new T.CylinderGeometry(1.8 + i * .55, 1.8 + i * .55, .55 * (i + 1), 32, 1, false, 0, Math.PI), 0, .275 * (i + 1), 0, i % 2 ? shade : white); g.rotation.y = Math.PI / 2; g.scale.y = 1; } cyl(0, 2.9, .9, .02, .02); box(0, 0, 1.6, 4, .5, 1.8, dark); box(0, .5, 2.3, 4.6, 3.4, .25); box(0, .5, 1.5, .5, .9, .4); },
      german() { for (const x of [-3, 0, 3]) { box(x, 0, 0, .35, 6.4, .35, shade); box(x + .95, 3.4, 0, 1.6, 2.8, .12, x ? white : lit); } box(0, 0, 0, 7.8, .5, 3.4, shade); },
      fathy() { box(0, 0, 0, 7.4, .3, 6.4, shade); box(-1.8, .3, -1, 3, 2, 3); add(new T.SphereGeometry(1.45, 26, 14, 0, 7, 0, Math.PI / 2), -1.8, 2.3, -1); vault(1.8, 1.5, -1, 1.2, 3, 'z', 1.1); box(1.8, .3, -1, 2.5, 1.3, 3); box(-1.8, .3, 1.8, 3, 1.2, 1.6); box(3.2, .3, 2, .8, 4, .8); add(new T.SphereGeometry(.45, 16, 10, 0, 7, 0, Math.PI / 2), 3.2, 4.3, 2); box(-1.8, .4, .52, .9, 1.4, .06, dark); },
      code() { [[0, 6.6, 0], [.3, 6.2, .12], [-.2, 6.4, -.1], [.15, 5.6, .2]].forEach(([x, w, a], i) => { box(x, i * 1.15, 0, w, 1, 4.6, i % 2 ? dark : white, a); }); box(0, 4.6, 0, 3, .15, 3.4, shade); const p = cyl(1.2, 4.75, .4, .2, 3.4); p.rotation.z = -.5; },
      earth() { for (const [x, w, h] of [[-1.7, 3.4, 6], [1.9, 2.6, 4]]) for (let i = 0; i < h; i++) box(x, i * .85, 0, w, .85, 2.6, [white, shade, dark, shade, white, shade][(i + (x > 0 ? 1 : 0)) % 6]); box(0, 0, 2.6, 6, .25, 1.6, shade); },
      redsea() { for (const [x, z, r, h] of [[-2, -1.8, 2.3, 5], [1.2, -2, 2.6, 6.6], [3, -1.2, 1.5, 3.4]]) cyl(x, 0, z, r, h, 0, white, 5); for (let i = 0; i < 4; i++) { const t = add(new T.TorusGeometry(.95, .2, 6, 16, Math.PI), -2.9 + i * 1.9, 0, 2.2, dark); } box(0, 0, 2.2, 8, .12, 2, shade); },
      abroad() { for (let i = 0; i < 6; i++) box(-3 + i * 1.2, 0, 0, .5, 3.6, 2); box(0, 3.6, 0, 7.2, 1, 2.4); box(0, 4.6, 0, 3, .7, 1.7, shade); const p = box(0, 7.4, 0, 3.6, .45, .45); box(.1, 7.5, 0, .9, .14, 3.4); box(-1.6, 7.6, 0, .4, .8, .12); cyl(0, 5.3, 0, .07, 2.1); },
      lines() { box(0, 0, 0, 7.6, .3, 7, shade); box(0, .3, -2.6, 7, 3.4, 1.6); box(-2.8, .3, .4, 1.4, 3, 4.6); box(2.8, .3, .4, 1.4, 3, 4.6); for (const x of [-1.3, 1.3]) { box(x, 1.8, -1.6, 1.3, 1.3, .5, dark); } for (let i = 0; i < 3; i++) box(-1.3 + i * 1.3, .3, -1.78, .6, 1.2, .06, dark); const p = cyl(.4, .5, 1.6, .18, 4.6); p.rotation.z = .6; },
      aifab() { cyl(0, 0, 0, 2.6, .6, 2.6, shade); cyl(0, .6, 0, 1.2, 1.4); const a = box(.9, 1.6, 0, .9, 4, .9); a.rotation.z = -.35; add(new T.SphereGeometry(.75, 18, 12), 1.65, 5.4, 0, dark); const b = box(-.1, 5.4, 0, .7, 4, .7); b.rotation.z = 1.25; b.position.set(-.1, 6, 0); cyl(-2, 4.3, 0, .1, 1.7, .3, dark); cyl(-2, .0, 0, 1.3, 2.2, .5, white, 6); },
      cdw() { box(0, 0, 0, 7.4, .3, 5, shade); for (const x of [-3.5, -1.2, 1.2, 3.5]) for (const z of [-2.3, 2.3]) box(x, .3, z, .25, 5, .25); for (const z of [-2.3, 2.3]) box(0, 5.2, z, 7.3, .28, .28); for (const x of [-3.5, 3.5]) box(x, 5.2, 0, .28, .28, 4.7); add(new T.IcosahedronGeometry(1.5, 0), 0, 2.2, 0, lit); box(0, .3, -2.2, 7, 4.6, .1, dark); },
      mahalla() { box(0, 0, .6, 7.6, 2.4, 4.6); for (let i = 0; i < 4; i++) prism([[-.95, 0], [.95, 0], [.95, 1.3]], 4.6, -2.85 + i * 1.9, 2.4, .6, 0, i % 2 ? shade : white); cyl(2.6, 0, -2.6, .7, 8, .45); cyl(2.6, 7.2, -2.6, .62, .4, .62, dark); for (let i = 0; i < 6; i++) box(-3.1 + i * 1.25, .7, 2.92, .7, 1, .06, dark); },
      big5() { box(0, 0, 0, 5, 1.6, 3.4, dark); box(0, 1.6, 0, 3.6, .3, 2.2, lit); const z = [[-.2, 7.2, 3, .9], [-1.25, 5.3, .9, 2], [0, 4.5, 3.4, .9], [1.25, 2.6, .9, 2], [-.2, 1.9, 3.4, .8]]; z.forEach(([x, y, w, h]) => box(x, y, 0, w, h, .9, lit)); }
    };

    // one mesh per material in each model, so a city this size stays light to draw
    function weld(g) {
      const by = new Map();
      for (const o of g.children) { o.updateMatrix(); const q = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry; q.applyMatrix4(o.matrix); by.set(o.userData.base, [...(by.get(o.userData.base) || []), q]); }
      g.clear();
      for (const [mat, list] of by) {
        const geo = new T.BufferGeometry();
        for (const k of ['position', 'normal']) { const a = new Float32Array(list.reduce((n, q) => n + q.attributes[k].array.length, 0)); let at = 0; for (const q of list) { a.set(q.attributes[k].array, at); at += q.attributes[k].array.length; } geo.setAttribute(k, new T.BufferAttribute(a, 3)); }
        const o = new T.Mesh(geo, mat); o.castShadow = o.receiveShadow = true; o.userData.base = mat; g.add(o);
      }
    }
    const all = [];
    for (const m of MARKS) {
      G = m.g = new T.Group();
      MODEL[m.id]();
      weld(G);
      m.s = m.q === undefined ? 1 : .5;
      m.x = PX(m.c) + (m.q === undefined ? 0 : m.q % 2 ? 2.4 : -2.4); m.z = PZ(m.r) + (m.q === undefined ? 0 : m.q > 1 ? 2.4 : -2.4);
      m.top = new T.Box3().setFromObject(G).max.y * m.s;
      G.position.set(m.x, 0, m.z); m.g1 = 1; scene.add(G); all.push(G);
    }

    // everyday city around the landmarks
    let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const blocks = [], taken = new Set(MARKS.map(m => m.c + ',' + m.r));
    for (let c = -2; c < 11; c++) for (let r = -1; r < 6; r++) {
      if (taken.has(c + ',' + r)) continue;
      const edge = c < 0 || c > 8 || r < 0 || r > 4;
      const z0 = r < 0 ? -37.2 : r > 4 ? 30.6 : PZ(r);
      for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) {
        if (rnd() < (edge ? .48 : .2)) continue;
        blocks.push({ x: PX(c) + (i - 1.5) * 2.2, z: z0 + (j - 1.5) * 2.2, w: 1.1 + rnd() * .8, d: 1.1 + rnd() * .8, h: .4 + rnd() * rnd() * (edge ? 2 : 3.4), y: 2004 + rnd() * 22 });
      }
    }
    const inst = new T.InstancedMesh(new T.BoxGeometry(1, 1, 1).translate(0, .5, 0), new T.MeshLambertMaterial({ color: 0xe58a76 }), blocks.length);
    inst.castShadow = inst.receiveShadow = true; scene.add(inst);
    for (let c = 0; c < 8; c++) { G = new T.Group(); box(PX(c) + 5.2, .15, 2, 1.1, .22, 5, shade); scene.add(G); }

    const ease = k => k < 0 ? 0 : k > 1 ? 1 : 1 - Math.pow(1 - k, 3);
    const M4 = new T.Matrix4();
    function grow() {
      for (const m of MARKS) { const k = ease((year - m.y + (year >= 2027 ? 2 : .05)) / 1.1); m.g1 = k; m.g.visible = k > .01; m.g.scale.set(m.s, m.s * Math.max(k, .01), m.s); }
      blocks.forEach((b, i) => { const k = b.off ? .001 : Math.max(.001, ease((year - b.y) / 1)); M4.makeScale(b.w * (k > .01 ? 1 : 0), b.h * k, b.d * (k > .01 ? 1 : 0)).setPosition(b.x, 0, b.z); inst.setMatrixAt(i, M4); });
      inst.instanceMatrix.needsUpdate = true;
      for (const m of MARKS) m.g.children.forEach(o => { const b = o.userData.base; o.material = chosen === m ? (b === white || b === two ? lit : b) : kind && m.k !== kind ? faint : b; });
      gl.shadowMap.needsUpdate = true;
    }

    let w = 1, h = 1, wide = true, spin = .5, want = .5, pan = 0, panz = 0, zoom = 1, near = 1, queued = false;
    const aim = new T.Vector3(0, 0, -3), goal = new T.Vector3(), v = new T.Vector3();
    // keep the small blocks out from behind the headline and the year
    function clear() {
      const home = stage.getBoundingClientRect(), a = $('#title').getBoundingClientRect(), b = out.getBoundingClientRect();
      let changed = false;
      for (const k of blocks) {
        v.set(k.x, k.h / 2, k.z).project(cam);
        const x = (v.x + 1) / 2 * w, y = (1 - v.y) / 2 * h;
        const off = wide && !chosen && ((x < a.right - home.left + 36 && y < a.bottom - home.top + 34) || (x < w * .5 && y > b.top - home.top - 30));
        if (off !== !!k.off) { k.off = off; changed = true; }
      }
      if (changed) { grow(); ask(); }
    }
    function paint() {
      queued = false;
      const far = chosen ? (chosen.s < 1 ? .36 : .46) : zoom, slow = calm() ? 1 : .11;
      goal.set(chosen ? chosen.x : pan, chosen ? 2 : 0, chosen ? chosen.z : panz - 3);
      aim.lerp(goal, slow); near += (far - near) * slow; spin += (want - spin) * (calm() ? 1 : .2);
      const d = (wide ? Math.max(186, 338 / (w / h)) : 190) * near, e = .6;
      cam.position.set(aim.x + Math.sin(spin) * Math.cos(e) * d, aim.y + Math.sin(e) * d, aim.z + Math.cos(spin) * Math.cos(e) * d);
      cam.lookAt(aim);
      if (wide) cam.setViewOffset(w, h, chosen ? w * .09 : 0, -h * (chosen ? .02 : .055), w, h); else cam.clearViewOffset();
      cam.updateMatrixWorld();
      gl.render(scene, cam);
      label(); clear();
      if (aim.distanceTo(goal) > .03 || Math.abs(near - far) > .002 || Math.abs(want - spin) > .002) ask();
    }
    function ask() { if (!queued) { queued = true; requestAnimationFrame(paint); } }

    // labels never overlap: the chosen and newest chapters win
    function label() {
      const put = [], keep = wide ? $('#title').getBoundingClientRect() : null, home = stage.getBoundingClientRect();
      if (keep && !chosen) put.push([keep.left - home.left, keep.top - home.top, keep.right - home.left, keep.bottom - home.top]);
      if (!card.hidden && wide) { const c = card.getBoundingClientRect(); put.push([c.left - home.left, c.top - home.top, c.right - home.left, c.bottom - home.top]); }
      const order = MARKS.filter(m => !kind || m.k === kind || m === hover).sort((a, b) => (b === chosen) - (a === chosen) || (b === hover) - (a === hover) || (year >= 2027 ? (b.main || 0) - (a.main || 0) : 0) || b.y - a.y);
      for (const m of MARKS) if (!order.includes(m)) { m.el.classList.add('off'); m.el.tabIndex = -1; }
      for (const m of order) {
        v.set(m.x, m.top * m.g1 + .6, m.z).project(cam);
        const x = (v.x + 1) / 2 * w, y = (1 - v.y) / 2 * h, hw = m.el.offsetWidth / 2 + 3, hh = m.el.offsetHeight + 8;
        const r = [x - hw, y - hh, x + hw, y + 2];
        const ok = m.g1 > .6 && r[0] > 4 && r[2] < w - 4 && r[1] > 4 && !put.some(p => r[0] < p[2] && r[2] > p[0] && r[1] < p[3] && r[3] > p[1]);
        m.el.style.transform = `translate(${x}px,${y}px) translate(-50%,-100%)`;
        m.el.classList.toggle('off', !ok); m.el.tabIndex = ok ? 0 : -1; m.el.classList.toggle('on', m === chosen);
        if (ok) put.push(r);
      }
    }

    const ray = new T.Raycaster(), pt = new T.Vector2(), cv = gl.domElement;
    let hover = null, grab = null;
    const pick = e => {
      const b = cv.getBoundingClientRect();
      pt.set((e.clientX - b.left) / b.width * 2 - 1, 1 - (e.clientY - b.top) / b.height * 2);
      ray.setFromCamera(pt, cam);
      const hit = ray.intersectObjects(all.filter(g => g.visible), true)[0];
      return hit ? MARKS.find(m => m.g === hit.object.parent) : null;
    };
    cv.addEventListener('pointerdown', e => { grab = { x: e.clientX, y: e.clientY, s: want, p: pan, q: panz, moved: false }; });
    addEventListener('pointermove', e => {
      if (!grab) return;
      const dx = e.clientX - grab.x;
      if (Math.abs(dx) > 5) grab.moved = true;
      if (Math.abs(e.clientY - grab.y) > 5 && zoom < 1 && wide) grab.moved = true;
      if (grab.moved && (!wide || zoom < 1)) {
        const u = (wide ? .1 : .13) * near, dy = wide ? (e.clientY - grab.y) * 1.6 : 0;
        pan = Math.max(-42, Math.min(42, grab.p - (dx * Math.cos(spin) + dy * Math.sin(spin)) * u));
        panz = Math.max(-30, Math.min(26, grab.q - (dy * Math.cos(spin) - dx * Math.sin(spin)) * u)); ask();
      }
      else if (grab.moved) { want = Math.max(-.75, Math.min(1.5, grab.s - dx * .005)); ask(); }
    });
    cv.addEventListener('pointermove', e => { if (grab || e.pointerType !== 'mouse') return; const m = pick(e); if (m !== hover) { hover = m; cv.style.cursor = m ? 'pointer' : 'grab'; ask(); } });
    addEventListener('pointerup', e => { if (grab && !grab.moved && e.target === cv) { if (timer) stop(); const m = pick(e); choose(m ? m.id : null); } grab = null; });
    addEventListener('pointercancel', () => { grab = null; });

    const near1 = () => $('#hero').classList.toggle('near', zoom < 1);
    // a filter brings its landmarks into view: groups that stand together are shown close up
    frame = () => {
      const l = MARKS.filter(m => m.k === kind), f = k => [Math.min(...l.map(m => m[k])), Math.max(...l.map(m => m[k]))];
      pan = panz = 0; zoom = 1;
      if (l.length) {
        const [a, b] = f('x'), [c, d] = f('z'), z = Math.max(.38, Math.max(b - a, d - c) / (wide ? 62 : 46));
        if (z < .8) { zoom = z; pan = (a + b) / 2; panz = (c + d) / 2; } else if (!wide) pan = (a + b) / 2;
      }
      near1();
    };
    const zooming = d => { if (chosen) choose(null); zoom = Math.max(.34, Math.min(1, zoom * d)); if (zoom > .97) { pan = wide ? 0 : pan; panz = 0; } if (zoom > .97) zoom = 1; near1(); ask(); };
    $('#zin').addEventListener('click', () => zooming(.72)); $('#zout').addEventListener('click', () => zooming(1 / .72));
    $('#zoom').hidden = false;
    const size = new ResizeObserver(() => {
      w = stage.clientWidth; h = stage.clientHeight; wide = innerWidth >= 900;
      gl.setPixelRatio(Math.min(devicePixelRatio, 2)); gl.setSize(w, h, false);
      cam.aspect = w / h; cam.updateProjectionMatrix(); ask();
    });
    size.observe(stage);
    refresh = () => { grow(); ask(); };
    refresh();
    document.fonts.ready.then(ask);
    stage.classList.add('live');
    if (!calm()) setTimeout(run, 500);
  }

  try { build3d(); } catch (err) { console.warn('3D view unavailable', err); stage.classList.add('plain'); }
}
