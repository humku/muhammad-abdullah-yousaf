import type { Faq } from "../site/studio";

/** What a buyer asks about each product. Sizes come from the size pictures in the listing sets, so the page never says more than it shows. */
export type Facts = { one: string; intro: string; size: string; faqs: Faq[] };

const famous: Faq = { q: "Can we sell designs with famous characters?", a: "Only with permission from the company that owns the character. If you hold a licence, we design to its rules. If you do not, we can create an original character for your brand instead." };

export const facts: Record<string, Facts> = {
  tapestry: {
    one: "Tapestry", size: "Wide and tall layouts of the same artwork",
    intro: "We design wall tapestries for Amazon and online shops, from botanical and celestial art to nursery and holiday themes. Each artwork fills the whole cloth, and we check that the fine detail still looks sharp when it is printed large.",
    faqs: [
      { q: "Can one tapestry design work both wide and tall?", a: "Yes. We lay the artwork out again for the other direction instead of cropping it. The mountain lake set on this page shows the same design both ways." },
      { q: "Which tapestry themes can you design?", a: "Botanical, celestial, psychedelic, boho, nursery, fitness, music and seasonal themes are all on this page. You can also send your own theme or a list of keywords." },
      { q: "What does a tapestry listing need to show?", a: "The whole tapestry on white, a room for scale, a close-up of the print, the stitched edges and other ways to use it. The set on this page covers all five in nine images." },
    ],
  },
  controllers: {
    one: "PS5 controller", size: "Front and back shells, drawn to your dipping template",
    intro: "We design hydro dip artwork for PS5 controllers, front and back. The art is planned around the buttons, sticks and touchpad, so the main subject stays visible once the shell is wrapped.",
    faqs: [
      { q: "Do you design both the front and the back of the controller?", a: "Yes. The two sides are made as one idea. On Ink & Roses, for example, the roses are on the front and the dagger is on the back." },
      { q: "Do you dip or print the controllers?", a: "No. We make the artwork and the listing images. Your workshop or supplier does the dipping." },
      { q: "Can you make a full range in one style?", a: "Yes. Send the style you want and how many designs you need, and every controller will look like it comes from the same brand." },
      { q: "Can you make listing images before the controller exists?", a: "Yes. The set on this page was built from the artwork, so you can prepare the listing before the first one is dipped." },
    ],
  },
  xbox: {
    one: "Xbox controller", size: "The full shell, drawn to your dipping template",
    intro: "We design hydro dip artwork for Xbox controllers, from camo and marble to candy, lava and graffiti. Each pattern covers the full shell and stays readable around the sticks, pad and buttons.",
    faqs: [
      { q: "What styles of Xbox controller can you design?", a: "This page shows camo, marble, galaxy, food, graffiti, pixel art, animal and luxury styles. Send a theme and we will design a set around it." },
      { q: "Can the same design go on Xbox and PS5?", a: "Yes, but it is laid out again. The two shells have different shapes and button positions, so one file does not fit both." },
      { q: "What images does an Xbox controller listing need?", a: "A clean picture on white, the wrap seen from the side, the controller in someone's hands and one image with the benefits. The set on this page has eight images." },
    ],
  },
  rugs: {
    one: "Rug", size: "3 x 5.25 ft, 4 x 6 ft and 5 x 7 ft",
    intro: "We design printed rugs for living rooms, bedrooms, playrooms and offices. A long rug is not a squeezed big rug, so it gets its own layout, and wider sizes get extra artwork at the sides.",
    faqs: [
      { q: "Do you make a separate file for each rug size?", a: "Yes. A long size gets a new layout. When two sizes are close in shape, we extend the artwork at the sides. Nothing is stretched." },
      { q: "Which rug styles can you design?", a: "Florals, kilim and Moroccan borders, 3D illusions, road maps for children, sports fields and novelty rugs are all on this page." },
      { q: "Can you show the rug in a room?", a: "Yes. We place the finished design in living rooms, bedrooms and offices, with furniture around it to show the scale." },
    ],
  },
  blankets: {
    one: "Blanket", size: "125 x 150 cm (49 x 59 in) and 150 x 200 cm (59 x 79 in)",
    intro: "We design printed throw blankets for gift, pet, holiday and home brands. The artwork is sized to the full fabric and its sharpness is checked before it goes to print.",
    faqs: [
      { q: "What sizes do you set blanket files for?", a: "The set on this page is made for a 125 x 150 cm throw and a 150 x 200 cm large blanket. Send your supplier's template and we will match other sizes." },
      { q: "Can you design blankets with customer names or photos?", a: "Yes. We turn names, photos and requests into finished artwork that is ready to print." },
      { q: "What images does a blanket listing need?", a: "The blanket on white, each size with its measurements, both sizes together, ways to use it, the benefits and at least one real room. The octopus set on this page does this in ten images." },
    ],
  },
  canvas: {
    one: "Wall canvas", size: "Set to the canvas size you sell",
    intro: "We design single canvas prints for homes, offices and nurseries. The collection covers wildlife, cities, space, travel posters and quotes, and every picture is prepared to stay sharp at wall size.",
    faqs: [
      { q: "What subjects sell as wall canvas?", a: "We can research that for you before designing. This page shows wildlife, cities, space, travel, florals and quotes, so you can see the range." },
      { q: "Can one picture be sold in several canvas sizes?", a: "Yes. We make a file for each shape you sell, so the picture is not stretched or cropped by the printer." },
      { q: "Can you show the canvas in different rooms?", a: "Yes. The lion set on this page shows one canvas in an office, a nursery, a bedroom and above a sofa." },
    ],
  },
  trio: {
    one: "Canvas set", size: "Three panels, each with its own file",
    intro: "We design canvas sets of three that read as one picture across the wall. Each panel also has to look finished by itself, so the important parts never fall in the gaps.",
    faqs: [
      { q: "Is it one picture cut in three?", a: "Sometimes. A landscape can run across all three panels. Other sets use three separate pictures that share the same colours and style." },
      { q: "What files do we get for a canvas set?", a: "One print file for each panel plus the listing images if you want them." },
      { q: "Can you make a set from customer photos?", a: "Yes. Family, pet and couple photos can be turned into matching artwork for three panels." },
    ],
  },
  backdrops: {
    one: "Party backdrop", size: "3.9 x 1.6, 4.9 x 2.1, 5.9 x 2.6, 6.5 x 3.2 and 7.2 x 3.9 ft",
    intro: "We design arch backdrop covers for birthdays, weddings, baby showers, graduations and shop events. The artwork follows the curve of the arch, with the words kept where a camera will see them.",
    faqs: [
      { q: "Can names and dates be changed on a backdrop?", a: "Yes. We can make a design with space for a name, age or date, or finish each customer's order for you." },
      { q: "Which arch sizes can you design for?", a: "The set on this page lists five sizes from 3.9 x 1.6 to 7.2 x 3.9 feet. Send the template if your frame is different." },
      { q: "Which occasions do you design for?", a: "Birthdays, bridal and baby showers, weddings, anniversaries, baptisms, graduations, retirements and holidays are all on this page." },
    ],
  },
  love: {
    one: "Valentine’s gift", size: "Blankets at 125 x 150 cm and 150 x 200 cm, and wall tapestries",
    intro: "We design Valentine’s blankets and tapestries for couples, friends and pet lovers. The range runs from classic roses to otters holding hands, so a shop can offer more than red hearts.",
    faqs: [
      { q: "When should we order Valentine’s designs?", a: "Send your brief as early as you can. Printing, photos and the listing all take time, and buyers start looking before February." },
      { q: "Can couples’ names be added?", a: "Yes. We can leave space for two names and a date, or prepare each order as it comes in." },
      { q: "Can one Valentine’s design go on several products?", a: "Yes. The same idea can be laid out for a blanket, a tapestry and other products, with a separate file for each shape." },
    ],
  },
  posters: {
    one: "Metal poster", size: "12 x 18 in and 18 x 12 in",
    intro: "We design vintage and funny metal signs for bars, garages, kitchens and man caves. The words are checked by hand and set large enough to read from across the room.",
    faqs: [
      { q: "Can one sign be sold tall and wide?", a: "Yes. Some designs keep the artwork and extend the background. Others are laid out again. The products page shows ten signs both ways." },
      { q: "Do you check the spelling on signs?", a: "Yes. A person reads and fixes the words on every sign, because AI images often get letters wrong." },
      { q: "Where are the screw holes?", a: "We keep the corners clear of words and faces, so mounting holes do not damage the design. Send your template and we will match its exact positions." },
    ],
  },
  garden: {
    one: "Garden flag", size: "Tall format, set to your flag template",
    intro: "We design garden flags for every season, with farm, holiday, faith and funny greetings. The top is kept clear for the pole sleeve, and the message is easy to read from the path.",
    faqs: [
      { q: "Can you design a full year of garden flags?", a: "Yes. Order a set by season or holiday and we will plan them together, so the range looks like one brand." },
      { q: "Will the words read correctly from the back?", a: "On a two-sided flag, yes, because each side gets its own print. On a one-sided flag the print shows through in reverse, so tell us which one you sell." },
      { q: "Can a family name be added?", a: "Yes. We can prepare designs with space for a family name or finish custom orders one by one." },
    ],
  },
  banners: {
    one: "Large banner", size: "4 x 3 ft in the set on this page, other sizes from your template",
    intro: "We design large banners for openings, sales, schools, churches and birthdays. One message leads, in letters big enough to read from the road.",
    faqs: [
      { q: "Can you add our logo, phone number or prices?", a: "Yes. Send your logo and the exact wording, and we will keep the message short enough to read from a distance." },
      { q: "Do you leave room for the metal eyelets?", a: "Yes. The words stay away from the edges and corners, where the hem and eyelets go." },
      { q: "Can you make banners in Spanish?", a: "Yes. The Bienvenidos banner on this page is one example. Send the exact text and we will design around it." },
    ],
  },
  feather: {
    one: "Feather flag", size: "11.5 ft tall and 2.5 ft wide",
    intro: "We design tall feather flags for food trucks, shops, salons and events. Most use one or two words, stacked down the flag so drivers can read them in a second.",
    faqs: [
      { q: "How many words fit on a feather flag?", a: "One or two short words work best. The flag is narrow and moves in the wind, so a long message is hard to read." },
      { q: "Does the back of the flag read correctly?", a: "On a one-sided flag the print shows through in reverse. The Tacos set on this page has an image that shows this, so buyers know what to expect." },
      { q: "Can you make flags for our type of business?", a: "Yes. This page has flags for food, salons, gyms, car dealers, homes for sale, schools and holidays. Send your business and the word you want." },
    ],
  },
  magnets: {
    one: "Dishwasher magnet", size: "23 x 25.6 in",
    intro: "We design magnet covers that turn a plain dishwasher door into part of the kitchen. Themes include flowers, farmhouses, holidays and signs that say clean or dirty.",
    faqs: [
      { q: "What size is a dishwasher magnet file?", a: "The set on this page is for a 23 x 25.6 inch magnet. If yours is different, send its size and we will set the file to match." },
      { q: "Can the same design fit a fridge or washing machine?", a: "Yes. We can lay the design out for other magnetic surfaces. The cherries set on this page shows it on a washing machine and a fridge." },
      { q: "Can you show a before and after?", a: "Yes. A plain dishwasher beside the finished one is part of the set, because that change is what the buyer is paying for." },
    ],
  },
  fridge: {
    one: "Fridge magnet", size: "3 x 1.5, 3 x 2 and 5 x 3 in for name magnets",
    intro: "We design small magnets with food jokes, city pictures and cute animals. At this size every line has to be simple, so each design has one picture and a few words at most.",
    faqs: [
      { q: "Can you make magnets in special shapes?", a: "Yes. Send your printer's template and we will fit the artwork to its shape." },
      { q: "Can you make custom name magnets?", a: "Yes. The listing set on this page shows name magnets in three sizes and eight styles, for fridges, lockers and laptops." },
      { q: "Can magnets be designed as a collection?", a: "Yes. A set of cities, foods or animals in one style gives buyers a reason to pick more than one." },
    ],
  },
  cornhole: {
    one: "Cornhole board", size: "24 x 48 in for each board",
    intro: "We design matching wraps for cornhole boards, for weddings, tailgates, holidays and back gardens. Both boards are planned as a pair, and the hole never cuts through the main subject.",
    faqs: [
      { q: "Are both boards the same design?", a: "They can be the same or a matching pair. Tell us which you sell and you will get a file for each board." },
      { q: "Where does the hole go in the artwork?", a: "We plan the picture around it. Words and faces are kept clear of the hole, so cutting it out does not spoil the design." },
      { q: "Can you add names and a wedding date?", a: "Yes. Wedding boards are often ordered with names and a date, and we can prepare each one for you." },
    ],
  },
  arrows: {
    one: "Arrow sign", size: "3 x 12 in and 4 x 18 in",
    intro: "We design metal arrow signs for shops, hotels, offices, schools and gardens. A clear word and a simple icon tell people where to go before they reach the sign.",
    faqs: [
      { q: "Do you make left and right versions?", a: "Yes. The words and icon are placed again for each direction, because a mirrored file would turn the letters backwards." },
      { q: "Can we order signs with our own words?", a: "Yes. Send a list of room names or directions and we will design them all in one style." },
      { q: "How long can the text be?", a: "Two or three short words fit well. Longer text has to be smaller, which makes it harder to read from a distance." },
    ],
  },
  yard: {
    one: "Yard sign", size: "24 x 18 in",
    intro: "We design yard signs for local businesses, sales, classes, churches and homes. Each sign has one message, strong contrast and no small print that drivers cannot read.",
    faqs: [
      { q: "Can the two sides be different?", a: "Yes. Tell us if you print both sides and we will make a file for each. Many shops use the same design on both." },
      { q: "Can you add a phone number and logo?", a: "Yes. Send them with your exact wording. We will keep the number large enough to read from a car." },
      { q: "Can you design signs in other languages?", a: "Yes. The Abierto sign on this page is in Spanish. Send the final text and we will design with it." },
    ],
  },
  xstand: {
    one: "Stand banner", size: "30 x 65 in",
    intro: "We design tall X-stand banners for shop doors, markets and events. The offer sits at eye level, with the picture below it, so people understand it as they walk past.",
    faqs: [
      { q: "What should go at the top of a stand banner?", a: "The name of the product or the offer. The top half is what people see over a crowd, so contact details can go lower." },
      { q: "Can you use photos of our own products?", a: "Yes. Send clear photos and we will cut them out and build the banner around them." },
      { q: "Can we use one design for every branch?", a: "Yes. We can make one layout and change the address, language or offer for each branch." },
    ],
  },
  aframe: {
    one: "Sidewalk sign", size: "24 x 36 in inserts",
    intro: "We design the poster inserts for A-frame signs outside cafés, shops, salons and events. Illustrated artwork makes people look, and a short line tells them what is inside.",
    faqs: [
      { q: "Do you design the frame too?", a: "No. We design the 24 x 36 inch insert that slides into it. The frame comes from your supplier." },
      { q: "Can we change the sign each season?", a: "Yes. A set of inserts for spring, summer, autumn and winter keeps the same frame useful all year." },
      { q: "Can you add our menu or opening hours?", a: "Yes. Send the text and we will keep the most important line the largest." },
    ],
  },
  plates: {
    one: "License plate", size: "Small, medium and large plates for bicycles, motorcycles and cars",
    intro: "We design decorative license plates with jokes, animals, flags and biker art. Words and faces stay clear of the mounting holes and are readable from the next car.",
    faqs: [
      { q: "Are these official license plates?", a: "No. They are decorative. They do not replace a plate from the state." },
      { q: "Do the designs fit motorcycles and bicycles?", a: "Yes. We lay the design out again for the smaller plates, so the holes and edges do not cut into it." },
      { q: "Can buyers have their own name or text?", a: "Yes. We can prepare designs with space for a name, or finish each custom order for you." },
    ],
  },
  carmag: {
    one: "Car magnet", size: "10 x 20, 12 x 18, 12 x 24, 12 x 36 and 18 x 24 in",
    intro: "We design car door magnets for small businesses, families and people with a sense of humour. A business magnet has to say who you are and how to reach you at a red light.",
    faqs: [
      { q: "What should a business car magnet say?", a: "The business name, what it does and one way to get in touch. Anything more becomes too small to read in traffic." },
      { q: "Which sizes can you design?", a: "The set on this page lists five, from 10 x 20 to 18 x 24 inches. Each size gets its own layout." },
      { q: "Can you make the magnet from our logo?", a: "Yes. Send the logo and your details. If the logo is small or blurry, tell us and we will say what is needed to print it sharply." },
    ],
  },
  carflag: {
    one: "Car flag", size: "12 x 18 in and other sizes from your template",
    intro: "We design car window flags with race day patterns, country flags and awareness ribbons. Bold shapes and strong colours keep the design clear while the flag is moving.",
    faqs: [
      { q: "Can you design flags for a team or event?", a: "Yes. Send your colours and logo. For an existing team's logo you need permission from the team." },
      { q: "Do you design country flags?", a: "Yes. This page shows several. We follow the flag's own colours and proportions and fit it to your template." },
      { q: "Does the back of a car flag read correctly?", a: "On a one-sided flag the print shows in reverse from behind. Patterns avoid this problem, and two-sided flags need a file for each side." },
    ],
  },
  growth: {
    one: "Growth chart", size: "25 x 40 in",
    intro: "We design hanging height charts for nurseries and playrooms, with animals, space, fairies and robots. The ruler runs down one side and the artwork leaves room around it for notes.",
    faqs: [
      { q: "Is the ruler on the chart accurate?", a: "We set the scale to the printed size, so the file has to be printed at 100%. Tell us the hanging height and we will start the numbers from there." },
      { q: "Can you use inches or centimetres?", a: "Yes, either one or both. Tell us where you sell and we will use what parents there expect." },
      { q: "Can a child's name be added?", a: "Yes. We can leave a space for the name or prepare each personalised order." },
    ],
  },
  asign: {
    one: "Anime sign", size: "Tall and wide metal signs",
    intro: "These anime signs show how we handle a well-known character on metal: a clear pose, strong colour and a finish that suits a bedroom or gaming room.",
    faqs: [famous, { q: "Can you draw original anime characters?", a: "Yes. We can create a new character in an anime style and keep the same face on every product you sell." }, { q: "Can the same art go on rugs and blankets?", a: "Yes. The artwork is laid out again for each product, with a separate file for each shape." }],
  },
  hsign: {
    one: "Superhero sign", size: "Tall and wide metal signs",
    intro: "These superhero signs show comic characters with a worn metal finish. They are samples of the style, from bold single figures to full teams.",
    faqs: [famous, { q: "Can you create a new superhero for our brand?", a: "Yes. We design the costume, colours and face first, then use the same hero across signs, posters and other products." }, { q: "How is the worn metal look made?", a: "Scratches, faded edges and rust are part of the artwork, so the sign can be printed on plain metal and still look old." }],
  },
  hrug: {
    one: "Hero and anime rug", size: "2 x 3, 3 x 5.2, 4 x 6 and 5 x 7 ft",
    intro: "These rugs put one large character in the middle of the room. The set shows the same design at four sizes, with the measurements of each one.",
    faqs: [famous, { q: "Which rug sizes are shown?", a: "The set on this page shows 2 x 3, 3 x 5.2, 4 x 6 and 5 x 7 feet, from a small mat to a rug for the middle of the room." }, { q: "Can you design rugs for a gaming room?", a: "Yes. We can create original characters, maps or patterns for gaming rooms, with no famous names needed." }],
  },
  crug: {
    one: "Cartoon rug", size: "2 x 3, 3 x 5.2, 4 x 6 and 5 x 7 ft",
    intro: "These cartoon rugs are samples for bedrooms and playrooms, with bright colours and simple shapes that children recognise from the door.",
    faqs: [famous, { q: "Can you make an original cartoon for children’s rugs?", a: "Yes. We can design a new animal or child character and keep it the same across rugs, blankets and growth charts." }, { q: "Which rug sizes are shown?", a: "The set on this page shows 2 x 3, 3 x 5.2, 4 x 6 and 5 x 7 feet, each with its measurements." }],
  },
  hblan: {
    one: "Hero and game blanket", size: "125 x 150 cm (49 x 59 in) and 150 x 200 cm (59 x 79 in)",
    intro: "These blankets show heroes, villains and game worlds across a full bed. Comic colours and large figures keep the picture clear even when the blanket is folded.",
    faqs: [famous, { q: "Can you design blankets for a game studio?", a: "Yes. Send your own character art or style guide and we will prepare blankets and listing images from it." }, { q: "Which blanket sizes are shown?", a: "The set on this page shows a 125 x 150 cm throw and a 150 x 200 cm large blanket." }],
  },
  cblan: {
    one: "Cartoon blanket", size: "125 x 150 cm (49 x 59 in) and 150 x 200 cm (59 x 79 in)",
    intro: "These cartoon blankets show two ways to use a character: one big picture across the bed, or a small repeating pattern.",
    faqs: [famous, { q: "Should we choose one big picture or a pattern?", a: "A big picture stands out in search results. A pattern looks good however the blanket is folded. We can make both from the same character so you can test them." }, { q: "Can you create our own cartoon character?", a: "Yes. We set its look first, then keep it the same on every blanket and in every listing image." }],
  },
};
