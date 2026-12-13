import type { FestivalDocument } from "@/lib/types";

export const ACTIVE_FESTIVALS: FestivalDocument[] = [
  {
    _id: "fest-diwali-puja",
    _type: "festival",
    slug: { _type: "slug", current: "diwali-puja" },
    category: { _type: "reference", _ref: "cat-diwali-puja" },
    categoryPath: ["festival-collections", "diwali-puja"],
    title: "Diwali & Dhanteras Sanctum Preparations",
    titleHi: "दीपावली एवं धनतेरस पूजन तैयारी",
    seasonNote: "Festival Collection",
    seasonNoteHi: "पर्व विशेष संग्रह",
    description:
      "Hand-carved Makrana Ganesh idols, pure brass Akhand Jyot lamps, and engraved granite name plates for welcoming auspicious beginnings.",
    descriptionHi:
      "शुभ दीपावली के लिए मकराना संगमरमर गणेश प्रतिमा, शुद्ध पीतल अखंड ज्योत एवं ग्रेनाइट शिलालेख।",
    ctaLabel: "Explore Diwali collection",
    ctaLabelHi: "दीपावली संग्रह देखें",
    featuredProduct: { _type: "reference", _ref: "ka-ganesh-002" },
    featuredProductSlug: "makrana-marble-ganesh-idol-6-inch",
  },
  {
    _id: "fest-navratri-puja",
    _type: "festival",
    slug: { _type: "slug", current: "navratri-puja" },
    category: { _type: "reference", _ref: "cat-navratri-puja" },
    categoryPath: ["festival-collections", "navratri-puja"],
    title: "Navratri Akhand Jyot & Devi Seva",
    titleHi: "नवरात्रि अखंड ज्योत एवं देवी पूजा",
    seasonNote: "Nine Nights of Light",
    seasonNoteHi: "नवरात्रि विशेष",
    description:
      "Draft-shielded pure brass Akhand Jyot diyas with screw wick levers crafted for steady nine-day home vigils.",
    descriptionHi:
      "नौ दिनों की अखंड ज्योति के लिए स्क्रू बाती लीवर व ग्लास कवर युक्त शुद्ध पीतल दीपक।",
    ctaLabel: "Explore Navratri collection",
    ctaLabelHi: "नवरात्रि संग्रह देखें",
    featuredProduct: { _type: "reference", _ref: "ka-diya-001" },
    featuredProductSlug: "pure-brass-akhand-jyot-diya",
  },
];
