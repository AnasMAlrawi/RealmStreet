// Add new stocks here and re-run seedStocks.js -- existing tickers will be skipped automatically.
// volatility = daily price swing (std dev of random walk)
// drift = slight daily upward bias

const stocks = [
  // Dragon Hoards - high volatility, high price
  { ticker: 'DRGN',  name: "Aethon's Hoard",           sector: 'Dragon Hoards',      currentPrice: 482.50, previousClose: 482.50, volatility: 0.028, drift: 0.0004 },
  { ticker: 'WYVRN', name: "Varathos's Hoard",          sector: 'Dragon Hoards',      currentPrice: 234.00, previousClose: 234.00, volatility: 0.025, drift: 0.0003 },

  // Kingdom Treasuries - low volatility, stable
  { ticker: 'KTRSY', name: 'Crown Treasury of Aldenmoor',          sector: 'Kingdom Treasuries', currentPrice: 156.75, previousClose: 156.75, volatility: 0.008, drift: 0.0002 },
  { ticker: 'EMPTR', name: 'Imperial Vaults of Solrath',           sector: 'Kingdom Treasuries', currentPrice: 289.20, previousClose: 289.20, volatility: 0.007, drift: 0.0002 },
  { ticker: 'RNLTR', name: 'Royal Treasury of Rhenmark',           sector: 'Kingdom Treasuries', currentPrice: 198.40, previousClose: 198.40, volatility: 0.008, drift: 0.0002 },
  { ticker: 'DVNTR', name: 'High Clerical Treasury of Aurmund',    sector: 'Kingdom Treasuries', currentPrice: 342.60, previousClose: 342.60, volatility: 0.006, drift: 0.0001 },
  { ticker: 'ELVTR', name: 'Elven Treasury of Sylvanmere',         sector: 'Kingdom Treasuries', currentPrice: 267.15, previousClose: 267.15, volatility: 0.007, drift: 0.0002 },

  // Taverns & Inns - medium volatility, lower price
  { ticker: 'GLDNF', name: 'The Golden Flagon Inn',        sector: 'Taverns & Inns', currentPrice:  42.30, previousClose:  42.30, volatility: 0.016, drift: 0.0003 },
  { ticker: 'RSTNG', name: 'The Resting Pilgrim',           sector: 'Taverns & Inns', currentPrice:  28.80, previousClose:  28.80, volatility: 0.018, drift: 0.0003 },
  { ticker: 'HRTHL', name: 'Hearthlight Taverns',           sector: 'Taverns & Inns', currentPrice:  67.50, previousClose:  67.50, volatility: 0.015, drift: 0.0003 },
  { ticker: 'DRNKD', name: 'The Drunken Dragon Alehouse',   sector: 'Taverns & Inns', currentPrice:  31.50, previousClose:  31.50, volatility: 0.019, drift: 0.0003 },
  { ticker: 'SLVRS', name: 'The Silver Stein Tavern',       sector: 'Taverns & Inns', currentPrice:  52.20, previousClose:  52.20, volatility: 0.016, drift: 0.0003 },
  { ticker: 'CRSRD', name: 'The Crossroads Inn',            sector: 'Taverns & Inns', currentPrice:  45.80, previousClose:  45.80, volatility: 0.015, drift: 0.0002 },
  { ticker: 'WNDML', name: 'The Wandering Mule',            sector: 'Taverns & Inns', currentPrice:  24.30, previousClose:  24.30, volatility: 0.020, drift: 0.0003 },
  { ticker: 'MRMID', name: "The Mermaid's Rest",            sector: 'Taverns & Inns', currentPrice:  58.70, previousClose:  58.70, volatility: 0.017, drift: 0.0003 },
  { ticker: 'BLKBR', name: 'The Black Bear Inn',            sector: 'Taverns & Inns', currentPrice:  39.10, previousClose:  39.10, volatility: 0.016, drift: 0.0002 },
  { ticker: 'CRWND', name: 'The Crowned Stag Tavern',       sector: 'Taverns & Inns', currentPrice:  71.40, previousClose:  71.40, volatility: 0.014, drift: 0.0003 },

  // Guilds - medium volatility
  { ticker: 'GILD',  name: "Merchant's Guild of Thornhaven",    sector: 'Guilds', currentPrice: 118.40, previousClose: 118.40, volatility: 0.017, drift: 0.0003 },
  { ticker: 'AMBRC', name: 'Amber Coast Merchant League',        sector: 'Guilds', currentPrice: 134.20, previousClose: 134.20, volatility: 0.016, drift: 0.0003 },
  { ticker: 'BRWRG', name: "Brewers' Guild of the Amber Vale",   sector: 'Guilds', currentPrice:  98.60, previousClose:  98.60, volatility: 0.020, drift: 0.0003 },
  { ticker: 'THVSG', name: "Thieves' Guild Holdings",            sector: 'Guilds', currentPrice:  89.75, previousClose:  89.75, volatility: 0.022, drift: 0.0004 },
  { ticker: 'MERCS', name: 'Iron Gauntlet Mercenary Company',    sector: 'Guilds', currentPrice: 176.30, previousClose: 176.30, volatility: 0.023, drift: 0.0004 },
  { ticker: 'CRFTG', name: "Crafter's Guild of Stonehaven",      sector: 'Guilds', currentPrice:  87.45, previousClose:  87.45, volatility: 0.014, drift: 0.0002 },
  { ticker: 'ARCNG', name: 'Arcane Guild Consortium',            sector: 'Guilds', currentPrice: 203.60, previousClose: 203.60, volatility: 0.019, drift: 0.0003 },

  // Wizard Towers - high volatility
  { ticker: 'WZTWR', name: "Miravel's Tower of Sorcery",   sector: 'Wizard Towers', currentPrice: 321.00, previousClose: 321.00, volatility: 0.030, drift: 0.0005 },
  { ticker: 'ELXRM', name: 'Elixirum Alchemical Works',    sector: 'Wizard Towers', currentPrice: 145.20, previousClose: 145.20, volatility: 0.027, drift: 0.0004 },

  // Blacksmiths & Forges - medium-low volatility
  { ticker: 'BLKSM', name: 'Ironforge Smithing Co.',      sector: 'Blacksmiths', currentPrice:  78.90, previousClose:  78.90, volatility: 0.013, drift: 0.0002 },
  { ticker: 'DVLNF', name: 'Dwarven Forge Industries',    sector: 'Blacksmiths', currentPrice: 112.30, previousClose: 112.30, volatility: 0.012, drift: 0.0002 },

  // Agriculture - low volatility
  { ticker: 'HVSTF', name: 'Harvest Fields Collective',       sector: 'Agriculture', currentPrice:  34.60, previousClose:  34.60, volatility: 0.009, drift: 0.0002 },
  { ticker: 'MLLFR', name: 'Millford Grain & Flour',          sector: 'Agriculture', currentPrice:  22.10, previousClose:  22.10, volatility: 0.008, drift: 0.0001 },
  { ticker: 'FSHNG', name: "Grand Fishmonger's Cooperative",  sector: 'Agriculture', currentPrice:  41.20, previousClose:  41.20, volatility: 0.013, drift: 0.0002 },
  { ticker: 'GRCHT', name: 'Greenleaf Orchard Holdings',      sector: 'Agriculture', currentPrice:  53.80, previousClose:  53.80, volatility: 0.010, drift: 0.0002 },
  { ticker: 'TAPLT', name: 'Thornmoor Tea Plantation',        sector: 'Agriculture', currentPrice:  89.30, previousClose:  89.30, volatility: 0.011, drift: 0.0002 },
  { ticker: 'HMNYF', name: 'Honeymead & Meadow Farms',        sector: 'Agriculture', currentPrice:  29.60, previousClose:  29.60, volatility: 0.009, drift: 0.0001 },

  // Shipping & Trade - medium volatility
  { ticker: 'MRCNT', name: 'Merchant Fleet of the Azure Sea',       sector: 'Shipping & Trade', currentPrice: 167.80, previousClose: 167.80, volatility: 0.018, drift: 0.0003 },
  { ticker: 'CRVNG', name: 'Caravan Guild of the East Road',        sector: 'Shipping & Trade', currentPrice:  93.40, previousClose:  93.40, volatility: 0.016, drift: 0.0003 },
  { ticker: 'RIVRT', name: 'Riverwatch Trading Co.',                sector: 'Shipping & Trade', currentPrice:  78.40, previousClose:  78.40, volatility: 0.015, drift: 0.0002 },
  { ticker: 'DCKWK', name: "Dockworkers' Union of Port Valdris",    sector: 'Shipping & Trade', currentPrice:  45.20, previousClose:  45.20, volatility: 0.014, drift: 0.0002 },
  { ticker: 'HRBMT', name: "Harbormaster's Cooperative",            sector: 'Shipping & Trade', currentPrice: 112.70, previousClose: 112.70, volatility: 0.016, drift: 0.0003 },

  // Commodities - treated as tradeable assets in the realm
  { ticker: 'GLD',  name: 'Gold Bullion Exchange',          sector: 'Commodities', currentPrice: 387.50, previousClose: 387.50, volatility: 0.010, drift: 0.0002 },
  { ticker: 'SLVR', name: 'Silver Standard Reserves',       sector: 'Commodities', currentPrice: 124.30, previousClose: 124.30, volatility: 0.012, drift: 0.0002 },
  { ticker: 'SILK', name: 'Silkway Commodities',            sector: 'Commodities', currentPrice: 201.80, previousClose: 201.80, volatility: 0.016, drift: 0.0003 },
  { ticker: 'SPCE', name: 'Spice Route Holdings',           sector: 'Commodities', currentPrice: 156.40, previousClose: 156.40, volatility: 0.020, drift: 0.0003 },
  { ticker: 'SUGR', name: 'Sweetcane Sugar Trust',          sector: 'Commodities', currentPrice:  67.20, previousClose:  67.20, volatility: 0.015, drift: 0.0002 },
  { ticker: 'IRON', name: 'Ironvein Raw Materials',         sector: 'Commodities', currentPrice:  48.90, previousClose:  48.90, volatility: 0.013, drift: 0.0002 },
  { ticker: 'TMBR', name: 'Timberfall Lumber Co.',          sector: 'Commodities', currentPrice:  33.60, previousClose:  33.60, volatility: 0.011, drift: 0.0001 },
];

module.exports = stocks;
