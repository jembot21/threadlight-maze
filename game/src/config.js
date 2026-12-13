// Countable content and stable trick IDs used by every screen and system.
export const W = 1280, H = 720;
export const COLS = 23, ROWS = 15, CELL = 54, CY = 36.6, OX = 19, OY = 110;
export const BIOMES = [
  {name:'VERDANT RUINS',wall:'#50715a',edge:'#b3c396',floor:'#1c3029',accent:'#e2c775'},
  {name:'EMBER CATACOMBS',wall:'#79506a',edge:'#bc8aab',floor:'#291f38',accent:'#f5b06a'},
  {name:'SUNKEN LIBRARY',wall:'#426b89',edge:'#95bac4',floor:'#182f45',accent:'#a4e6ed'},
  {name:'BRASS GARDENS',wall:'#71715a',edge:'#c2b984',floor:'#2f3328',accent:'#ffe0a0'},
  {name:'FROST CATHEDRAL',wall:'#697d9e',edge:'#c9d6ed',floor:'#263954',accent:'#b5d8ff'},
];
export const TRICKS = ['ROTATING WALL','ONE-WAY GATE','CRUMBLING FLOOR','TELEPORT PADS','LANTERN DARKNESS','TIMED GATE','ICE SLIDE','THREAD THORNS'];
export const MAZES = [
  {name:'The First Filament',biome:0,par:150,steps:140,tricks:[2],seals:2,guardian:0},
  {name:'Cinderwake',biome:1,par:160,steps:170,tricks:[0,4],seals:2,guardian:1},
  {name:'The Drowned Archive',biome:2,par:170,steps:190,tricks:[1,3],seals:2,guardian:2},
  {name:'Brass Orchard',biome:3,par:150,steps:180,tricks:[0,2,5],seals:3,guardian:0},
  {name:'The Hollow Choir',biome:0,par:160,steps:190,tricks:[2,4,7],seals:3,guardian:2},
  {name:'Meridian Engine',biome:3,par:150,steps:200,tricks:[0,1,3,5],seals:2,guardian:0},
  {name:'The Last Lighthouse',biome:2,par:180,steps:220,tricks:[0,1,2,3,4,5],seals:3,guardian:2},
  {name:'Winterglass',biome:4,par:170,steps:210,tricks:[5,6,7],seals:3,guardian:3},
  {name:'The Sunken Atlas',biome:2,par:210,steps:240,tricks:[0,1,2,3,4,5,6,7],seals:3,guardian:3},
];
export const RELICS = [
  {name:'Spindle Heart',icon:'01',effect:'thread',desc:'+80 thread capacity'},
  {name:'Sun Moth',icon:'02',effect:'light',desc:'+70 lantern radius'},
  {name:'Stillwater Bell',icon:'03',effect:'slow',desc:'Guardians 25% slower'},
  {name:'Surveyor Eye',icon:'04',effect:'reveal',desc:'Map reveal radius +2'},
  {name:'Ashen Soles',icon:'05',effect:'sprint',desc:'Sprint thread cost −40%'},
  {name:'Echo Glass',icon:'06',effect:'flares',desc:'+2 flare charges'},
  {name:'Golden Knot',icon:'07',effect:'score',desc:'+25% seal score'},
  {name:'Mercy Needle',icon:'08',effect:'armor',desc:'Survive one capture'},
  {name:'Minute Bloom',icon:'09',effect:'time',desc:'+35 seconds to deadline'},
  {name:'Lodestone',icon:'10',effect:'magnet',desc:'Seal pickup radius ×2'},
  {name:'Silver Bobbin',icon:'11',effect:'rewind',desc:'Rewind twice as fast'},
  {name:'Wayfarer Star',icon:'12',effect:'recovery',desc:'Thread cut damage −50%'},
  {name:'Frost Cleats',icon:'13',effect:'grip',desc:'Steer freely on ice'},
  {name:'Briar Charm',icon:'14',effect:'thorns',desc:'Thorns cannot cut thread'},
  {name:'Quiet Feather',icon:'15',effect:'quiet',desc:'Vision range −30%'},
  {name:'Cartographer Ink',icon:'16',effect:'ink',desc:'+15 score per new tile'},
];
export const GUARDIANS = [
  {name:'THE NEEDLER',pattern:'shuttle',speed:1.3,desc:'Shuttles a fixed corridor'},
  {name:'GLASS WIDOW',pattern:'loop',speed:1.6,desc:'Circles a marked ring'},
  {name:'THE UNRAVELLER',pattern:'hunter',speed:1.1,desc:'Retraces your oldest thread'},
  {name:'ATLAS STAG',pattern:'shuttle',speed:1.8,desc:'Fast patrol; narrow vision'},
];
export const COUNTS = '9 MAZES · 5 BIOMES · 8 WALL TRICKS · 16 RELICS · 4 GUARDIANS · ENDLESS SEEDS';
