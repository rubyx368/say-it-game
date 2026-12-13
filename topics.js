// ============================================================
//  TOPICS — the only file to edit when adding words or topics.
//  Images live in images/<topic id>/.
//  Each item: img (file name), answer (one of options), q (optional, overrides topic question)
//  avoid (optional, per topic): groups of answers never shown together.
//  keys (optional): extra words the microphone may hear for an answer.
// ============================================================
const TOPICS = [
  {
    id: "maps", title: "Maps", icon: "🗺️", color: "#fbcfe8",
    question: "Which map helps you find this place?",
    options: ["community map", "park map", "classroom map", "world map", "treasure map"],
    keys: {
      "community map": ["community", "communities", "commune"],
      "park map": ["park", "parks"],
      "classroom map": ["classroom", "class"],
      "world map": ["world"],
      "treasure map": ["treasure"],
    },
    items: [
      { img: "library-1.jpg",       answer: "community map" },
      { img: "hospital-1.jpg",      answer: "community map" },
      { img: "hospital-2.jpeg",     answer: "community map" },
      { img: "school-1.jpg",        answer: "community map" },
      { img: "market-1.jpg",        answer: "community map" },
      { img: "restaurant-2.jpeg",   answer: "community map" },
      { img: "park-1.jpg",          answer: "park map" },
      { img: "park-2.webp",         answer: "park map" },
      { img: "park-3.jpg",          answer: "park map" },
      { img: "treasuremap-1.jpg",   answer: "treasure map",  q: "What kind of map is this?" },
      { img: "treasuremap-2.jpg",   answer: "treasure map",  q: "What kind of map is this?" },
      { img: "worldmap-1.png",      answer: "world map",     q: "What kind of map is this?" },
      { img: "worldmap-2.jpeg",     answer: "world map",     q: "What kind of map is this?" },
      { img: "ClassroomMap-1.png",  answer: "classroom map", q: "What kind of map is this?" },
      { img: "ClassroomMap-2.jpeg", answer: "classroom map", q: "What kind of map is this?" },
    ],
  },
  {
    id: "helpers", title: "Community Helpers", icon: "🧑‍🚒", color: "#bbf7d0",
    question: "Who is this?",
    options: ["dentist", "firefighter", "librarian", "nurse", "teacher"],
    keys: {
      "dentist": ["dentists", "dental"],
      "firefighter": ["fire fighter", "fire", "fighter"],
      "librarian": ["library"],
      "nurse": ["nurses"],
      "teacher": ["teachers", "teach"],
    },
    items: [
      { img: "dentist-1.jpeg",     answer: "dentist",     q: "Who helps you keep your teeth healthy?" },
      { img: "dentist-2.jpeg",     answer: "dentist",     q: "Who helps you keep your teeth healthy?" },
      { img: "firefighter-1.jpeg", answer: "firefighter", q: "Who helps put out fires?" },
      { img: "firefighter-2.jpg",  answer: "firefighter", q: "Who helps put out fires?" },
      { img: "librarian-1.jpg",    answer: "librarian",   q: "Who helps you find books at the library?" },
      { img: "nurse-1.png",        answer: "nurse",       q: "Who helps take care of you when you are sick?" },
      { img: "teacher-1.jpg",      answer: "teacher",     q: "Who helps you learn at school?" },
      { img: "teacher-2.webp",     answer: "teacher",     q: "Who helps you learn at school?" },
    ],
  },
  {
    id: "position", title: "Position", icon: "📦", color: "#fde68a",
    question: "Where is it?",
    options: ["in", "on", "under", "below", "above", "behind", "in front of", "between", "next to", "beside", "near"],
    keys: {
      "in": ["inn"],
      "on": ["own"],
      "in front of": ["front", "in front"],
      "next to": ["next"],
    },
    // words in the same group are never offered against each other (both could sound right)
    avoid: [
      ["next to", "beside", "near", "between"],
      ["under", "below"],
      ["in", "in front of"],
      ["near", "on", "under", "behind", "in front of"],
    ],
    items: [
      { img: "in.png", answer: "in", q: "The cat is ___ the box." },
      { img: "on.png", answer: "on", q: "The cat is ___ the box." },
      { img: "under.png", answer: "under", q: "The cat is ___ the box." },
      { img: "under-2.png", answer: "under", q: "The ball is ___ the table." },
      { img: "below.png", answer: "below", q: "The cloud is ___ the sun." },
      { img: "above.png", answer: "above", q: "The cat is ___ the box." },
      { img: "above-2.png", answer: "above", q: "The plane is ___ the cloud." },
      { img: "behind.png", answer: "behind", q: "The cat is ___ the box." },
      { img: "behind-2.png", answer: "behind", q: "The boy is ___ the tree." },
      { img: "in-front-of.png", answer: "in front of", q: "The cat is ___ the box." },
      { img: "in-front-of-2.png", answer: "in front of", q: "The dog is ___ the dog house." },
      { img: "between.png", answer: "between", q: "The cat is ___ the two boxes." },
      { img: "next-to.png", answer: "next to", q: "The cat is ___ the box." },
      { img: "beside.png", answer: "beside", q: "The boy is ___ the girl." },
      { img: "near.png", answer: "near", q: "The cat is ___ the box." },
    ],
  },
];
