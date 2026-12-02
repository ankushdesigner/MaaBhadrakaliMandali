import { Musician, ServiceItem, Amenity, GalleryMedia, UpcomingEvent, PackageTier, Testimonial } from '../types';

export const MANDALI_LOGO_URL = "/assets/aistudio/image_ce2ae0c6.png";

export const HERO_SLIDES_IMAGES = [
  {
    src: "/src/assets/images/hero_slide_swarna_darbar_1792575392932.jpg",
    alt: "Grand 45ft Swarna Mandir Darbar illuminated stage for Jagran",
    category: "swarna_darbar"
  },
  {
    src: "/src/assets/images/hero_slide_live_chowki_1792575393839.jpg",
    alt: "Live high energy Mata Ki Chowki devotional singing performance",
    category: "live_chowki"
  },
  {
    src: "/src/assets/images/hero_slide_jhanki_spectacle_1792575393074.jpg",
    alt: "Divine theatrical live Jhanki with flower shower and stage fog",
    category: "jhanki_spectacle"
  }
];

export const MANDALI_INFO = {
  name: "Shree Maa Bhadrakali Devotional Jagran Mandali",
  shortName: "Maa Bhadrakali Mandali",
  hindiName: "माँ भद्रकाली मंडली",
  tagline: "Bringing Divine Melodies & Blessings to Your Holy Night",
  hindiTagline: "आपकी पावन रात्रि में दिव्य भक्ति रस एवं माँ का असीम आशीर्वाद",
  logoUrl: MANDALI_LOGO_URL,
  foundedYear: 2008,
  yearsOfBhakti: "18+ Years",
  nightsCompleted: "2,450+",
  activeArtists: "18 Members",
  googleRating: "4.9",
  reviewsCount: "540+",
  phonePrimary: "+91 84118 62244",
  phoneSecondary: "+91 88002 61530",
  phoneTertiary: "+91 93100 83998",
  whatsappNumber: "+918411862244",
  contacts: [
    {
      name: "Ankush Sharma",
      phone: "8411862244",
      rawPhone: "+918411862244",
      displayPhone: "+91 84118 62244",
      role: "Chief Coordinator & Booking Sewa"
    },
    {
      name: "Radheyshyam Chauhan Ji",
      phone: "8800261530",
      rawPhone: "+918800261530",
      displayPhone: "+91 88002 61530",
      role: "Mandali Vyavasthapak & Artist Sewa"
    },
    {
      name: "Sunil Dhiman",
      phone: "9310083998",
      rawPhone: "+919310083998",
      displayPhone: "+91 93100 83998",
      role: "Sound & Stage Operations"
    }
  ],
  email: "maabhadrakalimandali@gmail.com",
  address: "Faridabad and Delhi",
  headOffice: "Faridabad and Delhi",
  branchOffice: "Faridabad and Delhi (Delhi NCR & Surrounding Regions)",
  youtubeUrl: "https://www.youtube.com/@maabhadrakalimandali",
  youtubeHandle: "@maabhadrakalimandali",
  youtubeTitle: "Maa Bhadrakali Mandali",
  instagramUrl: "https://www.instagram.com/maabhadrakalimandali",
  facebookUrl: "https://www.facebook.com/maabhadrakalimandali",
};

export const MUSICIANS: Musician[] = [
  {
    id: "vyas-rajesh",
    name: "Pt. Rajesh Sharma 'Vyas Ji'",
    role: "Lead Bhajan Vyas & Main Vocalist",
    experience: "22 Years of Bhakti Sewa",
    instruments: ["Harmonium", "Lead Vocals", "Tanpura"],
    bio: "Blessed by Maa Vaishno Devi, Pt. Rajesh Sharma's soul-stirring bhents, high-octane jaikaras, and authentic Tara Rani Katha have mesmerized lakhs of devotees across North India.",
    specialty: "High-octane Bhents, Tara Rani Ki Amar Katha & Morning Mangal Aarti",
    badge: "Sangeet Visharad"
  },
  {
    id: "vocal-sunita",
    name: "Smt. Sunita Rani",
    role: "Co-Lead Devotional Vocalist",
    experience: "16 Years Experience",
    instruments: ["Lead & Chorus Vocals", "Manjira"],
    bio: "Renowned for emotional classical thumri bhajans and Mata Rani's stutis, her melodious prayers evoke divine tears of devotion in Mata Ki Chowki.",
    specialty: "Mata Rani Stuti, Chhoti Chhoti Kanya Bhajans, Chhappan Bhog Arpan",
    badge: "All India Radio Graded"
  },
  {
    id: "dholak-vikram",
    name: "Ustad Vikram Gill",
    role: "Master Dholak & Dhamaal Percussionist",
    experience: "19 Years Experience",
    instruments: ["Punjab Dholak", "Khol", "Duff"],
    bio: "Known for thunderous beats during Jaikaras and delicate thekas during meditative aartis. Has performed at Vaishno Devi Bhawan and Jwala Ji.",
    specialty: "Traditional Punjabi Bhent Theka & Bhakti Dhamaal",
    badge: "Rhythm Maestro"
  },
  {
    id: "pad-rahul",
    name: "Rahul Verma",
    role: "Octapad & Acoustic Percussion Specialist",
    experience: "12 Years Experience",
    instruments: ["Roland SPD-SX PRO", "Chimta", "Ghungroo"],
    bio: "Brings modern concert acoustic depth and crisp temple bell chimes that fill the venue with an electric spiritual atmosphere.",
    specialty: "Temple Bell Resonances, Conch Shell Reverb & Shiv Tandav Beats"
  },
  {
    id: "harmonium-sonu",
    name: "Master Sonu Sundaram",
    role: "Harmonium & Classical Keyboardist",
    experience: "15 Years Experience",
    instruments: ["Kolkata Scale Changer Harmonium", "Korg Kronos"],
    bio: "Trained in classical Hindustani ragas (Durga, Bhairavi, Yaman), weaves intricate divine raags seamlessly behind every bhajan line.",
    specialty: "Raag-based Classical Alaap & Devotional Swar Sangam"
  },
  {
    id: "pujari-arvind",
    name: "Pt. Arvind Shastri",
    role: "Chief Purohit & Vidhi Coordinator",
    experience: "20 Years of Vedic Pujan",
    instruments: ["Shankh", "Vedic Mantrochhar", "Akhand Jyot Vidhi"],
    bio: "Conducts the holy Jyot Prachand, Navgraha Pujan, Tara Rani Katha, and Kanya Pujan strictly adhering to Sanatan Maryada.",
    specialty: "Authentic Akhand Jyot Sthapana & Shastrokta Vidhi Vidhan"
  }
];

export const SERVICES: ServiceItem[] = [
  {
    id: "mata-ka-jagran",
    title: "Mata Ka Jagran",
    tagline: "All-Night Sacred Devotional Vigil",
    duration: "Full Night (9:00 PM – 5:30 AM)",
    timing: "Overnight Maha Jagran",
    description: "An authentic all-night vigil dedicated to Adi Shakti Maa Durga. Featuring unbroken Akhand Jyot, traditional Bhents, dramatic musical rounds, sacred Tara Rani Ki Katha at 3:00 AM, and morning Bhog & Aarti.",
    rituals: [
      "Ganesh Vandana & Navgraha Stuti",
      "Pavitra Akhand Jyot Prachand",
      "Traditional Bhents & Devotional Rounds",
      "Shree Tara Rani Ki Amar Katha",
      "56 Bhog & Kanya Pujan Vandana",
      "Brahma Muhurta Maha Aarti & Ardas"
    ],
    idealFor: "Annual family vows, temple navratri mahotsavs, ancestral blessings, and community celebrations.",
    iconName: "Flame",
    popular: true
  },
  {
    id: "mata-ki-chowki",
    title: "Mata Ki Chowki",
    tagline: "High-Energy 4-Hour Devotional Gathering",
    duration: "3 to 4.5 Hours (6:30 PM – 10:30 PM)",
    timing: "Evening Devotional Mahotsav",
    description: "A compact, highly energetic and soul-stirring gathering perfect for modern evening events. Packed with joyous bhajans, flower showers (Phoolon Ki Holi), Bhog Arpan, and group ardas.",
    rituals: [
      "Shree Ganpati & Durga Sthapana",
      "Jyot Pujan & Chunri Chadhav",
      "Continuous High-Tempo Bhajans",
      "Phoolon Ki Holi & Nritya Arpan",
      "Chhappan Bhog & Aarti Samapan"
    ],
    idealFor: "Weddings, ring ceremonies, housewarming (Griha Pravesh), birthdays, and anniversary blessings.",
    iconName: "Sparkles"
  },
  {
    id: "bhajan-sandhya",
    title: "Bhajan Sandhya & Kirtan",
    tagline: "Soulful Classical Devotional Evening",
    duration: "2.5 to 3.5 Hours",
    timing: "Afternoon or Evening",
    description: "A serene, peaceful musical communion exploring timeless bhajans of Meerabai, Surdas, Kabir, and Ramcharitmanas chaupais. Melodious harmonium, flute notes, and soothing acoustic rhythm.",
    rituals: [
      "Shree Ram Stuti & Hanuman Chalisa",
      "Bhakti Sangeet & Classical Bhajans",
      "Devotional Naam Kirtan (Sankirtan)",
      "Deep Pujan & Pushpanjali Aarti"
    ],
    idealFor: "Satsangs, temple festivals, quiet home gatherings, Sundarkand path accompaniments.",
    iconName: "Music"
  },
  {
    id: "sai-shiv-jagran",
    title: "Sai Sandhya & Shiv Jagran",
    tagline: "Dedicated Thematic Deva Nights",
    duration: "4 to 6 Hours",
    timing: "Evening / Night",
    description: "Specialized musical tributes dedicated to Lord Shiva (Shiv Mahimna, Tandav Stotram with live damru & conch shells) or Sai Baba of Shirdi (Kakad Aarti, Dhoop Aarti, and Sai Bhajans).",
    rituals: [
      "Shiva Abhishek Chants / Sai Paduka Pujan",
      "Tandav Stotram with Live Damru Beats",
      "Soulful Theme Bhajans & Stutis",
      "Prasad Vitaran & Maha Mangal Aarti"
    ],
    idealFor: "Maha Shivratri, Sawan somwars, Guru Purnima, and dedicated family ishta devata gatherings.",
    iconName: "Trident"
  }
];

export const AMENITIES: Amenity[] = [
  {
    id: "grand-darbar",
    title: "Grand Darbar & Floral Stage Setup",
    subtitle: "Majestic Sanctum Sanctorum Decoration",
    description: "25ft to 45ft handcrafted golden carved temple facades, multi-layered marigold and exotic orchid cascades, authentic velvet carpets, and ambient golden backlighting.",
    specs: ["Custom 3D carved temple arches", "Fresh marigold, rose & orchid garlands", "Dedicated Akhand Jyot marble/brass chowki", "Sattvic velvet throne for Mata Rani"],
    icon: "Crown"
  },
  {
    id: "sound-setup",
    title: "Concert-Grade Line-Array Audio",
    subtitle: "Zero-Distortion Crystal Clear Vocals",
    description: "State-of-the-art digital mixing consoles, active line-array speaker towers, wireless Shure vocal microphones, and dedicated monitor feedback for zero distortion.",
    specs: ["JBL / RCF line array speaker columns", "Yamaha / Behringer 32-channel digital mixers", "Cordless Shure Beta 58A microphones", "In-ear monitoring for flawless rhythm"],
    icon: "Volume2"
  },
  {
    id: "live-jhakis",
    title: "Live Visual Jhanki Skits",
    subtitle: "Divine Deities Manifesting on Stage",
    description: "Trained theatrical artists in authentic sacred attire presenting emotionally charged acts: Shiva Parvati Tandav, Radha Krishna Phoolon Ki Holi, Mahakali Avatar, and Flying Hanuman Ji.",
    specs: ["Live flower shower (Phoolon Ki Holi)", "Mystical dry-ice smoke & low fog machine", "Realistic traditional ornamentation & makeup", "Audience interactive blessings"],
    icon: "Drama"
  },
  {
    id: "akhand-jyot",
    title: "Pavitra Akhand Jyot & Samagri",
    subtitle: "Complete Vedic Ritual Coordination",
    description: "We bring certified pure Desi Cow Ghee, unbroken Akhand brass diyas, holy gangajal from Haridwar, Hawan samagri, and red ceremonial chunris.",
    specs: ["Pure A2 Cow Ghee for Akhand Jyot", "Gangajal & holy bhasma", "Pooja thali setups for host families", "Kanya pujan gifts & prasad containers"],
    icon: "Flame"
  }
];

export const UPCOMING_EVENTS: UpcomingEvent[] = [
  {
    id: "evt-0",
    isoDate: "2026-10-24",
    dateStr: "Oct 24, 2026",
    month: "OCT",
    day: "24",
    year: "2026",
    title: "Sharad Purnima Amrit Mahotsav Chowki",
    type: "Mata Ki Chowki",
    venue: "Shree Radha Madhav Mandir, Model Town",
    city: "New Delhi",
    timing: "7:00 PM – 11:30 PM",
    status: "Open to Public",
    directionsQuery: "Model Town New Delhi",
    tithi: "Sharad Purnima"
  },
  {
    id: "evt-1",
    isoDate: "2026-10-31",
    dateStr: "Oct 31, 2026",
    month: "OCT",
    day: "31",
    year: "2026",
    title: "Navratri Maha Jagran Mahotsav",
    type: "Mata Ka Jagran",
    venue: "Shree Sanatan Dharm Mandir, Sector 14",
    city: "New Delhi",
    timing: "9:00 PM – 5:30 AM",
    status: "Open to Public",
    directionsQuery: "Shree Sanatan Dharm Mandir Sector 14 New Delhi",
    tithi: "Navratri Mahotsav"
  },
  {
    id: "evt-2",
    isoDate: "2026-11-04",
    dateStr: "Nov 04, 2026",
    month: "NOV",
    day: "04",
    year: "2026",
    title: "Dev Diwali Mata Ki Chowki",
    type: "Mata Ki Chowki",
    venue: "The Palms Community Center, South City 1",
    city: "Gurugram",
    timing: "7:00 PM – 11:00 PM",
    status: "Open to Public",
    directionsQuery: "The Palms Community Center South City 1 Gurugram",
    tithi: "Dev Deepawali"
  },
  {
    id: "evt-3",
    isoDate: "2026-11-12",
    dateStr: "Nov 12, 2026",
    month: "NOV",
    day: "12",
    year: "2026",
    title: "Kartik Purnima Grand Bhajan Sandhya",
    type: "Bhajan Sandhya & Kirtan",
    venue: "Shree Laxmi Narayan Mandir, Sector 50",
    city: "Noida",
    timing: "6:30 PM – 10:00 PM",
    status: "Open to Public",
    directionsQuery: "Shree Laxmi Narayan Mandir Sector 50 Noida",
    tithi: "Kartik Purnima"
  },
  {
    id: "evt-4",
    isoDate: "2026-11-20",
    dateStr: "Nov 20, 2026",
    month: "NOV",
    day: "20",
    year: "2026",
    title: "Shree Khatu Shyam & Shiv Bhakti Jagran",
    type: "Sai Sandhya & Shiv Jagran",
    venue: "Aggarwal Bhawan, Rohini Sector 9",
    city: "North Delhi",
    timing: "8:00 PM – 2:00 AM",
    status: "Temple Mahotsav",
    directionsQuery: "Aggarwal Bhawan Rohini Sector 9 Delhi",
    tithi: "Dev Uthani Ekadashi"
  },
  {
    id: "evt-4b",
    isoDate: "2026-11-28",
    dateStr: "Nov 28, 2026",
    month: "NOV",
    day: "28",
    year: "2026",
    title: "Vivah Panchami Sangeet & Chowki",
    type: "Mata Ki Chowki",
    venue: "Shree Ram Mandir Vatika, Sector 15",
    city: "Faridabad",
    timing: "6:30 PM – 11:00 PM",
    status: "Open to Public",
    directionsQuery: "Sector 15 Faridabad",
    tithi: "Vivah Panchami"
  },
  {
    id: "evt-5",
    isoDate: "2026-12-05",
    dateStr: "Dec 05, 2026",
    month: "DEC",
    day: "05",
    year: "2026",
    title: "Ganga Kinare Maha Aarti & Jagran",
    type: "Mata Ka Jagran",
    venue: "Har Ki Pauri Ghat Ashram",
    city: "Haridwar",
    timing: "8:30 PM – 5:00 AM",
    status: "Open to Public",
    directionsQuery: "Har Ki Pauri Haridwar",
    tithi: "Ganga Pujan"
  },
  {
    id: "evt-6",
    isoDate: "2026-12-18",
    dateStr: "Dec 18, 2026",
    month: "DEC",
    day: "18",
    year: "2026",
    title: "Gita Jayanti Akhand Kirtan & Aarti",
    type: "Bhajan Sandhya & Kirtan",
    venue: "Brahma Sarovar Tirth Complex",
    city: "Kurukshetra",
    timing: "5:30 PM – 9:30 PM",
    status: "Temple Mahotsav",
    directionsQuery: "Brahma Sarovar Kurukshetra",
    tithi: "Mokshada Ekadashi"
  },
  {
    id: "evt-7",
    isoDate: "2026-12-31",
    dateStr: "Dec 31, 2026",
    month: "DEC",
    day: "31",
    year: "2026",
    title: "Sankalp Maha Jagran (New Year Blessing)",
    type: "Mata Ka Jagran",
    venue: "Kalkaji Devi Community Mandap",
    city: "South Delhi",
    timing: "9:00 PM – 6:00 AM",
    status: "Open to Public",
    directionsQuery: "Kalkaji Temple New Delhi",
    tithi: "Nav Varsh Sandhya"
  },
  {
    id: "evt-8",
    isoDate: "2027-01-14",
    dateStr: "Jan 14, 2027",
    month: "JAN",
    day: "14",
    year: "2027",
    title: "Makar Sankranti Surya & Durga Mahotsav",
    type: "Mata Ka Jagran",
    venue: "Govind Dev Ji Mandir Parisar",
    city: "Jaipur",
    timing: "8:00 PM – 4:30 AM",
    status: "Temple Mahotsav",
    directionsQuery: "Govind Dev Ji Temple Jaipur",
    tithi: "Makar Sankranti"
  },
  {
    id: "evt-9",
    isoDate: "2027-01-23",
    dateStr: "Jan 23, 2027",
    month: "JAN",
    day: "23",
    year: "2027",
    title: "Basant Panchami Saraswati & Shakti Chowki",
    type: "Mata Ki Chowki",
    venue: "Sector 17 Plaza Mandap",
    city: "Chandigarh",
    timing: "6:00 PM – 10:30 PM",
    status: "Open to Public",
    directionsQuery: "Sector 17 Chandigarh",
    tithi: "Basant Panchami"
  }
];

export const PACKAGE_TIERS: PackageTier[] = [
  {
    id: "basic",
    name: "Shubh Arambh",
    subname: "Essential Mata Ki Chowki",
    approxBudget: "₹25,000 – ₹35,000",
    artistsCount: "8 Artists & Musicians",
    audioWattage: "2,000W High Fidelity Setup",
    darbarSize: "18ft Traditional Floral Darbar",
    jhakisCount: "1 Divine Jhanki (Radha Krishna / Durga)",
    duration: "3.5 to 4 Hours",
    features: [
      "1 Lead Bhajan Singer + 1 Female Chorus",
      "Harmonium, Dholak, Chimta & Rhythm Octapad",
      "Traditional Golden Mata Rani Darbar with fresh marigolds",
      "Akhand Jyot Sthapana & Pujan Samagri",
      "2 Wireless Microphones + JBL Active Speakers",
      "Ganesh Vandana, Bhents, Ardas & Aarti"
    ]
  },
  {
    id: "standard",
    name: "Divya Mahotsav",
    subname: "Complete Signature Jagran",
    approxBudget: "₹55,000 – ₹75,000",
    artistsCount: "14 Artists & Musicians",
    audioWattage: "6,000W Concert Line-Array Setup",
    darbarSize: "30ft Carved Golden Temple Darbar",
    jhakisCount: "3 Live Visual Jhakis (Shiva, Radha Krishna, Kali)",
    duration: "Full Night (9:00 PM – 5:00 AM) or 5-Hr Chowki",
    popular: true,
    features: [
      "Pt. Rajesh Sharma (Lead Vyas) + 2 Classical Chorus Vocalists",
      "Full Instrument Ensemble: Dholak, Tabla, Roland Octapad, Harmonium, Flute & Chimta",
      "Grand 30ft Carved Temple Darbar with multi-tiered flowers & velvet backdrops",
      "3 Full Theatrical Jhakis with flower showers and dry-ice fog effect",
      "Complete Tara Rani Ki Amar Katha at 3:00 AM",
      "Concert-Grade Digital Mixer, 4 Wireless Cordless Mics & Monitor Feedback",
      "Akhand Jyot with Desi Ghee & certified Pujan Samagri included",
      "Host Family Thali Pujan & Morning Kanya Pujan Coordination"
    ]
  },
  {
    id: "grand",
    name: "Raj Rajeshwari Grand Royal",
    subname: "All-Inclusive VIP Mega Jagran",
    approxBudget: "₹1,10,000 – ₹1,60,000",
    artistsCount: "22+ Artists, Dancers & Technicians",
    audioWattage: "15,000W Stadium Line-Array + Digital Consoles",
    darbarSize: "45ft Multi-Level Royal Palace Darbar + LED Wall",
    jhakisCount: "5 Spectacular Jhakis (Including Flying Hanuman Ji)",
    duration: "Full Night Exclusive Production",
    features: [
      "Celebrity Bhajan Vyas + Full 6-piece Vocal Chorus",
      "10-Piece Grand Musical Orchestra with live Shenai, Dholak, Sitar, Keyboards & Percussion",
      "45ft Royal Swarna Mandir Darbar with 500kg fresh exotic imported flowers (Orchids, Carnations, Lilies)",
      "High-Definition P3 LED Backdrop Wall with synchronized divine visuals & mantras",
      "5 Mega Jhakis (Shiva Tandav, Kali Chandi, Radha Krishna Holi, Sudama Milan, Flying Hanuman)",
      "Hydraulic Stage Entry for Mata Rani Idol & Special Cold-Fire Pyro FX (Smoke-free)",
      "Full Dedicated Sound Engineer & Stage Lighting Master on-site",
      "Custom Printed Invitation Card Design & Event Video Recording in 4K"
    ]
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "rev-1",
    author: "Sh. Rakesh & Sunita Sharma",
    designation: "Annual Jagran Host",
    city: "Pitampura, New Delhi",
    eventType: "Mata Ka Jagran",
    date: "Navratri 2026",
    rating: 5,
    quote: "The Mandali made our annual Jagran unforgettable! The voice of Pt. Rajesh Sharma was absolutely mesmerizing, and the Shiva-Parvati Tandav Jhanki left over 600 devotees tearful and spellbound. Not a single person left before the 5 AM Aarti.",
    highlight: "Mesmerizing vocals & tearful divine Jhanki"
  },
  {
    id: "rev-2",
    author: "Aggarwal Sabha Committee",
    designation: "General Secretary",
    city: "Sector 14, Gurugram",
    eventType: "Mata Ki Chowki",
    date: "September 2026",
    rating: 5,
    quote: "We have hired different groups over the past 12 years, but Shree Maa Bhadrakali Mandali's devotion and punctuality are on another level. Sound quality was crisp with zero harshness, and the Darbar decoration looked like Vaishno Devi Bhawan.",
    highlight: "Crisp concert sound & authentic temple Maryada"
  },
  {
    id: "rev-3",
    author: "Dr. Ananya & Rohit Singhal",
    designation: "Griha Pravesh Celebration",
    city: "Noida Expressway, Sector 128",
    eventType: "Mata Ki Chowki",
    date: "August 2026",
    rating: 5,
    quote: "Booking through their transparent packages saved us so much stress. From Akhand Jyot samagri to the sweet prasad arrangements, everything was handled by their team with pure sattvic devotion. All our wedding guests were in awe.",
    highlight: "Stress-free booking & pure sattvic devotion"
  },
  {
    id: "rev-4",
    author: "Khandelwal Parivar",
    designation: "Silver Jubilee Celebration",
    city: "Civil Lines, Jaipur",
    eventType: "Bhajan Sandhya",
    date: "July 2026",
    rating: 5,
    quote: "Their rendition of classical Meera and Surdas bhajans along with soulful flute accompaniment brought divine peace into our home. Highly professional team with absolute respect for family traditions.",
    highlight: "Soulful classical bhajans & serene flute accompaniment"
  }
];

export const GALLERY_ITEMS: GalleryMedia[] = [
  // --- REAL ATTACHED LIVE VIDEO ---
  {
    id: "gal-live-video-1",
    type: "video",
    category: "performance",
    title: "Shree Maa Bhadrakali Live Swarna Darbar & Aarti",
    subtitle: "Authentic Live Recording of Golden Mandap with Devotional Hymns & Flowers",
    videoUrl: "/assets/aistudio/WhatsApp_Video_2026-10-21_at_23.41.03_24f62d4c.mp4",
    imageUrl: "/assets/aistudio/WhatsApp_Image_2026-10-21_at_23.39.32_c9f56223.jpeg",
    location: "Faridabad and Delhi"
  },

  // --- REAL ATTACHED PHOTOGRAPHS: GRAND DARBAR DECORS ---
  {
    id: "gal-darbar-1",
    type: "photo",
    category: "darbar",
    title: "35ft Swarna Mandir Darbar with Navdurga Vigrahas",
    subtitle: "Sacred Golden Mandap with Maa Durga, Lord Ganesha, Hanuman Ji & Mahadev Shiva",
    imageUrl: "/assets/aistudio/WhatsApp_Image_2026-10-21_at_23.39.24_d0a7df1b.jpeg",
    location: "Faridabad & Delhi NCR"
  },
  {
    id: "gal-darbar-2",
    type: "photo",
    category: "darbar",
    title: "Royal Golden Multi-Arch Darbar & Simhasan",
    subtitle: "Handcrafted Golden Temple Pillars with Multi-Tier Marigold Garlands & Dhwaja",
    imageUrl: "/assets/aistudio/WhatsApp_Image_2026-10-21_at_23.39.32_c9f56223.jpeg",
    location: "Sector 15, Faridabad"
  },
  {
    id: "gal-darbar-3",
    type: "photo",
    category: "darbar",
    title: "Full Grand Mandap Stage with Chhappan Bhog",
    subtitle: "Fresh Fruit Offerings, Akhand Jyot Chowki and Velvet Drapes Setup",
    imageUrl: "/assets/aistudio/WhatsApp_Image_2026-10-21_at_23.39.33_34e2c9be.jpeg",
    location: "Delhi Mandap Parisar"
  },
  {
    id: "gal-darbar-4",
    type: "photo",
    category: "darbar",
    title: "Baba Mohan Ram Ji Sanctum in Holy Meditation",
    subtitle: "Sacred Darbar with Gold Carved Arches and Fresh Floral Rangoli",
    imageUrl: "/assets/aistudio/WhatsApp_Image_2026-10-21_at_23.39.34_83ed3176.jpeg",
    location: "Faridabad & Delhi"
  },
  {
    id: "gal-darbar-5",
    type: "photo",
    category: "darbar",
    title: "Maharaj Baba Mohan Ram with White Safa & Dhwaja",
    subtitle: "Holy Simhasan with Red Ceremonial Flags, Fresh Banana and Apple Bhog",
    imageUrl: "/assets/aistudio/WhatsApp_Image_2026-10-21_at_23.39.34__2__e0119bee.jpeg",
    location: "Kalka Ji Mandap, Delhi"
  },
  {
    id: "gal-darbar-6",
    type: "photo",
    category: "darbar",
    title: "Swarna Mandir Canopy with Red Velvet Backdrops",
    subtitle: "Golden Carved Temple Facade illuminated for Evening Mata Ki Chowki",
    imageUrl: "/assets/aistudio/WhatsApp_Image_2026-10-21_at_23.39.35__2__063de9b3.jpeg",
    location: "Sector 14, New Delhi"
  },
  {
    id: "gal-darbar-7",
    type: "photo",
    category: "darbar",
    title: "Sanctum Sanctorum with Navdurga & Devotee Pujan Thali",
    subtitle: "Host Family Pooja Setup with Pure Brass Diyas and Ganga Jal Thalis",
    imageUrl: "/assets/aistudio/WhatsApp_Image_2026-10-21_at_23.39.37_6eea93e9.jpeg",
    location: "Faridabad"
  },

  // --- REAL ATTACHED PHOTOGRAPHS: LIVE BHAJANS, PUJAN & PERFORMANCE ---
  {
    id: "gal-perf-1",
    type: "photo",
    category: "performance",
    title: "Pt. Rajesh Sharma 'Vyas Ji' Performing Pujan & Ardas",
    subtitle: "Lead Bhajan Vyas in Traditional Kurta Conducting Sacred Stage Rituals",
    imageUrl: "/assets/aistudio/WhatsApp_Image_2026-10-21_at_23.39.35_2191dbdb.jpeg",
    location: "Faridabad & Delhi"
  },
  {
    id: "gal-perf-2",
    type: "photo",
    category: "performance",
    title: "Live Devotional Pujan under Glowing Om Crest",
    subtitle: "Spiritual Stage Atmosphere with Fresh Marigold Cascades and Sacred Bells",
    imageUrl: "/assets/aistudio/WhatsApp_Image_2026-10-21_at_23.39.36_70ba0a59.jpeg",
    location: "Delhi NCR Mandap"
  },
  {
    id: "gal-perf-3",
    type: "photo",
    category: "performance",
    title: "Bhajan Vyas Ji Offering Pushpanjali to Deities",
    subtitle: "Devotional Arpan with Red Velvet Curtains and Full Concert Acoustics",
    imageUrl: "/assets/aistudio/WhatsApp_Image_2026-10-21_at_23.39.36__1__b0cc698b.jpeg",
    location: "Faridabad"
  },
  {
    id: "gal-perf-4",
    type: "photo",
    category: "performance",
    title: "Maha Pujan with Holy Samagri & Flower Offerings",
    subtitle: "Pure Desi Ghee Jyot, Fresh Fruits, Incense & Shankh Naad Setup",
    imageUrl: "/assets/aistudio/WhatsApp_Image_2026-10-21_at_23.39.37__1__38178ec1.jpeg",
    location: "Rohini, Delhi"
  },
  {
    id: "gal-perf-yt",
    type: "video",
    category: "performance",
    title: "Official Channel Recording: Maa Bhagwati Stuti & Bhent",
    subtitle: "Pt. Rajesh Sharma & Full Orchestra in Live Performance (@maabhadrakalimandali)",
    youtubeId: "9y8YcpFwjWc",
    imageUrl: "/assets/aistudio/WhatsApp_Image_2026-10-21_at_23.39.35_2191dbdb.jpeg",
    location: "Faridabad and Delhi"
  },

  // --- REAL ATTACHED PHOTOGRAPHS: DEITY JHANKIS & SACRED VIGRAHAS ---
  {
    id: "gal-jhanki-1",
    type: "photo",
    category: "jhanki",
    title: "Maa Durga, Mahadev Shiva, Ganesha & Hanuman Ji Vigrahas",
    subtitle: "Hand-Painted Sacred Deities on Golden Temple Throne with Flower Showers",
    imageUrl: "/assets/aistudio/WhatsApp_Image_2026-10-21_at_23.39.24__1__a0d0564d.jpeg",
    location: "Faridabad & Delhi"
  },
  {
    id: "gal-jhanki-2",
    type: "photo",
    category: "jhanki",
    title: "Illuminated Multi-Color Darbar with Deity Vigrahas",
    subtitle: "Rich Festive Yellow Canopy with Red Satin Drapes & Sacred Garlands",
    imageUrl: "/assets/aistudio/WhatsApp_Image_2026-10-21_at_23.39.24__2__b772210f.jpeg",
    location: "Delhi Mandap"
  },
  {
    id: "gal-jhanki-3",
    type: "photo",
    category: "jhanki",
    title: "Deity Jhanki Stage with Divine Aura & Bells",
    subtitle: "Traditional Brass Hanging Bells with Handcrafted Floral Jharokhas",
    imageUrl: "/assets/aistudio/WhatsApp_Image_2026-10-21_at_23.39.24__3__30483ff6.jpeg",
    location: "Faridabad"
  },
  {
    id: "gal-jhanki-4",
    type: "photo",
    category: "jhanki",
    title: "Sacred Swarna Simhasan with Navdurga Jhanki",
    subtitle: "Complete Sanctum Setup with Traditional Brass Pooja Utensils",
    imageUrl: "/assets/aistudio/WhatsApp_Image_2026-10-21_at_23.39.24__4__71b5b958.jpeg",
    location: "Model Town, Delhi"
  },
  {
    id: "gal-jhanki-5",
    type: "photo",
    category: "jhanki",
    title: "Multi-Level Sanctum with Lord Ganesha & Hanuman Ji",
    subtitle: "Vedic Sthapana with Red Ceremonial Chunris & Akhand Jyot Sthali",
    imageUrl: "/assets/aistudio/WhatsApp_Image_2026-10-21_at_23.39.24__5__6a9568b4.jpeg",
    location: "Faridabad"
  },
  {
    id: "gal-jhanki-6",
    type: "photo",
    category: "jhanki",
    title: "Divine Darbar Assembly with Sacred Attire & Dhwaja",
    subtitle: "Authentic Religious Maryada with Peacock Feather Chawar & Dhwaja Flags",
    imageUrl: "/assets/aistudio/WhatsApp_Image_2026-10-21_at_23.39.24__6__bd06dd08.jpeg",
    location: "Gurugram, NCR"
  },

  // --- REAL ATTACHED PHOTOGRAPHS: MANGAL AARTI & PUJAN ---
  {
    id: "gal-aarti-1",
    type: "photo",
    category: "aarti",
    title: "Brahma Muhurta Aarti & Fruit Bhog Arpan",
    subtitle: "Fresh Fruit Offerings, Panchamrit, and Holy Desi Ghee Deepams",
    imageUrl: "/assets/aistudio/WhatsApp_Image_2026-10-21_at_23.39.33__1__396f3c0b.jpeg",
    location: "Faridabad & Delhi"
  },
  {
    id: "gal-aarti-2",
    type: "photo",
    category: "aarti",
    title: "Grand Akhand Jyot & Pushpanjali Arpan",
    subtitle: "Morning 5:00 AM Mangal Aarti with Brass Bell & Conch Resonance",
    imageUrl: "/assets/aistudio/WhatsApp_Image_2026-10-21_at_23.39.33__2__16ee0459.jpeg",
    location: "Delhi NCR"
  },
  {
    id: "gal-aarti-3",
    type: "photo",
    category: "aarti",
    title: "Deepotsav & Fresh Rose Petal Shower at Midnight",
    subtitle: "Over 50kg of Fresh Petals Showered during Phoolon Ki Holi",
    imageUrl: "/assets/aistudio/WhatsApp_Image_2026-10-21_at_23.39.35__1__faad7b1c.jpeg",
    location: "Faridabad"
  },
  {
    id: "gal-aarti-4",
    type: "photo",
    category: "aarti",
    title: "Sanctum Aarti with 108 Diya Thalis & Ardas",
    subtitle: "Heartfelt Final Ardas & Devotee Blessing Ceremony",
    imageUrl: "/assets/aistudio/WhatsApp_Image_2026-10-21_at_23.39.37__2__902b101b.jpeg",
    location: "Faridabad and Delhi"
  }
];

