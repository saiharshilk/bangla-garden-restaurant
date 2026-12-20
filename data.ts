export const info = {
  name: "Bangla Garden Restaurant",
  address: "1864 Westchester Ave, Bronx, NY 10472",
  phone: "(347) 281-9966",
  tel: "tel:+13472819966",
  map: "https://www.google.com/maps/dir/?api=1&destination=1864+Westchester+Ave+Bronx+NY+10472",
  reviews:
    "https://www.google.com/maps/search/?api=1&query=Bangla+Garden+Restaurant+1864+Westchester+Ave+Bronx+NY",
  score: "3.9",
  count: 295,
  price: "$10–20",
  hours: "Call for today's hours.|আজকের সময় জানতে ফোন করুন",
};
export const dishes = [
  "Beef Tehari|গরুর তেহারি",
  "Chicken Biryani|চিকেন বিরিয়ানি",
  "Chicken Sheekh Kebab|চিকেন শিক কাবাব",
];
export const descriptions = [
  "Beef cooked with fragrant rice and warm spices. · 24 oz|সুগন্ধি চাল ও মসলায় রান্না করা গরুর মাংস। · ২৪ আউন্স",
  "Fragrant rice layered with seasoned chicken. · 24 oz|সুগন্ধি ভাতের স্তরে মসলাদার মুরগি। · ২৪ আউন্স",
  "Minced chicken grilled on a skewer.|শিকে সেঁকা মুরগির কিমা।",
];
export const garden = [
  "Cardamom|এলাচ",
  "Cinnamon|দারুচিনি",
  "Coriander|ধনেপাতা",
  "Green chili|কাঁচা মরিচ",
  "Bay leaf|তেজপাতা",
  "Ginger|আদা",
  "Garlic|রসুন",
  "Black pepper|গোলমরিচ",
];
export const flavor = [
  "Floral pods perfume rice as it steams.|ভাপের সঙ্গে ভাতে এলাচের সুবাস ছড়ায়।",
  "Sweet bark adds warmth to meat curries.|মাংসের ঝোলে মিষ্টি সুবাস আনে।",
  "Fresh leaves brighten a finished dal.|ডালে সতেজ সুবাস আনে।",
  "Whole chilies scent rice. Splitting them adds heat.|আস্ত মরিচে ঘ্রাণ, ফালি করলে ঝাল বাড়ে।",
  "A woody aroma unfolds in hot oil.|গরম তেলে কাঠের মতো সুবাস ছড়ায়।",
  "Ginger paste gives marinades a sharp warmth.|আদাবাটা মাংসে ঝাঁজ আনে।",
  "Frying mellows its bite in curry bases.|কষালে রসুনের ঝাঁজ মোলায়েম হয়।",
  "Crushed pepper gives kebabs a dry heat.|গুঁড়ো গোলমরিচে কাবাবে ঝাঁজ আসে।",
];
export const kitchen = [
  "Handi|হাঁড়ি",
  "Brass spoon|পিতলের চামচ",
  "Grinding stone|শিলপাটা",
  "Spice tin|মসলার কৌটা",
  "Rice|ভাত",
  "Paratha|পরোটা",
  "Rolling pin|বেলন",
  "Coriander|ধনেপাতা",
];
export const notes = [
  "A tight lid holds steam in the rice.|ঢাকনা ভাতের ভাপ ধরে রাখে।",
  "Serve from the bottom to mix the layers.|নিচ থেকে তুলে স্তরগুলো মিশিয়ে নিন।",
  "A shil pata grinds fresh spice pastes.|শিলপাটায় মসলা বাটা হয়।",
  "Turmeric gives curries a golden hue.|হলুদ তরকারিতে সোনালি রং আনে।",
  "Steam separates the fragrant grains.|ভাপে ভাত ঝরঝরে হয়।",
  "Folding dough with oil creates flaky layers.|তেল দিয়ে ভাঁজ করলে পরোটায় স্তর হয়।",
  "Roll the dough evenly before cooking.|সেঁকার আগে সমান করে বেলে নিন।",
  flavor[2],
];
export const cats = [
  "Visiting|ভ্রমণ",
  "Menu and food|খাবার",
  "Pickup and delivery|পিকআপ ও ডেলিভারি",
  "Dietary information|খাদ্যতথ্য",
  "Group orders|দলীয় অর্ডার",
  "Contact|যোগাযোগ",
];
export const faq: [number, string, string][] = [
  [0, "Where is Bangla Garden Restaurant located?|ঠিকানা কী?", info.address],
  [5, "How can I contact the restaurant?|কীভাবে যোগাযোগ করব?", info.phone],
  [0, "What are your opening hours?|কখন খোলা থাকে?", info.hours],
  [
    2,
    "Do you offer takeout?|খাবার নিয়ে যেতে পারি?",
    "Yes, call to place a takeout order.|হ্যাঁ, অর্ডার দিতে ফোন করুন।",
  ],
  [
    2,
    "Do you offer delivery?|ডেলিভারি আছে?",
    "Delivery is listed. Call for options, fees and coverage.|ডেলিভারির এলাকা ও খরচ জানতে ফোন করুন।",
  ],
  [
    1,
    "What is the typical price per person?|জনপ্রতি খরচ কত?",
    info.price +
      " per person, according to customers.|ক্রেতাদের মতে জনপ্রতি " +
      info.price,
  ],
  [
    1,
    "What are your popular dishes?|জনপ্রিয় খাবার কী?",
    dishes.map((d) => d.split("|")[0]).join(", ") +
      "|" +
      dishes.map((d) => d.split("|")[1]).join(", "),
  ],
  [
    1,
    "Do you serve breakfast?|সকালের নাশতা আছে?",
    "Guests mention paratha. Call to confirm breakfast availability.|ক্রেতারা পরোটার কথা বলেছেন। নাশতার জন্য ফোন করুন।",
  ],
  [
    1,
    "How do tehari and biryani differ?|তেহারি ও বিরিয়ানির পার্থক্য কী?",
    "Both use spiced rice. Bengali tehari often uses beef, while biryani varies by region.|দুটিতেই মসলাদার ভাত থাকে। তেহারিতে প্রায়ই গরুর মাংস থাকে। বিরিয়ানির ধরন অঞ্চলভেদে বদলায়।",
  ],
  [
    3,
    "Is the restaurant halal?|খাবার হালাল কি?",
    "Call to confirm sourcing, preparation and certification.|উৎস, প্রস্তুতি ও সনদ সম্পর্কে ফোন করে জানুন।",
  ],
  [
    3,
    "Are there vegetarian options?|নিরামিষ আছে?",
    "Call about today’s vegetables and cooking methods.|আজকের সবজি ও রান্নার পদ্ধতি জানতে ফোন করুন।",
  ],
  [
    3,
    "Can you accommodate food allergies?|অ্যালার্জি থাকলে কী করব?",
    "Discuss ingredients and possible cross-contact with staff before ordering.|অর্ডারের আগে উপকরণ ও অ্যালার্জেনের সংস্পর্শ নিয়ে কর্মীদের সঙ্গে কথা বলুন।",
  ],
  [
    4,
    "Can I place a large group order?|বড় অর্ডার দিতে পারি?",
    "Call to discuss quantities, availability, cost and timing.|পরিমাণ, প্রাপ্যতা, দাম ও সময় জানতে ফোন করুন।",
  ],
  [
    0,
    "Do you accept reservations?|টেবিল বুক করা যায়?",
    "Call to check seating and reservations.|আসন ও বুকিং জানতে ফোন করুন।",
  ],
  [
    5,
    "What payment methods are accepted?|কীভাবে মূল্য দেব?",
    "Call to confirm payment options.|মূল্য পরিশোধের পদ্ধতি জানতে ফোন করুন।",
  ],
  [0, "How can I get directions?|কীভাবে যাব?", "Google Maps"],
];
