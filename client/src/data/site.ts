export const navItems = [
  ["Home", "/"],
  ["About", "/about"],
  ["Comics", "/comics"],
  ["Gallery", "/gallery"],
  ["Under the Brown Roof", "/under-the-brown-roof"],
  ["Contact", "/contact"],
] as const;

export const aboutChapters = [
  { number: "01", yoruba: "Ki gbogbo agbaye le mo", title: "A void, a story untold.", body: "It started quietly, the way big things often do. We were children who loved our heroes, but none of them looked like us. None of them spoke like us. None of them prayed to the gods our grandmothers named. We waited for someone to draw them... and nobody did. So one day we stopped waiting, and picked up a pencil." },
  { number: "02", yoruba: "Ilé ni a ti ń wọ́ so orùn", title: "Under one roof.", body: "A brown roof is more than a roof. It is the one over the compound, where the whole family gathers when the sun goes down. The oldest voice gets the floor, the children sit close, and everybody leans in, because a story is about to start. That is the room we wanted to build for African stories. One roof, many voices, and a seat for anyone who wants to listen. Brown roofs are also a key visual representation of the great city of Ibadan, the largest city in west Africa, where the studio was born." },
  { number: "03", yoruba: "Ọwọ́ pọ̀ ni à fi ń tọ́ ọmọ ọba", title: "It takes many hands.", body: "Jàkútà was never made by one person. For its pilot issue, Erivic brought the spark, and Tobi brought it to life, writing the bones of it, a king, a brother, and a kingdom with three days left. Pitch drew until his hand begged for rest. Success poured colour over every page like he was owed. Talib sharpened the script until it cut clean, and Samuel gave every shout a shape you can almost hear. Many hands, one fire." },
  { number: "04", yoruba: "Àṣẹ", title: "The first thunder.", body: "Jàkútà was never meant to stand in the background of someone else's legend. He is the prince who walked away from the crown, and became the storm when his brother's life was on the line. Issue 1 is where that thunder first speaks... and trust us, the sky has plenty more to say." },
  { number: "05", yoruba: "A kì í dá ọ̀rọ̀ méjì", title: "Bigger than one hero.", body: "Jàkútà is only the first drum. Many more stories are waiting under this roof, and every kingdom here remembers the story in its own way. Nobody holds the whole truth alone. So we are telling them all, one page at a time, and each story will make the others louder." },
  { number: "06", yoruba: "Ẹ jọ̀wọ́, wá bá wa jókòó", title: "Come sit with us.", body: "This house is still being built, in the open, and the door is not locked. Read the first issue, it is free. Go through the sketches. Or just sit with us for an episode and listen, no pressure. However you come, you are welcome here... so pull up a stool, abeg, and stay a while." },
];

export const team = [
  { name: "Ayegbusi D. Tobi", role: "Lead Writer", former: false, bio: "He wrote the bones of Jàkútà, and his hand shapes every great tale that comes out of this space. Every legend here begins with his pen." },
  { name: "Success Ikupolati", role: "Colourist", former: false, bio: "He pours colour on every page like it owes him money, and still keeps the whole production on time. When a panel glows, that is Success." },
  { name: "Okereafor Aanu", role: "Artist", former: false, bio: "Aanu is the hand that brought Jàkútà fully to life. He has drawn every comic from Issue 2 onward, shaping the movement, weight, and emotion of each scene through his strokes and inks." },
  { name: "Tunde Adebona", role: "Colourist and Director", former: false, bio: "Tunde guides the covers that make you stop mid scroll. Before you read a single word, his direction has already pulled you in." },
  { name: "Adedayo Grillo", role: "Production Manager", former: false, bio: "Grillo keeps the moving parts of production in rhythm, coordinating schedules, people, pages, and deadlines so the work can travel from the drawing table to the audience. He turns a room full of creative energy into a finished issue." },
  { name: "David Ariyibi", role: "Technical Manager and Artist", former: false, bio: "David manages the website and the studio’s other technical activities, building the systems that help Brown Roof Studios meet its audience. He brings the work out from under the roof and makes sure the stories, art, and people can be found, heard, and experienced." },
  { name: "Adedayo Erivic", role: "Artist", former: true, bio: "Erivic carried the spirit of Jàkútà through the studio, the voice that makes you want to run into battle without thinking twice. He was also a brilliant cover artist and art director in his time here. He has since taken his gift elsewhere, and he remains a true inspiration to everyone under this roof." },
  { name: "Talib Morayo", role: "Editor", former: true, bio: "Talib trimmed the scripts until every line cut clean. He kept the myth honest and the pacing sharp, so no page wasted your time. Now he uses those sharp eyes elsewhere, weaving more tight stories in the great wild world of storytelling." },
  { name: "Olomola Timothy", role: "Graphic Designer", former: true, bio: "Olomola built the look that holds the brand together, from the logo to every layout you see. If it feels like Brown Roof, his hand is in it, and his influence is still felt here, even though he is no longer in the studio." },
  { name: "Ariyibi Toluwalase (Pitch)", role: "Artist", former: true, bio: "Pitch drew until his hand gave up, then drew some more. He shaped the silhouettes in Jàkútà #1 so our hero is known at a glance, even from across the page. Although he is no longer in the studio, he keeps drawing worlds and heroes, whatever the state of his hands." },
  { name: "Samuel Adekanmi", role: "Letterer", former: true, bio: "Samuel gave every shout its shape. He lettered across two languages, so when a RAAHHH lands, you feel it in your chest." },
  { name: "Alfred Mclord", role: "Artist", former: true, bio: "Alfred was an illustrative force in the studio, producing fine complementary artwork and supporting resources. He has since moved on, and is now growing into a creative force of his own making." },
] as const;

export const characters = [
  { name: "Jàkútà", role: "The storm prince", bio: "Exiled from the throne that should have been his, Jàkútà carries thunder like a wound. His first story begins when blood, brotherhood, and duty call him back to Oyo.", image: "/media/Jakuta-Pin-Up-1.png", accent: "THUNDER / OYO" },
  { name: "Gbónkà", role: "The mountain witness", bio: "Gbónkà stands at the edge of legend with a staff, a long memory, and the patience to outlast kings. He knows the old roads—and what waits beyond them.", image: "/media/Gbonka-Pin-Up.png", accent: "STONE / MEMORY" },
  { name: "Tìmí", role: "The fire arrow", bio: "Fast, focused, and impossible to corner, Tìmí turns a drawn bow into a declaration. Every shot is a choice between the world as it is and the world it could become.", image: "/media/Timi-Pin-Up.png", accent: "FIRE / AIM" },
  { name: "Yemọja", role: "The deep current", bio: "Yemọja moves with the force of water and the quiet of the deep. She is a keeper of crossings, carrying memory between the visible world and everything beneath it.", image: "/media/Yemoja-Pin-Up-1.png", accent: "TIDE / DEPTH" },
] as const;

export const comics = [
  { status: "Free", title: "Jàkútà, Issue 1", image: "/media/jakuta-1.png", previewImages: ["/media/jakuta-1-preview-1.png", "/media/jakuta-1-preview-2.png"], copy: "Exiled prince Jàkútà wants nothing to do with the throne that cast him out. Then his brother, the Aláàfin of Oyo, is captured and given three days to live... and blood calls louder than pride.", meta: "2021 · 34 pages", readHref: "/media/Jakuta-Issue-1.pdf" },
  { status: "Paid", title: "Jàkútà, Issue 2", image: "/media/Jakuta-2.png", previewImages: ["/media/jakuta-2-preview-1.png", "/media/jakuta-2-preview-2.png"], copy: "Crowned and restless, the new Aláàfin learns that a throne won in blood keeps asking for more. Oyo's enemies are watching, and some of them wear faces he knows well.", meta: "2021 · 31 pages", readHref: "/media/Jakuta-Issue-2.pdf" },
  { status: "Paid", title: "Jàkútà, Issue 3", image: "/media/jakuta-3.png", previewImages: ["/media/jakuta-3-preview-1.png", "/media/jakuta-3-preview-2.png"], copy: "The storm is gathering around the new king. Every victory, Jàkútà finds, leaves a debt somewhere in the kingdom... and debts always come to collect.", meta: "2022 · 26 pages", readHref: "https://selar.com/hihx" },
  { status: "Paid", title: "Jàkútà, Issue 4", image: "/media/jakuta-4.png", previewImages: ["/media/jakuta-4-preview-1.png", "/media/jakuta-4-preview-2.png"], copy: "The other kingdoms are done waiting. A new alliance rides into Oyo with an old wound and a prophecy sharper than any blade.", meta: "2022 · 32 pages", readHref: "https://selar.com/oql6" },
  { status: "Paid", title: "Jàkútà, Issue 5", image: "/media/jakuta-5.png", previewImages: ["/media/jakuta-5-preview-1.png", "/media/jakuta-5-preview-2.png", "/media/jakuta-5-preview-3.png"], copy: "Where does the man end and the god begin? Jàkútà must decide what kind of legend he will be.", meta: "2024 · 37 pages", readHref: "https://selar.com/97416pg32w" },
  { status: "Coming soon", title: "Jàkútà, Issue 6", image: "/media/brown-roof-hero.png", previewImages: ["/media/brown-roof-studio.png", "/media/brown-roof-panel.png", "/media/brown-roof-hero.png", "/media/brown-roof-studio.png"], copy: "The next thunder is still gathering under the roof. Issue 6 is on the drawing table now.", meta: "Coming soon" },
];

export const unreleasedSeries = [
  { series: "Zena", status: "Coming soon", title: "Zena", image: "/media/zena-nav-bar.png", previewImages: ["/media/zena-nav-bar.png"], copy: "A bright new world is waiting beyond the roof. Zena is coming soon... and it is going to be loud.", meta: "Coming soon" },
  { series: "Detective Abraham", status: "Coming soon", title: "Detective Abraham", image: "/media/detective-abraham-nav-bar.png", previewImages: ["/media/detective-abraham-nav-bar.png"], copy: "A detective with a long memory and nowhere left to hide. Detective Abraham is coming soon, and the case is open.", meta: "Coming soon" },
  { series: "SRS", status: "Coming soon", title: "SRS", image: "/media/srs-nav-bar.png", previewImages: ["/media/srs-nav-bar.png"], copy: "A strange signal from a stranger sky. SRS is coming soon.", meta: "Coming soon" },
];

export const galleryItems = [
  { title: "Gbónkà", category: "Pinup", image: "/media/Gbonka-Pin-Up.png", date: "2024-03-14" },
  { title: "Jàkútà in 3D", category: "Illustration", image: "/media/Jakuta-3D-Pin-Up.png", date: "2024-03-20" },
  { title: "Jàkútà, Gbónkà and Tìmí, No. 1", category: "Pinup", image: "/media/Jakuta-Gbonka-Timi-Pin-Up-1.png", date: "2024-03-28" },
  { title: "Jàkútà, Gbónkà and Tìmí, No. 2", category: "Pinup", image: "/media/Jakuta-Gbonka-Timi-Pin-Up-2.png", date: "2024-04-07" },
  { title: "Jàkútà, Gbónkà and Tìmí, No. 3", category: "Pinup", image: "/media/Jakuta-Gbonka-Timi-Pin-Up-3.png", date: "2024-04-19" },
  { title: "Jàkútà, No. 1", category: "Pinup", image: "/media/Jakuta-Pin-Up-1.png", date: "2024-04-23" },
  { title: "Jàkútà, No. 2", category: "Pinup", image: "/media/Jakuta-Pin-Up.png", date: "2024-04-29" },
  { title: "Jàkútà, No. 3", category: "Pinup", image: "/media/Jakuta-Pin-Up-3.png", date: "2024-05-07" },
  { title: "Jàkútà Team, Chibi 1", category: "Pinup", image: "/media/Jakuta-Team-Chibi-Pin-Up-1.png", date: "2024-05-17" },
  { title: "Jàkútà Team, Chibi 2", category: "Pinup", image: "/media/Jakuta-Team-Chibi-Pin-Up-2.png", date: "2024-05-29" },
  { title: "Jàkútà on the Throne", category: "Illustration", image: "/media/Jakuta-Throne-Pin-Up.png", date: "2024-06-02" },
  { title: "Tìmí", category: "Pinup", image: "/media/Timi-Pin-Up.png", date: "2024-06-08" },
  { title: "Yemọja, No. 1", category: "Pinup", image: "/media/Yemoja-Pin-Up-1.png", date: "2024-06-16" },
  { title: "Yemọja, No. 2", category: "Pinup", image: "/media/Yemoja-Pin-Up-2.png", date: "2024-06-26" },
  { title: "Yemọja, No. 3", category: "Pinup", image: "/media/Yemoja-Pin-Up.png", date: "2024-07-08" },
  { title: "Gbónkà, Illustration 1", category: "Inks", image: "/media/Gbonka-Illustration-1.png", date: "2024-07-12" },
  { title: "Gbónkà, Illustration 2", category: "Inks", image: "/media/Gbonka-Illustration-2.png", date: "2024-07-18" },
  { title: "Gbónkà, Illustration 3", category: "Inks", image: "/media/Gbonka-Illustration-3.png", date: "2024-07-26" },
  { title: "Tìmí, Illustration 1", category: "Inks", image: "/media/Timi-Illustration-1.png", date: "2024-08-05" },
  { title: "Tìmí, Illustration 2", category: "Inks", image: "/media/Timi-Illustration-2.png", date: "2024-08-17" },
  { title: "Jàkútà, Illustration 1", category: "Inks", image: "/media/Jakuta-Illustration-1.png", date: "2024-08-21" },
  { title: "Jàkútà, Illustration 2", category: "Inks", image: "/media/Jakuta-Illustration-2.png", date: "2024-08-27" },
  { title: "Jàkútà, Illustration 3", category: "Inks", image: "/media/Jakuta-Illustration-3.png", date: "2024-09-04" },
  { title: "Jàkútà, Illustration 4", category: "Inks", image: "/media/Jakuta-Illustration-4.png", date: "2024-09-14" },
  { title: "Jàkútà, Illustration 5", category: "Inks", image: "/media/Jakuta-Illustration-5.png", date: "2024-09-26" },
  { title: "Jàkútà, Illustration 6", category: "Inks", image: "/media/Jakuta-Illustration-6.png", date: "2024-09-30" },
  { title: "Jàkútà, Gbónkà and Tìmí, Illustration 1", category: "Inks", image: "/media/Jakuta-Gbonka-Timi-Illustration-1.png", date: "2024-10-06" },
  { title: "Jàkútà, Gbónkà and Tìmí, Illustration 2", category: "Inks", image: "/media/Jakuta-Gbonka-Timi-Illustration-2.png", date: "2024-10-14" },
  { title: "Jàkútà, Gbónkà and Tìmí, Illustration 3", category: "Inks", image: "/media/Jakuta-Gbonka-Timi-Illustration-3.png", date: "2024-10-24" },
  { title: "Jàkútà, Gbónkà and Tìmí, Illustration 4", category: "Inks", image: "/media/Jakuta-Gbonka-Timi-Illustration-4.png", date: "2024-11-05" },
  { title: "Jàkútà, Gbónkà and Tìmí, Illustration 5", category: "Inks", image: "/media/Jakuta-Gbonka-Timi-Illustration-5.png", date: "2024-11-09" },
  { title: "Jàkútà, Gbónkà and Tìmí, Illustration 6", category: "Inks", image: "/media/Jakuta-Gbonka-Timi-Illustration-6.png", date: "2024-11-15" },
  { title: "Jàkútà, Issue 2 Cover Inks", category: "Inks", image: "/media/jakutaisssue2coverinksdonesuccesswose.png", date: "2024-11-23" },
  { title: "Jàkútà, Issue 1 Cover", category: "Cover Art", image: "/media/jakuta-1.png", date: "2024-12-03" },
  { title: "Jàkútà, Issue 2 Cover", category: "Cover Art", image: "/media/Jakuta-2.png", date: "2024-12-15" },
  { title: "Jàkútà, Issue 3 Cover", category: "Cover Art", image: "/media/jakuta-3.png", date: "2024-12-19" },
  { title: "Jàkútà, Issue 4 Cover", category: "Cover Art", image: "/media/jakuta-4.png", date: "2024-12-25" },
  { title: "Jàkútà, Issue 5 Cover", category: "Cover Art", image: "/media/jakuta-5.png", date: "2025-01-02" },
];

export const episodes = [
  ["01", "Why We Built the Roof", "Why Brown Roof Studios exists, how the first sketch of Jàkútà came to life, and what it really means to make African comics, by Africans, for everyone.", "38:12", "/media/brown-roof-hero.png"],
  ["02", "Drawing Thunder, Inside Jàkútà's Design", "Pitch shows how a god's silhouette gets redesigned so he can be known at a glance, in a single panel, armour, axe, and all.", "44:05", "/media/brown-roof-panel.png"],
  ["03", "Colour Is a Language", "Success breaks down the colours of Owu, Oyo, and Nupe, and explains why the lightning had to be blue, never gold.", "29:47", "/media/brown-roof-studio.png"],
  ["04", "Letters, Sound Effects, and the Weight of a Word", "Samuel on lettering in two languages at once, and how a single RAAHHH can be made to cost something.", "33:20", "/media/brown-roof-hero.png"],
  ["05", "Ògún, Tìmí, and the World Beyond Issue 1", "A first look at who is next under the roof, and how the wider Owu and Oyo mythology ties together.", "51:03", "/media/brown-roof-panel.png"],
];
