// Content lists for the sections below the city.
{
  const $ = s => document.querySelector(s);
  const html = (s, list, f) => { $(s).innerHTML = list.map(f).join(''); };

  // title, place, sector, images (numbers in img/), wide tile, note
  const WORK = [
    ['House of Art and Culture', 'Beirut, Lebanon', 'Culture', [95], 1, 'Competition entry'],
    ['King Khalid Teaching Hospital', 'Abha, Saudi Arabia', 'Healthcare', [68], 1],
    ['Library', 'Jeddah, Saudi Arabia', 'Culture', [100, 101]],
    ['Taif University', 'Taif, Saudi Arabia', 'Education', [83, 84, 86]],
    ['King Khalid University administration', 'Abha, Saudi Arabia', 'Offices', [25]],
    ['Commercial centre', 'Muscat, Oman', 'Commercial', [12], 1],
    ['Najran Airport', 'Najran, Saudi Arabia', 'Transport', [105]],
    ['Oncology centre', 'Indianapolis, United States', 'Healthcare', ['onc1', 'onc2', 'onc3', 'onc4', 'onc5'], 0, 'Studio project, 2026', ['Main entrance', 'Bird’s-eye view', 'Entrance canopy', 'The centre at night', 'Nurse station and waiting area'],
      '<p>I taught this studio at Galala University with Ball State University and CannonDesign’s healthcare team in Chicago. Over three months, our second-year students designed a cancer centre for a real site and brief in Indianapolis.</p><p>They studied oncology centres around the world, mapped the journeys of patients, families and staff, and used research evidence to design spaces that reduce stress and support healing. The pictures show proposals by different students.</p>'],
    ['King Faisal Teaching Hospital', 'Riyadh, Saudi Arabia', 'Healthcare', [67, 65]],
    ['Commercial centre', 'Jeddah, Saudi Arabia', 'Commercial', [5]],
    ['Tourist village', 'Marsa Matrouh, Egypt', 'Hospitality', [41], 0, 'Competition, second place'],
    ['Water tower', 'Jeddah, Saudi Arabia', 'Civic', [111]],
    ['Bazar Abbas', 'Port Said, Egypt', 'Urban', ['bazar-after', 'bazar-before'], 0, 'Port Said Recovery Lab, 2022 to 2024', ['After restoration', 'Before restoration']],
    ['Ramses urban development', 'Cairo, Egypt', 'Urban', [63, 61], 1, 'Competition, top ten'],
    ['Office building', 'Riyadh, Saudi Arabia', 'Offices', [23]],
    ['Sheikh Khalifa bin Zayed Al Nahyan Hospital', 'Islamabad, Pakistan', 'Healthcare', [70, 'khalifa1', 'khalifa2', 'khalifa3', 'khalifa4', 'khalifa5'], 0, 'Team member, UNIT arch group', ['View from the road', 'The gardens and the round outpatient entrance', 'The hospital and its roof gardens from above', 'Study model at night', 'Section showing how the departments are stacked', 'Ground floor routes: emergency in red, inpatients in yellow, outpatients in green and visitors in blue'],
      '<p>This hospital and trauma centre follows evidence-based design, which uses research on hospitals to reduce stress, improve safety and help patients recover.</p><p>Emergency, outpatients and visitors each have their own entrance, so their routes stay clear. Surgery, imaging and emergency care are close together on the ground floor, with the wards above them. The long ward block sits behind a light, transparent screen and looks out over roof gardens, which bring nature and daylight close to patients.</p>'],
    ['Prehistory Museum', 'South Korea', 'Culture', [98, 99], 0, 'Competition, certificate of appreciation'],
    ['Prince Sultan University', 'Jeddah, Saudi Arabia', 'Education', [80, 79]],
    ['Taibah Teaching Hospital', 'Madinah, Saudi Arabia', 'Healthcare', [71], 1],
    ['Commercial centre', 'Jeddah, Saudi Arabia', 'Commercial', [10]],
    ['Palace', 'Jeddah, Saudi Arabia', 'Hospitality', [39]],
    ['Smart School', 'Egypt', 'Education', [87], 0, 'Competition, second place'],
    ['Mosque', 'Portfolio design', 'Civic', [119]],
    ['El-Max district', 'Alexandria, Egypt', 'Urban', [58], 1, 'Competition, first place'],
    ['Ajman Chamber of Commerce and Industry', 'Ajman, United Arab Emirates', 'Civic', [113, 'ajman2', 'ajman3', 'ajman4', 'ajman5', 'ajman6'], 0, 'Team leader, UNIT arch group', ['The chamber and exhibition centre from above', 'The entrance court and shaded walkway', 'Beneath the timber lattice roof', 'The palm court and its fountains', 'The exhibition halls', 'Ground floor plan'],
      '<p>The design brings the chamber’s offices, conference halls, two exhibition halls, a gallery for national industries and a hotel together on one site. Instead of one large building, they stand around connected courts and pedestrian streets.</p><p>Water channels, palms and a timber lattice roof lead visitors through these outdoor spaces and give them shade. Pointed arches, wooden screened balconies and striped walls bring the character of traditional Arab and Islamic architecture to a modern business centre.</p>'],
    ['Imaging centre', 'Jeddah, Saudi Arabia', 'Healthcare', [73]],
    ['Office building', 'Khartoum, Sudan', 'Offices', [28]],
    ['Tourist tower', 'Jeddah, Saudi Arabia', 'Civic', [110]],
    ['Gizan Airport', 'Gizan, Saudi Arabia', 'Transport', [103]],
    ['Sports centre', 'Abha, Saudi Arabia', 'Civic', [116]],
    ['Student dormitory', 'Tanta, Egypt', 'Hospitality', [35]],
    ['Business park', 'Khartoum, Sudan', 'Urban', ['khartoum1', 57, 'khartoum2', 'khartoum3', 'khartoum4'], 0, 'Team leader, UNIT arch group', ['The whole scheme from above', 'The entrance plaza and round pavilions', 'Office building', 'Building on a street corner', 'Another version of the scheme'],
      '<p>I was the team leader for this project at UNIT arch group. The plan sets towers, mid-rise buildings and round pavilions along a main avenue, with a landscaped park and a lake between them.</p>'],
    ['Exhibition and conference centre', 'Sudan', 'Urban', ['nile1', 'nile2', 'nile3', 'nile4', 'nile5', 'nile6'], 0, 'Team leader, UNIT arch group', ['Massing model', 'Site plan, with the Nile at the top', 'The main promenade from above', 'Conference halls raised on columns', 'The plaza beneath the round buildings', 'Two sections through the site'],
      '<p>This concept brings a hotel, an office tower, a commercial market, conference halls and an exhibition ground together on one site near the Nile.</p><p>The idea grows from Sudan’s landscape and its river. Round buildings sit among the trees, the conference halls stand over water, and the taller buildings look out to the Nile. A main promenade links the parts, and open spaces join indoors with outdoors, so every visit can feel different without relying on large air-conditioned halls.</p>'],
    ['Commercial centre', 'Cairo, Egypt', 'Commercial', [15]],
    ['Cancer centre', 'Jeddah, Saudi Arabia', 'Healthcare', [75]],
    ['Private school', 'Egypt', 'Education', [89]],
    ['Office building', 'Riyadh, Saudi Arabia', 'Offices', [26]],
    ['Housing complex', 'Jeddah, Saudi Arabia', 'Hospitality', [31, 'jeddah1', 'jeddah2', 'jeddah3', 'jeddah5', 'jeddah4'], 0, 'Team leader, UNIT arch group', ['View from the street corner', 'The shared garden', 'View from the opposite corner', 'Stone, painted walls and clay roof tiles', 'Ground floor, with shops outside and the garden inside', 'Typical floor of medium and small apartments'],
      '<p>The concept returns to the spatial traditions of the Arab house to answer Jeddah’s hot climate. Apartment buildings in an Andalusian style gather around the largest garden the site allows, with water, planting and places to sit.</p><p>Shops and services face the street, while social life turns inward to the garden. Projecting bays and balconies give each home privacy and cast shade on the walls, and the buildings are independent enough to be built in phases.</p>'],
    ['Commercial centre', 'Jeddah, Saudi Arabia', 'Commercial', [18]],
    ['Emergency centre', 'Jeddah, Saudi Arabia', 'Healthcare', [69]],
    ['Private school', 'Egypt', 'Education', [90]],
    ['Office building', 'Riyadh, Saudi Arabia', 'Offices', [27]],
    ['Rehab compound', 'Riyadh, Saudi Arabia', 'Urban', [50]],
    ['Private school', 'Egypt', 'Education', [91]],
    ['Apartment buildings', 'Design proposals, presented in Cairo', 'Hospitality', ['flats1', 'flats2', 'flats3', 'flats4', 'flats5', 'flats6'], 0, 'Team member, UNIT arch group', ['Homes of different sizes with their own green roofs', 'Roof gardens stepping around each group of homes', 'A simple form around a central atrium', 'Curtain walls with framed balconies', 'Modular homes in a shifting façade', 'Fully glazed homes around a large atrium'],
      '<p>This study explored several designs for apartment buildings on two plots. Each one starts from the way people move through the building and lets those relations shape its form.</p><p>Green terraces and double-height living spaces bring the garden and daylight into the homes, while sun shading, natural ventilation and planting reduce heat and noise. The language is simple, with natural materials and large openings that change from one home to the next.</p>'],
    ['Palace', 'Jeddah, Saudi Arabia', 'Hospitality', [30]],
    ['Prefabricated house', 'Cairo, Egypt', 'Hospitality', [45], 0, 'Competition, second prize'],
    ['Commercial centre', 'Cairo, Egypt', 'Commercial', [20]]
  ];
  const label = { Hospitality: 'Housing and hospitality' };
  const sectors = ['All', ...new Set(WORK.map(w => w[2]))];
  html('#filters', sectors, (s, i) => `<button type="button" id="f-${s}" aria-pressed="${!i}">${label[s] || s}</button>`);
  let all = false;
  const draw = s => html('#grid', WORK.map((w, i) => [...w, i]).filter((w, i) => s === 'All' ? all || i < 19 : w[2] === s), w => {
    const i = w[w.length - 1], big = s === 'All' && WORK[i][4] === 1;
    return `<button type="button" data-i="${i}"${big ? ' class="big"' : ''}><span class="pic"><img loading="lazy" src="img/${w[3][0]}${big ? '' : 's'}.jpg" alt="${w[0]}, ${w[1]}"></span><b>${w[0]}</b><small>${w[1]}</small></button>`;
  });
  const more = $('#more');
  more.textContent = `Show all ${WORK.length} projects`;
  more.addEventListener('click', () => { const n = $('#grid').querySelectorAll('button').length; all = true; more.hidden = true; draw('All'); $('#grid').querySelectorAll('button')[n]?.focus({ preventScroll: true }); });
  draw('All');
  $('#filters').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    document.querySelectorAll('#filters button').forEach(x => x.setAttribute('aria-pressed', x === b));
    more.hidden = all || b.id !== 'f-All';
    draw(b.id.slice(2));
  });

  const view = $('#view'), strip = $('#vs');
  const at = () => Math.round(strip.scrollLeft / strip.clientWidth);
  let caps = [];
  const count = () => { const n = strip.children.length, i = at(); $('#vc').textContent = caps[i] || ''; $('#vn').textContent = n > 1 ? `${i + 1} of ${n}` : ''; $('#vprev').disabled = i < 1; $('#vnext').disabled = i > n - 2; $('#vprev').style.visibility = $('#vnext').style.visibility = n > 1 ? 'visible' : 'hidden'; };
  const move = d => strip.children[at() + d]?.scrollIntoView({ behavior: 'still' in document.documentElement.dataset ? 'auto' : 'smooth', block: 'nearest', inline: 'center' });
  $('#grid').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    const w = WORK[b.dataset.i];
    openView(w[0], w[1] + (w[5] ? '. ' + w[5] : ''), w[3].map((n, i) => [`img/${n}.jpg`, `${w[0]}, ${w[1]}${w[6] ? ', ' + w[6][i].toLowerCase() : ''}`, w[6] ? w[6][i] : '']), w[7] || '');
  });
  // shared by the projects and the programme: images are [file, alt, caption]
  self.openView = (title, line, images, body) => {
    $('#vt').textContent = title; $('#vp').textContent = line;
    caps = images.map(i => i[2]);
    strip.innerHTML = images.map(i => `<img src="${i[0]}" alt="${i[1]}">`).join('');
    $('#vb').innerHTML = body; view.classList.toggle('story', !!body);
    view.showModal(); view.scrollTop = 0; strip.scrollLeft = 0; count();
  };
  strip.addEventListener('scroll', count);
  $('#vprev').addEventListener('click', () => move(-1)); $('#vnext').addEventListener('click', () => move(1));
  view.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') { e.preventDefault(); move(-1); } if (e.key === 'ArrowRight') { e.preventDefault(); move(1); } });
  $('#vx').addEventListener('click', () => view.close());
  view.addEventListener('click', e => { if (e.target === view) view.close(); });

  // squares whose area is proportional to floor area
  const AREA = [['Education', 1255000], ['Mixed use', 700200], ['Residential', 350000], ['Healthcare', 228000]];
  const sum = AREA.reduce((a, x) => a + Math.sqrt(x[1]), 0);
  html('#plots', AREA, ([n, m], i) => `<div style="width:${(Math.sqrt(m) / sum * 94).toFixed(2)}%"${i > 1 ? ' class="out"' : ''}><span><b>${m.toLocaleString('en-US')} m²</b>${n}</span></div>`);

  const GRANTS = [
    ['Sustainable Future for Cultural Heritage, KassMENA', 200, '€', 'DAAD, 2025. With Kassel and ENAU Tunis'],
    ['Delta Technical-Urban Partnership', 200, '€', 'DAAD, 2019. With TU Berlin and Mansoura University'],
    ['Inclusive design in the architectural curriculum', 42, '€', 'DAAD, 2024. With TU Dresden'],
    ['German and Egyptian cities through machine learning', 40, '€', 'DAAD, 2019. With HafenCity University and UCL'],
    ['Climate resilience in the Red Sea, winter school', 39, '€', 'DAAD, 2024. With Kassel'],
    ['Inclusive universities and the SDGs', 35, '€', 'DAAD, 2024. With TU Dresden'],
    ['Bazar Abbas, Port Said Recovery Lab', 150, '£', 'British Council, 2022. With BTU Cottbus'],
    ['Students as changemakers for climate resilience', 40, '£', 'British Council, 2022. With Nottingham Trent University']
  ];
  html('#grants', GRANTS, ([t, n, c, w]) => `<div${c === '£' ? ' class="gbp"' : ''}><p><span>${t}</span><b>${c}${n},000</b></p><i style="width:${n / 2}%"></i><small>${w}</small></div>`);

  // PlaceMix atlas: which places the map shows
  const PLACES = [['all', 'All places', 2177713, 'everyday places'], ['ret', 'Shops', 797684, 'shops'], ['food', 'Food and hotels', 566560, 'restaurants, cafés and hotels'], ['hlth', 'Health care', 135231, 'health care locations'], ['edu', 'Education', 163979, 'places of education'], ['relig', 'Worship', 270901, 'places of worship']];
  const pmk = document.querySelector('#pmk'), pick = k => {
    const [id, , n, what] = PLACES.find(p => p[0] === k), img = document.querySelector('#pmmap');
    if (!img.getAttribute('src').includes(id)) img.src = `img/atlas-${id}.webp`;
    document.querySelector('#pmcap').textContent = `${n.toLocaleString('en-GB')} ${what}. The brighter the square, the more there are.`;
    pmk.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.k === k));
  };
  pmk.innerHTML = PLACES.map(p => `<button type="button" data-k="${p[0]}">${p[1]}</button>`).join('');
  pmk.addEventListener('click', e => { const b = e.target.closest('button'); if (b) pick(b.dataset.k); });
  pick('all');

  html('#pubs', [
    [2026, 'Identifying built environment, active travel, and demographic characteristics across US zip codes affecting neighborhood labor-market mobility', 'Research in Transportation Business & Management', '10.1016/j.rtbm.2026.101803'],
    [2026, 'Pedestrian choice for risky crossing behavior at urban road midblock crossing: examining the role of a sustainable built environment in Egypt', 'Journal of Urban Mobility', '10.1016/j.urbmob.2026.100335'],
    [2026, 'Mapping the landscape of housing sustainability research: a bibliometric analysis', 'IEEE ROBOTHIA 2026 conference', '10.1109/robothia68364.2026.11506939'],
    [2026, 'Investigating unsafe pedestrian behavior at urban road midblock crossings using machine learning: lessons from Alexandria, Egypt', 'Buildings', '10.3390/buildings16030505'],
    [2025, 'Misr Spinning and Weaving Company in El-Mahalla El-Kubra: lessons of the past and the road to the future', 'Book in Arabic, with Ehab Maher'],
    [2025, 'Investigating user acceptance of autonomous vehicles in developing cities using machine learning: lessons from Alexandria, Egypt', 'Systems', '10.3390/systems14010045'],
    [2025, 'Modeling health-supportive urban environments: the role of mixed land use, socioeconomic factors, and walkability in US ZIP codes', 'Sustainability', '10.3390/su172310873'],
    [2025, 'Identifying urban, transportation, and socioeconomic characteristics across US zip codes affecting CO2 emissions: a decision tree analysis', 'Energy and Built Environment', '10.1016/j.enbenv.2024.01.004'],
    [2024, 'Sensitivity evaluation of machine learning-based calibrated transportation mode choice models: a case study of Alexandria City, Egypt', 'Transportation Research Interdisciplinary Perspectives', '10.1016/j.trip.2024.101052'],
    [2023, 'Impact of land use, travel behavior, and socio-economic characteristics on carbon emissions in cool-climate cities, USA', 'Environmental Science and Pollution Research', '10.1007/s11356-023-28487-9'],
    [2023, 'Machine learning model for carbon emission forecasting in urban areas, case study: Chicago Metropolitan', 'Journal of Southwest Jiaotong University', '10.35741/issn.0258-2724.58.3.19'],
    [2023, 'Model willingness to use public transport in the USA based on socio-economic and demographic characteristics', 'Civil Engineering and Architecture', '10.13189/cea.2023.110330'],
    [2023, 'Assessing Egyptian airports closure for international flights as a transportation measure to control the Covid-19 spread', 'Journal of Southwest Jiaotong University'],
    [2023, 'Impact of large-scale gated communities on the characteristics of the land-use structure of the surrounding urban area in Istanbul, Turkey', 'Design Engineering'],
    [2020, 'Does mixed-use development in the metropolis lead to less carbon emissions?', 'Urban Climate', '10.1016/j.uclim.2020.100682'],
    [2016, 'Hybrid to Social Condenser: competing approaches to mixed-use development', 'Ph.D. dissertation, Illinois Institute of Technology'],
    [2015, 'Urban connectivity: enhancing urban socioeconomics, looking beyond the conventional mixed-use development model', '51st International ISOCARP Congress'],
    [2014, 'Urban revitalization through studying the patterns of activities and its geometries in cities', '50th International ISOCARP Congress'],
    [2014, 'Social and physical future scenarios to create new Egyptian urban DNA', '10th RETEBE Conference, Alexandria University'],
    [2014, 'Transit oriented development (TOD) as a holistic approach for future urbanism in Egypt', '10th RETEBE Conference, Alexandria University'],
    [2014, 'Development towards creating new Egyptian urban DNA', '9th RETEBE Conference, Alexandria University'],
    [2014, 'A criterion for measuring urban intelligence', 'Journal of Architecture and Planning', '10.54729/2789-8547.1047']
  ], ([y, t, j, d]) => `<li><b>${y}</b><span>${d ? `<a href="https://doi.org/${d}">${t}</a>` : t}<small>${j.replace('&', '&amp;')}</small></span></li>`);
  // the newest papers stand beside the grants; the rest open on request
  const papers = [...$('#pubs').children], rest = papers.slice(7), mp = $('#morepubs');
  rest.forEach(x => { x.hidden = true; });
  mp.textContent = `Show all ${papers.length} publications`;
  mp.addEventListener('click', () => { rest.forEach(x => { x.hidden = false; }); mp.hidden = true; rest[0].tabIndex = -1; rest[0].focus({ preventScroll: true }); });

  // end 2028 means "to the edge of the chart"
  const ROWS = {
    build: ['Practice', [
      ['Principal, UNIT arch group, Cairo', '2019 to today', 2019, 2028],
      ['Associate architect, Harding Partners, Chicago', '2017 to 2018', 2017.45, 2018.5],
      ['Project architect, ZPDA, Chicago', '2016 to 2017', 2016.78, 2017.42],
      ['Senior architect, UNIT arch group, Cairo', '2009 to 2014. Expanded the office into the UK and the Gulf, and increased revenue by 300%', 2009, 2014.5],
      ['Architect, Zuhair Fayez Partnership, Jeddah', '2004 to 2008', 2004.7, 2008.9]]],
    teach: ['Teaching and leadership', [
      ['Visiting fellow, Yale School of Architecture', '2027', 2027, 2028],
      ['Fulbright Egyptian Scholar', '2026 to 2027', 2026.7, 2028],
      ['Founder and deputy chair, UN SDSN Egypt', 'Since 2025', 2025, 2028],
      ['Associate professor, Galala University', 'Since 2024', 2024, 2028],
      ['Coordinator of the SDGs office, Galala University', '2021 to 2023', 2021, 2024],
      ['Founder and director, Architectural Design and Digital Architecture programme, Galala University', '2020 to 2026', 2020, 2027],
      ['Head of international collaboration, Faculty of Engineering, Tanta University', '2019', 2019, 2020],
      ['Lecturer, Tanta University, and adjunct assistant professor, Arab Academy (AASTMT)', '2018 to 2019', 2018, 2020],
      ['Teaching assistant, and accreditation officer for the 2013 NAAB renewal, Illinois Institute of Technology', '2012 to 2017', 2012, 2018],
      ['Teaching assistant, assistant lecturer and computer lab director, Tanta University', '2005 to 2012', 2005, 2012.9]]],
    learn: ['Study', [
      ['Master of Business Administration, University of Illinois at Urbana-Champaign', '2019', 2019, 2020],
      ['Ph.D. in Architecture, Illinois Institute of Technology', '2016', 2016, 2017],
      ['M.Sc. in Architecture, Tanta University', '2010', 2010, 2011],
      ['Bachelor of Architecture, Tanta University', '2004, with honours', 2004, 2005]]]
  };
  const x = v => (v - 2004) / 24 * 100;
  $('#gantt').innerHTML = `<div class="row axis"><span></span><div class="track">${[2004, 2008, 2012, 2016, 2020, 2024].map(y => `<span style="left:${x(y)}%">${y}</span>`).join('')}</div></div>` +
    Object.entries(ROWS).map(([k, [h, r]]) => `<div class="${k}"><h3>${h}</h3>${r.map(([t, w, a, b]) => `<div class="row"><div><b>${t}</b><small>${w}</small></div><div class="track"><i style="left:${x(a)}%;width:${x(b) - x(a)}%"></i></div></div>`).join('')}</div>`).join('');

  html('#awards', [
    [2026, 'Fulbright Egyptian Scholar grant', 'For 2026–2027, held with a visiting fellowship at Yale'],
    [2025, 'Big 5 Egypt Impact Award', 'Conservation and Heritage Initiative of the Year, for Bazar Abbas'],
    [2024, 'Egyptian Scientist Pioneer', 'Selected by the Ministry of Higher Education and USAID'],
    [2014, 'Living Building Challenge, Chicago', 'Honour prize'],
    [2011, 'Ministry of Higher Education scholarship', 'Full funding for doctoral study abroad'],
    [2010, 'Ramses Square and Khedivial Cairo', 'Top ten, with a certificate of appreciation from the Prime Minister'],
    [2010, 'Hotel and tourist village, Marsa Matrouh', 'Second place'],
    [2008, 'Model school for the Ministry of Education', 'Second place'],
    [2006, 'El-Max neighbourhood, Alexandria', 'First place'],
    [2006, 'Commercial centre, Obour City', 'First place'],
    [2006, 'Museum in South Korea', 'Certificate of appreciation, International Union of Architects'],
    [2005, 'Social Housing Competition, Cairo University', 'First place, 2005 to 2007'],
    [2004, 'Urban planning competition', 'First place, representing Egypt at the International Union of Architects'],
    [2004, 'Tanta University honours award', 'Graded excellent from 2000 to 2004, followed by a full scholarship in 2005']
  ], ([y, t, n]) => `<li><time>${y}</time><span><b>${t}</b>${n}</span></li>`);
  const li = t => `<li>${t}</li>`;
  html('#talks', ['Cairo Design Week panel, Merryland Park, 2026', 'The future of architecture in the AI era, THE REALM by Redington and Autodesk, Cairo, 2026', 'Starting eco-friendly projects with little capital, Good Time on NRJ 92.1 radio, 2026', 'Cairo Design Week, 2024', 'Doxiadis and Hassan Fathy: the science of Ekistics, Egyptian Architecture House, 2024', 'MimarCast 21, online, 2024', 'AI in architecture, and a debate on university education, both at Studio 34, 2023', 'The Big 12 in healthcare design, Studio 34, 2020 (more than 3,000 views)', 'Architecture licensure, Architecture Summit, 2020 (more than 1,500 views)', 'How to be a licensed architect abroad, Studio 34, 2019 (2,000 attendees)', 'Sayed Karim and Ali Labib, two talks at Egyptian Architecture House, 2019', 'Career development in architecture, Egyptian Architecture House, since 2019'], li);
  html('#symp', ['Sustainability and Green Campus, Galala University, 2023', 'First German Architecture Day in Egypt, German University in Cairo, 2019', 'First Delta symposium on building technology and urban topics, Mansoura, 2019', 'Architecture in the Middle East, AIA Chicago, 2019', 'IIT Ph.D. symposia, Chicago, 2016 to 2019', 'Benaa symposia, Alexandria University, 2008'], li);

}
