// ─── Banner slides ───────────────────────────────────────────────────────────
export const BANNERS = [
  { id:1, tag:"NOW IN CINEMAS",   title:"Kalki 2898 AD",      desc:"An epic sci-fi spectacle blending ancient mythology with futuristic action", genres:["Sci-Fi","Action","Adventure"], cast:"Prabhas · Deepika · Amitabh", emoji:"🚀", bgFrom:"#060015", bgTo:"#1c0050", accent:"#8B5CF6", light:"#c4b5fd" },
  { id:2, tag:"BLOCKBUSTER HIT",  title:"Stree 2",            desc:"The supernatural horror-comedy that shattered every box office record",       genres:["Horror","Comedy"],              cast:"Rajkummar Rao · Shraddha Kapoor",  emoji:"👻", bgFrom:"#000f08", bgTo:"#002918", accent:"#10B981", light:"#6ee7b7" },
  { id:3, tag:"RECORD BREAKING",  title:"Pushpa 2: The Rule", desc:"The biggest blockbuster of the decade — Pushpa returns with a vengeance",     genres:["Action","Drama","Thriller"],    cast:"Allu Arjun · Rashmika · Fahadh",  emoji:"🔥", bgFrom:"#130400", bgTo:"#2e0c00", accent:"#F59E0B", light:"#fcd34d" },
  { id:4, tag:"FAN FAVOURITE",    title:"Animal",             desc:"A raw, intense saga of power, loyalty, and blood between father and son",      genres:["Action","Drama"],               cast:"Ranbir Kapoor · Rashmika",        emoji:"🐯", bgFrom:"#100005", bgTo:"#2a0010", accent:"#F84464", light:"#fca5a5" },
];

// ─── Movies ───────────────────────────────────────────────────────────────────
export const NOW_SHOWING = [
  { id:101, title:"Kalki 2898 AD",  language:"Telugu", genres:[{id:1,name:"Sci-Fi"},{id:2,name:"Action"}],   rating:8.3, votes:"342K", poster_url:null, is_upcoming:false, is_now_showing:true },
  { id:102, title:"Stree 2",        language:"Hindi",  genres:[{id:3,name:"Horror"},{id:4,name:"Comedy"}],   rating:8.8, votes:"521K", poster_url:null, is_upcoming:false, is_now_showing:true },
  { id:103, title:"Pushpa 2",       language:"Telugu", genres:[{id:2,name:"Action"},{id:5,name:"Drama"}],    rating:8.5, votes:"445K", poster_url:null, is_upcoming:false, is_now_showing:true },
  { id:104, title:"Animal",         language:"Hindi",  genres:[{id:2,name:"Action"},{id:5,name:"Drama"}],    rating:7.2, votes:"289K", poster_url:null, is_upcoming:false, is_now_showing:true },
  { id:105, title:"Jawan",          language:"Hindi",  genres:[{id:2,name:"Action"},{id:6,name:"Thriller"}], rating:7.8, votes:"376K", poster_url:null, is_upcoming:false, is_now_showing:true },
  { id:106, title:"Dunki",          language:"Hindi",  genres:[{id:7,name:"Comedy"},{id:5,name:"Drama"}],    rating:6.8, votes:"198K", poster_url:null, is_upcoming:false, is_now_showing:true },
  { id:107, title:"Fighter",        language:"Hindi",  genres:[{id:2,name:"Action"},{id:8,name:"War"}],      rating:7.4, votes:"210K", poster_url:null, is_upcoming:false, is_now_showing:true },
  { id:108, title:"HanuMan",        language:"Telugu", genres:[{id:9,name:"Fantasy"},{id:2,name:"Action"}],  rating:8.1, votes:"315K", poster_url:null, is_upcoming:false, is_now_showing:true },
];

export const UPCOMING_MOVIES = [
  { id:201, title:"Singham Again",      language:"Hindi",  genres:[{id:2,name:"Action"}],                             rating:0, votes:null, poster_url:null, is_upcoming:true, is_now_showing:false },
  { id:202, title:"Sky Force",          language:"Hindi",  genres:[{id:2,name:"Action"},{id:8,name:"War"}],           rating:0, votes:null, poster_url:null, is_upcoming:true, is_now_showing:false },
  { id:203, title:"Chhava",             language:"Hindi",  genres:[{id:10,name:"History"},{id:5,name:"Drama"}],       rating:0, votes:null, poster_url:null, is_upcoming:true, is_now_showing:false },
  { id:204, title:"War 2",              language:"Hindi",  genres:[{id:2,name:"Action"},{id:6,name:"Thriller"}],      rating:0, votes:null, poster_url:null, is_upcoming:true, is_now_showing:false },
  { id:205, title:"Ramayana",           language:"Hindi",  genres:[{id:9,name:"Fantasy"},{id:11,name:"Epic"}],        rating:0, votes:null, poster_url:null, is_upcoming:true, is_now_showing:false },
  { id:206, title:"Sitaare Zameen Par", language:"Hindi",  genres:[{id:12,name:"Family"},{id:5,name:"Drama"}],        rating:0, votes:null, poster_url:null, is_upcoming:true, is_now_showing:false },
];

export const RECOMMENDED = [...NOW_SHOWING].sort((a,b) => b.rating - a.rating);

// ─── Live Events ──────────────────────────────────────────────────────────────
export const EVENTS = [
  { id:1,  title:"Coldplay: Music of the Spheres",   category:"Music",   venue:"DY Patil Stadium, Mumbai",    date:"Jan 18, 2025", price:"From ₹4,500", emoji:"🎵", accent:"#1DB954", bg:"linear-gradient(135deg,#051a08,#0a3010)" },
  { id:2,  title:"IPL 2025 – Opening Ceremony",       category:"Sports",  venue:"Wankhede Stadium, Mumbai",    date:"Mar 22, 2025", price:"From ₹500",   emoji:"🏏", accent:"#F59E0B", bg:"linear-gradient(135deg,#1a1000,#332200)" },
  { id:3,  title:"Arijit Singh Live in Concert",      category:"Music",   venue:"KTPO, Bengaluru",             date:"Feb 14, 2025", price:"From ₹999",   emoji:"🎤", accent:"#F84464", bg:"linear-gradient(135deg,#1a0008,#330010)" },
  { id:4,  title:"Pro Kabaddi League Finals",         category:"Sports",  venue:"SREE Kanteerava, Bengaluru",  date:"Feb 28, 2025", price:"From ₹300",   emoji:"🤼", accent:"#8B5CF6", bg:"linear-gradient(135deg,#0d0020,#1a0040)" },
  { id:5,  title:"Delhi Belly – Stand Up Comedy",     category:"Comedy",  venue:"Canvas Laugh Club, Delhi",    date:"Jan 25, 2025", price:"From ₹699",   emoji:"😂", accent:"#F59E0B", bg:"linear-gradient(135deg,#1a1000,#2d1a00)" },
  { id:6,  title:"A.R. Rahman: The Journey Home",     category:"Music",   venue:"HICC, Hyderabad",             date:"Mar 8, 2025",  price:"From ₹1,299", emoji:"🎹", accent:"#06B6D4", bg:"linear-gradient(135deg,#001018,#001f30)" },
  { id:7,  title:"WWE Live India Tour",               category:"Sports",  venue:"NSCI Dome, Mumbai",           date:"Apr 5, 2025",  price:"From ₹800",   emoji:"🥊", accent:"#ef4444", bg:"linear-gradient(135deg,#1a0000,#330000)" },
];

// ─── Genres ───────────────────────────────────────────────────────────────────
export const GENRES = [
  { id:1, name:"Action",   emoji:"💥", color:"#ef4444", bg:"linear-gradient(135deg,#1a0000,#4a0000)" },
  { id:2, name:"Comedy",   emoji:"😂", color:"#f59e0b", bg:"linear-gradient(135deg,#1a1000,#4a2800)" },
  { id:3, name:"Drama",    emoji:"🎭", color:"#8b5cf6", bg:"linear-gradient(135deg,#0d0020,#280050)" },
  { id:4, name:"Horror",   emoji:"👻", color:"#10b981", bg:"linear-gradient(135deg,#001a10,#004030)" },
  { id:5, name:"Thriller", emoji:"🔪", color:"#3b82f6", bg:"linear-gradient(135deg,#001020,#002050)" },
  { id:6, name:"Romance",  emoji:"❤️", color:"#ec4899", bg:"linear-gradient(135deg,#1a0018,#400040)" },
  { id:7, name:"Sci-Fi",   emoji:"🚀", color:"#06b6d4", bg:"linear-gradient(135deg,#001018,#001840)" },
  { id:8, name:"Fantasy",  emoji:"🌟", color:"#a78bfa", bg:"linear-gradient(135deg,#0a0020,#200050)" },
];

// ─── Languages ────────────────────────────────────────────────────────────────
export const LANGUAGES = [
  { id:1, name:"Hindi",     script:"हि",   color:"#F84464", bg:"linear-gradient(135deg,#1a0008,#3d0018)" },
  { id:2, name:"Telugu",    script:"తె",   color:"#f59e0b", bg:"linear-gradient(135deg,#1a1000,#3d2200)" },
  { id:3, name:"Tamil",     script:"த",    color:"#10b981", bg:"linear-gradient(135deg,#001a10,#003d22)" },
  { id:4, name:"Kannada",   script:"ಕ",    color:"#8b5cf6", bg:"linear-gradient(135deg,#0d0020,#1f0050)" },
  { id:5, name:"English",   script:"En",   color:"#3b82f6", bg:"linear-gradient(135deg,#001020,#002050)" },
  { id:6, name:"Malayalam", script:"മ",    color:"#06b6d4", bg:"linear-gradient(135deg,#001018,#001840)" },
  { id:7, name:"Bengali",   script:"বা",   color:"#ec4899", bg:"linear-gradient(135deg,#1a0018,#40003a)" },
  { id:8, name:"Marathi",   script:"म",    color:"#f97316", bg:"linear-gradient(135deg,#1a0a00,#3a1a00)" },
];

// ─── Formats ──────────────────────────────────────────────────────────────────
export const FORMATS = [
  { id:1, name:"2D",   label:"Standard",    desc:"Classic cinema experience",      emoji:"📽️", color:"#64748b", bg:"linear-gradient(135deg,#0f172a,#1e293b)" },
  { id:2, name:"3D",   label:"Immersive",   desc:"Depth-rich three-dimensional",   emoji:"🥽", color:"#8b5cf6", bg:"linear-gradient(135deg,#0d0020,#1e0050)" },
  { id:3, name:"IMAX", label:"Premium",     desc:"Crystal-clear mega screen",      emoji:"🎬", color:"#F84464", bg:"linear-gradient(135deg,#1a0008,#3d0018)" },
  { id:4, name:"4DX",  label:"Motion",      desc:"Feel every scene in your seat",  emoji:"⚡", color:"#f59e0b", bg:"linear-gradient(135deg,#1a1000,#3d2200)" },
];

// ─── Cinemas ──────────────────────────────────────────────────────────────────
export const CINEMAS = [
  { id:1, name:"PVR: Forum Mall",          chain:"PVR",       location:"Koramangala, Bengaluru",   rating:4.3, screens:8,  color:"#F84464" },
  { id:2, name:"INOX: Garuda Mall",        chain:"INOX",      location:"MG Road, Bengaluru",       rating:4.5, screens:6,  color:"#1a73e8" },
  { id:3, name:"Cinepolis: Orion Mall",    chain:"Cinepolis", location:"Rajajinagar, Bengaluru",   rating:4.1, screens:10, color:"#f59e0b" },
  { id:4, name:"Gopalan Cinemas",          chain:"Gopalan",   location:"Mysore Road, Bengaluru",   rating:4.2, screens:7,  color:"#10b981" },
  { id:5, name:"Urvashi Theatre",          chain:"Urvashi",   location:"Richmond Road, Bengaluru", rating:3.9, screens:4,  color:"#8b5cf6" },
  { id:6, name:"PVR: Phoenix Marketcity", chain:"PVR",        location:"Whitefield, Bengaluru",    rating:4.4, screens:9,  color:"#F84464" },
];
