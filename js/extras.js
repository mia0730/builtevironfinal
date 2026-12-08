/* Extra practice questions, flashcards, last-glance sheet, numbers & formulas */

// q: question, o: options, a: correct index, why: explanation
window.EXTRA_Q = {
  l1: [
    { q: 'Which is NOT one of the four components of the built environment?', o: ['Buildings','Infrastructure','Ecosystems','Spaces & places'], a: 2, why: 'The four components are buildings, infrastructure, systems, and spaces & places. Ecosystems are part of the natural environment.' },
    { q: 'Walls, windows and the roof make up the building…', o: ['Structure','Envelope','Interiors','Site systems'], a: 1, why: 'The envelope is the outer skin: walls, windows, roof.' },
    { q: 'In the course\'s list of building systems, fire protection is listed under…', o: ['Plumbing systems','Electrical systems','Interiors','Structure'], a: 0, why: 'Lecture 1 lists plumbing as water, drainage and fire protection.' },
    { q: 'Heating, cooling and ventilation belong to which system?', o: ['Electrical','Mechanical','Envelope','Site'], a: 1, why: 'Mechanical systems = heating, cooling, ventilation.' },
    { q: 'Who influences codes, regulations, infrastructure and public needs?', o: ['Specialty trades','Facility managers','Government & communities','Architects'], a: 2, why: 'Government and communities shape the rules and public needs.' },
    { q: 'Which lifecycle stage does this course center on?', o: ['Plan','Design','Build (construction management)','Operate'], a: 2, why: 'The course centers on Build (construction management), with working fluency in all four stages.' },
    { q: 'A built environment that "uses resources responsibly" is…', o: ['Valuable','Sustainable','Functional','Accessible'], a: 1, why: 'Sustainable = uses resources responsibly.' },
    { q: 'Which stage of the lifecycle usually lasts the longest?', o: ['Plan','Design','Build','Operate'], a: 3, why: 'Facilities management sustains a building for decades.' }
  ],
  l2: [
    { q: 'Horizontal construction is also called…', o: ['Residential construction','Heavy / infrastructure construction','Institutional construction','Interior construction'], a: 1, why: 'Horizontal = heavy = infrastructure construction (highways, bridges, tunnels, pipelines...).' },
    { q: 'A hospital is which type of vertical construction?', o: ['Commercial','Institutional','Industrial','Residential'], a: 1, why: 'Institutional = schools, universities, hospitals, government and public-service buildings.' },
    { q: 'A warehouse is which construction category?', o: ['Commercial','Institutional','Industrial','Heavy'], a: 2, why: 'Industrial = manufacturing plants, warehouses, power plants, processing facilities, refineries.' },
    { q: 'Under a $10M lump sum contract, the work costs $10.5M. Who generally absorbs the extra $0.5M?', o: ['The owner','The contractor (unless contractually recoverable)','The architect','The bank'], a: 1, why: 'In lump sum, the contractor carries cost risk and may absorb the loss.' },
    { q: 'A GMP contract is best described as…', o: ['A fixed price with no changes','Cost-plus with a ceiling (maximum)','Design-build with shared risk','An hourly rate'], a: 1, why: 'GMP = cost-plus + a maximum price set by the contract.' },
    { q: 'Which contract has HIGH flexibility but LOW price certainty?', o: ['Lump sum','Cost-plus','GMP','None'], a: 1, why: 'Cost-plus: flexibility high, price certainty low, owner risk higher.' },
    { q: 'A main challenge of a lump sum contract is…', o: ['Changes can become expensive','Owner has no price certainty','Scope never needs to be defined','Requires no drawings'], a: 0, why: 'Lump sum needs a defined scope; changes and change orders can be expensive.' },
    { q: 'The MassDOT Newton–Weston project addresses how many bridges?', o: ['3','5','8','12'], a: 2, why: '8 bridges: 5 replaced, 1 rehabilitated, 2 superstructure replacements (~$400M).' },
    { q: 'Who "creates the reason for the project" and decides funding and priorities?', o: ['Owner','Contractor','Design team','Trades'], a: 0, why: 'The owner determines what is needed, why, priorities, funding and expectations.' }
  ],
  l3: [
    { q: 'What was the main limitation of early CAD?', o: ['Too expensive','Separate 2D drawings with high risk of inconsistency','It was 3D only','It could not print'], a: 1, why: 'CAD was digitized but still 2D and fragmented: separate drawings, manual interpretation, inconsistency.' },
    { q: '5D BIM adds…', o: ['Schedule','Cost estimating','Safety','Sustainability'], a: 1, why: '5D = cost (estimating). 4D = time.' },
    { q: '7D BIM in the class chart is…', o: ['Safety','Lean construction','Facilities management','Sustainability'], a: 2, why: '6D sustainability, 7D facilities management, 8D safety, 9D lean, 10D industrialized construction.' },
    { q: '"BIM is not a thing or a type of software but a human activity." This describes BIM as a…', o: ['Product','Process','Contract','Drone'], a: 1, why: 'BIM as a PROCESS involves broad process changes in construction.' },
    { q: 'Finding where a duct runs into a beam in the model before construction is called…', o: ['Clash detection','Value engineering','Commissioning','Laser scanning'], a: 0, why: 'Clash detection identifies conflicts between building systems in the model.' },
    { q: 'Comparing drone elevation models (DEMs) from July and November to see ground movement is an example of…', o: ['Landslide monitoring & mapping','Clash detection','5D BIM','Generative design'], a: 0, why: 'Class example: DEM difference showing dynamic changes of a landslide.' },
    { q: 'The Plan of St. Gall (c. 830 CE) shows that…', o: ['BIM is very old','Early drawings began to resemble modern construction documents','Drones existed','CAD started in Switzerland'], a: 1, why: 'It began to resemble modern construction documents, long before digital tools.' },
    { q: 'Which is a listed application of AI in construction?', o: ['Generative design','Replacing building codes','Removing the need for owners','Issuing LEED credentials'], a: 0, why: 'AI uses include generative design, risk mitigation, planning, safety, preventing cost overruns, and more.' }
  ],
  l4: [
    { q: 'In Revit, a change made in one view…', o: ['Must be redrawn in every other view','Is automatically updated in all other views','Deletes the model','Only shows in 3D'], a: 1, why: 'Revit views are linked: change once, updated everywhere.' },
    { q: 'Which tool renders the site in VR for logistics planning?', o: ['Enscape','Procore','Bluebeam','Matterport'], a: 0, why: 'Enscape is the rendering tool used to visualize the site in VR.' },
    { q: 'Procore is best described as…', o: ['A laser scanner','A document management system where issue tickets are raised and resolved','A drone','A rendering tool'], a: 1, why: 'Procore = document management; tickets raised and resolved.' },
    { q: 'OpenSpace captures how many 360° images per second?', o: ['One','Two','Ten','Sixty'], a: 1, why: 'The hard-hat camera captures two 360° images per second.' },
    { q: 'Rework costs about what share of total contract value?', o: ['0.1%–1%','2%–12%','25%–40%','50%'], a: 1, why: 'Rework costs 2% to 12% of total contract value.' },
    { q: 'Which is a listed use of Navisworks?', o: ['Payroll','Quantification','Permitting','LEED certification'], a: 1, why: 'Navisworks uses: design review, clash detection, simulation, quantification, animation.' },
    { q: 'A drawback of clash detection mentioned in class is…', o: ['It has many false positives and needs manual design changes','It only works on paper','It cannot find pipes','It is required by LEED'], a: 0, why: 'Clash detection has false positives, requires manual model changes and lots of expertise.' },
    { q: 'Red clouds marking changes on drawings in Bluebeam relate to…', o: ['RFIs','Laser scans','Drones','4D'], a: 0, why: 'RFI tools mark changes/requests with red clouds.' },
    { q: 'Digital twins belong to which Construction 4.0 group?', o: ['Visualization','Automation','Reality computing','Smart systems'], a: 0, why: 'Visualization = VR, AR, mixed reality, digital twins.' }
  ],
  l5: [
    { q: 'In which method does the owner sign ONE contract for design and construction?', o: ['DBB','CMAR','Design-Build','None'], a: 2, why: 'Design-Build = single contract with a design-builder.' },
    { q: 'In CMAR, "at risk" means…', o: ['The architect pays overruns','The CM risks losing fee/profit if it exceeds the GMP','The owner has no risk','Workers face safety risks'], a: 1, why: 'The CM commits to deliver within the GMP; exceeding it costs their fee and profit.' },
    { q: 'Which method is "not accepted by any public agencies yet"?', o: ['DBB','CMAR','Design-Build','IPD'], a: 3, why: 'IPD is not yet accepted by public agencies.' },
    { q: 'Which method is the SLOWEST because drawings must be complete before bidding?', o: ['DBB','CMAR','Design-Build','IPD'], a: 0, why: 'DBB is linear: full construction drawings before bid and build.' },
    { q: 'In Design-Build, who carries the risk?', o: ['Owner','Design-builder','Shared by all','Government'], a: 1, why: 'DBB & CMAR → owner; DB → design-builder; IPD → shared.' },
    { q: 'UCSF Mission Bay Medical Center used which method?', o: ['DBB','CMAR','Design-Build','IPD'], a: 3, why: 'UCSF used IPD with a "Big Room" approach.' },
    { q: 'CMAR Part A covers…', o: ['Construction services','Design-phase services','Facility management','Demolition'], a: 1, why: 'Part A = design-phase services; Part B = construction services.' },
    { q: 'A key DBB challenge is…', o: ['Limited communication between designers and contractors during design','Only one contract','Shared risk','Not legal in any state'], a: 0, why: 'DBB separates design and construction, so there is little collaboration during design.' },
    { q: 'Nashville Airport Concourse D took about how long with Design-Build?', o: ['9 months','29 months','59 months','10 years'], a: 1, why: 'About 29 months, absorbing $70M+ of extra scope.' }
  ],
  l6: [
    { q: 'Which LEED level is 50–59 points?', o: ['Certified','Silver','Gold','Platinum'], a: 1, why: 'Certified 40–49, Silver 50–59, Gold 60–79, Platinum 80+.' },
    { q: 'How many points does a prerequisite earn?', o: ['0','1','5','10'], a: 0, why: 'Prerequisites are required but earn no points. Credits earn points.' },
    { q: 'Emissions from making concrete and steel are…', o: ['Operational carbon','Embodied carbon','Refrigerant carbon','Zero carbon'], a: 1, why: 'Embodied carbon is locked in before occupancy: materials, manufacturing, transportation, construction.' },
    { q: 'Which LEED v5 focus area covers clean air, comfort and daylight?', o: ['Decarbonization','Quality of Life','Ecological Conservation & Restoration','Location & Transportation'], a: 1, why: 'Quality of Life = healthy, comfortable, safe, resilient buildings for people.' },
    { q: 'Bicycle storage earns points in which LEED category?', o: ['Sustainable Sites','Location & Transportation','Energy & Atmosphere','Indoor Environmental Quality'], a: 1, why: 'Class answer: bicycle storage → Location & Transportation.' },
    { q: 'Protecting existing trees falls under…', o: ['Sustainable Sites','Water Efficiency','Materials & Resources','Indoor Environmental Quality'], a: 0, why: 'Class answer: protect existing trees → Sustainable Sites.' },
    { q: 'LEED certification is for a ____; a LEED credential is for a ____.', o: ['person; building','building; person','contractor; owner','city; state'], a: 1, why: 'Buildings are certified; people earn credentials (e.g., LEED Green Associate).' },
    { q: 'The LEED Green Associate exam has…', o: ['50 questions, 1 hour','100 multiple-choice questions, 2 hours','200 questions, 4 hours','No exam'], a: 1, why: '100 multiple-choice questions, 2 hours total.' },
    { q: 'Who develops the LEED rating system?', o: ['EPA','USGBC','OSHA','ASCE'], a: 1, why: 'The U.S. Green Building Council writes the rules; LEED is the system they publish.' },
    { q: 'The three pillars of sustainability are…', o: ['Energy, water, waste','Environment, economy, people & community','Cost, schedule, quality','Design, bid, build'], a: 1, why: 'Every decision lands in environment, economy and people/community.' },
    { q: 'Which is a LEED prerequisite mentioned in class?', o: ['Solar panels','Erosion control','Bike racks','Green roof'], a: 1, why: 'Erosion control is a LEED prerequisite, not an option.' }
  ],
  l7: [
    { q: 'Which road layer is the native soil at the bottom?', o: ['Pavement','Base','Subbase','Subgrade'], a: 3, why: 'Top to bottom: pavement, base, subbase, subgrade.' },
    { q: 'In the road build sequence, what comes right after earthwork?', o: ['Pavement','Drainage & utilities','Striping','Base'], a: 1, why: 'Survey → earthwork → drainage & utilities → subgrade → base → pavement → striping.' },
    { q: 'Which is a common cause of road failure?', o: ['Freeze/thaw cycles','Too much striping','LEED certification','Low traffic'], a: 0, why: 'Water/drainage, freeze/thaw, weak soil, heavy traffic/aging, poor construction.' },
    { q: 'Piers and abutments are part of the bridge…', o: ['Deck','Superstructure','Substructure','Foundation only'], a: 2, why: 'Substructure = the supports (piers and abutments).' },
    { q: 'Which bridge type uses large main cables draped between towers with vertical hangers?', o: ['Beam','Arch','Suspension','Cable-stayed'], a: 2, why: 'Suspension bridges hang the deck from draped main cables.' },
    { q: 'What was the key lesson of Boston\'s Big Dig?', o: ['Tunnels are cheap','Coordination is often the bigger challenge','Never build underground','Roads need no drainage'], a: 1, why: 'In a dense city, coordinating systems is often harder than the construction itself.' },
    { q: 'Spoil removal is a challenge for which type of project?', o: ['Tunnels','Airports','Bridges','Striping'], a: 0, why: 'Tunnel challenges: ground/groundwater, utilities, nearby buildings, ventilation & worker safety, spoil removal.' },
    { q: 'An airport runway rehab must be done within…', o: ['Unlimited closures','Short closure windows while operations continue','One full year of closure','Only in summer'], a: 1, why: 'Airports cannot stop operations, so work is phased into short closure windows.' },
    { q: 'Who mostly owns transportation infrastructure?', o: ['Private homeowners','Public entities (DOTs, cities, transit & airport authorities)','LEED','Architects'], a: 1, why: 'Much infrastructure is owned or controlled by public entities.' }
  ],
  l8: [
    { q: 'Groundwater is reached through…', o: ['Reservoirs','Wells into aquifers','Rain gardens','Outfalls'], a: 1, why: 'Groundwater comes from aquifers via wells; surface water from lakes, reservoirs, rivers.' },
    { q: 'In drinking water treatment, particles clump together during…', o: ['Coagulation & flocculation','Filtration','Disinfection','Sedimentation'], a: 0, why: 'Coagulation & flocculation clump particles; then they settle (sedimentation).' },
    { q: 'Harmful germs are inactivated during…', o: ['Sedimentation','Filtration','Disinfection','Coagulation'], a: 2, why: 'Disinfection is the final step that inactivates harmful germs.' },
    { q: 'Sanitary sewers usually work by…', o: ['High pressure','Gravity flow','Wind','Solar power'], a: 1, why: 'Water mains are pressurized; sanitary sewers are usually gravity flow.' },
    { q: 'A lift station is needed when…', o: ['Gravity alone cannot move the wastewater','It rains','A hydrant opens','The meter breaks'], a: 0, why: 'Lift (pump) stations pump flow when gravity alone cannot work.' },
    { q: 'A storm sewer sends runoff to…', o: ['The drinking water plant','Storage, treatment or an outfall','The building drain','A water meter'], a: 1, why: 'Storm sewers convey runoff to storage, treatment or an outfall.' },
    { q: 'Which is the LAST step of water main installation?', o: ['Locate utilities','Excavate','Pressure-test, disinfect, verify and restore','Install bedding'], a: 2, why: 'Testing and street restoration happen at the end.' },
    { q: 'Who assesses soil and protective systems for a trench?', o: ['The architect','A competent person','The owner','The building inspector only'], a: 1, why: 'A competent person assesses soil and protective systems.' },
    { q: 'What does a detention basin do?', o: ['Treats drinking water','Temporarily holds stormwater','Pumps sewage','Measures water use'], a: 1, why: 'Detention basins temporarily hold stormwater.' },
    { q: 'What happens first in a wastewater treatment plant?', o: ['Biological treatment','Screens & grit removal','Disinfection','Secondary settling'], a: 1, why: 'Screens & grit → primary settling → biological → secondary settling → disinfection/release.' }
  ],
  l9: [
    { q: 'What does a transformer do?', o: ['Stores energy','Raises or lowers voltage','Detects faults','Generates electricity'], a: 1, why: 'Transformers change voltage; switchgear controls/isolates; protection detects faults.' },
    { q: 'What does switchgear do in a substation?', o: ['Controls and isolates circuits','Spins the turbine','Stores power','Measures water'], a: 0, why: 'Switchgear controls and isolates circuits.' },
    { q: 'Why is a battery NOT a primary energy source?', o: ['It is too small','It only stores electricity that was generated earlier','It runs on gas','It is not allowed on the grid'], a: 1, why: 'Batteries store energy; they do not create it.' },
    { q: 'ISO New England targets a grid frequency of…', o: ['50 Hz','60 Hz','120 Hz','240 Hz'], a: 1, why: '60 Hz target; 6 states; 24/7 monitoring.' },
    { q: 'Vineyard Wind 1 has how many offshore turbines?', o: ['12','62','806','160'], a: 1, why: '62 turbines, 806 MW planned nameplate capacity.' },
    { q: 'Plant Vogtle Units 3 & 4 are which type of power?', o: ['Offshore wind','Nuclear','Solar','Hydro'], a: 1, why: 'Vogtle is a nuclear plant in Georgia; expansion began 2009, units online 2023 and 2024.' },
    { q: 'Which part of the grid carries power long distances?', o: ['Distribution','Transmission','Building wiring','Substation fence'], a: 1, why: 'Transmission = high-voltage long-distance. Distribution = local streets.' },
    { q: 'A "second path to supply critical facilities" is an example of…', o: ['Redundancy','Commissioning','Decarbonization','Depreciation'], a: 0, why: 'Redundancy = backup paths, improving resilience.' },
    { q: 'What is driving growing U.S. electricity demand?', o: ['Data centers, manufacturing and electrification','Fewer people','Less air conditioning','Closing factories'], a: 0, why: 'EIA: data centers, manufacturing and broader electrification.' }
  ],
  l10: [
    { q: 'Commissioning means…', o: ['Paying the contractor','Verifying systems perform according to project requirements','Hiring a facility manager','Demolishing the building'], a: 1, why: 'Commissioning verifies systems perform as required, before handover.' },
    { q: 'Which is transferred at handover?', o: ['As-built info, manuals, warranties and training','Only the keys','The design contract','LEED credentials'], a: 0, why: 'Handover transfers as-built info, equipment manuals, warranties and training.' },
    { q: 'Scheduled filter changes and lubrication are…', o: ['Reactive','Preventive','Predictive','Deferred'], a: 1, why: 'Preventive maintenance is scheduled by time, use or manufacturer guidance.' },
    { q: 'A downside of reactive maintenance is…', o: ['Over-maintenance','Unplanned downtime, secondary damage and emergency costs','Too much data','It needs sensors'], a: 1, why: 'Reactive risks unplanned downtime, secondary damage and emergency costs.' },
    { q: 'FCI equals…', o: ['Replacement value ÷ repair needs','Repair needs ÷ current replacement value','NOI ÷ cap rate','Points ÷ 100'], a: 1, why: 'FCI = cost of identified repair needs ÷ current replacement value.' },
    { q: 'A LOWER FCI means…', o: ['Worse condition','Better condition (smaller repair burden)','Higher rent','More LEED points'], a: 1, why: 'Lower FCI = smaller repair burden relative to value.' },
    { q: 'Over 10 years, A = $40k + $8k/yr and B = $55k + $5k/yr. Which is cheaper?', o: ['A ($120k)','B ($105k)','They are equal','Cannot tell'], a: 1, why: 'A = 40k + 80k = $120k; B = 55k + 50k = $105k. B saves $15k.' },
    { q: 'CMMS stands for…', o: ['Construction Management Material System','Computerized Maintenance Management System','Central Mechanical Monitoring Station','Capital Maintenance Money Schedule'], a: 1, why: 'CMMS supports scheduling, asset histories and backlogs.' },
    { q: 'Backlog is…', o: ['Work identified but not yet completed','The building\'s back entrance','Completed work','The budget'], a: 0, why: 'Backlog = identified work not yet done.' },
    { q: 'A BIM model alone is…', o: ['A live digital twin','Not a live digital twin unless connected to operational data','Illegal for FM','Only for 5D'], a: 1, why: 'A digital twin connects a digital representation to real operational data.' }
  ],
  l11: [
    { q: 'Which is NOT one of the four real estate components?', o: ['Land','Improvements','Rights','Contractors'], a: 3, why: 'Land, improvements, rights, market.' },
    { q: 'NOI generally excludes…', o: ['Rent','Operating expenses','Debt service, income taxes and depreciation','Parking income'], a: 2, why: 'NOI = EGI − operating expenses; it excludes debt service, income taxes and depreciation.' },
    { q: 'If the cap rate goes UP and NOI stays the same, value…', o: ['Goes up','Goes down','Stays the same','Doubles'], a: 1, why: 'Value = NOI ÷ cap rate. A bigger divisor gives a smaller value.' },
    { q: 'Building A: NOI $300,000, cap 5%. Value?', o: ['$1.5M','$6M','$15M','$600k'], a: 1, why: '$300,000 ÷ 0.05 = $6,000,000.' },
    { q: 'Permits and insurance are…', o: ['Hard costs','Soft costs','Land costs','Debt'], a: 1, why: 'Soft costs: design, legal, permits, insurance, marketing, studies.' },
    { q: 'Borrowed funds that must be repaid are called…', o: ['Equity','Debt','Contingency','NOI'], a: 1, why: 'Debt = borrowed; equity = owners/investors capital.' },
    { q: 'Total development cost = $12M construction + $3M land + $2M soft + $1M contingency =', o: ['$15M','$17M','$18M','$20M'], a: 2, why: '12 + 3 + 2 + 1 = $18M.' },
    { q: 'Which valuation approach uses recently sold similar properties?', o: ['Income','Cost','Sales comparison','Capitalization'], a: 2, why: 'Sales comparison uses prices of similar recently sold properties.' },
    { q: 'Which feasibility test asks "what does zoning allow?"', o: ['Market','Physical','Legal','Financial'], a: 2, why: 'Legal feasibility = zoning and permitting.' },
    { q: 'An extra $250,000 upgrade saves $35,000/yr. Simple payback ≈', o: ['3.5 years','7.1 years','14 years','0.14 years'], a: 1, why: '250,000 ÷ 35,000 ≈ 7.1 years.' },
    { q: 'One way to increase NOI without raising rent is…', o: ['Lower operating expenses (e.g. energy efficiency)','Take a bigger loan','Raise the cap rate','Add more debt service'], a: 0, why: 'NOI = income − operating expenses, so cutting expenses raises NOI.' }
  ],
  l12: [
    { q: 'By 2050, what share of people are projected to live in cities?', o: ['45%','55%','68%','90%'], a: 2, why: '68% by 2050, up from 55% (2018).' },
    { q: '"Is it efficient?" is the question for which lens?', o: ['Smart','Sustainable','Resilient','None'], a: 0, why: 'Smart = data/sensors (efficient?). Sustainable = will it last? Resilient = can it recover?' },
    { q: 'What grade did ASCE give U.S. infrastructure in 2025?', o: ['A','B','C','D'], a: 2, why: 'C, the highest since grading began in 1998; funding gap ≈ $3.7T.' },
    { q: 'Buildings account for about what share of global emissions?', o: ['7%','17%','37%','77%'], a: 2, why: '37% of global emissions and ~50% of material extraction.' },
    { q: 'Raised first floors and flood-proofed utilities are an example of…', o: ['Protect','Accommodate','Retreat','Decarbonize'], a: 1, why: 'Accommodate = live with the water by adapting buildings.' },
    { q: 'Climate Ready Boston plans for up to how many inches of sea level rise?', o: ['9','21','36','100'], a: 2, why: 'Scenarios: 9, 21 and 36 inches above 2013 tide levels.' },
    { q: 'Which city built the Maeslant Barrier and Benthemplein water square?', o: ['Singapore','Rotterdam','Copenhagen','Boston'], a: 1, why: 'Rotterdam: making room for water.' },
    { q: 'Copenhagen\'s Cloudburst plan followed which event?', o: ['A 2011 flood','A 2001 earthquake','A 1990 drought','A 2020 heat wave'], a: 0, why: '300+ projects after the 2011 cloudburst flood.' },
    { q: 'Adaptive reuse mainly saves…', o: ['Operational carbon','Embodied carbon','Water','Parking'], a: 1, why: 'Reusing an existing building keeps the embodied carbon already in it.' },
    { q: 'Construction labor productivity has grown about how much per year?', o: ['1%','5%','10%','20%'], a: 0, why: 'About 1% a year over two decades (McKinsey); closing the gap could add $1.6T/year.' },
    { q: 'Modular construction is best described as…', o: ['A building type','A delivery method where factory and site work happen in parallel','A LEED level','A bridge type'], a: 1, why: 'Guest lecture: modular is a delivery method, not a building type.' }
  ]
};

// Flashcards: [front, back]
window.CARDS = {
  l1: [['Built environment','Every space we design, construct and operate to live, learn, work and move'],['4 components','Buildings · Infrastructure · Systems · Spaces & Places'],['7 building systems','Structure, Envelope, Mechanical, Electrical, Plumbing, Interiors, Site'],['Envelope','Walls, windows, roof'],['Mechanical systems','Heating, cooling, ventilation'],['Lifecycle','Plan → Design → Build → Operate'],['Resilient vs. adaptable','Resilient = responds to changing CONDITIONS. Adaptable = changes as NEEDS change'],['8 traits of a good BE','Safe, Functional, Accessible, Sustainable, Resilient, Maintainable, Adaptable, Valuable']],
  l2: [['Project','Defined goal, beginning & end, time & money, resources, unique result'],['Vertical vs. horizontal','Vertical = buildings. Horizontal/heavy = infrastructure'],['Institutional','Schools, universities, hospitals, government buildings'],['Industrial','Manufacturing, warehouses, power plants, refineries'],['Public project','Public funding, more oversight, procurement rules, accountability'],['Lump sum','Fixed price for defined scope; contractor carries cost risk; high price certainty'],['Cost-plus','Costs + fee; owner carries risk; good when scope unclear / urgent'],['GMP','Cost-plus with a ceiling; medium–high price certainty'],['Design team','Turns owner needs into constructible info (architect + engineers)'],['Contractor','Turns the design into the physical project']],
  l3: [['BIM','Digital representation of physical & functional characteristics of a facility; shared knowledge resource'],['BIM = 3 things','Product (model) · Collaborative process · Lifecycle information management'],['4D BIM','Model + schedule (time)'],['5D BIM','Model + cost (estimating)'],['6D / 7D / 8D','Sustainability / Facilities management / Safety'],['9D / 10D','Lean construction / Industrialized construction'],['Clash detection','Finding conflicts between systems in the model before building'],['UAS vs. UAV','UAS = whole system (FAA preferred). UAV = just the aircraft'],['Tech evolution','Manual drawings → CAD → model-based → data-driven']],
  l4: [['VDC','Virtual Design & Construction: using the model to plan and manage construction virtually'],['Revit','BIM tool; one change updates all views; "I" stores info'],['Enscape','Renders the site in VR'],['Matterport','Reality capture for marketing (real estate)'],['OpenSpace','360° hard-hat camera; 2 images/sec; daily inspections'],['Procore','Document management; issue tickets raised & resolved'],['Laser scanning','Captures 3D geometry; confirms as-built conditions'],['Spatial changes','Dislocations, deformations, additions/removals'],['Navisworks','Combines multidisciplinary models; clash detection, simulation, quantification'],['Rework cost','2–12% of total contract value']],
  l5: [['Project delivery','Whole process of planning, design, construction to complete a project'],['DBB','Design → Bid → Build; owner holds 2 contracts; low bid; slowest; owner risk'],['CMAR','CM joins in design (design-assist); Part A/B; GMP; owner holds 2 contracts'],['Design-Build','ONE contract; potentially fastest; design-builder carries risk'],['IPD','Multiparty agreement; shared risk & reward; Big Room; no public agencies yet'],['Who carries risk?','DBB & CMAR → owner · DB → design-builder · IPD → shared'],['New Parkland Hospital','CMAR: 1.9M SF, 862 beds'],['BNA Concourse D','Design-Build: ~29 months, $70M+ added scope'],['UCSF Mission Bay','IPD: ~$1.5B, 289 beds, Big Room'],['NY bridge program','DBB: 81 of 116 bridges bundled, ~$135M']],
  l6: [['Sustainability','Meeting today\'s needs without creating bigger problems for the future'],['3 pillars','Environment · Economy · People & Community'],['Embodied carbon','Emissions from making, shipping, building (before occupancy)'],['Operational carbon','Emissions from using the building: heating, cooling, lighting'],['LEED','Leadership in Energy and Environmental Design'],['USGBC','U.S. Green Building Council: develops LEED'],['LEED v5 focus areas','Decarbonization · Quality of Life · Ecological Conservation & Restoration'],['Prerequisite','Required; earns 0 points'],['Credit','Optional; earns points'],['LEED levels','Certified 40–49 · Silver 50–59 · Gold 60–79 · Platinum 80+'],['Certification vs. credential','Building vs. person (LEED Green Associate)']],
  l7: [['Road layers (top→bottom)','Pavement · Base · Subbase · Subgrade'],['Road build sequence','Survey → Earthwork → Drainage & utilities → Subgrade → Base → Pavement → Striping'],['Why roads fail','Water/drainage, freeze-thaw, weak soil, heavy traffic, poor construction'],['Bridge parts','Deck · Superstructure · Substructure · Foundations'],['Load path','Vehicle → deck → beams → piers/abutments → foundation → ground'],['Bridge types','Beam · Arch · Suspension · Cable-stayed'],['Cable-stayed','Straight cables from towers directly to the deck'],['Suspension','Draped main cables + vertical hangers'],['5 infrastructure CM themes','Traffic · Phasing · Utilities · Safety · Public coordination'],['Big Dig lesson','Coordination is often the bigger challenge']],
  l8: [['3 water systems','Drinking water · Wastewater · Stormwater'],['Drinking water path','Source → Treatment → Storage → Distribution → Tap'],['Water treatment','Coagulation/flocculation → Sedimentation → Filtration → Disinfection'],['Wastewater treatment','Screens & grit → Primary settling → Biological → Secondary settling → Disinfection'],['Water main vs. sewer','Main = pressurized. Sanitary sewer = gravity'],['Combined sewer overflow','One pipe for sewage + rain; heavy rain overflows into rivers'],['Green infrastructure','Rain gardens, permeable pavement, green roofs, trees: manage rain where it falls'],['Traditional stormwater','Catch basins, pipes & culverts, detention basins, outfalls'],['Trench rule','5 ft+ generally needs cave-in protection; competent person inspects'],['Narragansett Bay','CSO storage tunnels; first done 2008']],
  l9: [['Electricity path','Generation → Transmission → Substations → Distribution → Building'],['High voltage','Lower current for same power → less resistive loss'],['Transformer','Raises or lowers voltage'],['Switchgear','Controls and isolates circuits'],['Protection systems','Detect faults, reduce damage'],['Battery storage','Stores energy, does not create it; ~52 GW U.S. (June 2026)'],['ISO New England','6 states, 24/7, 60 Hz; balances supply & demand'],['Vineyard Wind 1','Offshore MA; 62 turbines; 806 MW; weather-window risk'],['Plant Vogtle','Georgia nuclear; began 2009; online 2023 & 2024; QA & interface risk'],['Solar farm order','Site prep & roads → foundations & supports → connect & test']],
  l10: [['Commissioning','Verify systems perform per project requirements'],['Handover','Transfer as-builts, manuals, warranties, training'],['Reactive maintenance','Fix after failure; OK for low-risk cheap items'],['Preventive maintenance','Scheduled by time/use/manufacturer'],['Condition-based','Act on observed condition'],['Predictive','Use trends/models (vibration, temp) to anticipate failure'],['CMMS','Computerized Maintenance Management System'],['CapEx vs. OpEx','Capital = big improvements/replacements. Operating = ongoing upkeep & utilities'],['Lifecycle cost','Purchase + (annual cost × years)'],['FCI','Repair needs ÷ current replacement value; lower is better'],['Deferred maintenance','Needed work postponed beyond the planned period'],['Digital twin','Digital model + live operational data']],
  l11: [['RE components','Land · Improvements · Rights · Market'],['Property types','Residential · Commercial · Industrial · Special-purpose'],['Cost / Price / Value','Spent / Paid / Worth under a method'],['4 value forces','Demand · Supply · Income · Risk'],['Feasibility tests','Market · Physical · Legal · Financial'],['Total development cost','Land + soft + hard + financing + contingency'],['Hard costs','Sitework, materials, labor, equipment, construction'],['Soft costs','Design, legal, permits, insurance, marketing, studies'],['NOI','Effective gross income − operating expenses (no debt service, taxes, depreciation)'],['Value (income cap)','NOI ÷ cap rate'],['3 valuation approaches','Sales comparison · Income · Cost'],['Equity vs. debt','Owners\' money vs. borrowed money']],
  l12: [['Urbanization','55% → 68% urban by 2050; +2.5 billion'],['Smart / Sustainable / Resilient','Data / Lasting / Recovery'],['Smart system loop','Sense → Connect → Analyze → Act'],['ASCE 2025','Grade C; $9.1T need; $3.7T gap'],['Buildings & emissions','37% of global emissions; ~50% of material extraction'],['BERDO','Boston: 20,000+ sf non-res, 15+ units; net zero 2050'],['Protect / Accommodate / Retreat','Sea walls / raised floors / buyouts & rezoning'],['Singapore','Virtual Singapore twin; Green Plan 2030; Marina Barrage'],['Rotterdam','Maeslant Barrier; green roofs; Benthemplein 1.7M liters'],['Copenhagen','Green-wave for cyclists; CPH 2025; Cloudburst 300+ projects'],['Boston','Analyze Boston; BERDO; Climate Ready Boston 36 in.'],['Modular','Delivery method, not building type; factory + site in parallel']]
};

// Last glance: the essentials per lesson
window.GLANCE = {
  l1: ['4 parts: Buildings, Infrastructure, Systems, Spaces & Places','Park = BUILT. Forest = natural.','7 systems: Structure, Envelope, Mechanical, Electrical, Plumbing, Interiors, Site','Plan → Design → Build → Operate','Resilient = conditions. Adaptable = needs.'],
  l2: ['Vertical: Residential, Commercial, Institutional, Industrial. Horizontal = heavy.','Hospital = institutional. Warehouse = industrial.','Public = public $, oversight, procurement.','Lump Sum → contractor risk. Cost-Plus → owner risk. GMP = cost-plus + cap.','Complete drawings → Lump Sum. Emergency → Cost-Plus. Need a max → GMP.'],
  l3: ['Manual → CAD → Model-based → Data-driven','BIM = product + process + info management','4D = time, 5D = cost, 6D sust., 7D FM, 8D safety','Clash detection finds conflicts before building','UAS = whole system (FAA term)'],
  l4: ['BIM = the model; VDC = using it to plan the build','Matterport = marketing. OpenSpace = 360° inspections. Procore = tickets.','Laser scanning = as-built verification','Navisworks = combine models + clash detection','Rework = 2–12% of contract value'],
  l5: ['DBB: 2 contracts, low bid, slowest, owner risk','CMAR: early CM, Part A/B, GMP, owner still 2 contracts','DB: ONE contract, fastest, design-builder risk','IPD: multiparty, shared risk & reward, no public agencies yet','Parkland = CMAR · BNA = DB · UCSF = IPD'],
  l6: ['Environment · Economy · People','Embodied = making it. Operational = using it.','LEED v5: Carbon · People · Nature','Prerequisite = required (0 pts). Credit = points.','40 Certified · 50 Silver · 60 Gold · 80 Platinum'],
  l7: ['Pavement / Base / Subbase / Subgrade','Utilities BEFORE paving','Load path ends in the ground','Beam · Arch · Suspension (draped) · Cable-stayed (straight)','Traffic, Phasing, Utilities, Safety, Public coordination'],
  l8: ['Drinking · Waste · Storm: 3 systems','Coagulate → Settle → Filter → Disinfect','Main = pressure. Sewer = gravity.','CSO: one pipe + heavy rain = overflow','5 ft trench = cave-in protection'],
  l9: ['Generation → Transmission → Substation → Distribution → Building','High voltage = low current = low loss','Transformer = voltage. Switchgear = isolate.','Batteries store, don\'t create','Vineyard Wind = weather. Vogtle = QA/interfaces.'],
  l10: ['Commissioning → Handover → O&M','Reactive · Preventive · Condition-based · Predictive','Life safety first','Lifecycle cost = purchase + annual × years','FCI = repairs ÷ replacement value (lower = better)'],
  l11: ['Land · Improvements · Rights · Market','Cost ≠ Price ≠ Value','TDC = land + soft + hard + financing + contingency','NOI = EGI − OpEx (no mortgage)','Value = NOI ÷ cap. Cap ⬆️ value ⬇️'],
  l12: ['Smart = data. Sustainable = lasting. Resilient = recovery.','68% urban by 2050','BERDO: 20k sf / 15 units / net zero 2050','Protect · Accommodate · Retreat','Singapore twin · Rotterdam water · Copenhagen cloudburst · Boston retrofits']
};

// Numbers & formulas to memorize
window.FORMULAS = [
  { name: 'Net Operating Income', f: 'NOI = Effective gross income − Operating expenses', ex: '$600,000 + $30,000 − $230,000 = $400,000', lesson: 'l11' },
  { name: 'Property value (income cap)', f: 'Value = NOI ÷ Cap rate', ex: '$400,000 ÷ 0.05 = $8,000,000', lesson: 'l11' },
  { name: 'Total development cost', f: 'TDC = Land + Soft + Hard + Financing + Contingency', ex: '$3M + $2M + $12M + $1M = $18M', lesson: 'l11' },
  { name: 'Simple payback', f: 'Payback = Extra cost ÷ Annual savings', ex: '$250,000 ÷ $35,000 ≈ 7.1 years', lesson: 'l11' },
  { name: 'Facility Condition Index', f: 'FCI = Repair needs ÷ Current replacement value', ex: '$2M ÷ $20M = 0.10', lesson: 'l10' },
  { name: 'Lifecycle cost (simple)', f: 'Total = Purchase + (Annual cost × Years)', ex: '$40k + $8k×10 = $120k vs. $55k + $5k×10 = $105k', lesson: 'l10' },
  { name: 'Cost-plus', f: 'Owner pays = Cost + Fee', ex: '$10M + $1M = $11M', lesson: 'l2' }
];

window.NUMBERS = [
  ['40 / 50 / 60 / 80','LEED Certified / Silver / Gold / Platinum minimum points','l6'],
  ['100 Qs, 2 hrs','LEED Green Associate exam','l6'],
  ['2–12%','Rework share of total contract value','l4'],
  ['2 / sec','OpenSpace 360° images per second','l4'],
  ['8 bridges','MassDOT Newton–Weston: 5 replaced, 1 rehab, 2 superstructure; ~$400M','l2'],
  ['116 / 81 / $135M','NY bridge program: decks / bundled DBB / DBB cost','l5'],
  ['1.9M SF, 862 beds','New Parkland Hospital (CMAR)','l5'],
  ['302,400 SF, 29 mo','Nashville Concourse D (Design-Build), $70M+ added scope','l5'],
  ['$1.5B, 289 beds','UCSF Mission Bay (IPD), 878,000 SF, opened 2015','l5'],
  ['50,000','Vehicles per day on the "rebuild the highway" example','l7'],
  ['5 ft','Trench depth that generally requires cave-in protection','l8'],
  ['2008','First Narragansett Bay CSO tunnel completed','l8'],
  ['60 Hz','Grid frequency; ISO New England covers 6 states, 24/7','l9'],
  ['~52 GW','U.S. utility-scale battery capacity, June 2026','l9'],
  ['62 / 806 MW','Vineyard Wind 1 turbines / capacity','l9'],
  ['2009 → 2023/2024','Plant Vogtle construction start → Units 3 & 4 online','l9'],
  ['0.10','FCI example ($2M ÷ $20M)','l10'],
  ['$15,000','Lifecycle savings of Option B over 10 years','l10'],
  ['5%','Cap rate in the $8M value example','l11'],
  ['68% by 2050','Urban share of world population (55% in 2018), +2.5 billion','l12'],
  ['C / $3.7T','ASCE 2025 grade / funding gap ($9.1T need)','l12'],
  ['37% / ~50%','Buildings\' share of global emissions / material extraction','l12'],
  ['20,000 sf / 15 units','BERDO coverage; net zero by 2050','l12'],
  ['9 / 21 / 36 in','Climate Ready Boston sea-level-rise scenarios','l12'],
  ['1.7M liters','Rotterdam Benthemplein water square storage','l12'],
  ['300+','Copenhagen Cloudburst projects after the 2011 flood','l12'],
  ['~1% / yr','Construction productivity growth; $1.6T/yr opportunity','l12'],
  ['$114,990 / 9%','Construction manager median pay / job growth','l12']
];
