export const navItems = [
  ["Home", "/"],
  ["About", "/about"],
  ["Comics", "/comics"],
  ["Characters", "/characters"],
  ["Gallery", "/gallery"],
  ["Under the Brown Roof", "/under-the-brown-roof"],
  ["Contact", "/contact"],
] as const;

export const aboutChapters = [
  { number: "01", yoruba: "Ki gbogbo agbaye le mo", title: "A void, a story untold.", body: "Every studio starts somewhere quiet. Ours started with a question we kept circling back to: why were the heroes we loved as children never drawn like us, never spoke like us, never prayed to the gods we knew? We didn't want an answer. We wanted a pencil." },
  { number: "02", yoruba: "Ilé ni a ti ń wọ́ so orùn", title: "Under one roof.", body: "Brown Roof Studios takes its name from something simple: the roof over a compound where the whole family gathers when the sun goes down — where the oldest voice in the room gets the floor, and everyone else leans in. That's the room we wanted to build for African stories. One roof. Every voice welcome." },
  { number: "03", yoruba: "Ọwọ́ pọ̀ ni à fi ń tọ́ ọmọ ọba", title: "It takes many hands.", body: "Tobi wrote the bones of it first — a king, a brother, a kingdom on a three-day clock. Pitch drew until his hand cramped. Success poured colour over every panel like it owed him something. Talib sharpened the script until it cut clean. Samuel gave every shout a shape. None of us made Jàkútà alone." },
  { number: "04", yoruba: "Àṣẹ", title: "The first thunder.", body: "Jàkútà was never meant to be a side character in someone else's mythology. He's the exiled prince who didn't want the crown, the man who became the storm because the alternative was watching his brother die. Issue 1 is his origin — and the first thunderclap of a much bigger world." },
  { number: "05", yoruba: "A kì í dá ọ̀rọ̀ méjì", title: "Bigger than one hero.", body: "Ògún, Gbónkà, Tìmí — the roof extends further than a single storm-god. Every kingdom in this world has its own record of what happened, its own version of the true story. We're telling them one axe-swing, one arrow, one page at a time." },
  { number: "06", yoruba: "Ẹ jọ̀wọ́, wá bá wa jókòó", title: "Come sit with us.", body: "This is a house still being built, one page at a time, in the open, with anyone willing to pull up a stool. Read the first issue. Look through the sketches. Or just sit under the roof for an episode and listen. Either way — welcome." },
];

export const team = [
  ["Adedayo Erivic", "Managing Director / Cover Art"], ["Ayegbusi D. Tobi", "Story"], ["Ariyibi Toluwalase (Pitch)", "Art Director / Pencils"], ["Success Ikupolati", "Production Manager / Colours"], ["Talib Morayo", "Creative Director / Story Edits"], ["Samuel Adekanmi", "Letters"], ["Tunde Adebona", "Cover Art"], ["Olomola Timothy", "Graphics Design"],
] as const;

export const characters = [
  { name: "Jàkútà", role: "The storm prince", bio: "Exiled from the throne that should have been his, Jàkútà carries thunder like a wound. His first story begins when blood, brotherhood, and duty call him back to Oyo.", image: "/media/Jakuta-Pin-Up-1.png", accent: "THUNDER / OYO" },
  { name: "Gbónkà", role: "The mountain witness", bio: "Gbónkà stands at the edge of legend with a staff, a long memory, and the patience to outlast kings. He knows the old roads—and what waits beyond them.", image: "/media/Gbonka-Pin-Up.png", accent: "STONE / MEMORY" },
  { name: "Tìmí", role: "The fire arrow", bio: "Fast, focused, and impossible to corner, Tìmí turns a drawn bow into a declaration. Every shot is a choice between the world as it is and the world it could become.", image: "/media/Timi-Pin-Up.png", accent: "FIRE / AIM" },
  { name: "Yemọja", role: "The deep current", bio: "Yemọja moves with the force of water and the quiet of the deep. She is a keeper of crossings, carrying memory between the visible world and everything beneath it.", image: "/media/Yemoja-Pin-Up-1.png", accent: "TIDE / DEPTH" },
] as const;

export const comics = [
  { status: "Free", title: "Jàkútà — Issue 1", image: "/media/jakuta-1.png", previewImages: ["/media/jakuta-1-preview-1.png", "/media/jakuta-1-preview-2.png", "/media/jakuta-1-preview-1.png", "/media/jakuta-1-preview-2.png"], copy: "Exiled prince Jàkútà wants nothing to do with the throne that cast him out. But when his brother, the Aláàfin of Oyo, is captured and given three days to live, blood calls louder than pride.", meta: "2021 · 34 pages" },
  { status: "Paid", title: "Jàkútà — Issue 2", image: "/media/Jakuta-2.png", previewImages: ["/media/jakuta-2-preview-1.png", "/media/jakuta-2-preview-2.png", "/media/jakuta-2-preview-1.png", "/media/jakuta-2-preview-2.png"], copy: "Crowned but unsettled, the new Aláàfin learns that a throne won in blood asks for more of it. Oyo's enemies are watching — and some of them wear familiar faces.", meta: "Coming soon" },
  { status: "Paid", title: "Jàkútà — Issue 3", image: "/media/jakuta-3.png", previewImages: ["/media/jakuta-3-preview-1.png", "/media/jakuta-3-preview-2.png", "/media/jakuta-3-preview-1.png", "/media/jakuta-3-preview-2.png"], copy: "The storm gathers around the new king. Jàkútà discovers that every victory leaves a debt somewhere in the kingdom.", meta: "In development" },
  { status: "Paid", title: "Jàkútà — Issue 4", image: "/media/jakuta-4.png", previewImages: ["/media/jakuta-4-preview-1.png", "/media/jakuta-4-preview-2.png", "/media/jakuta-4-preview-1.png", "/media/jakuta-4-preview-2.png"], copy: "The kingdoms answer back. A new alliance walks into Oyo carrying an old wound and a sharper prophecy.", meta: "In development" },
  { status: "Paid", title: "Jàkútà — Issue 5", image: "/media/jakuta-5.png", previewImages: ["/media/jakuta-5-preview-1.png", "/media/jakuta-5-preview-2.png", "/media/jakuta-5-preview-3.png", "/media/jakuta-5-preview-1.png"], copy: "The line between god and man starts to blur. Jàkútà must decide what kind of legend he is willing to become.", meta: "In development" },
  { status: "Coming soon", title: "Jàkútà — Issue 6", image: "/media/brown-roof-hero.png", previewImages: ["/media/brown-roof-studio.png", "/media/brown-roof-panel.png", "/media/brown-roof-hero.png", "/media/brown-roof-studio.png"], copy: "The next thunderclap is still under the roof. Issue 6 is being shaped now.", meta: "Coming soon" },
];

export const unreleasedSeries = [
  { series: "Zena", status: "Coming soon", title: "Zena", image: "/media/zena-nav-bar.png", previewImages: ["/media/zena-nav-bar.png"], copy: "A bright new world is waiting beyond the roof. Zena is coming soon.", meta: "Coming soon" },
  { series: "Detective Abraham", status: "Coming soon", title: "Detective Abraham", image: "/media/detective-abraham-nav-bar.png", previewImages: ["/media/detective-abraham-nav-bar.png"], copy: "A detective with a long memory and nowhere left to hide. Detective Abraham is coming soon.", meta: "Coming soon" },
  { series: "SRS", status: "Coming soon", title: "SRS", image: "/media/srs-nav-bar.png", previewImages: ["/media/srs-nav-bar.png"], copy: "A strange signal from a stranger sky. SRS is coming soon.", meta: "Coming soon" },
];

export const galleryItems = [
  ["Gbónkà", "Pin-up", "/media/Gbonka-Pin-Up.png"],
  ["Jàkútà — 3D", "Illustration", "/media/Jakuta-3D-Pin-Up.png"],
  ["Jàkútà / Gbónkà / Tìmí — 1", "Pin-up", "/media/Jakuta-Gbonka-Timi-Pin-Up-1.png"],
  ["Jàkútà / Gbónkà / Tìmí — 2", "Pin-up", "/media/Jakuta-Gbonka-Timi-Pin-Up-2.png"],
  ["Jàkútà / Gbónkà / Tìmí — 3", "Pin-up", "/media/Jakuta-Gbonka-Timi-Pin-Up-3.png"],
  ["Jàkútà — 1", "Pin-up", "/media/Jakuta-Pin-Up-1.png"],
  ["Jàkútà — 2", "Pin-up", "/media/Jakuta-Pin-Up.png"],
  ["Jàkútà — 3", "Pin-up", "/media/Jakuta-Pin-Up-3.png"],
  ["Jàkútà Team — Chibi 1", "Pin-up", "/media/Jakuta-Team-Chibi-Pin-Up-1.png"],
  ["Jàkútà Team — Chibi 2", "Pin-up", "/media/Jakuta-Team-Chibi-Pin-Up-2.png"],
  ["Jàkútà — Throne", "Illustration", "/media/Jakuta-Throne-Pin-Up.png"],
  ["Tìmí", "Pin-up", "/media/Timi-Pin-Up.png"],
  ["Yemọja — 1", "Pin-up", "/media/Yemoja-Pin-Up-1.png"],
  ["Yemọja — 2", "Pin-up", "/media/Yemoja-Pin-Up-2.png"],
  ["Yemọja — 3", "Pin-up", "/media/Yemoja-Pin-Up.png"],
  ["Gbónkà — Illustration 1", "Inks", "/media/Gbonka-Illustration-1.png"],
  ["Gbónkà — Illustration 2", "Inks", "/media/Gbonka-Illustration-2.png"],
  ["Gbónkà — Illustration 3", "Inks", "/media/Gbonka-Illustration-3.png"],
  ["Tìmí — Illustration 1", "Inks", "/media/Timi-Illustration-1.png"],
  ["Tìmí — Illustration 2", "Inks", "/media/Timi-Illustration-2.png"],
  ["Jàkútà — Illustration 1", "Inks", "/media/Jakuta-Illustration-1.png"],
  ["Jàkútà — Illustration 2", "Inks", "/media/Jakuta-Illustration-2.png"],
  ["Jàkútà — Illustration 3", "Inks", "/media/Jakuta-Illustration-3.png"],
  ["Jàkútà — Illustration 4", "Inks", "/media/Jakuta-Illustration-4.png"],
  ["Jàkútà — Illustration 5", "Inks", "/media/Jakuta-Illustration-5.png"],
  ["Jàkútà — Illustration 6", "Inks", "/media/Jakuta-Illustration-6.png"],
  ["Jàkútà / Gbónkà / Tìmí — Illustration 1", "Inks", "/media/Jakuta-Gbonka-Timi-Illustration-1.png"],
  ["Jàkútà / Gbónkà / Tìmí — Illustration 2", "Inks", "/media/Jakuta-Gbonka-Timi-Illustration-2.png"],
  ["Jàkútà / Gbónkà / Tìmí — Illustration 3", "Inks", "/media/Jakuta-Gbonka-Timi-Illustration-3.png"],
  ["Jàkútà / Gbónkà / Tìmí — Illustration 4", "Inks", "/media/Jakuta-Gbonka-Timi-Illustration-4.png"],
  ["Jàkútà / Gbónkà / Tìmí — Illustration 5", "Inks", "/media/Jakuta-Gbonka-Timi-Illustration-5.png"],
  ["Jàkútà / Gbónkà / Tìmí — Illustration 6", "Inks", "/media/Jakuta-Gbonka-Timi-Illustration-6.png"],
  ["Jàkútà — Issue 2 Cover", "Inks", "/media/jakutaisssue2coverinksdonesuccesswose.png"],
  ["Jàkútà — Issue 1 Cover", "Cover Art", "/media/jakuta-1.png"],
  ["Jàkútà — Issue 2 Cover", "Cover Art", "/media/Jakuta-2.png"],
  ["Jàkútà — Issue 3 Cover", "Cover Art", "/media/jakuta-3.png"],
  ["Jàkútà — Issue 4 Cover", "Cover Art", "/media/jakuta-4.png"],
  ["Jàkútà — Issue 5 Cover", "Cover Art", "/media/jakuta-5.png"],
];

export const episodes = [
  ["01", "Why We Built the Roof", "The team on why Brown Roof Studios exists, the first sketch of Jàkútà, and what African comics, made by Africans actually means in practice.", "38:12", "/media/brown-roof-hero.png"],
  ["02", "Drawing Thunder: Inside Jàkútà's Design", "Pitch walks through redesigning a god's silhouette so he reads instantly in a single panel — armour, axe, and all.", "44:05", "/media/brown-roof-panel.png"],
  ["03", "Colour Is a Language", "Success on building the palette for Owu, Oyo, and Nupe — and why lightning had to be blue, not gold.", "29:47", "/media/brown-roof-studio.png"],
  ["04", "Letters, Sound Effects & the Weight of a Word", "Samuel on lettering across two languages at once, and making a single RAAHHH feel like it costs something.", "33:20", "/media/brown-roof-hero.png"],
  ["05", "Ògún, Tìmí & the World Beyond Issue 1", "A first look at who's next under the roof, and how the wider Owu/Oyo mythology connects.", "51:03", "/media/brown-roof-panel.png"],
];
