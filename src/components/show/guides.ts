import type { Faq } from "../site/studio";

export type Pic = { k: string; alt: string; ratio?: string };
export type Guide = {
  slug: string; name: string; paper: "listings" | "characters" | "products"; say: string; title: string; description: string; date: string; answer: string; part: string; short: string;
  /** Each step has one picture, or a few that belong side by side. ratio is width over height, and square when it is left out. */
  jobs: { pics: Pic[]; name: string; ask: string; text: string }[];
  mistakes: string[]; faqs: Faq[]; more: { text: string; label: string; href: string }; end: { title: string; to: string; stickers: string[] };
};

/** Amazon's image rules and Midjourney's tool names were checked on 31 December 2026. */
export const guides: Guide[] = [{
  slug: "amazon-listing-images", name: "Listing images", paper: "listings", say: "Read it. I can wait.",
  title: "What images does an Amazon listing need?",
  description: "Plan seven images: main, size, benefits, close-up, uses and two real rooms. See what each one is for, with a finished blanket set as the example.",
  date: "2026-12-31",
  answer: "Most Amazon listings need seven images: the product on white, its size, the main benefits, a close-up, ways to use it and two real rooms. Each one should answer a different question.",
  part: "The seven images", short: "Seven pictures, and the question each one answers.",
  jobs: [
    { pics: [{ k: "set-blankets-1", alt: "Vintage octopus blanket on a white background with a folded corner" }], name: "The main image", ask: "What is it?", text: "This is the only picture people see in search, so it has to work when it is tiny. Show the product alone on pure white and let it fill most of the frame. The folded corner tells the shopper it is a blanket and not a poster." },
    { pics: [{ k: "set-blankets-5", alt: "Vintage octopus blanket in two sizes side by side, 125 x 150 cm and 150 x 200 cm" }], name: "The size image", ask: "Will it fit?", text: "Put every size in one picture, drawn to the same scale. Write the numbers in the units your buyers use. Here each blanket has centimetres and inches, so nobody has to guess." },
    { pics: [{ k: "set-blankets-7", alt: "Vintage octopus blanket on an armchair with four benefits listed" }], name: "The benefits image", ask: "Why this one?", text: "Pick three or four reasons to buy and give each one a small icon and a few words. Keep the product large. If the text is too small to read on your phone, cut words instead of shrinking the letters." },
    { pics: [{ k: "lake-4", alt: "Mountain lake tapestry with string lights and a close-up of the print" }], name: "The close-up", ask: "Is it good quality?", text: "Shoppers cannot touch the product, so show them the print, the edge or the stitching. This example comes from a tapestry set. The circle shows the detail while the full product stays in view." },
    { pics: [{ k: "set-blankets-6", alt: "Vintage octopus blanket on a sofa, on a bed, at a picnic and on movie night" }], name: "The uses image", ask: "When would I use it?", text: "Four small scenes can do the work of four images. Choose places that are really different. A sofa, a bed, a picnic and a movie night give four reasons to buy the same blanket." },
    { pics: [{ k: "set-blankets-9", alt: "Vintage octopus blanket across a bed in a warm bedroom" }], name: "The first room", ask: "How will it look at home?", text: "Show the product in a room your buyer would like to live in. Keep the scale honest. If the blanket looks bigger in the picture than in real life, you will hear about it in the reviews." },
    { pics: [{ k: "set-blankets-10", alt: "Vintage octopus blanket over a sofa in a bright living room" }], name: "The second room", ask: "Would it suit my style?", text: "Change the room, the light and the furniture. A buyer who did not see their home in the first picture may see it in this one." },
  ],
  mistakes: [
    "Text or badges on the main image. Amazon does not allow them there, so save them for the other pictures.",
    "The same view twice. If two pictures answer the same question, replace one.",
    "Small text. Open every picture on a phone before you upload it, because that is where many people will see it.",
    "Claims you cannot prove. Only write waterproof, organic or made in the USA if it is true for that product.",
  ],
  faqs: [
    { q: "What are Amazon’s rules for the main image?", a: "The background must be pure white, which is RGB 255, 255, 255. The product should fill about 85% of the frame, with no added text, logos or watermarks. Some categories have extra rules, so check yours in Seller Central." },
    { q: "How large should Amazon images be?", a: "Make the longest side at least 1,000 pixels, so shoppers can zoom in. I prefer square files of 2,000 pixels or more, because they stay sharp when zoomed." },
    { q: "Can I use AI or mockups for listing images?", a: "Yes, as long as the picture matches the product the buyer receives. Check the shape, colour, size and any words, because AI pictures often get these wrong." },
    { q: "What if I only have time for three images?", a: "Start with the main image, the size image and one real room. They answer what it is, whether it fits and how it looks. Add the others when you can." },
  ],
  more: { text: "There is a finished set for every product I design.", label: "See the listing sets", href: "/listing-images" },
  end: { title: "Want yours made?", to: "/start?for=listing-images", stickers: ["46", "12"] },
}, {
  slug: "consistent-ai-character", name: "AI characters", paper: "characters", say: "Same face. Every time.",
  title: "How do you keep an AI character the same in every picture?",
  description: "Six steps to keep one AI character looking the same in a book, a game or an ad, with real examples from finished characters.",
  date: "2026-12-31",
  answer: "Make one clear base picture first, and use it as the reference for every new scene. Describe the character in the same words each time, change only the scene, and compare each result with the base.",
  part: "The six steps", short: "Six steps, from the base picture to the last scene.",
  jobs: [
    { pics: [{ k: "girl-base", alt: "Nora, the base character, shown from the front and the back", ratio: "1500/1043" }], name: "Make the base picture", ask: "Who is this?", text: "Show the whole character on a plain background, in soft and even light. Nora has a front and a back view, so her hair and clothes are already decided before the first scene. Do not start on the story until you like this picture." },
    { pics: [{ k: "jackson-desert", alt: "Jackson smiling in the desert in his blue cap and red T-shirt", ratio: "2394/1200" }], name: "Choose what never changes", ask: "How do I recognise them?", text: "Pick three or four strong features and keep them. Jackson has a blue cap, messy black hair and a red T-shirt with a small white ring. Even when he is small in the picture, you know it is him." },
    { pics: [{ k: "lily-base", alt: "Lily, with pink lilies in her curly hair, green glasses and blue dungarees", ratio: "1000/1500" }], name: "Write the description once", ask: "What do I type?", text: "Save one description and paste it into every prompt. For Lily: a girl with big curly black hair, pink lilies in her hair, round green glasses, a white spotted top, blue dungarees and pink shoes. If you change the words, the character starts to change too." },
    { pics: [{ k: "lily-side", alt: "Lily from the side at a hotel reception desk" }], name: "Test a new angle early", ask: "Does it still work from the side?", text: "A face that looks right from the front can turn into someone else from the side. Try one side view before you make twenty scenes. If it fails, fix the base picture and not each scene." },
    { pics: [{ k: "jackson-sunset", alt: "Jackson jumping on his skateboard on a beach at sunset", ratio: "2394/1200" }, { k: "jackson-pier", alt: "Jackson balancing on his skateboard on a sunny pier", ratio: "2394/1200" }], name: "Change the scene, not the person", ask: "What can be different?", text: "Place, light, pose and mood can all change. The face, hair and clothes stay. Sunset makes Jackson’s shirt look darker, and that is fine, because light changes colour in real life too." },
    { pics: [{ k: "girl-lamp", alt: "Nora at her desk under a warm lamp", ratio: "1500/823" }], name: "Compare and fix by hand", ask: "Is it really the same?", text: "Put each new picture next to the base and check the eyes, hair, clothes and age. Small mistakes are normal. I correct them in Photoshop, because making the picture again often fixes one thing and breaks another." },
  ],
  mistakes: [
    "Using the newest picture as the next reference. Small errors add up, so always go back to the base.",
    "Too many details. Ten small accessories are hard to repeat. Three clear ones are easy.",
    "Leaving out the clothes. If you do not describe them, the tool will invent new ones.",
    "Checking one picture at a time. Put all the scenes on one page, and the odd one stands out.",
  ],
  faqs: [
    { q: "Which AI tool is best for consistent characters?", a: "Choose one that accepts a reference picture. In Midjourney the feature is called Omni Reference in version 7, and newer versions use the Edit Model. These names change often, so check the help pages for your version." },
    { q: "How many reference pictures do I need?", a: "Start with one good picture from the front. A back view and a side view help a lot, because they answer questions the front cannot." },
    { q: "Should I train my own model?", a: "Only for a long series. Training a small add-on, called a LoRA, teaches the tool your character, but it needs a good set of matching pictures first. For one book, a reference picture is usually enough." },
    { q: "Can two characters stay the same in one scene?", a: "Yes, but it is harder, because the tool can mix their features. Give them very different shapes and colours, or make them separately and join them in Photoshop." },
  ],
  more: { text: "See these characters in all of their scenes.", label: "See the characters", href: "/characters" },
  end: { title: "Bring your character to life", to: "/start?for=consistent-characters-and-consulting", stickers: ["09", "53"] },
}, {
  slug: "resize-design-without-stretching", name: "Resizing designs", paper: "products", say: "I fit in any box.",
  title: "How do you resize a design without stretching it?",
  description: "Scale it, extend the background or lay it out again. How to choose, with real signs and rugs made in more than one size.",
  date: "2026-12-31",
  answer: "Compare the two shapes first. If they match, scale the design. If they are close, extend the background. If they are very different, lay the design out again. Never pull one side to make it fit.",
  part: "The five steps", short: "When to scale, when to extend and when to start the layout again.",
  jobs: [
    { pics: [{ k: "size-koi-0", alt: "Koi garden rug, 3 x 5.25 ft", ratio: "571/1000" }, { k: "size-koi-1", alt: "Koi garden rug, 4 x 6 ft", ratio: "667/1000" }, { k: "size-koi-2", alt: "Koi garden rug, 5 x 7 ft", ratio: "707/1000" }], name: "Compare the shapes", ask: "Are they the same shape?", text: "Divide the width by the height. A 3 x 5.25 ft rug is 0.57, a 4 x 6 is 0.67 and a 5 x 7 is 0.71. If two numbers match, it is the same shape in another size. The bigger the difference, the more work it needs." },
    { pics: [{ k: "set-posters-3", alt: "Cabin Lake Club metal poster with its measurements, 12 x 18 inches" }], name: "Same shape: scale it", ask: "Do I have enough pixels?", text: "A 12 x 18 inch sign and a 24 x 36 inch sign are both 0.67, so one design can fit both. Start from the largest size you sell and scale down. Making a small file bigger only makes it blurry." },
    { pics: [{ k: "size-football-1", alt: "Football field rug, 4 x 6 ft", ratio: "667/1000" }, { k: "size-football-2", alt: "Football field rug, 5 x 7 ft, with extra artwork at both sides", ratio: "707/1000" }], name: "Close shape: extend it", ask: "What fills the gap?", text: "The 5 x 7 ft rug is a little wider than the 4 x 6. The football and the field did not change. New artwork was added at the left and right edges to fill the space. AI fill does this well when the edge is a pattern, sky or texture." },
    { pics: [{ k: "size-beer-v", alt: "Beer is proof metal sign, tall layout", ratio: "2/3" }, { k: "size-beer-h", alt: "Beer is proof metal sign, wide layout with the mug inside the word God", ratio: "3/2" }], name: "Different shape: lay it out again", ask: "What if it turns sideways?", text: "A tall sign cannot simply become a wide one. Here the words were set again, and the beer mug moved into the word God. It is the same idea and style, but each version looks as if it was made for its shape." },
    { pics: [{ k: "set-cornhole-3", alt: "Palm sunset cornhole boards with their measurements, 24 x 48 inches each" }], name: "Protect the edges", ask: "What could be cut off?", text: "Let the background run past the cutting line. This extra part is called bleed. Keep words and faces away from the edge, and from anything that will be cut or drilled, such as the hole in a cornhole board." },
  ],
  mistakes: [
    "Pulling one side of the picture. Circles turn into eggs and faces become thin.",
    "Changing only the DPI number. It does not add detail. You need more pixels.",
    "Cropping until it fits. Check that no word, hand or face has lost a part.",
    "Trusting AI fill without looking. Zoom in on the new area and check for repeated shapes and strange edges.",
  ],
  faqs: [
    { q: "How many pixels do I need for 300 DPI?", a: "Multiply each side in inches by 300. A 12 x 18 inch sign needs 3,600 x 5,400 pixels, plus the bleed." },
    { q: "Does every product need 300 DPI?", a: "No. It is a safe choice for things seen up close. Large banners are seen from far away, so many printers accept less. Ask your printer for the number they want." },
    { q: "How much bleed should I add?", a: "An eighth of an inch on each side is common for small prints. Rugs, flags and blankets often need more, so use your printer’s template." },
    { q: "Which tools can extend a background?", a: "Photoshop has Generative Expand. FLUX, Ideogram and Midjourney can also grow a picture past its edges. For a flat colour or a simple pattern, you may not need AI at all." },
  ],
  more: { text: "Turn ten signs from tall to wide, and see six rugs in three sizes.", label: "See the size examples", href: "/products#sizes" },
  end: { title: "Need it in every size?", to: "/start", stickers: ["48", "51"] },
}];

export const guideUrl = (g: Guide) => `/guides/${g.slug}`;
