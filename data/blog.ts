import type { BlogPostDocument } from "@/lib/types";

export const BLOG_POSTS: BlogPostDocument[] = [
  {
    _id: "blog-shivling-size",
    _type: "blogPost",
    slug: { _type: "slug", current: "how-to-choose-a-shivling-size-for-home" },
    title: "How to choose a Shivling size for home",
    titleHi: "घर के लिए शिवलिंग का सही आकार कैसे चुनें",
    excerpt:
      "Traditional guidelines on proportion, stone type, and jaladhari orientation when setting up a home Shiva altar.",
    publishedAt: "2026-10-18",
    readMinutes: 5,
    category: "Sanctum Guide",
    coverImage: {
      _type: "image",
      src: "/departments/shivlings-and-nandi.jpg",
      alt: "Natural Narmadeshwar Shivling with brass Naag canopy and Nandi statue",
      width: 960,
      height: 1120,
    },
    body: [
      { _key: "h1", _type: "block", style: "h2", children: [{ _key: "h1s", _type: "span", text: "The thumb-proportion rule for household shrines" }] },
      { _key: "p1", _type: "block", style: "normal", children: [{ _key: "p1s", _type: "span", text: "Across traditional Grihastha mandir texts, a household Shivling is customarily kept compact—commonly between 2 inches and 6 inches in total height, often compared to the length of the thumb (angushtha parimana). Compact proportions keep daily abhishek practical inside wooden or marble home altars without splashing surrounding textiles." }] },
      { _key: "p2", _type: "block", style: "normal", children: [{ _key: "p2s", _type: "span", text: "Larger Narmadeshwar or carved stone Shivlings (7 inches and above) are usually chosen for dedicated courtyard shrines or outdoor Tulsi-Bel platforms where water drainage can be channelled cleanly into a planter." }] },
      { _key: "h2", _type: "block", style: "h2", children: [{ _key: "h2s", _type: "span", text: "Choosing between Narmadeshwar, Sphatik, and Granite" }] },
      { _key: "p3", _type: "block", style: "normal", children: [{ _key: "p3s", _type: "span", text: "Narmadeshwar Banalinga stones are naturally rounded river pebbles from the Narmada basin. They require almost no special upkeep beyond clean water and occasional wipedown, making them ideal for everyday abhishek." }] },
      { _key: "p4", _type: "block", style: "normal", children: [{ _key: "p4s", _type: "span", text: "Sphatik (natural quartz crystal) reflects morning diya light vividly, though it should be placed on a soft brass or copper yoni base and protected from sudden temperature shocks. Dense black granite or white Makrana stone Shivlings hold crisp carved lines and suit families seeking a permanent anchor piece." }] },
      { _key: "h3", _type: "block", style: "h2", children: [{ _key: "h3s", _type: "span", text: "Placement and orientation of the Jaladhari" }] },
      { _key: "p5", _type: "block", style: "normal", children: [{ _key: "p5s", _type: "span", text: "When placing the Shivling inside your home mandir, the spout of the jaladhari (yoni base) traditionally points north, while the worshipper sits facing east or north. Keep a small brass Nandi companion facing the Shivling at a comfortable spacing so aarti lamps can pass freely." }] },
    ],
  },
  {
    _id: "blog-brass-vs-marble",
    _type: "blogPost",
    slug: { _type: "slug", current: "brass-vs-marble-idols-care-guide" },
    title: "Brass vs. marble idols: care guide",
    titleHi: "पीतल और संगमरमर की मूर्तियों की देखभाल कैसे करें",
    excerpt:
      "Practical routines to preserve natural Makrana marble sheen and keep pure brass pooja lamps glowing without harsh abrasives.",
    publishedAt: "2026-09-29",
    readMinutes: 4,
    category: "Craft & Care",
    coverImage: {
      _type: "image",
      src: "/products/pure-brass-akhand-jyot-diya/1.jpg",
      alt: "Pure brass Akhand Jyot Diya resting on pale limestone",
      width: 960,
      height: 960,
    },
    body: [
      { _key: "bh1", _type: "block", style: "h2", children: [{ _key: "bh1s", _type: "span", text: "Caring for natural Makrana white marble" }] },
      { _key: "bp1", _type: "block", style: "normal", children: [{ _key: "bp1s", _type: "span", text: "Makrana marble is a dense natural calcium carbonate stone, which means acidic substances—including lemon juice, vinegar, and strong bathroom cleaners—etch its honed surface over time. Always dust idols first with a dry muslin cloth before bringing water near them." }] },
      { _key: "bp2", _type: "block", style: "normal", children: [{ _key: "bp2s", _type: "span", text: "For monthly cleaning, dampen a soft sponge in lukewarm water with one drop of mild pH-neutral liquid soap, wipe gently, and pat dry immediately. Avoid scrubbing over hand-painted gold leaf or mineral tilak accents." }] },
      { _key: "bh2", _type: "block", style: "h2", children: [{ _key: "bh2s", _type: "span", text: "Maintaining pure brass diyas and murtis" }] },
      { _key: "bp3", _type: "block", style: "normal", children: [{ _key: "bp3s", _type: "span", text: "Pure unlacquered brass develops a quiet, warm patina as it reacts with air and lamp oils. Many households value this aged depth, while others prefer bright golden polish before festivals like Diwali and Navratri." }] },
      { _key: "bp4", _type: "block", style: "normal", children: [{ _key: "bp4s", _type: "span", text: "To brighten brass safely, use a mild brass-cleaning powder such as Pitambari or traditional tamarind pulp mixed with fine besan, rinse promptly with clean water, and buff dry with a lint-free towel so water spots do not set." }] },
      { _key: "bh3", _type: "block", style: "h2", children: [{ _key: "bh3s", _type: "span", text: "Handling oil soot on Akhand Jyot glass covers" }] },
      { _key: "bp5", _type: "block", style: "normal", children: [{ _key: "bp5s", _type: "span", text: "Always wait until the borosilicate glass dome cools to room temperature before washing. Warm soapy water lifts ghee residue effortlessly without thermal shock, keeping the flame clear through nine-night vigils." }] },
    ],
  },
];
