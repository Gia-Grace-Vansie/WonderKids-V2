export const GAMES = [
  { id:1,  title:'Math Galaxy',        emoji:'🧮', desc:'Blast through space solving number puzzles!',      cat:'math',     age:'6–10',  badge:'hot', stars:5, g:'linear-gradient(135deg,#3B5BDB,#6741D9)', b:'linear-gradient(90deg,#3B5BDB,#6741D9)', bc:'white' },
  { id:2,  title:'Science Lab Escape', emoji:'🔬', desc:'Solve experiments to escape the lab!',            cat:'science',  age:'8–12',  badge:'new', stars:4, g:'linear-gradient(135deg,#0DCFCF,#37B24D)', b:'linear-gradient(90deg,#0DCFCF,#37B24D)', bc:'white' },
  { id:3,  title:'Color Studio',       emoji:'🎨', desc:'Mix colors & create digital masterpieces!',        cat:'art',      age:'4–9',   badge:null,  stars:5, g:'linear-gradient(135deg,#E64980,#FF6B35)', b:'linear-gradient(90deg,#E64980,#FF6B35)', bc:'white' },
  { id:4,  title:'World Explorer',     emoji:'🌍', desc:'Navigate continents, flags & capitals!',           cat:'geography',age:'7–12',  badge:'fav', stars:5, g:'linear-gradient(135deg,#FFD43B,#FF6B35)', b:'linear-gradient(90deg,#FFD43B,#FF6B35)', bc:'#333' },
  { id:5,  title:'Word Wizard',        emoji:'📖', desc:'Cast spells by spelling words correctly!',         cat:'reading',  age:'5–10',  badge:'new', stars:4, g:'linear-gradient(135deg,#7C3AED,#3B5BDB)', b:'linear-gradient(90deg,#7C3AED,#3B5BDB)', bc:'white' },
  { id:6,  title:'Melody Maker',       emoji:'🎵', desc:'Compose songs and learn music theory!',            cat:'music',    age:'6–12',  badge:null,  stars:5, g:'linear-gradient(135deg,#0DCFCF,#7C3AED)', b:'linear-gradient(90deg,#0DCFCF,#7C3AED)', bc:'white' },
  { id:7,  title:'Animal Kingdom',     emoji:'🦁', desc:'Match animals to their habitats and diets!',       cat:'science',  age:'5–9',   badge:null,  stars:4, g:'linear-gradient(135deg,#37B24D,#0DCFCF)', b:'linear-gradient(90deg,#37B24D,#0DCFCF)', bc:'white' },
  { id:8,  title:'Number Ninja',       emoji:'⚡', desc:'Slice equations faster than the clock!',           cat:'math',     age:'8–14',  badge:'hot', stars:5, g:'linear-gradient(135deg,#FF6B35,#E64980)', b:'linear-gradient(90deg,#FF6B35,#E64980)', bc:'white' },
  { id:9,  title:'Spelling Bee',       emoji:'🐝', desc:'Compete in spelling challenges at your level!',    cat:'reading',  age:'6–11',  badge:null,  stars:4, g:'linear-gradient(135deg,#FFD43B,#37B24D)', b:'linear-gradient(90deg,#FFD43B,#37B24D)', bc:'#333' },
  { id:10, title:'Geo Puzzle',         emoji:'🗺', desc:'Piece together world maps & learn capitals!',      cat:'geography',age:'8–13',  badge:'new', stars:5, g:'linear-gradient(135deg,#6741D9,#E64980)', b:'linear-gradient(90deg,#6741D9,#E64980)', bc:'white' },
  { id:11, title:'Chemistry Quest',    emoji:'⚗️', desc:'Mix potions and discover chemical reactions!',     cat:'science',  age:'9–14',  badge:null,  stars:4, g:'linear-gradient(135deg,#0DCFCF,#37B24D)', b:'linear-gradient(90deg,#0DCFCF,#37B24D)', bc:'white' },
  { id:12, title:'Pixel Art Studio',   emoji:'🖼', desc:'Create pixel art while learning color theory!',    cat:'art',      age:'6–12',  badge:'hot', stars:5, g:'linear-gradient(135deg,#E64980,#7C3AED)', b:'linear-gradient(90deg,#E64980,#7C3AED)', bc:'white' },
];

export const VIDEOS = [
  { id:1,  title:'Multiplication Made Magic', emoji:'🔢', desc:'Math basics with fun tricks',          cat:'math',    dur:'8:45',  views:'42K',  g:'linear-gradient(135deg,#3B5BDB,#6741D9)' },
  { id:2,  title:'How Plants Grow',           emoji:'🌱', desc:'Photosynthesis explained simply',      cat:'science', dur:'12:20', views:'87K',  g:'linear-gradient(135deg,#37B24D,#0DCFCF)' },
  { id:3,  title:'Age of Dinosaurs',          emoji:'🦕', desc:'Prehistoric life explored',            cat:'world',   dur:'15:30', views:'120K', g:'linear-gradient(135deg,#FFD43B,#FF6B35)' },
  { id:4,  title:'Draw a Dragon in 5 Steps',  emoji:'🎨', desc:'Easy drawing guide for kids',          cat:'art',     dur:'6:15',  views:'55K',  g:'linear-gradient(135deg,#E64980,#7C3AED)' },
  { id:5,  title:'Ocean Wonders',             emoji:'🌊', desc:'Deep sea creatures & mysteries',       cat:'science', dur:'18:00', views:'98K',  g:'linear-gradient(135deg,#0DCFCF,#3B5BDB)' },
  { id:6,  title:'The Brave Little Turtle',   emoji:'📚', desc:'A cozy read-along adventure',          cat:'stories', dur:'9:50',  views:'73K',  g:'linear-gradient(135deg,#FF6B35,#E64980)' },
  { id:7,  title:'Countries of the World',    emoji:'🗺', desc:'Fun geography facts for kids',         cat:'world',   dur:'11:05', views:'61K',  g:'linear-gradient(135deg,#7C3AED,#E64980)' },
  { id:8,  title:'Kitchen Chemistry',         emoji:'⚗️', desc:'Safe experiments at home',             cat:'science', dur:'7:30',  views:'44K',  g:'linear-gradient(135deg,#37B24D,#FFD43B)' },
  { id:9,  title:'Fractions are Fun!',        emoji:'➗', desc:'A fresh look at splitting numbers',     cat:'math',    dur:'10:15', views:'38K',  g:'linear-gradient(135deg,#6741D9,#3B5BDB)' },
  { id:10, title:'The Amazon Rainforest',     emoji:'🌿', desc:"Explore Earth's green giant",          cat:'world',   dur:'14:00', views:'52K',  g:'linear-gradient(135deg,#37B24D,#FFD43B)' },
];

export const COURSES = [
  { title:'Math Fundamentals', emoji:'🔢', prog:65, level:'Beginner',     lessons:12, g:'linear-gradient(135deg,#3B5BDB,#6741D9)', bar:'#6741D9' },
  { title:'Reading & Phonics', emoji:'📖', prog:30, level:'Beginner',     lessons:18, g:'linear-gradient(135deg,#E64980,#FF6B35)', bar:'#E64980' },
  { title:'Earth Science',     emoji:'🌎', prog:80, level:'Intermediate', lessons:10, g:'linear-gradient(135deg,#37B24D,#0DCFCF)', bar:'#37B24D' },
  { title:'World History',     emoji:'🏛', prog:10, level:'Intermediate', lessons:15, g:'linear-gradient(135deg,#FFD43B,#FF6B35)', bar:'#FFD43B' },
  { title:'Creative Writing',  emoji:'✏️', prog:50, level:'Advanced',     lessons:8,  g:'linear-gradient(135deg,#0DCFCF,#7C3AED)', bar:'#0DCFCF' },
  { title:'Advanced Math',     emoji:'∑',  prog:20, level:'Advanced',     lessons:20, g:'linear-gradient(135deg,#FF6B35,#E64980)', bar:'#FF6B35' },
];

export const TEAM = [
  { avatar:'👩‍🏫', name:'Dr. Sara Chen',  role:'Chief Learning Officer' },
  { avatar:'👨‍💻', name:'Marcus Lee',      role:'Lead Developer' },
  { avatar:'👩‍🎨', name:'Priya Sharma',    role:'Creative Director' },
  { avatar:'👨‍🔬', name:'Tom Okafor',      role:'Curriculum Designer' },
  { avatar:'👩‍💼', name:'Lily Zhang',      role:'Head of Partnerships' },
  { avatar:'👨‍🎓', name:'James Rivera',    role:'Child Psychologist' },
];

export const ADMIN_USERS = [
  { id:1,  name:'Sophie Turner',   email:'sophie@example.com',  role:'Student',  status:'active',   joined:'Jan 12, 2025', games:47, avatar:'🧒', color:'#3B5BDB' },
  { id:2,  name:'Liam Johnson',    email:'liam@example.com',    role:'Student',  status:'active',   joined:'Feb 3, 2025',  games:23, avatar:'👦', color:'#6741D9' },
  { id:3,  name:'Emma Williams',   email:'emma@example.com',    role:'Parent',   status:'active',   joined:'Jan 28, 2025', games:0,  avatar:'👩', color:'#E64980' },
  { id:4,  name:'Noah Brown',      email:'noah@example.com',    role:'Student',  status:'inactive', joined:'Mar 5, 2025',  games:8,  avatar:'🧒', color:'#37B24D' },
  { id:5,  name:'Ava Davis',       email:'ava@example.com',     role:'Teacher',  status:'active',   joined:'Dec 10, 2024', games:0,  avatar:'👩‍🏫', color:'#FF6B35' },
  { id:6,  name:'Oliver Garcia',   email:'oliver@example.com',  role:'Student',  status:'active',   joined:'Feb 19, 2025', games:62, avatar:'👦', color:'#0DCFCF' },
  { id:7,  name:'Isabella Miller', email:'bella@example.com',   role:'Student',  status:'pending',  joined:'Mar 15, 2025', games:4,  avatar:'🧒', color:'#FFD43B' },
  { id:8,  name:'James Wilson',    email:'james@example.com',   role:'Admin',    status:'active',   joined:'Nov 1, 2024',  games:0,  avatar:'👨', color:'#7C3AED' },
];
