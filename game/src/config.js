export const W=1280,H=720,COLS=23,ROWS=15,CELL=38,CY=35.5,OX=28,OY=116;
export const BIOMES=[{name:'MOSS / STONE',wall:'#637b76',edge:'#b4d2bd',floor:'#132b2c',accent:'#a4e4bc'},{name:'EMBER / DARK',wall:'#754d48',edge:'#dd9d76',floor:'#241f29',accent:'#ffb872'},{name:'FLOODED / MIRROR',wall:'#466c85',edge:'#9ac4d6',floor:'#152d40',accent:'#8ce4ec'},{name:'CLOCKWORK / BRASS',wall:'#737461',edge:'#d2cc9d',floor:'#222d32',accent:'#f1d893'}];
export const TRICKS=['ROTATING WALL','ONE-WAY GATE','CRUMBLING WALL','TELEPORT PADS','DARK ZONE','PATROL WALL'];
export const MAZES=[
 {name:'The First Filament',biome:0,par:150,steps:140,tricks:[],seals:2},
 {name:'Cinderwake',biome:1,par:160,steps:170,tricks:[0,4],seals:2},
 {name:'The Drowned Archive',biome:2,par:170,steps:190,tricks:[1,3],seals:2,guardian:2},
 {name:'Brass Orchard',biome:3,par:150,steps:180,tricks:[0,2],seals:3},
 {name:'The Hollow Choir',biome:0,par:140,steps:190,tricks:[2,4,5],seals:3,guardian:2},
 {name:'Meridian Engine',biome:3,par:120,steps:200,tricks:[0,1,3,5],seals:2},
 {name:'The Last Lighthouse',biome:2,par:130,steps:220,tricks:[0,1,2,3,4,5],seals:3,guardian:2}
];
export const RELICS=[
 {name:'Spindle Heart',icon:'01',effect:'thread',desc:'+80 thread capacity'},
 {name:'Sun Moth',icon:'02',effect:'light',desc:'Wider lantern radius'},
 {name:'Stillwater Bell',icon:'03',effect:'slow',desc:'Guardians move 25% slower'},
 {name:'Surveyor Eye',icon:'04',effect:'reveal',desc:'Reveal a wider map'},
 {name:'Ashen Soles',icon:'05',effect:'sprint',desc:'Sprint burns less thread'},
 {name:'Echo Glass',icon:'06',effect:'flares',desc:'+2 flare charges'},
 {name:'Golden Knot',icon:'07',effect:'score',desc:'+25% seal score'},
 {name:'Mercy Needle',icon:'08',effect:'armor',desc:'Survive one guardian encounter'},
 {name:'Minute Bloom',icon:'09',effect:'time',desc:'+35 seconds to deadline'},
 {name:'Lodestone',icon:'10',effect:'magnet',desc:'Collect seals from farther away'},
 {name:'Silver Bobbin',icon:'11',effect:'rewind',desc:'Rewind twice as fast'},
 {name:'Wayfarer Star',icon:'12',effect:'recovery',desc:'Halve thread-cut damage'}
];
export const GUARDIANS=[{name:'THE NEEDLER',pattern:'shuttle',speed:1.3,desc:'Shuttles • watches the long lane'},{name:'GLASS WIDOW',pattern:'loop',speed:1.6,desc:'Loops • follows the outer ring'},{name:'THE UNRAVELLER',pattern:'hunter',speed:1.1,desc:'Retraces • hunts your oldest thread'}];
export const COUNTS='7 MAZES  ·  4 BIOMES  ·  6 WALL TRICKS  ·  12 RELICS  ·  3 GUARDIANS  ·  ENDLESS SEEDED';
