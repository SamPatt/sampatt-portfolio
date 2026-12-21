// Registry for sampatt.com/animations. One entry per animation; newest first.
//
// To add an animation (see also AGENTS.md, "Animations"):
//   1. The poster image goes in public/media/animations/<slug>/ (served by the site; a new filename for every
//      re-render). Keep an archive copy in the `media` repo under animations/<date>-<slug>/. No video files on the site.
//   2. The interactive player goes in public/media/animations/<slug>/player.html with its data and audio.
//      /animations/<slug> shows it full screen, outside the site layout.
//   3. Add an entry below. The hub card is generated from it.
//   4. Add /animations/<slug> to public/sitemap.xml.

const animations = [
  {
    slug: 'meteorite-falls',
    title: 'Every Meteorite People Saw Fall',
    date: '2026-12-21',
    duration: '1:25',
    summary:
      'All 1,105 meteorite falls that people saw and then recovered, from 861 to 2013, streaking in where they landed, from the Ensisheim stone of 1492 to Sikhote-Alin.',
    poster: '/media/animations/meteorite-falls/meteorite-falls-poster-v1.jpg',
    player: '/media/animations/meteorite-falls/player.html',
  },
  {
    slug: 'landslides',
    title: 'Every Fatal Landslide in NASA\'s Catalog',
    date: '2026-12-21',
    duration: '1:16',
    summary:
      'Every rain-triggered landslide with reported deaths in NASA\'s Global Landslide Catalog, 2007 to 2020, with the death toll adding up to 20,963.',
    poster: '/media/animations/landslides/landslides-poster-v1.jpg',
    player: '/media/animations/landslides/player.html',
  },
  {
    slug: 'st-helens-1980',
    title: 'Mount St. Helens: The Quakes Before the Blast',
    date: '2026-12-21',
    duration: '1:26',
    summary:
      'All 166 earthquakes of magnitude 4.2 or more under the summit in the two months before 18 May 1980, then the bulge, the collapse and the lateral blast.',
    poster: '/media/animations/st-helens-1980/st-helens-1980-poster-v1.jpg',
    player: '/media/animations/st-helens-1980/player.html',
  },
  {
    slug: 'solar-flares',
    title: 'Every Big Solar Flare Since 1976',
    date: '2026-12-21',
    duration: '1:29',
    summary:
      'All 599 X-class solar flares in NOAA\'s records, flaring where they happened on the Sun across five sunspot cycles, with real images of the biggest.',
    poster: '/media/animations/solar-flares/solar-flares-poster-v1.jpg',
    player: '/media/animations/solar-flares/player.html',
  },
  {
    slug: 'super-outbreak-2011',
    title: 'Every Tornado of 27 April 2011',
    date: '2026-12-21',
    duration: '1:18',
    summary:
      'The most tornadoes in one day in US records: 207 tracks drawn across the South as they happened, 15 of them rated EF4 or EF5.',
    poster: '/media/animations/super-outbreak-2011/super-outbreak-2011-poster-v1.jpg',
    player: '/media/animations/super-outbreak-2011/player.html',
  },
  {
    slug: 'nuclear-tests',
    title: 'Every Nuclear Test, 1945 to 2017',
    date: '2026-12-21',
    duration: '1:29',
    summary:
      'All 2,055 nuclear tests, from Trinity to North Korea\'s last, with Trinity and Tsar Bomba shown to scale.',
    poster: '/media/animations/nuclear-tests/nuclear-tests-poster-v1.jpg',
    player: '/media/animations/nuclear-tests/player.html',
  },
  {
    slug: 'us-polio',
    title: 'US Polio, From the 1952 Peak to Zero',
    date: '2026-12-21',
    duration: '1:17',
    summary:
      'Polio cases state by state from 1928, the 1952 peak of 57,879, the vaccine, and the last wild polio cases caught in the US in 1979.',
    poster: '/media/animations/us-polio/us-polio-poster-v1.jpg',
    player: '/media/animations/us-polio/player.html',
  },
  {
    slug: 'blizzards',
    title: 'Every US Blizzard Report Since 1996',
    date: '2026-12-21',
    duration: '1:30',
    summary:
      'All 15,436 blizzard reports in NOAA\'s storm records for the lower 48, from the Groundhog Day Blizzard to 37 straight hours in Buffalo.',
    poster: '/media/animations/blizzards/blizzards-poster-v1.jpg',
    player: '/media/animations/blizzards/player.html',
  },
  {
    slug: 'hail-damage',
    title: 'Every Report of 4-Inch Hail Since 2000',
    date: '2026-12-21',
    duration: '1:26',
    summary:
      'Every NOAA report of hail at least 4 inches across in the lower 48 since 2000, with the 7- and 8-inch US records shown at full size.',
    poster: '/media/animations/hail-damage/hail-damage-poster-v1.jpg',
    player: '/media/animations/hail-damage/player.html',
  },
  {
    slug: 'federal-debt',
    title: 'US Federal Debt, 1790 to Today',
    date: '2026-12-21',
    duration: '1:00',
    summary:
      'Total US federal debt on a fixed scale and a constant clock, from $71 million in 1790 to $40.86 trillion in 2026.',
    poster: '/media/animations/federal-debt/federal-debt-poster-v1.jpg',
    player: '/media/animations/federal-debt/player.html',
  },
  {
    slug: 'home-prices',
    title: 'How Long Each County Took to Regain Its Home-Price Peak',
    date: '2026-12-21',
    duration: '1:15',
    summary:
      '2,365 US counties fall below their 2000 to 2011 home-price high and climb back; the median county waited 10 years.',
    poster: '/media/animations/home-prices/home-prices-poster-v1.jpg',
    player: '/media/animations/home-prices/player.html',
  },
  {
    slug: 'vehicle-recalls',
    title: 'Every US Recall of a Million Vehicles or More',
    date: '2026-12-21',
    duration: '1:15',
    summary:
      'All 170 US vehicle recalls of 1 million or more vehicles since 1967, adding up to 346,735,401 potentially affected vehicles, by maker.',
    poster: '/media/animations/vehicle-recalls/vehicle-recalls-poster-v1.jpg',
    player: '/media/animations/vehicle-recalls/player.html',
  },
  {
    slug: 'grocery-prices',
    title: 'Eggs vs Bread, Every Month Since 1980',
    date: '2026-12-21',
    duration: '1:29',
    summary:
      'A dozen eggs against a pound of white bread in US average prices, every month from 1980 to 2025. Eggs were cheaper in only 38 of 551 months.',
    poster: '/media/animations/grocery-prices/grocery-prices-poster-v1.jpg',
    player: '/media/animations/grocery-prices/player.html',
  },
  {
    slug: 'bank-failures',
    title: 'Every US Bank Failure Since 1934',
    date: '2026-12-21',
    duration: '1:25',
    summary:
      'All 3,527 FDIC-insured bank and thrift failures since 1934, at their headquarters, holding $1.93 trillion in assets when they failed.',
    poster: '/media/animations/bank-failures/bank-failures-poster-v1.jpg',
    player: '/media/animations/bank-failures/player.html',
  },
  {
    slug: 'table-tennis',
    title: 'Every Men\'s Table Tennis Final Since 2000',
    date: '2026-12-09',
    duration: '1:13',
    summary:
      'All 20 men\'s World Championship and Olympic singles finals since 2000, game by game on the table, with China winning 18 of them.',
    poster: '/media/animations/table-tennis/table-tennis-poster-v1.jpg',
    player: '/media/animations/table-tennis/player.html',
  },
  {
    slug: 'tsunamis',
    title: 'The Last 100 Years of Tsunamis',
    date: '2026-12-06',
    duration: '1:23',
    summary:
      'Every tsunami NOAA records since 1926, with the great ones spreading across the oceans from the earthquake that set them off, and the death toll adding up.',
    poster: '/media/animations/tsunamis/tsunamis-poster-v1.jpg',
    player: '/media/animations/tsunamis/player.html',
  },
  {
    slug: 'cyclones',
    title: 'Every Major Hurricane Since 2000',
    date: '2026-12-06',
    duration: '1:24',
    summary:
      'Every storm since 2000 that reached Category 3 or stronger, worldwide (hurricanes, typhoons and cyclones), with a zoom into the biggest and a gauge for their peak winds.',
    poster: '/media/animations/cyclones/cyclones-poster-v1.jpg',
    player: '/media/animations/cyclones/player.html',
  },
  {
    slug: 'fireballs',
    title: 'Every Recorded Big Meteor Since 1994',
    date: '2026-12-06',
    duration: '1:23',
    summary:
      'Every meteor explosion US Government sensors have released since 1994, streaking in and bursting by energy, with the Chelyabinsk airburst traced along its real path.',
    poster: '/media/animations/fireballs/fireballs-poster-v1.jpg',
    player: '/media/animations/fireballs/player.html',
  },
  {
    slug: 'wind-turbines',
    title: 'Every Wind Turbine in America',
    date: '2026-12-06',
    duration: '1:10',
    summary:
      'All 76,997 wind turbines standing in the United States, appearing in the year they were built, as Texas overtakes California and the wind belt fills in.',
    poster: '/media/animations/wind-turbines/wind-turbines-poster-v1.jpg',
    player: '/media/animations/wind-turbines/player.html',
  },
  {
    slug: 'eclipses',
    title: 'Every Total Solar Eclipse Since 1900',
    date: '2026-12-06',
    duration: '1:20',
    summary:
      'Every total solar eclipse since 1900, the Moon\'s shadow racing along its path, with how long totality lasted and the one that darkened the most land.',
    poster: '/media/animations/eclipses/eclipses-poster-v1.jpg',
    player: '/media/animations/eclipses/player.html',
  },
  {
    slug: 'v-weapons',
    title: 'V-1 and V-2 Strikes on London',
    date: '2026-12-06',
    duration: '1:19',
    summary:
      'Flying bombs and rockets landing on South London, 1944 to 1945, from a dated incident log, each one flying in from its launch area before it hits.',
    poster: '/media/animations/v-weapons/v-weapons-poster-v1.jpg',
    player: '/media/animations/v-weapons/player.html',
  },
  {
    slug: 'world-cup-finals',
    title: 'Every World Cup Final',
    date: '2026-11-30',
    duration: '1:18',
    summary:
      'Every men\'s World Cup final from 1930 to 2022, goal by goal on the pitch, with each country\'s finals and titles adding up.',
    poster: '/media/animations/world-cup-finals/world-cup-finals-poster-v1.jpg',
    player: '/media/animations/world-cup-finals/player.html',
  },
  {
    slug: 'billboard-number-ones',
    title: 'Ten Years of Billboard Number Ones',
    date: '2026-11-30',
    duration: '1:16',
    summary:
      'Every Hot 100 number one since December 2016, week by week, placed on the map where each act comes from.',
    poster: '/media/animations/billboard-number-ones/billboard-number-ones-poster-v1.jpg',
    player: '/media/animations/billboard-number-ones/player.html',
  },
  {
    slug: 'wildfires-2020',
    title: 'America\'s 2020 Fire Season',
    date: '2026-11-30',
    duration: '1:16',
    summary:
      'Every western wildfire of 1,000 acres or more from June to October 2020, drawn at its burned size and coloured by cause.',
    poster: '/media/animations/wildfires-2020/wildfires-2020-poster-v1.jpg',
    player: '/media/animations/wildfires-2020/player.html',
  },
  {
    slug: 'volcanoes',
    title: 'Explosive Volcanoes and Their Dead',
    date: '2026-11-30',
    duration: '1:16',
    summary:
      'The explosive eruptions in NOAA\'s record of significant eruptions, from Tambora to today, and the deaths each one caused.',
    poster: '/media/animations/volcanoes/volcanoes-poster-v1.jpg',
    player: '/media/animations/volcanoes/player.html',
  },
  {
    slug: 'subways',
    title: 'London vs New York Subways',
    date: '2026-11-30',
    duration: '1:19',
    summary:
      'Every London Underground and New York subway station still open, appearing on the day it opened, with the lines between them.',
    poster: '/media/animations/subways/subways-poster-v1.jpg',
    player: '/media/animations/subways/player.html',
  },
  {
    slug: 'asteroids',
    title: 'Large Asteroids Near Earth',
    date: '2026-11-30',
    duration: '1:15',
    summary:
      'Every near-Earth asteroid about a kilometre or larger, from 1930 to today, with the closest passes followed in to Earth.',
    poster: '/media/animations/asteroids/asteroids-poster-v1.jpg',
    player: '/media/animations/asteroids/player.html',
  },
  {
    slug: 'nuclear-reactors',
    title: 'Every Nuclear Reactor, On and Off',
    date: '2026-11-30',
    duration: '1:16',
    summary:
      'Every nuclear power reactor switching on and shutting down across the US, Europe and Japan, with the world\'s nuclear electricity.',
    poster: '/media/animations/nuclear-reactors/nuclear-reactors-poster-v1.jpg',
    player: '/media/animations/nuclear-reactors/player.html',
  },
  {
    slug: 'cholera-1854',
    title: 'Broad Street, 1854',
    date: '2026-11-30',
    duration: '1:17',
    summary:
      'The Soho cholera outbreak John Snow mapped, death by death on his street map, until the pump handle came off.',
    poster: '/media/animations/cholera-1854/cholera-1854-poster-v1.jpg',
    player: '/media/animations/cholera-1854/player.html',
  },
  {
    slug: 'nobel-prizes',
    title: 'Where Nobel Science Prizes Went',
    date: '2026-11-30',
    duration: '1:18',
    summary:
      'Every Nobel Prize in physics, chemistry and medicine, placed at the winner\'s institution, as the centre of science crosses the Atlantic.',
    poster: '/media/animations/nobel-prizes/nobel-prizes-poster-v1.jpg',
    player: '/media/animations/nobel-prizes/player.html',
  },
  {
    slug: 'earthquakes',
    title: 'Every Big Earthquake Since 1900',
    date: '2026-11-27',
    duration: '1:48',
    summary:
      'Every earthquake of magnitude 6 or more since 1900, and how much of all that energy came from a handful of giants.',
    poster: '/media/animations/earthquakes/earthquakes-poster-v1.jpg',
    player: '/media/animations/earthquakes/player.html',
  },
  {
    slug: 'space-travellers',
    title: 'Everyone Who Has Been to Space',
    date: '2026-11-27',
    duration: '1:48',
    summary:
      'Everyone who has flown to space, country by country, from Gagarin on, with every name listed as they launch.',
    poster: '/media/animations/space-travellers/space-travellers-poster-v1.jpg',
    player: '/media/animations/space-travellers/player.html',
  },
  {
    slug: 'exoplanets',
    title: 'Every Planet Found Beyond the Sun',
    date: '2026-11-27',
    duration: '1:57',
    summary:
      'Every planet found around another star, placed on the night sky where its star sits, from a trickle in the 1990s to the Kepler flood.',
    poster: '/media/animations/exoplanets/exoplanets-poster-v1.jpg',
    player: '/media/animations/exoplanets/player.html',
  },
  {
    slug: 'hurricanes',
    title: 'Every Atlantic Storm Since 1851',
    date: '2026-11-27',
    duration: '1:47',
    summary:
      'Every Atlantic storm since 1851, track by track, with the deaths of the worst from Galveston to Mitch.',
    poster: '/media/animations/hurricanes/hurricanes-poster-v1.jpg',
    player: '/media/animations/hurricanes/player.html',
  },
  {
    slug: 'tornadoes',
    title: 'Every American Tornado Since 1950',
    date: '2026-11-27',
    duration: '1:54',
    summary:
      'Every tornado recorded in the United States since 1950, each track drawn at its real length, and the outbreaks that killed the most.',
    poster: '/media/animations/tornadoes/tornadoes-poster-v1.jpg',
    player: '/media/animations/tornadoes/player.html',
  },
  {
    slug: 'rocket-launches',
    title: 'Every Rocket That Tried for Orbit',
    date: '2026-11-27',
    duration: '1:40',
    summary:
      'Every rocket launched toward orbit, where each one flew and where the failures fell, from Sputnik to the Falcon era.',
    poster: '/media/animations/rocket-launches/rocket-launches-poster-v1.jpg',
    player: '/media/animations/rocket-launches/player.html',
  },
  {
    slug: 'everest',
    title: 'Every Summit of Everest',
    date: '2026-11-27',
    duration: '1:42',
    summary:
      'Every person who has stood on top of Everest, day by day, from 1953 to the crowded spring seasons of today.',
    poster: '/media/animations/everest/everest-poster-v1.jpg',
    player: '/media/animations/everest/player.html',
  },
  {
    slug: 'chicago-1918',
    title: 'Chicago, Autumn 1918',
    date: '2026-11-27',
    duration: '1:41',
    summary:
      'The 1918 flu in Chicago, death by death through the autumn wave. A bell rings for every hundred.',
    poster: '/media/animations/chicago-1918/chicago-1918-poster-v1.jpg',
    player: '/media/animations/chicago-1918/player.html',
  },
  {
    slug: 'lewis-and-clark',
    title: "Lewis and Clark, Every Night's Camp",
    date: '2026-11-27',
    duration: '1:50',
    summary:
      "Every night's camp of the Corps of Discovery, from St. Louis to the Pacific and back, 1804 to 1806.",
    poster: '/media/animations/lewis-and-clark/lewis-and-clark-poster-v1.jpg',
    player: '/media/animations/lewis-and-clark/player.html',
  },
  {
    slug: 'dday',
    title: 'D-Day: The American Beaches',
    date: '2026-11-27',
    duration: '1:17',
    summary:
      'Every man, vehicle and ton of supplies landed at Omaha and Utah, day by day through June 1944, storm and all.',
    poster: '/media/animations/dday/dday-poster-v4.jpg',
    player: '/media/animations/dday/player.html',
  },
  {
    slug: 'liberty',
    title: 'Liberty Ships vs U-boats',
    date: '2026-11-26',
    duration: '1:19',
    summary:
      'Every ship a U-boat sank, every Liberty ship America built, every U-boat destroyed. The Battle of the Atlantic, one dot at a time.',
    poster: '/media/animations/liberty/liberty-poster-v8.jpg',
    player: '/media/animations/liberty/player.html',
  },
  {
    slug: 'titanic',
    title: "The Titanic's Lifeboats",
    date: '2026-11-25',
    duration: '1:11',
    summary:
      'Every lifeboat, every seat, everyone aboard. How empty the first boats left, and who got a place in them.',
    poster: '/media/animations/titanic/titanic-poster-v8.jpg',
    player: '/media/animations/titanic/player.html',
  },
  {
    slug: 'satellites',
    title: 'Every Satellite Ever Launched',
    date: '2026-11-25',
    duration: '1:30',
    summary:
      'From Sputnik to Starlink. Every payload ever put into orbit fills one cell on the screen, at the rate it was launched.',
    poster: '/media/animations/satellites/satellites-poster-v10.jpg',
    player: '/media/animations/satellites/player.html',
  },
];

export default animations;
