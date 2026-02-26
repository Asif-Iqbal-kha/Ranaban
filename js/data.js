// ============================================
// Mafkoora PDF Reader — Mock Data
// ============================================

const MOCK_PDFS = [
  {
    id: 1,
    title: "Alima — Monthly Literary Review",
    month: "February 2026",
    category: "ALIMA",
    description: "A comprehensive exploration of classical Pashto poetry and its influence on modern literary movements in Khyber Pakhtunkhwa.",
    pages: 24,
    wordCount: 1847,
    definedWords: 12,
    cover: "📖",
    featured: true,
    uploadDate: "2026-02-15"
  },
  {
    id: 2,
    title: "Ranaban — Cultural Heritage Digest",
    month: "February 2026",
    category: "RANABAN",
    description: "Documenting the vanishing artisan traditions of Peshawar's old city, with profiles of master craftsmen and their craft.",
    pages: 18,
    wordCount: 1253,
    definedWords: 9,
    cover: "🏛️",
    featured: true,
    uploadDate: "2026-02-10"
  },
  {
    id: 3,
    title: "Amuseen — Arts & Theatre Monthly",
    month: "January 2026",
    category: "AMUSEEN",
    description: "Spotlight on emerging theatre artists from Peshawar and the revival of traditional Pashtun performing arts.",
    pages: 20,
    wordCount: 1560,
    definedWords: 15,
    cover: "🎭",
    featured: false,
    uploadDate: "2026-01-20"
  },
  {
    id: 4,
    title: "Sardaryab — Nature & Environment",
    month: "January 2026",
    category: "SARDARYAB",
    description: "Exploring the ecological significance of the Sardaryab wildlife sanctuary and conservation efforts in KPK.",
    pages: 16,
    wordCount: 1102,
    definedWords: 8,
    cover: "🌿",
    featured: false,
    uploadDate: "2026-01-15"
  },
  {
    id: 5,
    title: "Alima — Philosophy & Thought",
    month: "December 2025",
    category: "ALIMA",
    description: "Indigenous wisdom traditions: exploring the philosophical roots of Pashtun proverbs and their enduring relevance.",
    pages: 22,
    wordCount: 1720,
    definedWords: 11,
    cover: "📜",
    featured: false,
    uploadDate: "2025-12-18"
  },
  {
    id: 6,
    title: "Ranaban — Education Quarterly",
    month: "December 2025",
    category: "RANABAN",
    description: "Analyzing the state of education in rural KPK and innovative community-driven schooling models.",
    pages: 28,
    wordCount: 2100,
    definedWords: 14,
    cover: "🎓",
    featured: false,
    uploadDate: "2025-12-05"
  }
];

// Simulated PDF text content with words that can be tapped
const MOCK_PDF_CONTENT = {
  1: {
    title: "Alima — Monthly Literary Review",
    subtitle: "February 2026 Edition",
    paragraphs: [
      {
        text: "The rich tradition of Pashto {ghazal} has been a cornerstone of literary expression in the region for centuries. Rooted in the {Sufi} philosophical tradition, the ghazal form weaves together themes of love, loss, and spiritual longing with remarkable {eloquence}.",
      },
      {
        text: "Rahman Baba, the great {mystic} poet of the 17th century, elevated Pashto poetry to new heights. His {verses} carried the weight of divine love and earthly wisdom in equal measure. The {couplets} he composed remain etched in the collective memory of the Pashtun people.",
      },
      {
        text: "In modern times, the {literary} landscape of Khyber Pakhtunkhwa has evolved significantly. Contemporary poets draw from the deep well of classical tradition while embracing new forms and {themes}. The {renaissance} of Pashto literature is evident in the proliferation of literary journals and cultural gatherings.",
      },
      {
        text: "The Mafkoora Research Centre has been instrumental in {documenting} these literary traditions. Through careful {scholarship} and community engagement, the centre preserves the {indigenous} knowledge that forms the bedrock of Pashtun intellectual heritage.",
      },
      {
        text: "Critical thinking and creative expression go hand in hand in the Pashtun {intellectual} tradition. The {mushaira}, or poetry gathering, serves as both a social institution and a platform for artistic {innovation}. These gatherings continue to thrive across the region.",
      }
    ]
  }
};

// Word definitions that appear in the popup
const MOCK_WORD_DEFINITIONS = {
  "ghazal": {
    word: "Ghazal",
    pronunciation: "/ɡʌˈzʌl/",
    partOfSpeech: "noun",
    definition: "A form of amatory poem or ode, originating in Arabic poetry. A ghazal is composed of rhyming couplets (called 'sher'), each expressing a complete thought. The form has been widely adopted in Persian, Turkish, Urdu, and Pashto literary traditions.",
    relatedWords: ["Sher", "Qasida", "Nazm", "Marsiya"],
    origin: "Arabic غزل"
  },
  "sufi": {
    word: "Sufi",
    pronunciation: "/ˈsuː.fi/",
    partOfSpeech: "noun / adjective",
    definition: "A Muslim ascetic and mystic who seeks to find divine love and knowledge through direct personal experience of God. Sufism emphasizes the inward search for God through meditation, contemplation, and the purification of the soul.",
    relatedWords: ["Tasawwuf", "Dervish", "Murshid", "Tariqa"],
    origin: "Arabic صوفي"
  },
  "eloquence": {
    word: "Eloquence",
    pronunciation: "/ˈel.ə.kwəns/",
    partOfSpeech: "noun",
    definition: "Fluent or persuasive speaking or writing. The quality of powerful and effective expression that moves and inspires the listener or reader through both the beauty of language and the depth of thought.",
    relatedWords: ["Rhetoric", "Oratory", "Articulation", "Fluency"],
    origin: "Latin eloquentia"
  },
  "mystic": {
    word: "Mystic",
    pronunciation: "/ˈmɪs.tɪk/",
    partOfSpeech: "noun / adjective",
    definition: "A person who seeks by contemplation and self-surrender to obtain unity with or absorption into the Deity or the absolute, or who believes in the spiritual apprehension of truths that are beyond the intellect.",
    relatedWords: ["Ascetic", "Contemplative", "Visionary", "Sage"],
    origin: "Greek mystikos"
  },
  "verses": {
    word: "Verses",
    pronunciation: "/ˈvɜːr.sɪz/",
    partOfSpeech: "noun (plural)",
    definition: "Lines of metrical writing; poetry. Individual lines or stanzas of a poem, song, or other literary composition. In Pashto poetry, verses often carry layered meanings accessible through cultural and spiritual context.",
    relatedWords: ["Stanza", "Couplet", "Sher", "Bayt"],
    origin: "Latin versus"
  },
  "couplets": {
    word: "Couplets",
    pronunciation: "/ˈkʌp.lɪts/",
    partOfSpeech: "noun (plural)",
    definition: "A pair of successive lines of verse, typically rhyming and of the same length. In the ghazal tradition, each couplet (called 'sher') is a self-contained unit of meaning, capable of standing independently while contributing to the whole.",
    relatedWords: ["Sher", "Bayt", "Distich", "Verse"],
    origin: "French couplet"
  },
  "literary": {
    word: "Literary",
    pronunciation: "/ˈlɪt.ər.er.i/",
    partOfSpeech: "adjective",
    definition: "Concerning the writing, study, or content of literature, especially of the kind valued for quality of form. Relating to the learned or scholarly aspects of a culture's written heritage.",
    relatedWords: ["Scholarly", "Academic", "Poetic", "Artistic"],
    origin: "Latin litterarius"
  },
  "themes": {
    word: "Themes",
    pronunciation: "/θiːmz/",
    partOfSpeech: "noun (plural)",
    definition: "The central topics or ideas explored in a piece of writing or artistic work. In Pashto literature, common themes include honor (nang), hospitality (melmastia), courage (tureh), and spiritual longing (ishq).",
    relatedWords: ["Motif", "Subject", "Topic", "Leitmotif"],
    origin: "Greek thema"
  },
  "renaissance": {
    word: "Renaissance",
    pronunciation: "/ˈren.ə.sɑːns/",
    partOfSpeech: "noun",
    definition: "A revival of or renewed interest in something. Originally referring to the European cultural movement of the 14th–17th centuries, the term is now used broadly to describe any significant resurgence in art, literature, or intellectual life.",
    relatedWords: ["Revival", "Resurgence", "Rebirth", "Awakening"],
    origin: "French renaissance"
  },
  "documenting": {
    word: "Documenting",
    pronunciation: "/ˈdɒk.jʊ.men.tɪŋ/",
    partOfSpeech: "verb (gerund)",
    definition: "The act of recording, preserving, and organizing information in written, photographic, or other permanent forms. In the context of cultural heritage, documenting serves as an essential means of safeguarding intangible traditions for future generations.",
    relatedWords: ["Recording", "Archiving", "Cataloguing", "Preserving"],
    origin: "Latin documentum"
  },
  "scholarship": {
    word: "Scholarship",
    pronunciation: "/ˈskɒl.ər.ʃɪp/",
    partOfSpeech: "noun",
    definition: "Academic study or achievement; learning at a high level. The systematic pursuit of knowledge through research, analysis, and critical thinking, particularly in the humanities and social sciences.",
    relatedWords: ["Erudition", "Learning", "Academia", "Research"],
    origin: "Latin scholaris"
  },
  "indigenous": {
    word: "Indigenous",
    pronunciation: "/ɪnˈdɪdʒ.ɪ.nəs/",
    partOfSpeech: "adjective",
    definition: "Originating or occurring naturally in a particular place; native. In the context of knowledge systems, indigenous refers to the traditional wisdom, practices, and worldviews developed by local communities over generations.",
    relatedWords: ["Native", "Aboriginal", "Autochthonous", "Local"],
    origin: "Latin indigena"
  },
  "intellectual": {
    word: "Intellectual",
    pronunciation: "/ˌɪn.təˈlek.tʃu.əl/",
    partOfSpeech: "adjective / noun",
    definition: "Relating to or involving the use of the mind and higher cognitive faculties. As a noun, it refers to a person who engages in critical thinking, scholarship, and the pursuit of knowledge as a central aspect of their life.",
    relatedWords: ["Scholar", "Thinker", "Academic", "Philosopher"],
    origin: "Latin intellectualis"
  },
  "mushaira": {
    word: "Mushaira",
    pronunciation: "/muˈʃaɪ.rɑː/",
    partOfSpeech: "noun",
    definition: "A poetic symposium or gathering where poets recite their work before an audience. A deeply rooted tradition in South Asian literary culture, mushairas serve as platforms for artistic expression, critique, and communal celebration of poetry.",
    relatedWords: ["Symposium", "Mehfil", "Baithak", "Majlis"],
    origin: "Arabic/Urdu مشاعرہ"
  },
  "innovation": {
    word: "Innovation",
    pronunciation: "/ˌɪn.əˈveɪ.ʃən/",
    partOfSpeech: "noun",
    definition: "The introduction of new ideas, methods, or creative approaches. In the literary context, innovation refers to the evolving forms and techniques that poets and writers employ while remaining connected to their cultural roots.",
    relatedWords: ["Creativity", "Invention", "Novelty", "Ingenuity"],
    origin: "Latin innovare"
  }
};

// Admin stats
const MOCK_ADMIN_STATS = {
  totalPDFs: 6,
  totalWords: 15,
  totalViews: 2847,
  activeReaders: 142
};
