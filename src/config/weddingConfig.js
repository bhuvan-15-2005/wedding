/**
 * ============================================================================
 * THE ROYAL WEDDING — CENTRAL CONFIGURATION FILE
 * Template 01 of 12 | Luxury Digital Wedding Invitation Collection
 * ============================================================================
 * Edit any value below to personalize the entire wedding invitation.
 *
 * REPLACING COUPLE PHOTOGRAPHS:
 * 1. Replace `/public/assets/couple/bride.jpg` with the bride's portrait.
 * 2. Replace `/public/assets/couple/groom.jpg` with the groom's portrait.
 *
 * REPLACING BACKGROUND MUSIC:
 * 1. Place your royalty-free MP3 file inside `/public/assets/music/royal-wedding-theme.mp3`.
 * 2. Set `music.useCustomAudioFile` to `true`.
 *    (When set to `false` or if no MP3 file is present, a built-in Indian
 *    classical Raga Yaman tanpura & sitar instrumental plays automatically.)
 * ============================================================================
 */

export const weddingConfig = {
  templateMeta: {
    collectionName: 'The Royal Heritage Collection',
    templateNumber: '01',
    hashtag: '#AnanyaWedsVikram',
  },

  couple: {
    initials: 'A & V',
    monogramLeft: 'A',
    monogramRight: 'V',
    bride: {
      firstName: 'Ananya',
      fullName: 'Ananya Devraj Singhania',
      title: 'Daughter of',
      parents: 'Smt. Meera Devi & Shri Rajendra Pratap Singhania',
      origin: 'Udaipur, Rajasthan',
      photo: '/assets/couple/bride.jpg',
      bio: 'An architectural preservationist with an enduring love for classical music, sunlit courtyards, and timeless handwoven textiles.',
    },
    groom: {
      firstName: 'Vikram',
      fullName: 'Vikramaditya Veer Rathore',
      title: 'Son of',
      parents: 'Smt. Gayatri Kumari & Shri Harshvardhan Singh Rathore',
      origin: 'Jaipur, Rajasthan',
      photo: '/assets/couple/groom.jpg',
      bio: 'A heritage hotelier and equestrian enthusiast whose warmth, grace, and devotion turn every gathering into a cherished celebration.',
    },
    storyHeadline: 'Two Royal Houses, One Eternal Covenant',
    storyMessage:
      'What began over an evening recital beneath the lantern-lit colonnades of Udaipur blossomed into a bond woven with reverence, laughter, and shared dreams. Surrounded by the blessings of our elders and the warmth of those dearest to us, we begin our forever.',
  },

  ceremony: {
    /** ISO 8601 date-time string used by the live countdown timer */
    weddingDateISO: '2027-02-18T18:30:00+05:30',
    displayDate: 'Thursday, 18 February 2027',
    shortDate: '18 · 02 · 2027',
    muhuratTime: '6:30 PM Onwards (Abhijit Muhurat)',
    auspiciousInvocation: '॥ श्री गणेशाय नमः ॥',
    blessingSubtitle: 'With the divine blessings of Lord Ganesha and our beloved ancestors',
    invitationLead: 'Together with our families, we joyfully invite you to grace the auspicious wedding celebrations of',
    personalMessage:
      'Your presence is the most treasured blessing we could ask for as we take our seven sacred vows beneath the stars of Jaipur. Come celebrate love, heritage, music, and togetherness across three unforgettable days.',
  },

  venue: {
    name: 'The Suryagarh Royal Heritage Palace',
    wing: 'Diwan-e-Khas Courtyard & Lakeside Mandap',
    addressLine1: 'Bhawani Singh Road, Rambagh Circle',
    addressLine2: 'Jaipur, Rajasthan 302005, India',
    fullAddress: 'The Suryagarh Royal Heritage Palace, Bhawani Singh Road, Rambagh Circle, Jaipur, Rajasthan 302005, India',
    image: '/assets/palace/venue-palace.jpg',
    palaceBackdrop: '/assets/palace/palace-courtyard.jpg',
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Rambagh+Palace+Jaipur+Rajasthan+India',
    googleMapsEmbedUrl:
      'https://www.google.com/maps?q=Rambagh+Palace+Jaipur+Rajasthan+India&output=embed',
    nearestAirport: 'Jaipur International Airport (25 mins)',
    hospitalityDesk: '+91 98290 00108',
    conciergeNote: 'Valet reception and royal horse-carriage transfers will greet guests at the Hawa Pol entrance.',
  },

  events: [
    {
      id: 'haldi',
      number: '01',
      title: 'Haldi Ceremony',
      sanskritTitle: 'हल्दी की रस्म',
      date: 'Tuesday, 16 February 2027',
      time: '10:30 AM – 1:30 PM',
      venue: 'Chandra Mahal Sunlit Courtyard',
      dressCode: 'Marigold Yellow, Saffron & Ivory',
      description:
        'A vibrant sunlit morning of fragrant turmeric, showering marigold petals, folk dhol melodies, and playful blessings from family and friends.',
      image: '/assets/flowers/haldi-festivities.jpg',
      accentHex: '#D97706',
      surfaceTheme: 'haldi',
    },
    {
      id: 'mehendi',
      number: '02',
      title: 'Royal Mehendi',
      sanskritTitle: 'मेहंदी उत्सव',
      date: 'Tuesday, 16 February 2027',
      time: '4:00 PM – 7:30 PM',
      venue: 'Moti Bagh Lotus Gardens',
      dressCode: 'Peacock Emerald, Fuchsia & Mint',
      description:
        'Intricate bridal henna artistry paired with Rajasthani folk ballads, lac-bangle artisans, rose sherbets, and twilight garden festivities.',
      image: '/assets/flowers/haldi-festivities.jpg',
      accentHex: '#0F6B6B',
      surfaceTheme: 'mehendi',
    },
    {
      id: 'sangeet',
      number: '03',
      title: 'Grand Sangeet Gala',
      sanskritTitle: 'संगीत संध्या',
      date: 'Wednesday, 17 February 2027',
      time: '7:30 PM Onwards',
      venue: 'Sheesh Mahal Crystal Pavilion',
      dressCode: 'Regal Jewel Tones & Shimmering Gold',
      description:
        'An unforgettable evening of choreographed family performances, live Sufi melodies, crystal chandeliers, and dancing beneath the desert stars.',
      image: '/assets/backgrounds/sangeet-pavilion.jpg',
      accentHex: '#155078',
      surfaceTheme: 'sangeet',
    },
    {
      id: 'wedding',
      number: '04',
      title: 'The Royal Wedding',
      sanskritTitle: 'शुभ विवाह एवं फेरे',
      date: 'Thursday, 18 February 2027',
      time: 'Baraat 5:00 PM · Pheras 6:30 PM',
      venue: 'Diwan-e-Khas Lakeside Mandap',
      dressCode: 'Traditional Indian Royal Couture',
      description:
        'A majestic royal Baraat procession followed by the Varmala floral exchange and sacred Vedic Saptapadi vows under a candlelit sandstone mandap.',
      image: '/assets/palace/venue-palace.jpg',
      accentHex: '#8E172E',
      surfaceTheme: 'wedding',
    },
    {
      id: 'reception',
      number: '05',
      title: 'Royal Reception Banquet',
      sanskritTitle: 'स्वागत समारोह',
      date: 'Friday, 19 February 2027',
      time: '8:00 PM Onwards',
      venue: 'Darbar Ballroom & Fountain Terrace',
      dressCode: 'Black Tie Heritage & Royal Silk',
      description:
        'An opulent candlelit royal feast celebrating the newlyweds with live classical strings, heirloom Rajasthani cuisine, and celebratory toasts.',
      image: '/assets/palace/palace-courtyard.jpg',
      accentHex: '#9A2151',
      surfaceTheme: 'reception',
    },
  ],

  rsvp: {
    /** WhatsApp number in international format WITHOUT '+' or spaces (e.g. 919829000108) */
    whatsappNumber: '919829000108',
    deadline: 'Kindly respond by 25 January 2027',
    maxGuestsPerInvite: 6,
    shareMessagePrefix:
      'You are warmly invited to the Royal Wedding of Ananya & Vikram on 18 February 2027 in Jaipur!',
  },

  music: {
    trackTitle: 'Raga Yaman — Royal Shehnai & Sitar',
    /**
     * Place your custom royalty-free audio file at `/public/assets/music/royal-wedding-theme.mp3`
     * and change `useCustomAudioFile` to `true` to play your local MP3 instead of the built-in
     * Indian classical instrumental synthesizer.
     */
    audioFile: '/assets/music/royal-wedding-theme.mp3',
    useCustomAudioFile: false,
    defaultVolume: 0.45,
  },
};
