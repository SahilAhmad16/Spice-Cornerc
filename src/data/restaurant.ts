// Central source of truth for all Spice Corner business content.

export const business = {
  name: "Spice Corner",
  nameHindi: "स्पाइस कॉर्नर",
  tagline: "Authentic Taste. Memorable Moments.",
  category: "Restaurant",
  rating: 4.3,
  reviewCount: 175,
  priceRange: "₹200 – ₹1,200",
  phone: "+91 63930 77465",
  phoneDisplay: "+91 63930 77465",
  address: {
    line1: "Umaima Market, Pani Gaon",
    line2: "Lucknow, Uttar Pradesh – 226016",
    full: "Umaima Market, Pani Gaon, Lucknow, Uttar Pradesh – 226016",
  },
  hours: "Open Daily · Till 12:00 AM",
  instagram: "https://instagram.com/spicecorner",
  instagramHandle: "@spicecorner",
  mapsQuery: "Umaima Market, Pani Gaon, Lucknow, Uttar Pradesh 226016",
  services: ["Dine-In", "Drive Through", "No Contact Delivery"],
};

export const reviews = [
  {
    name: "Aditi Sharma",
    text: "The staff was extremely polite and generous. Every dish felt like it was made with real care — easily one of the warmest dining experiences we've had in Lucknow.",
    rating: 5,
  },
  {
    name: "Rohit Verma",
    text: "Good place for taking food. The biryani and kebabs are consistently excellent, and the aroma alone tells you it's the real deal.",
    rating: 5,
  },
  {
    name: "Kavita Singh",
    text: "A small eatery option that punches well above its size. Cosy corner, quick service, and flavours that remind you of home-style Awadhi cooking.",
    rating: 4,
  },
  {
    name: "Imran Khan",
    text: "The nihari and paya are outstanding — rich, slow-cooked, and full of depth. Spice Corner has quickly become our family's go-to spot.",
    rating: 5,
  },
];

export type MenuItem = {
  name: string;
  description: string;
  image?: string;
  tag?: string;
};

export const menu = {
  food: {
    veg: [
      { name: "Paneer Tikka", description: "Chunks of cottage cheese marinated in aromatic spices, chargrilled to a smoky finish.", image: "/images/dish-kebab.jpg" },
      { name: "Paneer Butter Masala", description: "Soft paneer simmered in a velvety tomato and butter gravy, finished with cream.", image: "/images/dish-tikka.jpg" },
      { name: "Dal Makhani", description: "Slow-cooked black lentils, simmered overnight with butter and a whisper of cream.", },
      { name: "Veg Biryani", description: "Fragrant basmati rice layered with garden vegetables and warming Awadhi spices.", image: "/images/dish-biryani.jpg" },
      { name: "Shahi Paneer", description: "Paneer in a rich, royal cashew-based gravy — mildly sweet, deeply spiced.", },
      { name: "Mix Veg", description: "A medley of seasonal vegetables tossed in a lightly spiced home-style masala.", },
      { name: "Aloo Gobi", description: "Classic potato and cauliflower sauté with turmeric, cumin and fresh coriander.", },
      { name: "Kadhai Paneer", description: "Paneer and bell peppers tossed in a bold kadhai masala with crushed spices.", },
    ] as MenuItem[],
    nonVeg: [
      { name: "Chicken Tikka", description: "Char-grilled chicken marinated overnight in yogurt and Kashmiri chilli, served sizzling.", image: "/images/dish-tikka.jpg", tag: "Signature" },
      { name: "Mutton Biryani", description: "Long-grain basmati dum-cooked with tender mutton, saffron and hand-ground spices.", image: "/images/dish-biryani.jpg", tag: "Chef Special" },
      { name: "Chicken Seekh Kebab", description: "Minced chicken skewers layered with herbs and grilled over an open flame.", image: "/images/dish-kebab.jpg" },
      { name: "Mutton Seekh Kebab", description: "Hand-pounded mutton mince, spiced and skewered, smoked to perfection in the tandoor.", image: "/images/dish-kebab.jpg" },
      { name: "Mutton Nihari", description: "A Lucknowi classic — mutton slow-braised overnight into a deep, richly spiced curry.", image: "/images/dish-nihari.jpg", tag: "Signature" },
      { name: "Mutton Paya", description: "Trotters simmered for hours into a warming, gelatinous, deeply aromatic broth.", image: "/images/dish-nihari.jpg" },
      { name: "Chicken Curry", description: "Home-style chicken curry simmered with onions, tomatoes and a blend of whole spices.", },
      { name: "Butter Chicken", description: "Tandoor-roasted chicken finished in a silky tomato-butter gravy.", },
      { name: "Chicken Biryani", description: "Aromatic dum biryani with marinated chicken, saffron and caramelised onions.", image: "/images/dish-biryani.jpg" },
      { name: "Shami Kebab", description: "Delicately spiced minced meat patties, pan-seared to a crisp golden crust.", image: "/images/gallery-bread.jpg" },
      { name: "Boti Kebab", description: "Boneless meat chunks marinated in traditional spices and roasted over coals.", },
      { name: "Chicken Curry (Boneless)", description: "A comforting boneless chicken curry, rich with home-ground masala.", },
    ] as MenuItem[],
  },
  breads: [
    { name: "Tandoori Roti", description: "Whole wheat bread baked fresh to order in the clay tandoor.", image: "/images/gallery-tandoor.jpg" },
    { name: "Roomali Roti", description: "Paper-thin handkerchief bread, soft and lightly charred.", image: "/images/gallery-bread.jpg" },
    { name: "Lachha Paratha", description: "Layered, flaky whole wheat paratha, pan-toasted till golden.", image: "/images/gallery-bread.jpg" },
    { name: "Sheermal", description: "A lightly sweetened saffron-milk bread, an Awadhi classic pairing for kebabs.", image: "/images/gallery-bread.jpg" },
  ] as MenuItem[],
  beverages: [
    { name: "Masala Chai", description: "Classic spiced tea, brewed strong with cardamom and ginger." },
    { name: "Sweet Lassi", description: "Thick, chilled yogurt drink, lightly sweetened." },
    { name: "Salted Lassi", description: "Refreshing churned yogurt drink with a hint of roasted cumin." },
    { name: "Fresh Lime Soda", description: "Sparkling soda with fresh lime — sweet, salted or mixed." },
    { name: "Cold Coffee", description: "Chilled, frothy coffee blended smooth and served ice-cold." },
    { name: "Soft Drinks", description: "A selection of chilled aerated beverages." },
    { name: "Mineral Water", description: "Packaged drinking water, chilled and ready to serve." },
  ] as MenuItem[],
};

export const galleryImages = [
  { src: "/images/hero.jpg", alt: "Signature sizzling tandoori platter at Spice Corner", tall: true },
  { src: "/images/interior.jpg", alt: "Warm dining interior at Spice Corner" },
  { src: "/images/dish-biryani.jpg", alt: "Mutton biryani served with raita" },
  { src: "/images/gallery-tandoor.jpg", alt: "Chef preparing naan in the tandoor", tall: true },
  { src: "/images/dish-kebab.jpg", alt: "Seekh kebab skewers with mint chutney" },
  { src: "/images/exterior.jpg", alt: "Spice Corner storefront at dusk" },
  { src: "/images/gallery-bread.jpg", alt: "Basket of fresh Indian breads" },
  { src: "/images/dish-nihari.jpg", alt: "Mutton nihari in a clay pot" },
];

export const faqs = [
  {
    q: "Is parking available at Spice Corner?",
    a: "Yes, convenient parking is available near Umaima Market for both two-wheelers and cars, just steps from our entrance.",
  },
  {
    q: "Is Spice Corner family friendly?",
    a: "Absolutely. We welcome families and groups of all sizes with a warm, comfortable dining atmosphere suited to every occasion.",
  },
  {
    q: "What dining options do you offer?",
    a: "We offer relaxed Dine-In seating, a convenient Drive Through, and No Contact Delivery for guests who prefer to eat at home.",
  },
  {
    q: "Do you offer home delivery?",
    a: "Yes, we offer safe, no-contact delivery. Simply call us directly to place your order for delivery to your doorstep.",
  },
  {
    q: "What are your opening hours?",
    a: "We're open daily, every single day of the week, until 12:00 AM — perfect for lunch, dinner, or a late-night craving.",
  },
];
