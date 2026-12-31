export const OFFICE_ADDRESS = {
  street: 'Plot 24, Victoria Island Tech Corridor, Adeola Odeku Street',
  city: 'Lagos',
  state: 'Lagos State',
  postalCode: '101241',
  country: 'Nigeria',
  countryCode: 'NG',
  geoRegion: 'NG-LA',
  formatted:
    'Plot 24, Victoria Island Tech Corridor, Adeola Odeku Street, Lagos, Lagos State, 101241, Nigeria',
}

export const CORE_QUESTIONS = [
  {
    question: 'Why is congestion happening?',
    detail: 'Trace recurring bottlenecks back to corridor geometry, signal timing, and adjacent district activity.',
  },
  {
    question: 'Where will demand emerge next?',
    detail: 'Forecast shifts across commuter arteries, transit corridors, and developing commercial zones.',
  },
  {
    question: 'What infrastructure is underutilized?',
    detail: 'Measure actual corridor capacity, intersection throughput, and transit coverage against real flow.',
  },
  {
    question: 'How will an intervention ripple outward?',
    detail: 'Simulate roads, transit routes, and closures across the entire urban network before committing capital.',
  },
]

export const URBAN_PROBLEMS = [
  {
    title: 'Fragmented Urban Data',
    description:
      'Traffic sensors, public transit, road assets, and commercial activity live in disconnected silos. Decision-makers rarely see how one urban system drives pressure in another.',
  },
  {
    title: 'Reactive Transportation Planning',
    description:
      'Congestion and network failures are typically addressed only after they degrade daily movement, rather than detected while patterns are still emerging.',
  },
  {
    title: 'Inefficient Infrastructure',
    description:
      'Roads, transit corridors, and parking facilities operate unevenly. Without unified movement visibility, cities struggle to see where capacity is truly needed.',
  },
  {
    title: 'Limited Planning Visibility',
    description:
      'A single corridor change or new development sends secondary effects across surrounding districts. Planners need network-wide foresight, not isolated corridor counts.',
  },
]

export const INTELLIGENCE_PROCESS = [
  {
    id: 'collect',
    label: 'Collect',
    summary: 'Unify signals across urban systems.',
    description:
      'Ingest and harmonize aggregated mobility flows, traffic sensor telemetry, public transit schedules, road geometry, weather, and urban event records into one coherent spatial graph.',
    signals: ['Traffic telemetry', 'Public transit feeds', 'Road network graph', 'Weather & event context'],
  },
  {
    id: 'understand',
    label: 'Understand',
    summary: 'Surface the mechanics of city movement.',
    description:
      'Identify commuter corridors, district-to-district exchange, recurring bottlenecks, and underutilized infrastructure—explaining why movement behaves the way it does.',
    signals: ['Origin–destination flows', 'Bottleneck attribution', 'Corridor utilization', 'District coupling'],
  },
  {
    id: 'predict',
    label: 'Predict',
    summary: 'Anticipate demand and emerging strain.',
    description:
      'Forecast hourly, weekly, and event-driven shifts in mobility demand, bottleneck expansion, and service pressure before congestion cascades across adjacent routes.',
    signals: ['Peak demand curves', 'Spillover forecasting', 'Corridor strain index', 'Event surge modeling'],
  },
  {
    id: 'simulate',
    label: 'Simulate',
    summary: 'Test urban changes before they are built.',
    description:
      'Model new transit lines, road closures, commercial developments, or signal interventions against the live network graph to compare baseline conditions with proposed outcomes.',
    signals: ['Counterfactual routing', 'Mode-shift estimation', 'Network redistribution', 'Side-by-side comparison'],
  },
  {
    id: 'improve',
    label: 'Improve',
    summary: 'Guide durable infrastructure decisions.',
    description:
      'Translate spatial intelligence and scenario comparisons into clear operational adjustments, capital investment priorities, and long-term urban mobility strategies.',
    signals: ['Capital prioritization', 'Corridor optimization', 'Transit expansion briefs', 'Policy validation'],
  },
]

export const CAPABILITIES = [
  {
    id: 'movement',
    title: 'Urban Movement Intelligence',
    summary:
      'Understand how people and vehicles flow between districts, commuter corridors, and high-activity zones over time.',
    description:
      'Stradavora moves beyond surface-level traffic lines to model the underlying behavioral structure of the city—how residential zones feed employment hubs, where arterial load shifts by hour, and how movement evolves across seasons.',
    tracks: [
      'Commuter corridors & cross-district exchange',
      'High-activity zones and temporal flow shifts',
      'Structural traffic bottlenecks',
      'Multi-modal transportation demand',
    ],
    exampleTitle: 'Cross-river commuter redistribution',
    exampleBody:
      'By mapping district-to-district flow across three bridges, planners discover 41% of evening bridge congestion originates from a single uncoordinated arterial merge rather than total bridge capacity.',
  },
  {
    id: 'forecasting',
    title: 'Mobility Demand Forecasting',
    summary:
      'Predict how transportation demand will evolve across the day, week, month, or around major urban developments and events.',
    description:
      'Combine historical movement baselines, land-use signals, and nearby infrastructure profiles to estimate where transit and road demand will grow before corridors become saturated.',
    tracks: [
      'Emerging high-demand corridors',
      'Peak movement window forecasting',
      'Underserved public transit catchments',
      'Shifts in commuter behavior over time',
    ],
    exampleTitle: 'New commercial district transit sizing',
    exampleBody:
      'A transportation authority evaluates a planned 140,000 m² commercial district. Stradavora estimates peak morning arrival volume and identifies two under-served bus corridors requiring 8-minute headways.',
  },
  {
    id: 'congestion',
    title: 'Congestion Intelligence',
    summary:
      'Diagnose why congestion occurs, distinguish recurring structural strain from anomalies, and trace how it propagates.',
    description:
      'Rather than simply flagging a red road segment, Stradavora isolates contributing factors across adjacent intersections, feeder roads, and surrounding commercial activity to identify which nearby corridors can absorb flow.',
    tracks: [
      'Recurring vs. anomalous congestion classification',
      'Network-wide spillover propagation',
      'Intersection & corridor root-cause analysis',
      'Alternative route absorption capacity',
    ],
    exampleTitle: 'Evening arterial bottleneck diagnosis',
    exampleBody:
      'An arterial road stalls every weekday at 17:30. Stradavora links the queue to staggered office releases two blocks east and a low-clearance turn lane, revealing an operational fix that avoids widening the corridor.',
  },
  {
    id: 'infrastructure',
    title: 'Infrastructure Intelligence',
    summary:
      'Evaluate how roads, intersections, transit lines, parking, and pedestrian networks perform against actual demand.',
    description:
      'Pinpoint where existing public assets are operating near failure, where capacity sits idle, and where targeted capital improvements will unlock the highest network-wide mobility gain.',
    tracks: [
      'Road capacity & intersection performance',
      'Public transit coverage & accessibility',
      'Parking demand & curbside pressure',
      'Pedestrian corridor activity',
    ],
    exampleTitle: 'Underutilized parallel corridor recovery',
    exampleBody:
      'Infrastructure audits reveal an adjacent transit boulevard operating at 52% capacity during peak hours due to poorly synchronized crossing phases and missing feeder connections.',
  },
  {
    id: 'activity',
    title: 'Urban Activity Intelligence',
    summary:
      'Connect movement directly to the commercial districts, workplaces, schools, and civic spaces that generate it.',
    description:
      'Cities are lived environments, not isolated road graphs. Stradavora correlates land-use intensity and time-of-day destination patterns with mobility load to reveal how urban life shapes transportation demand.',
    tracks: [
      'Commercial & employment center pull',
      'Residential departure & return rhythms',
      'Public gathering & civic space surges',
      'Event-driven mobility spikes',
    ],
    exampleTitle: 'Waterfront venue & weekday transit overlap',
    exampleBody:
      'Stradavora identifies how midweek evening cultural events overlap with outbound commuter peaks along the waterfront corridor, guiding staged transit dispatch two hours prior to doors.',
  },
  {
    id: 'disruption',
    title: 'Disruption Intelligence',
    summary:
      'Monitor construction, road closures, weather, and infrastructure failures to quantify network impact early.',
    description:
      'Detect unexpected deviations from normal urban movement patterns, project how disruptions will divert volume onto secondary streets, and evaluate mitigation strategies before gridlock sets in.',
    tracks: [
      'Planned road closures & construction phasing',
      'Transit service interruptions',
      'Severe weather movement degradation',
      'Unexpected corridor anomalies',
    ],
    exampleTitle: 'Phased utility closure impact modeling',
    exampleBody:
      'Ahead of a six-week avenue closure, Stradavora forecasts diversion pressure across four residential side streets and models temporary signal priority on an outer ring road to protect bus reliability.',
  },
]

export const SIMULATION_SCENARIOS = [
  {
    id: 'transit-expansion',
    title: 'Public Transportation Expansion',
    shortTitle: 'Transit Expansion',
    prompt: 'Introduce a high-frequency east–west rapid bus corridor with dedicated signal priority.',
    interventionSummary: 'Dedicated 6.4 km transit lane linking Harbor District to Central Employment Core.',
    baseline: {
      peakDelay: '+18.4 min',
      networkLoad: '86%',
      transitShare: '31.2%',
      bottlenecks: '4 active',
      corridorSpeed: '19.4 km/h',
    },
    proposed: {
      peakDelay: '+11.2 min',
      networkLoad: '71%',
      transitShare: '42.8%',
      bottlenecks: '1 active',
      corridorSpeed: '28.6 km/h',
    },
    deltas: {
      peakDelay: '-39%',
      networkLoad: '-15 pts',
      transitShare: '+11.6 pts',
      bottlenecks: '-3 nodes',
    },
    improvedAreas: ['Central Arterial Bridge', 'Eastbound Commuter Merge', 'Civic Square Transfer'],
    watchAreas: ['Harbor Feeder Junction (+6% curb load during AM peak)'],
    svgState: {
      highlightPath: 'M 70 250 C 180 245, 290 215, 420 205 C 540 195, 650 175, 760 155',
      secondaryPath: 'M 150 90 C 230 155, 310 195, 420 205 C 520 215, 610 265, 710 320',
      relievedNodes: [
        { x: 420, y: 205, label: 'Central Interchange (-34% queue)' },
        { x: 615, y: 180, label: 'East Bridge Approach (-28%)' },
      ],
      pressureNodes: [{ x: 185, y: 242, label: 'Harbor Feeder (+6%)' }],
    },
  },
  {
    id: 'new-road',
    title: 'New Road Infrastructure',
    shortTitle: 'New Connector Road',
    prompt: 'Add a northern bypass connector relieving freight and cross-town traffic from the inner ring.',
    interventionSummary: '2.8 km northern arterial link connecting Industrial Spine to West Expressway.',
    baseline: {
      peakDelay: '+22.1 min',
      networkLoad: '91%',
      transitShare: '28.0%',
      bottlenecks: '5 active',
      corridorSpeed: '16.8 km/h',
    },
    proposed: {
      peakDelay: '+14.6 min',
      networkLoad: '77%',
      transitShare: '27.4%',
      bottlenecks: '2 active',
      corridorSpeed: '25.1 km/h',
    },
    deltas: {
      peakDelay: '-34%',
      networkLoad: '-14 pts',
      transitShare: '-0.6 pts',
      bottlenecks: '-3 nodes',
    },
    improvedAreas: ['Inner Ring Northbound', 'Old Town Commercial Core', 'Freight Ramp B'],
    watchAreas: ['West Expressway Merge (+14% peak inflow requiring ramp metering)'],
    svgState: {
      highlightPath: 'M 95 125 C 230 95, 410 85, 590 115 C 665 128, 725 145, 770 165',
      secondaryPath: 'M 110 295 C 260 275, 420 230, 560 215 C 640 205, 700 225, 760 250',
      relievedNodes: [
        { x: 385, y: 238, label: 'Inner Ring Core (-41% freight)' },
        { x: 525, y: 218, label: 'Market Crossing (-24%)' },
      ],
      pressureNodes: [{ x: 660, y: 128, label: 'West Merge (+14%)' }],
    },
  },
  {
    id: 'road-closure',
    title: 'Major Road Closure',
    shortTitle: 'Arterial Closure',
    prompt: 'Close the South River Tunnel for 8-week structural maintenance and model diversion impact.',
    interventionSummary: 'Full closure of South River Tunnel; adaptive rerouting across two parallel bridges.',
    baseline: {
      peakDelay: '+12.8 min',
      networkLoad: '74%',
      transitShare: '33.5%',
      bottlenecks: '2 active',
      corridorSpeed: '26.2 km/h',
    },
    proposed: {
      peakDelay: '+24.9 min',
      networkLoad: '93%',
      transitShare: '38.1%',
      bottlenecks: '5 active',
      corridorSpeed: '15.9 km/h',
    },
    deltas: {
      peakDelay: '+95%',
      networkLoad: '+19 pts',
      transitShare: '+4.6 pts',
      bottlenecks: '+3 nodes',
    },
    improvedAreas: ['Rail Line 2 (absorbs +4.6 pts commuter mode shift)'],
    watchAreas: ['North Crossing Bridge (+38% spillover)', 'Southbank Avenue (+29% queue length)'],
    svgState: {
      highlightPath: 'M 120 315 C 245 310, 360 285, 480 275 C 580 265, 670 285, 755 305',
      secondaryPath: 'M 120 315 C 210 215, 340 140, 485 145 C 600 150, 685 215, 755 305',
      relievedNodes: [{ x: 465, y: 276, label: 'Closed Tunnel Segment' }],
      pressureNodes: [
        { x: 485, y: 145, label: 'North Bridge (+38% load)' },
        { x: 265, y: 220, label: 'Southbank Diversion (+29%)' },
      ],
    },
  },
  {
    id: 'commercial-district',
    title: 'New Commercial District',
    shortTitle: 'Commercial District',
    prompt: 'Evaluate a mixed-use 180,000 m² waterfront employment and retail development at full occupancy.',
    interventionSummary: 'Estimated +19,400 daily trips entering Waterfront Parcel C across road, rail, and pedestrian paths.',
    baseline: {
      peakDelay: '+11.5 min',
      networkLoad: '68%',
      transitShare: '35.0%',
      bottlenecks: '1 active',
      corridorSpeed: '27.8 km/h',
    },
    proposed: {
      peakDelay: '+17.9 min',
      networkLoad: '84%',
      transitShare: '39.4%',
      bottlenecks: '3 active',
      corridorSpeed: '21.3 km/h',
    },
    deltas: {
      peakDelay: '+56%',
      networkLoad: '+16 pts',
      transitShare: '+4.4 pts',
      bottlenecks: '+2 nodes',
    },
    improvedAreas: ['Waterfront Station utilization (+31% off-peak efficiency)'],
    watchAreas: ['Pier Avenue Signal Cluster (+42% PM egress)', 'Parcel C Parking Ingress'],
    svgState: {
      highlightPath: 'M 210 110 C 310 145, 420 185, 555 210 C 640 225, 705 220, 765 215',
      secondaryPath: 'M 320 335 C 395 280, 470 240, 555 210 C 615 185, 680 135, 735 95',
      relievedNodes: [{ x: 430, y: 185, label: 'Rail Station Catchment' }],
      pressureNodes: [
        { x: 555, y: 210, label: 'Waterfront Parcel C (+19.4k trips)' },
        { x: 645, y: 222, label: 'Pier Ave Egress (+42%)' },
      ],
    },
  },
  {
    id: 'traffic-management',
    title: 'Traffic Management Intervention',
    shortTitle: 'Signal & Curb Redesign',
    prompt: 'Deploy adaptive intersection phasing and convert 1.9 km of downtown curb lanes to peak transit flow.',
    interventionSummary: 'Coordinated signal timing across 18 central intersections plus peak-hour curb management.',
    baseline: {
      peakDelay: '+16.2 min',
      networkLoad: '82%',
      transitShare: '34.1%',
      bottlenecks: '4 active',
      corridorSpeed: '20.5 km/h',
    },
    proposed: {
      peakDelay: '+11.4 min',
      networkLoad: '73%',
      transitShare: '37.9%',
      bottlenecks: '1 active',
      corridorSpeed: '26.4 km/h',
    },
    deltas: {
      peakDelay: '-30%',
      networkLoad: '-9 pts',
      transitShare: '+3.8 pts',
      bottlenecks: '-3 nodes',
    },
    improvedAreas: ['Midtown Signal Spine', 'Bus Route 14 On-Time Performance (+22%)', 'Cross-Street Spillback'],
    watchAreas: ['Commercial Delivery Windows (shift 07:00–09:30 to off-peak bays)'],
    svgState: {
      highlightPath: 'M 140 205 L 300 205 L 460 205 L 620 205 L 740 205',
      secondaryPath: 'M 300 95 L 300 320 M 460 95 L 460 320 M 620 95 L 620 320',
      relievedNodes: [
        { x: 300, y: 205, label: '3rd & Main (-27% stop delay)' },
        { x: 460, y: 205, label: 'Central Spine (-31% queue)' },
        { x: 620, y: 205, label: 'East Gate (-19%)' },
      ],
      pressureNodes: [{ x: 300, y: 285, label: 'Curb Loading Reallocation' }],
    },
  },
]

export const SPATIAL_LAYERS = [
  {
    id: 'movement',
    label: 'Movement',
    accent: '#15803D',
    description: 'Real-time corridor intensity, directional flow vectors, and inter-district commuter exchange.',
    metricLabel: 'Active Corridor Flow',
    metricValue: '142,800 / hr',
    metricDelta: '+8.4% vs 30d avg',
  },
  {
    id: 'demand',
    label: 'Demand',
    accent: '#0F766E',
    description: 'Origin–destination pressure across transit catchments, high-growth corridors, and peak windows.',
    metricLabel: 'Peak Demand Index',
    metricValue: '0.84',
    metricDelta: 'High in Central & Harbor',
  },
  {
    id: 'infrastructure',
    label: 'Infrastructure',
    accent: '#475569',
    description: 'Road capacity utilization, intersection saturation, transit coverage, and pedestrian bottlenecks.',
    metricLabel: 'Network Utilization',
    metricValue: '76.4%',
    metricDelta: '3 corridors underutilized',
  },
  {
    id: 'activity',
    label: 'Urban Activity',
    accent: '#0F766E',
    description: 'Commercial hubs, employment density, civic spaces, and event-driven destination pull.',
    metricLabel: 'Destination Pull',
    metricValue: '14 Active Zones',
    metricDelta: 'Waterfront +24% evening',
  },
  {
    id: 'disruptions',
    label: 'Disruptions',
    accent: '#B45309',
    description: 'Road closures, phased construction, transit delays, and weather-induced movement anomalies.',
    metricLabel: 'Active Disruptions',
    metricValue: '3 Localized',
    metricDelta: '1 moderate spillover risk',
  },
  {
    id: 'predictions',
    label: 'Predictions',
    accent: '#15803D',
    description: 'Forecasted demand surges, emerging bottlenecks, and 3-hour congestion expansion horizons.',
    metricLabel: 'Forecast Horizon',
    metricValue: '+180 min',
    metricDelta: '2 emerging bottlenecks',
  },
]

export const PREDICTIVE_INSIGHTS = [
  {
    status: 'Demand expected to increase',
    tone: 'primary',
    corridor: 'East Harbor & Rail Corridor B',
    window: '16:45 – 19:15',
    summary:
      'Combined office release and waterfront evening activity projected to lift transit and arterial demand by 21% above Tuesday baseline.',
  },
  {
    status: 'Potential congestion expansion',
    tone: 'warning',
    corridor: 'Central Bridge Approach → 4th Ave Feeder',
    window: '17:20 – 18:40',
    summary:
      'Recurring westbound bottleneck is modeled to spill back across two upstream intersections unless signal offset is extended by 14 seconds.',
  },
  {
    status: 'Underutilized capacity identified',
    tone: 'teal',
    corridor: 'North Boulevard Parallel Transitway',
    window: 'All-day weekday',
    summary:
      'Operating at 54% design capacity during peak hours; able to absorb diverted express bus volume without degrading cross-street flow.',
  },
]

export const AUDIENCE_SECTORS = [
  {
    title: 'City Governments',
    description:
      'Build a shared operational picture of how the city moves to guide capital planning, zoning, and long-term urban policy.',
  },
  {
    title: 'Transportation Authorities',
    description:
      'Analyze network performance, transit demand, and recurring bottlenecks to optimize schedules, corridors, and reliability.',
  },
  {
    title: 'Urban Planners',
    description:
      'Test development proposals, street redesigns, and district expansions against real urban movement dynamics before approval.',
  },
  {
    title: 'Mobility Operators',
    description:
      'Identify underserved demand catchments, peak temporal shifts, and fleet deployment opportunities across metropolitan regions.',
  },
  {
    title: 'Infrastructure Developers',
    description:
      'Evaluate site accessibility, multimodal capacity, and secondary network impact for major residential and commercial projects.',
  },
  {
    title: 'Research Institutions',
    description:
      'Study urban systems, multimodal behavior, and city-scale mobility dynamics using structured, privacy-preserving datasets.',
  },
]

export const DATA_SOURCES = [
  'Traffic sensors & loop detectors',
  'Public transit telemetry & GTFS feeds',
  'Aggregated, anonymized mobility signals',
  'Road & intersection geometry graphs',
  'Weather & environmental conditions',
  'Urban development & zoning records',
  'Public event schedules',
  'Historical transportation archives',
]

export const TECHNOLOGY_STACK = [
  'Geospatial analytics',
  'Graph-based network analysis',
  'Time-series demand forecasting',
  'Spatial machine learning',
  'Counterfactual simulation engine',
  'Predictive bottleneck modeling',
]

export const COMPARISON_ROWS = [
  {
    dimension: 'Primary Purpose',
    atlas: 'Help cities understand, forecast, and improve how urban networks move.',
    navigation: 'Guide individual drivers or riders from Point A to Point B.',
  },
  {
    dimension: 'Congestion Analysis',
    atlas: 'Diagnoses root causes, recurring structural bottlenecks, and network spillover.',
    navigation: 'Displays red or yellow road segments after congestion has already formed.',
  },
  {
    dimension: 'Time Horizon',
    atlas: 'Historical baselines, live city pulse, and multi-hour to multi-year demand forecasts.',
    navigation: 'Immediate travel time and short-term ETA estimates only.',
  },
  {
    dimension: 'Scenario Simulation',
    atlas: 'Simulates new roads, transit routes, closures, and developments before construction.',
    navigation: 'No counterfactual modeling or infrastructure impact simulation.',
  },
  {
    dimension: 'System Scope',
    atlas: 'Connects roads, public transit, pedestrian activity, and commercial land use together.',
    navigation: 'Focuses primarily on isolated road segments and vehicle routing.',
  },
  {
    dimension: 'Privacy Architecture',
    atlas: 'Built exclusively on aggregated, anonymized flow graphs—never tracking individuals.',
    navigation: 'Relies on continuous individual GPS location tracking and personal accounts.',
  },
]

const assetUrl = (path) => `${import.meta.env.BASE_URL}${path}`

export const TEAM_MEMBERS = [
  {
    name: 'Vitalis Adakwu',
    role: 'Co-Founder & Chief Executive Officer',
    bio: 'Former metropolitan transport systems advisor. Leads city partnerships and long-term urban intelligence strategy.',
    image: assetUrl('images/team/chinedu-okafor.jpg'),
  },
  {
    name: 'Amina Bello',
    role: 'Co-Founder & Chief Technology Officer',
    bio: 'Systems architect specializing in distributed geospatial pipelines and large-scale urban network graphs.',
    image: assetUrl('images/team/amina-bello.jpg'),
  },
  {
    name: 'Tunde Adeyemi',
    role: 'Head of Spatial Intelligence',
    bio: 'Directs corridor analytics, multimodal origin–destination modeling, and metropolitan telemetry fusion.',
    image: assetUrl('images/team/tunde-adeyemi.jpg'),
  },
  {
    name: 'Ngozi Eze',
    role: 'Lead AI & Forecasting Engineer',
    bio: 'Builds time-series mobility demand models and bottleneck propagation forecasts for transit networks.',
    image: assetUrl('images/team/ngozi-eze.jpg'),
  },
  {
    name: 'Ibrahim Musa',
    role: 'Director of Urban Simulation',
    bio: 'Leads the City Simulation Engine, enabling planners to test infrastructure interventions before capital rollout.',
    image: assetUrl('images/team/ibrahim-musa.jpg'),
  },
  {
    name: 'Funke Alabi',
    role: 'Head of Civic Design & Product',
    bio: 'Shapes the Stradavora analytical workspace with a focus on cartographic clarity for public-sector decision-makers.',
    image: assetUrl('images/team/funke-alabi.jpg'),
  },
]

export const TESTIMONIALS = [
  {
    quote:
      'Before Stradavora, we spent months reconciling traffic counts with transit ridership spreadsheets. Now our planning team can test a proposed bus priority corridor in an afternoon and see exactly how spillover affects neighboring districts.',
    author: 'Engr. Babatunde Fashola-Williams',
    role: 'Director of Corridor Planning',
    organization: 'Metropolitan Transport Authority',
    avatar: assetUrl('images/testimonials/babatunde-williams.jpg'),
  },
  {
    quote:
      'Consumer map feeds only told us a bridge was congested every evening at 5:30. Stradavora traced the root cause to an upstream arterial merge and staggered commercial egress—saving us from an unnecessary road-widening project.',
    author: 'Dr. Clara Lindholm',
    role: 'Chief Urban Mobility Planner',
    organization: 'Nordic Civic Infrastructure Office',
    avatar: assetUrl('images/testimonials/clara-lindholm.jpg'),
  },
  {
    quote:
      'Evaluating the mobility impact of a 160,000 m² waterfront district used to rely on static five-year-old assumptions. Stradavora gave our engineering board a clear, defensible demand forecast across rail, bus, and curbside access.',
    author: 'Yusuf Danjuma',
    role: 'Principal Infrastructure Strategist',
    organization: 'West Africa Urban Development Partners',
    avatar: assetUrl('images/testimonials/yusuf-danjuma.jpg'),
  },
]

