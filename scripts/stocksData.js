// Add new stocks here and re-run seedStocks.js -- existing tickers will be skipped automatically.
// To update descriptions on already-seeded stocks, run updateDescriptions.js instead.
// volatility = daily price swing (std dev of random walk)
// drift = slight daily upward bias

const stocks = [
  // Dragon Hoards - high volatility, high price
  {
    ticker: 'DRGN', name: "Aethon's Hoard", sector: 'Dragon Hoards',
    description: "The legendary hoard of Aethon the Ember-Winged, said to contain treasures from three fallen kingdoms. Share value fluctuates with the dragon's mood and the occasional heroic raid.",
    currentPrice: 482.50, previousClose: 482.50, volatility: 0.028, drift: 0.0004,
  },
  {
    ticker: 'WYVRN', name: "Varathos's Hoard", sector: 'Dragon Hoards',
    description: "Varathos the Iron-Scaled has amassed a fortune in rare ores and enchanted weaponry over four centuries. Considered riskier than Aethon's, but with a higher ceiling on returns.",
    currentPrice: 234.00, previousClose: 234.00, volatility: 0.025, drift: 0.0003,
  },

  // Kingdom Treasuries - low volatility, stable
  {
    ticker: 'KTRSY', name: 'Crown Treasury of Aldenmoor', sector: 'Kingdom Treasuries',
    description: "The sovereign wealth fund of Aldenmoor, backed by centuries of taxation and trade levies. A reliable store of value for the cautious investor.",
    currentPrice: 156.75, previousClose: 156.75, volatility: 0.008, drift: 0.0002,
  },
  {
    ticker: 'EMPTR', name: 'Imperial Vaults of Solrath', sector: 'Kingdom Treasuries',
    description: "The Imperial Vaults hold the consolidated wealth of the Solrath Empire, including tribute from twelve vassal states. Among the most stable instruments on the market.",
    currentPrice: 289.20, previousClose: 289.20, volatility: 0.007, drift: 0.0002,
  },
  {
    ticker: 'RNLTR', name: 'Royal Treasury of Rhenmark', sector: 'Kingdom Treasuries',
    description: "Rhenmark's treasury is sustained by its legendary silver mines and wool trade. A steady performer favoured by conservative portfolios.",
    currentPrice: 198.40, previousClose: 198.40, volatility: 0.008, drift: 0.0002,
  },
  {
    ticker: 'DVNTR', name: 'High Clerical Treasury of Aurmund', sector: 'Kingdom Treasuries',
    description: "Managed by the High Clerics of Aurmund and backed by tithes, holy relic licensing, and a substantial endowment of blessed land. Blessed by the gods; cursed by neither volatility nor scandal.",
    currentPrice: 342.60, previousClose: 342.60, volatility: 0.006, drift: 0.0001,
  },
  {
    ticker: 'ELVTR', name: 'Elven Treasury of Sylvanmere', sector: 'Kingdom Treasuries',
    description: "The elves of Sylvanmere have maintained their treasury for over two thousand years without a single default. Past performance, in this case, speaks volumes.",
    currentPrice: 267.15, previousClose: 267.15, volatility: 0.007, drift: 0.0002,
  },

  // Taverns & Inns - medium volatility, lower price
  {
    ticker: 'GLDNF', name: 'The Golden Flagon Inn', sector: 'Taverns & Inns',
    description: "A beloved institution on the King's Road serving weary travelers for over a century. Known for its famous spiced mead and discreetly overpriced rooms.",
    currentPrice: 42.30, previousClose: 42.30, volatility: 0.016, drift: 0.0003,
  },
  {
    ticker: 'RSTNG', name: 'The Resting Pilgrim', sector: 'Taverns & Inns',
    description: "A modest chain of roadside inns catering to pilgrims and mercenaries alike. Thin margins, but consistent foot traffic keeps the coin flowing.",
    currentPrice: 28.80, previousClose: 28.80, volatility: 0.018, drift: 0.0003,
  },
  {
    ticker: 'HRTHL', name: 'Hearthlight Taverns', sector: 'Taverns & Inns',
    description: "Hearthlight operates the largest network of taverns in the northern provinces. Their signature hearth-roasted boar is a trademark worth more than most investors realise.",
    currentPrice: 67.50, previousClose: 67.50, volatility: 0.015, drift: 0.0003,
  },
  {
    ticker: 'DRNKD', name: 'The Drunken Dragon Alehouse', sector: 'Taverns & Inns',
    description: "A rowdy establishment popular with off-duty soldiers and adventuring parties. High turnover, questionable bookkeeping, and surprisingly strong quarterly returns.",
    currentPrice: 31.50, previousClose: 31.50, volatility: 0.019, drift: 0.0003,
  },
  {
    ticker: 'SLVRS', name: 'The Silver Stein Tavern', sector: 'Taverns & Inns',
    description: "An upscale tavern catering to merchants and minor nobility, known for imported spirits and private meeting rooms available for discreet negotiations.",
    currentPrice: 52.20, previousClose: 52.20, volatility: 0.016, drift: 0.0003,
  },
  {
    ticker: 'CRSRD', name: 'The Crossroads Inn', sector: 'Taverns & Inns',
    description: "Strategically positioned at the junction of four major trade routes. The Crossroads Inn benefits from captive demand regardless of the broader economic climate.",
    currentPrice: 45.80, previousClose: 45.80, volatility: 0.015, drift: 0.0002,
  },
  {
    ticker: 'WNDML', name: 'The Wandering Mule', sector: 'Taverns & Inns',
    description: "A scrappy travelling alehouse that follows seasonal trade fairs and festivals across the realm. Returns are unpredictable but occasionally spectacular.",
    currentPrice: 24.30, previousClose: 24.30, volatility: 0.020, drift: 0.0003,
  },
  {
    ticker: 'MRMID', name: "The Mermaid's Rest", sector: 'Taverns & Inns',
    description: "A popular dockside inn in Port Valdris favoured by sailors and smugglers alike. The proprietor asks no questions, which proves excellent for business.",
    currentPrice: 58.70, previousClose: 58.70, volatility: 0.017, drift: 0.0003,
  },
  {
    ticker: 'BLKBR', name: 'The Black Bear Inn', sector: 'Taverns & Inns',
    description: "A sturdy mountain inn serving as a waypoint for expeditions into the northern ranges. Revenue spikes sharply during mining season and monster-hunting contracts.",
    currentPrice: 39.10, previousClose: 39.10, volatility: 0.016, drift: 0.0002,
  },
  {
    ticker: 'CRWND', name: 'The Crowned Stag Tavern', sector: 'Taverns & Inns',
    description: "The most prestigious tavern in Thornhaven, known for hosting treaty signings and merchant summits. A trophy asset with reliable noble clientele.",
    currentPrice: 71.40, previousClose: 71.40, volatility: 0.014, drift: 0.0003,
  },

  // Guilds - medium volatility
  {
    ticker: 'GILD', name: "Merchant's Guild of Thornhaven", sector: 'Guilds',
    description: "The oldest and most influential merchant guild in the realm. Membership is expensive, exclusive, and enormously profitable.",
    currentPrice: 118.40, previousClose: 118.40, volatility: 0.017, drift: 0.0003,
  },
  {
    ticker: 'AMBRC', name: 'Amber Coast Merchant League', sector: 'Guilds',
    description: "A newer guild challenging Thornhaven's dominance over coastal trade routes. Aggressive expansion and lower membership fees are steadily winning market share.",
    currentPrice: 134.20, previousClose: 134.20, volatility: 0.016, drift: 0.0003,
  },
  {
    ticker: 'BRWRG', name: "Brewers' Guild of the Amber Vale", sector: 'Guilds',
    description: "Controls the certification and distribution of the realm's finest ales, meads, and spirits. Their quality seal commands a 30% price premium in any market.",
    currentPrice: 98.60, previousClose: 98.60, volatility: 0.020, drift: 0.0003,
  },
  {
    ticker: 'THVSG', name: "Thieves' Guild Holdings", sector: 'Guilds',
    description: "The financial arm of the Thieves' Guild, through which it holds legitimate business interests. How they acquired their seed capital is not discussed in the prospectus.",
    currentPrice: 89.75, previousClose: 89.75, volatility: 0.022, drift: 0.0004,
  },
  {
    ticker: 'MERCS', name: 'Iron Gauntlet Mercenary Company', sector: 'Guilds',
    description: "The largest licensed mercenary company in the realm, with contracts ranging from caravan protection to siege support. Revenue rises sharply in times of conflict.",
    currentPrice: 176.30, previousClose: 176.30, volatility: 0.023, drift: 0.0004,
  },
  {
    ticker: 'CRFTG', name: "Crafter's Guild of Stonehaven", sector: 'Guilds',
    description: "A coalition of artisans, stonemasons, and woodworkers whose quality standards have become the benchmark for construction across six kingdoms.",
    currentPrice: 87.45, previousClose: 87.45, volatility: 0.014, drift: 0.0002,
  },
  {
    ticker: 'ARCNG', name: 'Arcane Guild Consortium', sector: 'Guilds',
    description: "The governing body of licensed magical practitioners, controlling the sale of spells, enchantments, and magical certifications. A high-margin business with a significant regulatory moat.",
    currentPrice: 203.60, previousClose: 203.60, volatility: 0.019, drift: 0.0003,
  },

  // Wizard Towers - high volatility
  {
    ticker: 'WZTWR', name: "Miravel's Tower of Sorcery", sector: 'Wizard Towers',
    description: "Archmage Miravel's commercial spellcasting operation offers everything from enchantments to extradimensional storage solutions. High reward, high risk -- the archmage is brilliant but unpredictable.",
    currentPrice: 321.00, previousClose: 321.00, volatility: 0.030, drift: 0.0005,
  },
  {
    ticker: 'ELXRM', name: 'Elixirum Alchemical Works', sector: 'Wizard Towers',
    description: "Producers of potions, poisons, and alchemical reagents for retail and wholesale markets. Their experimental division is responsible for both their greatest breakthroughs and most alarming incidents.",
    currentPrice: 145.20, previousClose: 145.20, volatility: 0.027, drift: 0.0004,
  },

  // Blacksmiths & Forges - medium-low volatility
  {
    ticker: 'BLKSM', name: 'Ironforge Smithing Co.', sector: 'Blacksmiths',
    description: "A well-established smithing operation supplying arms and tools across the central kingdoms. Reliable military contracts keep revenue stable through most market conditions.",
    currentPrice: 78.90, previousClose: 78.90, volatility: 0.013, drift: 0.0002,
  },
  {
    ticker: 'DVLNF', name: 'Dwarven Forge Industries', sector: 'Blacksmiths',
    description: "The surface-world arm of the deep dwarven forges, producing the finest bladed weapons and plate armour available -- at prices that reflect it.",
    currentPrice: 112.30, previousClose: 112.30, volatility: 0.012, drift: 0.0002,
  },

  // Agriculture - low volatility
  {
    ticker: 'HVSTF', name: 'Harvest Fields Collective', sector: 'Agriculture',
    description: "A cooperative of farming settlements pooling resources and distribution networks. Steady yields and long-term land tenure make this a dependable, low-excitement holding.",
    currentPrice: 34.60, previousClose: 34.60, volatility: 0.009, drift: 0.0002,
  },
  {
    ticker: 'MLLFR', name: 'Millford Grain & Flour', sector: 'Agriculture',
    description: "Controls grain processing and flour distribution across the southern lowlands. As long as bread is eaten, the mill turns.",
    currentPrice: 22.10, previousClose: 22.10, volatility: 0.008, drift: 0.0001,
  },
  {
    ticker: 'FSHNG', name: "Grand Fishmonger's Cooperative", sector: 'Agriculture',
    description: "Manages fishing rights and market stalls across coastal and river settlements. Revenue tracks closely with the weather and the health of local fish populations.",
    currentPrice: 41.20, previousClose: 41.20, volatility: 0.013, drift: 0.0002,
  },
  {
    ticker: 'GRCHT', name: 'Greenleaf Orchard Holdings', sector: 'Agriculture',
    description: "A collection of orchards producing fruit, cider, and preserves across the temperate midlands. A slow-growing but pleasantly fragrant investment.",
    currentPrice: 53.80, previousClose: 53.80, volatility: 0.010, drift: 0.0002,
  },
  {
    ticker: 'TAPLT', name: 'Thornmoor Tea Plantation', sector: 'Agriculture',
    description: "The premier producer of Thornmoor black tea, prized across the realm for its distinctive smoky character. Export demand continues to outpace supply.",
    currentPrice: 89.30, previousClose: 89.30, volatility: 0.011, drift: 0.0002,
  },
  {
    ticker: 'HMNYF', name: 'Honeymead & Meadow Farms', sector: 'Agriculture',
    description: "Producers of honey, mead, and beeswax candles. A niche operation beloved by nobles and clerics alike, with margins that would make any merchant smile.",
    currentPrice: 29.60, previousClose: 29.60, volatility: 0.009, drift: 0.0001,
  },

  // Shipping & Trade - medium volatility
  {
    ticker: 'MRCNT', name: 'Merchant Fleet of the Azure Sea', sector: 'Shipping & Trade',
    description: "The largest privately owned fleet on the Azure Sea, running cargo routes between the major port cities. Subject to seasonal weather risk and the occasional pirate disruption.",
    currentPrice: 167.80, previousClose: 167.80, volatility: 0.018, drift: 0.0003,
  },
  {
    ticker: 'CRVNG', name: 'Caravan Guild of the East Road', sector: 'Shipping & Trade',
    description: "Operators of the great overland trade caravans connecting the eastern kingdoms. Their armed escorts and established route infrastructure represent a significant competitive advantage.",
    currentPrice: 93.40, previousClose: 93.40, volatility: 0.016, drift: 0.0003,
  },
  {
    ticker: 'RIVRT', name: 'Riverwatch Trading Co.', sector: 'Shipping & Trade',
    description: "Controls key toll points and ferry crossings along the Aldenmoor River. Predictable toll revenue with minimal operational variance.",
    currentPrice: 78.40, previousClose: 78.40, volatility: 0.015, drift: 0.0002,
  },
  {
    ticker: 'DCKWK', name: "Dockworkers' Union of Port Valdris", sector: 'Shipping & Trade',
    description: "The union that controls all cargo handling in the realm's busiest port. Their negotiating position is as strong as the ships are heavy.",
    currentPrice: 45.20, previousClose: 45.20, volatility: 0.014, drift: 0.0002,
  },
  {
    ticker: 'HRBMT', name: "Harbormaster's Cooperative", sector: 'Shipping & Trade',
    description: "Manages berth allocation, port fees, and navigation services across seven harbors. A toll-road business model, but on the water.",
    currentPrice: 112.70, previousClose: 112.70, volatility: 0.016, drift: 0.0003,
  },

  // Commodities - treated as tradeable assets in the realm
  {
    ticker: 'GLD', name: 'Gold Bullion Exchange', sector: 'Commodities',
    description: "The primary exchange for physical gold reserves held in the great vaults. The anchor of the realm's monetary system and the ultimate store of value.",
    currentPrice: 387.50, previousClose: 387.50, volatility: 0.010, drift: 0.0002,
  },
  {
    ticker: 'SLVR', name: 'Silver Standard Reserves', sector: 'Commodities',
    description: "Silver bullion holdings certified by the Royal Mint. Used as a trading currency across the realm, giving this instrument inherent liquidity.",
    currentPrice: 124.30, previousClose: 124.30, volatility: 0.012, drift: 0.0002,
  },
  {
    ticker: 'SILK', name: 'Silkway Commodities', sector: 'Commodities',
    description: "Silk imported via the eastern trade routes, where it is produced exclusively by the Spider-Mages of Varath. Luxury demand keeps prices elevated.",
    currentPrice: 201.80, previousClose: 201.80, volatility: 0.016, drift: 0.0003,
  },
  {
    ticker: 'SPCE', name: 'Spice Route Holdings', sector: 'Commodities',
    description: "A diversified basket of exotic spices -- saffron, black pepper, dragon salt, and more -- sourced from distant lands. High demand, difficult supply chain.",
    currentPrice: 156.40, previousClose: 156.40, volatility: 0.020, drift: 0.0003,
  },
  {
    ticker: 'SUGR', name: 'Sweetcane Sugar Trust', sector: 'Commodities',
    description: "Controls the processing and distribution of sweetcane from the southern provinces. A luxury that is rapidly becoming a staple.",
    currentPrice: 67.20, previousClose: 67.20, volatility: 0.015, drift: 0.0002,
  },
  {
    ticker: 'IRON', name: 'Ironvein Raw Materials', sector: 'Commodities',
    description: "Raw iron ore extracted from the northern mountain ranges. The foundational material of the realm's arms, tools, and infrastructure.",
    currentPrice: 48.90, previousClose: 48.90, volatility: 0.013, drift: 0.0002,
  },
  {
    ticker: 'TMBR', name: 'Timberfall Lumber Co.', sector: 'Commodities',
    description: "Sustainable timber extraction from the managed forests of the Timberfall Valley. Essential for construction, shipbuilding, and firewood across the realm.",
    currentPrice: 33.60, previousClose: 33.60, volatility: 0.011, drift: 0.0001,
  },
];

module.exports = stocks;
