export type Language = "en" | "hi";

export interface UIStrings {
  brandName: string;
  tagline: string;
  nav: {
    shopAll: string;
    categories: string;
    shilalekh: string;
    blog: string;
    about: string;
    contact: string;
    trackOrder: string;
    wishlist: string;
    cart: string;
    searchPlaceholder: string;
    whatsapp: string;
  };
  hero: {
    heading: string;
    subheading: string;
    primaryCta: string;
    secondaryCta: string;
    lightDiya: string;
    extinguishDiya: string;
    diyaHint: string;
  };
  home: {
    categoriesHeading: string;
    categoriesSubheading: string;
    featuredHeading: string;
    featuredSubheading: string;
    deityHeading: string;
    deitySubheading: string;
    trustHeading: string;
    storyHeading: string;
    testimonialsHeading: string;
    newsletterHeading: string;
    newsletterSubheading: string;
  };
  emptyCategory: {
    title: string;
    message: string;
    browseMarble: string;
    askWhatsapp: string;
  };
  cart: {
    title: string;
    empty: string;
    subtotal: string;
    discount: string;
    shipping: string;
    total: string;
    checkout: string;
    continueShopping: string;
    freeShippingUnlocked: string;
    freeShippingAway: string;
  };
}

export const UI_COPY: Record<Language, UIStrings> = {
  en: {
    brandName: "Kritika Arts",
    tagline: "Sacred stone, brass, and shilalekh craft from Korba",
    nav: {
      shopAll: "All Offerings",
      categories: "Categories",
      shilalekh: "Granite Name Plates",
      blog: "Journal",
      about: "Our Craft",
      contact: "Contact",
      trackOrder: "Track Order",
      wishlist: "Wishlist",
      cart: "Cart",
      searchPlaceholder: "Search idols, brass diyas, malas, shilalekh...",
      whatsapp: "WhatsApp",
    },
    hero: {
      heading: "Crafted for the quiet sanctum of your home.",
      subheading:
        "Makrana marble murtis, heavy-gauge brass lamps, natural malas, and custom-engraved granite shilalekh—shaped by artisans and shipped from Korba, Chhattisgarh.",
      primaryCta: "Explore sacred craft",
      secondaryCta: "Design a granite name plate",
      lightDiya: "Light the diya",
      extinguishDiya: "Rest the lamp",
      diyaHint: "Warm the sanctum stone",
    },
    home: {
      categoriesHeading: "Browse the sanctum",
      categoriesSubheading:
        "Fifteen traditional departments spanning stone murtis, daily pooja brassware, yantras, and carved entrance plaques.",
      featuredHeading: "Selected pieces from our workshop",
      featuredSubheading:
        "Each piece is inspected in Korba for stone grain, brass weight, and clean engraving before packing.",
      deityHeading: "Shop by deity",
      deitySubheading: "Direct paths to murtis, shringar, and pooja essentials by Ishta Devta.",
      trustHeading: "Quiet standards, documented care",
      storyHeading: "Rooted in Korba, Chhattisgarh",
      testimonialsHeading: "From homes across India",
      newsletterHeading: "Seasonal notes from Kritika Arts",
      newsletterSubheading:
        "Receive calm reminders ahead of Diwali, Navratri, and new stone carvings—never daily spam.",
    },
    emptyCategory: {
      title: "Catalogued in our Korba showroom",
      message:
        "No products here yet. Browse Marble Idols or ask us on WhatsApp for current workshop pieces and custom dimensions.",
      browseMarble: "Browse Marble Idols",
      askWhatsapp: "Ask us on WhatsApp",
    },
    cart: {
      title: "Your Sanctum Basket",
      empty: "Your basket is quietly empty.",
      subtotal: "Subtotal",
      discount: "Coupon discount",
      shipping: "Delivery",
      total: "Total",
      checkout: "Proceed to checkout",
      continueShopping: "Browse offerings",
      freeShippingUnlocked: "Free PAN-India delivery unlocked",
      freeShippingAway: "Add more for free delivery across India",
    },
  },
  hi: {
    brandName: "कृतिका आर्ट्स",
    tagline: "कोरबा से संगमरमर, पीतल और शिलालेख शिल्प",
    nav: {
      shopAll: "सभी संग्रह",
      categories: "श्रेणियाँ",
      shilalekh: "ग्रेनाइट नेम प्लेट",
      blog: "लेख",
      about: "हमारा शिल्प",
      contact: "संपर्क",
      trackOrder: "ऑर्डर ट्रैक करें",
      wishlist: "पसंदीदा",
      cart: "कार्ट",
      searchPlaceholder: "मूर्तियाँ, पीतल दीपक, माला, शिलालेख खोजें...",
      whatsapp: "व्हाट्सएप",
    },
    hero: {
      heading: "आपके गृह मंदिर की शांत गरिमा के लिए निर्मित।",
      subheading:
        "मकराना संगमरमर की मूर्तियाँ, शुद्ध पीतल के दीपक, प्राकृतिक जप मालाएँ एवं कस्टम ग्रेनाइट शिलालेख—कोरबा, छत्तीसगढ़ से सुरक्षित देशव्यापी डिलीवरी।",
      primaryCta: "संग्रह देखें",
      secondaryCta: "नेम प्लेट डिज़ाइन करें",
      lightDiya: "दीपक प्रज्वलित करें",
      extinguishDiya: "दीपक शांत करें",
      diyaHint: "गृह मंदिर में आलोक जगाएँ",
    },
    home: {
      categoriesHeading: "पूजन व शिल्प श्रेणियाँ",
      categoriesSubheading:
        "मूर्तियों, दैनिक पूजा पात्रों, यंत्रों एवं शिलालेख सहित पंद्रह पारंपरिक विभाग।",
      featuredHeading: "कार्यशाला से चयनित कृतियाँ",
      featuredSubheading:
        "पैकिंग से पहले प्रत्येक वस्तु की पत्थर की गुणवत्ता, पीतल के भार और नक्काशी की जाँच की जाती है।",
      deityHeading: "आराध्य देव के अनुसार चुनें",
      deitySubheading: "अपने इष्ट देव की मूर्तियों, श्रृंगार और पूजन सामग्री तक सीधा मार्ग।",
      trustHeading: "प्रमाणित गुणवत्ता और सुरक्षित पैकेजिंग",
      storyHeading: "कोरबा, छत्तीसगढ़ की शिल्प परंपरा",
      testimonialsHeading: "देशभर के परिवारों के अनुभव",
      newsletterHeading: "कृतिका आर्ट्स समाचार पत्र",
      newsletterSubheading:
        "दीपावली, नवरात्रि और नई मूर्तियों की जानकारी समय पर प्राप्त करें।",
    },
    emptyCategory: {
      title: "शीघ्र ऑनलाइन उपलब्ध",
      message:
        "इस श्रेणी में अभी उत्पाद सूचीबद्ध नहीं हैं। आप संगमरमर मूर्तियाँ देख सकते हैं या व्हाट्सएप पर सीधे पूछ सकते हैं।",
      browseMarble: "संगमरमर मूर्तियाँ देखें",
      askWhatsapp: "व्हाट्सएप पर पूछें",
    },
    cart: {
      title: "आपका पूजा संग्रह",
      empty: "आपका कार्ट अभी खाली है।",
      subtotal: "उप-योग",
      discount: "कूपन छूट",
      shipping: "डिलीवरी शुल्क",
      total: "कुल देय राशि",
      checkout: "चेकआउट पर जाएँ",
      continueShopping: "खरीदारी जारी रखें",
      freeShippingUnlocked: "निःशुल्क पैन-इंडिया डिलीवरी लागू है",
      freeShippingAway: "निःशुल्क डिलीवरी के लिए और जोड़ें",
    },
  },
};
