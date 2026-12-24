import type { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/seo';

export interface StotraVerse {
  id: number;
  title: string;
  sanskrit: string[];
  transliteration: string[];
  meaning: string;
  icon?: string;
  subtitleHindi?: string;
  planetLabel?: string;
}

export type StotraKind = 'Stotram' | 'Stuti';

export interface StotraDocument {
  slug:
    | 'navagraha-stotram'
    | 'ganesh-stuti'
    | 'ganesha-pancharatnam'
    | 'saraswati-stuti'
    | 'surya-ashtakam'
    | 'shiva-panchakshara-stotram'
    | 'mahalakshmi-ashtakam';
  href: string;
  navLabel: string;
  shortLabel: string;
  kind: StotraKind;
  title: string;
  metaTitle: string;
  subtitle: string;
  deity: string;
  jyotishFocus: string;
  icon: string;
  description: string;
  metaDescription: string;
  keywords: string[];
  showQuickJump?: boolean;
  versePrefix: string;
  verses: StotraVerse[];
  phalashrutiHeading?: string;
  phalashrutiPrefix?: string;
  phalashruti?: StotraVerse[];
  closingLine: string;
}

export const STOTRAS: StotraDocument[] = [
  {
    slug: 'navagraha-stotram',
    href: '/navagraha-stotram',
    navLabel: 'Navagraha Stotram',
    shortLabel: 'Navagraha',
    kind: 'Stotram',
    title: 'नवग्रहस्तोत्रम् (Navagraha Stotram)',
    metaTitle: 'Navagraha Stotram',
    subtitle: 'Vedic Hymn · Sage Veda Vyasa',
    deity: 'Nine Planets (Navagrahas)',
    jyotishFocus: 'Planetary Peace & Navagraha Shanti',
    icon: 'wb_sunny',
    description:
      'The popular Navagraha Stotram of Veda Vyasa — one verse for each of the nine planets, beginning with Surya (japā-kusuma-saṅkāśam), in the Anushtubh metre.',
    metaDescription:
      'Complete Navagraha Stotram composed by Sage Veda Vyasa with original Sanskrit verses in Devanagari, English transliteration, word meaning, and planetary benefits.',
    keywords: [
      'Navagraha Stotram',
      'Navagraha Stotra',
      'Navgrah Stotra Sanskrit',
      'Veda Vyasa Navagraha',
      'Surya Stotram',
      'Chandra Stotram',
      'Mangal Stotram',
      'Budha Stotram',
      'Guru Stotram',
      'Shukra Stotram',
      'Shani Stotram',
      'Rahu Stotram',
      'Ketu Stotram',
      'Navagraha Shanti',
      'Bali Astrology',
    ],
    showQuickJump: true,
    versePrefix: 'graha',
    verses: [
      {
        id: 1,
        planetLabel: 'Surya',
        subtitleHindi: 'सूर्य',
        icon: 'wb_sunny',
        title: 'Surya — The Sun',
        sanskrit: [
          'जपाकुसुमसङ्काशं काश्यपेयं महाद्युतिम्।',
          'तमोरिं सर्वपापघ्नं प्रणतोऽस्मि दिवाकरम्॥१॥',
        ],
        transliteration: [
          'japākusumasaṅkāśaṁ kāśyapeyaṁ mahādyutim |',
          "tamoriṁ sarvapāpaghnaṁ praṇato'smi divākaram || 1 ||",
        ],
        meaning:
          'I bow down to the Sun God (Divakara), who resembles the crimson red hibiscus flower, born of Sage Kashyapa, possessing magnificent radiance, the enemy of darkness, and the destroyer of all sins.',
      },
      {
        id: 2,
        planetLabel: 'Chandra',
        subtitleHindi: 'चन्द्र',
        icon: 'bedtime',
        title: 'Chandra — The Moon',
        sanskrit: [
          'दधिशङ्खतुषाराभं क्षीरोदार्णवसम्भवम्।',
          'नमामि शशिनं सोमं शम्भोर्मुकुटभूषणम्॥२॥',
        ],
        transliteration: [
          'dadhiśaṅkhatuṣārābhaṁ kṣīrodārṇavasambhavam |',
          'namāmi śaśinaṁ somaṁ śambhormukuṭabhūṣaṇam || 2 ||',
        ],
        meaning:
          'I bow to the Moon God (Soma), whose hue is like curds, conch, and snow, who arose from the Ocean of Milk, and who adorns the crest of Lord Shiva.',
      },
      {
        id: 3,
        planetLabel: 'Mangala',
        subtitleHindi: 'मङ्गल',
        icon: 'local_fire_department',
        title: 'Mangala — Mars',
        sanskrit: [
          'धरणीगर्भसम्भूतं विद्युत्कान्तिसमप्रभम्।',
          'कुमारं शक्तिहस्तं तं मङ्गलं प्रणमाम्यहम्॥३॥',
        ],
        transliteration: [
          'dharaṇīgarbhasambhūtaṁ vidyutkāntisamaprabham |',
          'kumāraṁ śaktihastaṁ taṁ maṅgalaṁ praṇamāmyaham || 3 ||',
        ],
        meaning:
          'I reverently bow to Mangala, born from the womb of Mother Earth, radiating brilliance like lightning, youthful in form, holding the divine spear in his hand.',
      },
      {
        id: 4,
        planetLabel: 'Budha',
        subtitleHindi: 'बुध',
        icon: 'psychology',
        title: 'Budha — Mercury',
        sanskrit: [
          'प्रियङ्गुकलिकाश्यामं रूपेणाप्रतिमं बुधम्।',
          'सौम्यं सौम्यगुणोपेतं तं बुधं प्रणमाम्यहम्॥४॥',
        ],
        transliteration: [
          'priyaṅgukalikāśyāmaṁ rūpeṇāpratimaṁ budham |',
          'saumyaṁ saumyaguṇopetaṁ taṁ budhaṁ praṇamāmyaham || 4 ||',
        ],
        meaning:
          'I offer salutations to Budha, dark in hue like the Priyangu bud, of matchless beauty, gentle and endowed with serene qualities.',
      },
      {
        id: 5,
        planetLabel: 'Brihaspati',
        subtitleHindi: 'बृहस्पति',
        icon: 'school',
        title: 'Brihaspati — Jupiter',
        sanskrit: [
          'देवानां च ऋषीणां च गुरुं काञ्चनसन्निभम्।',
          'बुद्धिभूतं त्रिलोकेशं तं नमामि बृहस्पतिम्॥५॥',
        ],
        transliteration: [
          'devānāṁ ca ṛṣīṇāṁ ca guruṁ kāñcanasannibham |',
          'buddhibhūtaṁ trilokeśaṁ taṁ namāmi bṛhaspatim || 5 ||',
        ],
        meaning:
          'I bow to Brihaspati, guru of the Gods and Rishis, shining like pure gold, the embodiment of wisdom, and lord of the three worlds.',
      },
      {
        id: 6,
        planetLabel: 'Shukra',
        subtitleHindi: 'शुक्र',
        icon: 'diamond',
        title: 'Shukra — Venus',
        sanskrit: [
          'हिमकुन्दमृणालाभं दैत्यानां परमं गुरुम्।',
          'सर्वशास्त्रप्रवक्तारं भार्गवं प्रणमाम्यहम्॥६॥',
        ],
        transliteration: [
          'himakundamṛṇālābhaṁ daityānāṁ paramaṁ gurum |',
          'sarvaśāstrapravaktāraṁ bhārgavaṁ praṇamāmyaham || 6 ||',
        ],
        meaning:
          'I pay homage to Bhargava (Shukra), of the hue of snow, white jasmine, and lotus stem, supreme teacher of the Daityas, expounder of all sacred scriptures.',
      },
      {
        id: 7,
        planetLabel: 'Shani',
        subtitleHindi: 'शनि',
        icon: 'balance',
        title: 'Shani — Saturn',
        sanskrit: [
          'नीलाञ्जनसमाभासं रविपुत्रं यमाग्रजम्।',
          'छायामार्तण्डसम्भूतं तं नमामि शनैश्चरम्॥७॥',
        ],
        transliteration: [
          'nīlāñjanasamābhāsaṁ raviputraṁ yamāgrajam |',
          'chāyāmārtaṇḍasambhūtaṁ taṁ namāmi śanaiścaram || 7 ||',
        ],
        meaning:
          'I bow to Shanaishchara (Saturn), shining like dark blue collyrium, son of the Sun god and Chhaya, elder brother of Yama.',
      },
      {
        id: 8,
        planetLabel: 'Rahu',
        subtitleHindi: 'राहु',
        icon: 'dark_mode',
        title: 'Rahu — North Node',
        sanskrit: [
          'अर्धकायं महावीर्यं चन्द्रादित्यविमर्दनम्।',
          'सिंहिकागर्भसम्भूतं तं राहुं प्रणमाम्यहम्॥८॥',
        ],
        transliteration: [
          'ardhakāyaṁ mahāvīryaṁ candrādityavimardanam |',
          'siṁhikāgarbhasambhūtaṁ taṁ rāhuṁ praṇamāmyaham || 8 ||',
        ],
        meaning:
          'I offer obeisance to Rahu, of half-formed body, possessing great valour, the eclipse-maker of the Moon and the Sun, born of Simhika.',
      },
      {
        id: 9,
        planetLabel: 'Ketu',
        subtitleHindi: 'केतु',
        icon: 'flag',
        title: 'Ketu — South Node',
        sanskrit: [
          'पलाशपुष्पसङ्काशं तारकाग्रहमस्तकम्।',
          'रौद्रं रौद्रात्मकं घोरं तं केतुं प्रणमाम्यहम्॥९॥',
        ],
        transliteration: [
          'palāśapuṣpasaṅkāśaṁ tārakāgrahamastakam |',
          'raudraṁ raudrātmakaṁ ghoraṁ taṁ ketuṁ praṇamāmyaham || 9 ||',
        ],
        meaning:
          'I prostrate before Ketu, resembling the flame-colored Palasha flower, the crest of the stars and planets, fierce and awe-inspiring.',
      },
    ],
    phalashrutiHeading: 'फलश्रुतिः (Phalashruti)',
    phalashrutiPrefix: 'phala',
    phalashruti: [
      {
        id: 10,
        title: 'Phalashruti — Verse 10',
        sanskrit: [
          'इति व्यासमुखोद्गीतं यः पठेत् सुसमाहितः।',
          'दिवा वा यदि वा रात्रौ विघ्नशान्तिर्भविष्यति॥१०॥',
        ],
        transliteration: [
          'iti vyāsamukhodgītaṁ yaḥ paṭhet susamāhitaḥ |',
          'divā vā yadi vā rātrau vighnaśāntirbhaviṣyati || 10 ||',
        ],
        meaning:
          'Whoever recites this hymn composed by Sage Vyasa with one-pointed devotion, whether by day or by night, will find all their obstacles completely pacified.',
      },
      {
        id: 11,
        title: 'Phalashruti — Verse 11',
        sanskrit: [
          'नरनारीनृपाणां च भवेद् दुःस्वप्ननाशनम्।',
          'ऐश्वर्यमतुलं तेषामारोग्यं पुष्टिवर्धनम्॥११॥',
        ],
        transliteration: [
          'naranārīnṛpāṇāṁ ca bhaved duḥsvapnanāśanam |',
          'aiśvaryamatulaṁ teṣāmārogyaṁ puṣṭivardhanam || 11 ||',
        ],
        meaning:
          'For men, women, and rulers, it dispels nightmares and bad dreams, bestowing matchless prosperity, radiant health, and increasing strength.',
      },
      {
        id: 12,
        title: 'Phalashruti — Verse 12',
        sanskrit: [
          'ग्रहनक्षत्रजाः पीडास्तस्कराग्निसमुद्भवाः।',
          'ताः सर्वाः प्रशमं यान्ति व्यासो ब्रूते न संशयः॥१२॥',
        ],
        transliteration: [
          'grahanakṣatrajāḥ pīḍāstaskarāgnisamudbhavāḥ |',
          'tāḥ sarvāḥ praśamaṁ yānti vyāso brūte na saṁśayaḥ || 12 ||',
        ],
        meaning:
          'All afflictions arising from planets and constellations, as well as dangers from thieves and fire, are thoroughly quelled. Sage Vyasa speaks this without any doubt.',
      },
    ],
    closingLine: '॥ इति श्रीव्यासविरचितं नवग्रहस्तोत्रं सम्पूर्णम् ॥',
  },
  {
    slug: 'ganesh-stuti',
    href: '/ganesh-stuti',
    navLabel: 'Ganesh Stuti',
    shortLabel: 'Ganesh Stuti',
    kind: 'Stuti',
    title: 'श्री गणेश स्तुति (Ganesh Stuti)',
    metaTitle: 'Ganesh Stuti',
    subtitle: 'Vedic Stuti · Vighnaharta Invocation',
    deity: 'Lord Ganesha',
    jyotishFocus: 'Ketu Harmony & Auspicious Beginnings',
    icon: 'self_improvement',
    description:
      'Classical Sanskrit invocation shlokas dedicated to Lord Ganesha (Vighnaharta), traditionally chanted before commencing any sacred work, journey, or study.',
    metaDescription:
      'Read authentic Shri Ganesh Stuti in Sanskrit Devanagari with IAST transliteration and English meanings (Vakratunda Mahakaya, Gajananam, Shuklambaradharam, Agajanana Padmarkam).',
    keywords: [
      'Ganesh Stuti',
      'Ganesh Vandana',
      'Vakratunda Mahakaya',
      'Gajananam Bhuta Ganadi Sevitam',
      'Shuklambaradharam Vishnum',
      'Ketu Remedy Mantra',
      'Bali Astrology',
    ],
    versePrefix: 'verse',
    verses: [
      {
        id: 1,
        subtitleHindi: 'शुक्लाम्बरधरम्',
        title: 'Invocation for Removal of Obstacles',
        sanskrit: [
          'शुक्लाम्बरधरं विष्णुं शशिवर्णं चतुर्भुजम्।',
          'प्रसन्नवदनं ध्यायेत् सर्वविघ्नोपशान्तये॥१॥',
        ],
        transliteration: [
          'śuklāmbaradharaṁ viṣṇuṁ śaśivarṇaṁ caturbhujam |',
          'prasannavadanaṁ dhyāyet sarvavighnopaśāntaye || 1 ||',
        ],
        meaning:
          'To calm all obstacles, I meditate upon the all-pervading Lord dressed in pure white garments, shining like the moon, four-armed, and blessed with an ever-serene countenance.',
      },
      {
        id: 2,
        subtitleHindi: 'वक्रतुण्ड महाकाय',
        title: 'Vakratunda Mahakaya Stuti',
        sanskrit: [
          'वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ।',
          'निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा॥२॥',
        ],
        transliteration: [
          'vakratuṇḍa mahākāya sūryakoṭi samaprabha |',
          'nirvighnaṁ kuru me deva sarvakāryeṣu sarvadā || 2 ||',
        ],
        meaning:
          'O Lord with the curved trunk and immense cosmic form, radiant with the splendour of ten million suns: please make all my endeavours completely free of obstacles forever.',
      },
      {
        id: 3,
        subtitleHindi: 'गजाननम्',
        title: 'Salutation to Vighneshvara',
        sanskrit: [
          'गजाननं भूतगणादिसेवितं कपित्थजम्बूफलचारुभक्षणम्।',
          'उमासुतं शोकविनाशकारकं नमामि विघ्नेश्वरपादपङ्कजम्॥३॥',
        ],
        transliteration: [
          'gajānanaṁ bhūtagaṇādisevitaṁ kapitthajambūphalacārubhakṣaṇam |',
          'umāsutaṁ śokavināśakārakaṁ namāmi vighneśvarapādapaṅkajam || 3 ||',
        ],
        meaning:
          'I bow at the lotus feet of Lord Vighneshvara—the elephant-faced Son of Goddess Uma, served by the celestial hosts, who delights in wood-apple and rose-apple fruits and destroys all sorrow.',
      },
      {
        id: 4,
        subtitleHindi: 'अगजानन पद्मार्कम्',
        title: 'Meditation on Ekadanta',
        sanskrit: [
          'अगजानन पद्मार्कं गजाननम् अहर्निशम्।',
          'अनेकदन्तं भक्तानां एकदन्तम् उपास्महे॥४॥',
        ],
        transliteration: [
          'agajānana padmārkaṁ gajānanaṁ aharniśam |',
          'anekadantaṁ bhaktānāṁ ekadantaṁ upāsmahe || 4 ||',
        ],
        meaning:
          'Day and night I worship the single-tusked Lord Ganesha—who makes the lotus face of Mother Parvati blossom like the sun, and who generously bestows countless blessings upon His devotees.',
      },
    ],
    closingLine: '॥ ॐ गं गणपतये नमः ॥',
  },
  {
    slug: 'ganesha-pancharatnam',
    href: '/ganesha-pancharatnam',
    navLabel: 'Ganesha Pancharatnam',
    shortLabel: 'Ganesha Pancharatnam',
    kind: 'Stotram',
    title: 'श्री गणेशपञ्चरत्नम् (Ganesha Pancharatnam)',
    metaTitle: 'Ganesha Pancharatnam',
    subtitle: 'Stotram · Adi Shankaracharya',
    deity: 'Lord Ganesha',
    jyotishFocus: 'Budha Wisdom & Ketu Liberation',
    icon: 'auto_awesome',
    description:
      'Five-jewelled hymn (Pancharatnam) composed by Jagadguru Adi Shankaracharya glorifying Lord Ganesha as the giver of inner joy, sharp intellect, and liberation.',
    metaDescription:
      'Complete Ganesha Pancharatnam Stotram by Adi Shankaracharya with Sanskrit verses in Devanagari, IAST transliteration, and English meaning.',
    keywords: [
      'Ganesha Pancharatnam',
      'Mudakaratta Modakam',
      'Adi Shankaracharya Stotram',
      'Ganesha Stotram Sanskrit',
      'Vedic Astrology Remedies',
      'Bali Astrology',
    ],
    versePrefix: 'verse',
    verses: [
      {
        id: 1,
        title: 'Verse 1 — Mudakaratta Modakam',
        sanskrit: [
          'मुदाकरात्तमोदकं सदा विमुक्तिसाधकं कलाधरावतंसकं विलासिलोकरक्षकम्।',
          'अनायकैकनायकं विनाशितेभदैत्यकं नताशुभाशुनाशकं नमामि तं विनायकम्॥१॥',
        ],
        transliteration: [
          'mudākarāttamodakaṁ sadā vimuktisādhakaṁ kalādharāvataṁsakaṁ vilāsilokarakṣakam |',
          'anāyakaikanāyakaṁ vināśitebhadaityakaṁ natāśubhāśunāśakaṁ namāmi taṁ vināyakam || 1 ||',
        ],
        meaning:
          'I bow to Lord Vinayaka, who joyfully holds a modaka sweet in His hand, who ever grants spiritual liberation, wears the crescent moon as His crest, protects all beings, leads those without a protector, vanquished the elephant-demon, and swiftly destroys the misfortunes of those who bow to Him.',
      },
      {
        id: 2,
        title: 'Verse 2 — Natetaratibhikaram',
        sanskrit: [
          'नतेतरातिभीकरं नवोदितार्कभास्वरं नमत्सुरारिनिर्जरं नताधिकापदुद्धरम्।',
          'सुरेश्वरं निधीश्वरं गजेश्वरं गणेश्वरं महेश्वरं तमाश्रये परात्परं निरन्तरम्॥२॥',
        ],
        transliteration: [
          'natetarātibhīkaraṁ navoditārkabhāsvaraṁ namatsurārinirjaraṁ natādhikāpaduddharam |',
          'sureśvaraṁ nidhīśvaraṁ gajeśvaraṁ gaṇeśvaraṁ maheśvaraṁ tamāśraye parātparaṁ nirantaram || 2 ||',
        ],
        meaning:
          'I take eternal refuge in that Supreme Lord beyond the supreme—formidable to the arrogant, effulgent like the newly risen sun, revered by gods and demons alike, rescuer of devotees from grave calamities, Lord of the celestials, Lord of treasures, and Chief of the Ganas.',
      },
      {
        id: 3,
        title: 'Verse 3 — Samasta Lokashankaram',
        sanskrit: [
          'समस्तलोकशंकरं निरस्तदैत्यकुञ्जरं दरेतरोदरं वरं वरेभवक्त्रमक्षरम्।',
          'कृपाकरं क्षमाकरं मुदाकरं यशस्करं मनस्करं नमस्कृतां नमस्करोमि भास्वरम्॥३॥',
        ],
        transliteration: [
          'samastalokaśaṅkaraṁ nirastadaityakuñjaraṁ daretarodaraṁ varaṁ varebhavaktramakṣaram |',
          'kṛpākaraṁ kṣamākaraṁ mudākaraṁ yaśaskaraṁ manaskaraṁ namaskṛtāṁ namaskaromi bhāsvaram || 3 ||',
        ],
        meaning:
          'I bow down to that radiant Imperishable One, bestower of auspiciousness upon all worlds, vanquisher of Gajāsura, graceful elephant-faced Lord, who showers compassion, forgiveness, joy, fame, and clarity of mind upon those who revere Him.',
      },
      {
        id: 4,
        title: 'Verse 4 — Akinchanartimarjanam',
        sanskrit: [
          'अकिंचनार्तिमार्जनं चिरन्तनोक्तिभाजनं पुरारिपूर्वनन्दनं सुरारिगर्वचर्वणम्।',
          'प्रपञ्चनाशभीषणं धनंजयादिभूषणं कपोलदानवारणं भजे पुराणवारणम्॥४॥',
        ],
        transliteration: [
          'akiñcanārtimārjanaṁ cirantanoktibhājanaṁ purāripūrvanandanaṁ surārigarvacarvaṇam |',
          'prapañcanāśabhīṣaṇaṁ dhanañjayādibhūṣaṇaṁ kapoladānavāraṇaṁ bhaje purāṇavāraṇam || 4 ||',
        ],
        meaning:
          'I adore the Ancient Elephant-Faced Lord, who wipes away the distress of the humble, who is praised by timeless Vedic hymns, firstborn son of Lord Shiva, crusher of demonic pride, adorned with sacred serpents and fiery energy.',
      },
      {
        id: 5,
        title: 'Verse 5 — Nitantakanta Dantakantim',
        sanskrit: [
          'नितान्तकान्तदन्तकान्तिमन्तकान्तकात्मजमचिन्त्यरूपमन्तहीनमन्तरायकृन्तनम्।',
          'हृदन्तरे निरन्तरं वसन्तमेव योगिनां तमेकदन्तमेव तं विचिन्तयामि सन्ततम्॥५॥',
        ],
        transliteration: [
          'nitāntakāntadantakāntimantakāntakātmajam acintyarūpamantahīnamantarāyakṛntanam |',
          'hṛdantare nirantaraṁ vasantameva yogināṁ tamekadantameva taṁ vicintayāmi santatam || 5 ||',
        ],
        meaning:
          'I constantly contemplate the Single-Tusked Lord—whose tusk radiates exquisite beauty, son of the Conqueror of Death (Shiva), boundless and inconceivable in form, severer of all obstacles, ever dwelling in the serene hearts of yogis.',
      },
    ],
    phalashrutiHeading: 'फलश्रुतिः (Phalashruti)',
    phalashrutiPrefix: 'phala',
    phalashruti: [
      {
        id: 6,
        title: 'Phalashruti — Verse 6',
        sanskrit: [
          'महागणेशपञ्चरत्नमादरेण योऽन्वहं प्रजल्पति प्रभातके हृदि स्मरन्गणेश्वरम्।',
          'अरोगतामदोषतां सुसाहितीं सुपुत्रतां समाहितायुरष्टभूतिमभ्युपैति सोऽचिरात्॥६॥',
        ],
        transliteration: [
          'mahāgaṇeśapañcaratnamādareṇa yo’nvahaṁ prajalpati prabhātake hṛdi smaran gaṇeśvaram |',
          'arogatāmadoṣatāṁ susāhitīṁ suputratāṁ samāhitāyuraṣṭabhūtimabhyupaiti so’cirāt || 6 ||',
        ],
        meaning:
          'Whoever devoutly recites this Maha Ganesha Pancharatnam each dawn while remembering Lord Ganesha in their heart swiftly attains good health, purity, eloquence, virtuous progeny, serene longevity, and the eightfold prosperities.',
      },
    ],
    closingLine: '॥ इति श्रीमच्छङ्कराचार्यविरचितं गणेशपञ्चरत्नस्तोत्रं सम्पूर्णम् ॥',
  },
  {
    slug: 'saraswati-stuti',
    href: '/saraswati-stuti',
    navLabel: 'Saraswati Stuti',
    shortLabel: 'Saraswati Stuti',
    kind: 'Stuti',
    title: 'श्री सरस्वती स्तुति (Saraswati Stuti)',
    metaTitle: 'Saraswati Stuti (Vandana)',
    subtitle: 'Vedic Stuti · Goddess of Wisdom & Speech',
    deity: 'Goddess Saraswati',
    jyotishFocus: 'Budha Intellect & Brihaspati Wisdom',
    icon: 'menu_book',
    description:
      'Classical Sanskrit Saraswati Vandana & Stuti verses invoking Vakdevi for mental clarity, memory, refined speech, and mastery in sacred and academic learning.',
    metaDescription:
      'Recite authentic Saraswati Stuti (Ya Kundendu Tushara Hara Dhavala, Shuklam Brahmavichara, Sarasvati Namastubhyam) with Devanagari text, IAST, and English meaning.',
    keywords: [
      'Saraswati Stuti',
      'Saraswati Vandana',
      'Ya Kundendu Tushara',
      'Sarasvati Namastubhyam',
      'Budha Jupiter Remedy',
      'Bali Astrology',
    ],
    versePrefix: 'verse',
    verses: [
      {
        id: 1,
        subtitleHindi: 'या कुन्देन्दु',
        title: 'Saraswati Dhyana Stuti',
        sanskrit: [
          'या कुन्देन्दुतुषारहारधवला या शुभ्रवस्त्रावृता',
          'या वीणावरदण्डमण्डितकरा या श्वेतपद्मासना।',
          'या ब्रह्माच्युतशङ्करप्रभृतिभिर्देवैः सदा वन्दिता',
          'सा मां पातु सरस्वती भगवती निःशेषजाड्यापहा॥१॥',
        ],
        transliteration: [
          'yā kundendutuṣārahāradhavalā yā śubhravastrāvṛtā',
          'yā vīṇāvaradaṇḍamaṇḍitakarā yā śvetapadmāsanā |',
          'yā brahmācyutaśaṅkaraprabhṛtibhirdevaiḥ sadā vanditā',
          'sā māṁ pātu sarasvatī bhagavatī niḥśeṣajāḍyāpahā || 1 ||',
        ],
        meaning:
          'May Goddess Saraswati—radiantly pure as the jasmine flower, the moon, frost, and a pearl garland; robed in spotless white; holding the auspicious Veena; seated upon a white lotus; and ever revered by Brahma, Vishnu, and Shiva—protect me and dispel all dullness and ignorance completely.',
      },
      {
        id: 2,
        subtitleHindi: 'शुक्लां ब्रह्मविचारसार',
        title: 'Invocation of Supreme Intelligence',
        sanskrit: [
          'शुक्लां ब्रह्मविचारसारपरमामाद्यां जगद्व्यापिनीं',
          'वीणापुस्तकधारिणीमभयदां जाड्यान्धकारापहाम्।',
          'हस्ते स्फाटिकमालिकां च दधतीं पद्मासने संस्थितां',
          'वन्दे तां परमेश्वरीं भगवतीं बुद्धिप्रदां शारदाम्॥२॥',
        ],
        transliteration: [
          'śuklāṁ brahmavicārasāraparamāmādyāṁ jagadvyāpinīṁ',
          'vīṇāpustakadhāriṇīmabhayadāṁ jāḍyāndhakārāpahām |',
          'haste sphāṭikamālikāṁ ca dadhatīṁ padmāsane saṁsthitāṁ',
          'vande tāṁ parameśvarīṁ bhagavatīṁ buddhipradāṁ śāradām || 2 ||',
        ],
        meaning:
          'I bow in reverence to Supreme Goddess Sharada, embodiment of the essence of highest spiritual inquiry, pervading the entire cosmos, holding the Veena, sacred scripture, and a crystal rosary, dispelling fear and the darkness of ignorance, and bestowing luminous intelligence.',
      },
      {
        id: 3,
        subtitleHindi: 'सरस्वति नमस्तुभ्यम्',
        title: 'Prayer Before Study & Knowledge',
        sanskrit: [
          'सरस्वति नमस्तुभ्यं वरदे कामरूपिणि।',
          'विद्यारम्भं करिष्यामि सिद्धिर्भवतु मे सदा॥३॥',
        ],
        transliteration: [
          'sarasvati namastubhyaṁ varade kāmarūpiṇi |',
          'vidyārambhaṁ kariṣyāmi siddhirbhavatu me sadā || 3 ||',
        ],
        meaning:
          'O Goddess Saraswati, giver of boons and fulfiller of noble aspirations, I offer salutations unto You. As I begin my studies and pursuit of knowledge, may mastery and success ever abide with me.',
      },
    ],
    closingLine: '॥ ॐ ऐं सरस्वत्यै नमः ॥',
  },
  {
    slug: 'surya-ashtakam',
    href: '/surya-ashtakam',
    navLabel: 'Surya Ashtakam',
    shortLabel: 'Surya Ashtakam',
    kind: 'Stotram',
    title: 'श्री सूर्याष्टकम् (Surya Ashtakam)',
    metaTitle: 'Surya Ashtakam',
    subtitle: 'Ashtaka Stotram · Sri Shiva Proktam',
    deity: 'Lord Surya (The Sun)',
    jyotishFocus: 'Surya Strength, Vitality & Graha Peeda Relief',
    icon: 'wb_sunny',
    description:
      'Eight-verse sacred hymn praising Lord Surya, traditionally recited during sunrise or Surya Hora to strengthen Sun in the birth chart and pacify planetary afflictions.',
    metaDescription:
      'Complete Surya Ashtakam Stotram (Adideva Namastubhyam) with Sanskrit verses in Devanagari, IAST transliteration, Phalashruti, and English meanings.',
    keywords: [
      'Surya Ashtakam',
      'Adideva Namastubhyam',
      'Sun Stotram Sanskrit',
      'Surya Graha Remedy',
      'Graha Peeda Stotram',
      'Bali Astrology',
    ],
    versePrefix: 'verse',
    verses: [
      {
        id: 1,
        title: 'Verse 1 — Adideva Namastubhyam',
        sanskrit: [
          'आदिदेव नमस्तुभ्यं प्रसीद मम भास्कर।',
          'दिवाकर नमस्तुभ्यं प्रभाकर नमोऽस्तु ते॥१॥',
        ],
        transliteration: [
          'ādideva namastubhyaṁ prasīda mama bhāskara |',
          "divākara namastubhyaṁ prabhākara namo'stu te || 1 ||",
        ],
        meaning:
          'Salutations to You, O Primal Deity (Adideva)! Be gracious unto me, O Bhaskara (maker of light). Obeisance to You, O Divakara (maker of day) and Prabhakara (source of effulgence).',
      },
      {
        id: 2,
        title: 'Verse 2 — Chariot of Seven Steeds',
        sanskrit: [
          'सप्ताश्वरथमारूढं प्रचण्डं कश्यपात्मजम्।',
          'श्वेतपद्मधरं देवं तं सूर्यं प्रणमाम्यहम्॥२॥',
        ],
        transliteration: [
          'saptāśvarathamārūḍhaṁ pracaṇḍaṁ kaśyapātmajam |',
          'śvetapadmadharaṁ devaṁ taṁ sūryaṁ praṇamāmyaham || 2 ||',
        ],
        meaning:
          'I bow down to that radiant Sun God, mounted upon a chariot drawn by seven horses, mighty son of Sage Kashyapa, holding white lotuses in His hands.',
      },
      {
        id: 3,
        title: 'Verse 3 — Grandfather of All Worlds',
        sanskrit: [
          'लोहितं रथमारूढं सर्वलोकपितामहम्।',
          'महापापहरं देवं तं सूर्यं प्रणमाम्यहम्॥३॥',
        ],
        transliteration: [
          'lohitaṁ rathamārūḍhaṁ sarvalokapitāmaham |',
          'mahāpāpaharaṁ devaṁ taṁ sūryaṁ praṇamāmyaham || 3 ||',
        ],
        meaning:
          'I bow down to that divine Surya, seated on a crimson-hued chariot, reverenced as the grandsire of all worlds, destroyer of even the greatest sins.',
      },
      {
        id: 4,
        title: 'Verse 4 — Embodiment of the Trimurti',
        sanskrit: [
          'त्रैगुण्यं च महाशूरं ब्रह्मविष्णुमहेश्वरम्।',
          'महापापहरं देवं तं सूर्यं प्रणमाम्यहम्॥४॥',
        ],
        transliteration: [
          'traiguṇyaṁ ca mahāśūraṁ brahmaviṣṇumaheśvaram |',
          'mahāpāpaharaṁ devaṁ taṁ sūryaṁ praṇamāmyaham || 4 ||',
        ],
        meaning:
          'I prostrate before Lord Surya, who embodies the three Gunas, supreme hero of the cosmos, manifest as Brahma, Vishnu, and Maheshvara, and remover of grave impurities.',
      },
      {
        id: 5,
        title: 'Verse 5 — Cosmic Mass of Splendour',
        sanskrit: [
          'बृंहितं तेजःपुञ्जं च वायुमाकाशमेव च।',
          'प्रभुं च सर्वलोकानां तं सूर्यं प्रणमाम्यहम्॥५॥',
        ],
        transliteration: [
          'bṛṁhitaṁ tejaḥpuñjaṁ ca vāyumākāśameva ca |',
          'prabhuṁ ca sarvalokānāṁ taṁ sūryaṁ praṇamāmyaham || 5 ||',
        ],
        meaning:
          'I bow before Lord Surya, the boundless mass of brilliance, sustaining wind and sky alike, sovereign Lord of all realms of existence.',
      },
      {
        id: 6,
        title: 'Verse 6 — Holder of the Single Wheel',
        sanskrit: [
          'बन्धूकपुष्पसङ्काशं हारकुण्डलभूषितम्।',
          'एकचक्रधरं देवं तं सूर्यं प्रणमाम्यहम्॥६॥',
        ],
        transliteration: [
          'bandhūkapuṣpasaṅkāśaṁ hārakuṇḍalabhūṣitam |',
          'ekacakradharaṁ devaṁ taṁ sūryaṁ praṇamāmyaham || 6 ||',
        ],
        meaning:
          'I bow down to that luminous Surya, glowing like the red Bandhuka blossom, adorned with celestial necklaces and earrings, riding the one-wheeled chariot of time.',
      },
      {
        id: 7,
        title: 'Verse 7 — Creator & Illuminator',
        sanskrit: [
          'तं सूर्यं जगत्कर्तारं महातेजः प्रदीपनम्।',
          'महापापहरं देवं तं सूर्यं प्रणमाम्यहम्॥७॥',
        ],
        transliteration: [
          'taṁ sūryaṁ jagatkartāraṁ mahātejaḥ pradīpanam |',
          'mahāpāpaharaṁ devaṁ taṁ sūryaṁ praṇamāmyaham || 7 ||',
        ],
        meaning:
          'I bow to Lord Surya, sustainment and creator of the universe, blazing beacon of supreme radiance, and purifier of the darkest karmic burdens.',
      },
      {
        id: 8,
        title: 'Verse 8 — Bestower of Wisdom & Liberation',
        sanskrit: [
          'तं सूर्यं जगतां नाथं ज्ञानविज्ञानमोक्षदम्।',
          'महापापहरं देवं तं सूर्यं प्रणमाम्यहम्॥८॥',
        ],
        transliteration: [
          'taṁ sūryaṁ jagatāṁ nāthaṁ jñānavijñānamokṣadam |',
          'mahāpāpaharaṁ devaṁ taṁ sūryaṁ praṇamāmyaham || 8 ||',
        ],
        meaning:
          'I offer salutations to Lord Surya, Master of the universe, bestower of spiritual realization (Jnana), worldly wisdom (Vijnana), and final liberation (Moksha).',
      },
    ],
    phalashrutiHeading: 'फलश्रुतिः (Phalashruti)',
    phalashrutiPrefix: 'phala',
    phalashruti: [
      {
        id: 9,
        title: 'Phalashruti — Verse 9',
        sanskrit: [
          'सूर्याष्टकं पठेन्नित्यं ग्रहपीडाप्रणाशनम्।',
          'अपुत्रो लभते पुत्रं दरिद्रो धनवान् भवेत्॥९॥',
        ],
        transliteration: [
          'sūryāṣṭakaṁ paṭhennityaṁ grahapīḍāpraṇāśanam |',
          'aputro labhate putraṁ daridro dhanavān bhavet || 9 ||',
        ],
        meaning:
          'One who recites this Surya Ashtakam daily finds all planetary afflictions (Graha Peeda) completely destroyed; the childless are blessed with progeny and the impoverished attain abundance.',
      },
    ],
    closingLine: '॥ इति श्रीशिवप्रोक्तं सूर्याष्टकं सम्पूर्णम् ॥',
  },
  {
    slug: 'shiva-panchakshara-stotram',
    href: '/shiva-panchakshara-stotram',
    navLabel: 'Shiva Panchakshara Stotram',
    shortLabel: 'Shiva Panchakshara',
    kind: 'Stotram',
    title: 'श्री शिवपञ्चाक्षरस्तोत्रम् (Shiva Panchakshara Stotram)',
    metaTitle: 'Shiva Panchakshara Stotram',
    subtitle: 'Stotram · Adi Shankaracharya',
    deity: 'Lord Shiva',
    jyotishFocus: 'Chandra Peace & Shani / Rahu Protection',
    icon: 'self_improvement',
    description:
      'Adi Shankaracharya’s five-syllable meditation hymn on “Na-Ma-Shi-Va-Ya”, revered in Vedic remedies for soothing the Moon (mind), Saturn, and Rahu.',
    metaDescription:
      'Complete Shiva Panchakshara Stotram (Nagendraharaya Trilochanaya) by Adi Shankaracharya with Sanskrit verses in Devanagari, IAST transliteration, and English meaning.',
    keywords: [
      'Shiva Panchakshara Stotram',
      'Nagendraharaya Trilochanaya',
      'Om Namah Shivaya Stotram',
      'Adi Shankaracharya Shiva',
      'Chandra Shani Rahu Remedy',
      'Bali Astrology',
    ],
    versePrefix: 'verse',
    verses: [
      {
        id: 1,
        subtitleHindi: 'नकारः',
        title: 'Verse 1 — Syllable “Na” (न)',
        sanskrit: [
          'नागेन्द्रहाराय त्रिलोचनाय भस्माङ्गरागाय महेश्वराय।',
          'नित्याय शुद्धाय दिगम्बराय तस्मै नकाराय नमः शिवाय॥१॥',
        ],
        transliteration: [
          'nāgendrahārāya trilocanāya bhasmāṅgarāgāya maheśvarāya |',
          'nityāya śuddhāya digambarāya tasmai nakārāya namaḥ śivāya || 1 ||',
        ],
        meaning:
          'Salutations to Lord Shiva embodied as the sacred syllable “Na”—wearing the king of serpents as a garland, three-eyed, smeared with sacred ash, eternal, pure, sky-clad, and Supreme Lord of all.',
      },
      {
        id: 2,
        subtitleHindi: 'मकारः',
        title: 'Verse 2 — Syllable “Ma” (म)',
        sanskrit: [
          'मन्दाकिनीसलिलचन्दनचर्चिताय नन्दीश्वरप्रमथनाथमहेश्वराय।',
          'मन्दारपुष्पबहुपुष्पसुपूजिताय तस्मै मकाराय नमः शिवाय॥२॥',
        ],
        transliteration: [
          'mandākinīsalilacandanacarcitāya nandīśvarapramathanāthamaheśvarāya |',
          'mandārapuṣpabahupuṣpasupūjitāya tasmai makārāya namaḥ śivāya || 2 ||',
        ],
        meaning:
          'Salutations to Lord Shiva embodied as “Ma”—bathed in celestial Ganga waters and sandal paste, sovereign of Nandi and the Pramatha hosts, worshipped with Mandara and countless fragrant blossoms.',
      },
      {
        id: 3,
        subtitleHindi: 'शिकारः',
        title: 'Verse 3 — Syllable “Shi” (शि)',
        sanskrit: [
          'शिवाय गौरीवदनाब्जबृन्दसूर्याय दक्षाध्वरनाशकाय।',
          'श्रीनीलकण्ठाय वृषध्वजाय तस्मै शिकाराय नमः शिवाय॥३॥',
        ],
        transliteration: [
          'śivāya gaurīvadanābjabṛndasūryāya dakṣādhvaranāśakāya |',
          'śrīnīlakaṇṭhāya vṛṣadhvajāya tasmai śikārāya namaḥ śivāya || 3 ||',
        ],
        meaning:
          'Salutations to Lord Shiva embodied as “Shi”—auspiciousness incarnate, the sun making Mother Gauri’s lotus face blossom, destroyer of Daksha’s arrogance, the blue-throated Lord bearing the sacred bull emblem.',
      },
      {
        id: 4,
        subtitleHindi: 'वकारः',
        title: 'Verse 4 — Syllable “Va” (व)',
        sanskrit: [
          'वसिष्ठकुम्भोद्भवगौतमार्यमुनीन्द्रदेवार्चितशेखराय।',
          'चन्द्रार्कवैश्वानरलोचनाय तस्मै वकाराय नमः शिवाय॥४॥',
        ],
        transliteration: [
          'vasiṣṭhakumbhodbhavagautamāryamunīndradevārcitaśekharāya |',
          'candrārkavaiśvānaralocanāya tasmai vakārāya namaḥ śivāya || 4 ||',
        ],
        meaning:
          'Salutations to Lord Shiva embodied as “Va”—crowned with glory and adored by great sages Vasishtha, Agastya, Gautama, and the gods, whose three eyes are the Moon, the Sun, and Sacred Fire.',
      },
      {
        id: 5,
        subtitleHindi: 'यकारः',
        title: 'Verse 5 — Syllable “Ya” (य)',
        sanskrit: [
          'यज्ञस्वरूपाय जटाधराय पिनाकहस्ताय सनातनाय।',
          'दिव्याय देवाय दिगम्बराय तस्मै यकाराय नमः शिवाय॥५॥',
        ],
        transliteration: [
          'yajñasvarūpāya jaṭādharāya pinākahastāya sanātanāya |',
          'divyāya devāya digambarāya tasmai yakārāya namaḥ śivāya || 5 ||',
        ],
        meaning:
          'Salutations to Lord Shiva embodied as “Ya”—the very essence of sacred sacrifice, wearer of matted locks, wielder of the Pinaka bow, the eternal and luminous Supreme Deity.',
      },
    ],
    phalashrutiHeading: 'फलश्रुतिः (Phalashruti)',
    phalashrutiPrefix: 'phala',
    phalashruti: [
      {
        id: 6,
        title: 'Phalashruti — Verse 6',
        sanskrit: [
          'पञ्चाक्षरमिदं पुण्यं यः पठेच्छिवसंनिधौ।',
          'शिवलोकमावाप्नोति शिवेन सह मोदते॥६॥',
        ],
        transliteration: [
          'pañcākṣaramidaṁ puṇyaṁ yaḥ paṭhecchivasaṁnidhau |',
          'śivalokamāvāpnoti śivena saha modate || 6 ||',
        ],
        meaning:
          'Whoever devoutly recites this sacred Panchakshara hymn in remembrance of Lord Shiva attains His divine abode and rejoices in eternal beatitude with Shiva.',
      },
    ],
    closingLine: '॥ इति श्रीमच्छङ्कराचार्यविरचितं शिवपञ्चाक्षरस्तोत्रं सम्पूर्णम् ॥',
  },
  {
    slug: 'mahalakshmi-ashtakam',
    href: '/mahalakshmi-ashtakam',
    navLabel: 'Mahalakshmi Ashtakam',
    shortLabel: 'Mahalakshmi',
    kind: 'Stotram',
    title: 'श्री महालक्ष्म्यष्टकम् (Mahalakshmi Ashtakam)',
    metaTitle: 'Mahalakshmi Ashtakam',
    subtitle: 'Ashtaka Stotram · Indra Krutam',
    deity: 'Goddess Mahalakshmi',
    jyotishFocus: 'Shukra Harmony, Grace & Prosperity',
    icon: 'diamond',
    description:
      'Classical Padma Purana hymn composed by Indra honoring Goddess Mahalakshmi for harmony, material well-being, Venus (Shukra) grace, and spiritual fulfilment.',
    metaDescription:
      'Complete Mahalakshmi Ashtakam Stotram (Namastestu Mahamaye) in Sanskrit Devanagari with IAST transliteration, Phalashruti, and English translation.',
    keywords: [
      'Mahalakshmi Ashtakam',
      'Namastestu Mahamaye',
      'Lakshmi Stotram Sanskrit',
      'Shukra Venus Remedy',
      'Prosperity Vedic Hymn',
      'Bali Astrology',
    ],
    versePrefix: 'verse',
    verses: [
      {
        id: 1,
        title: 'Verse 1 — Namastestu Mahamaye',
        sanskrit: [
          'नमस्तेऽस्तु महामाये श्रीपीठे सुरपूजिते।',
          'शङ्खचक्रगदाहस्ते महालक्ष्मि नमोऽस्तुते॥१॥',
        ],
        transliteration: [
          "namaste'stu mahāmāye śrīpīṭhe surapūjite |",
          "śaṅkhacakragadāhaste mahālakṣmi namo'stute || 1 ||",
        ],
        meaning:
          'Salutations to You, O Mahamaya, enthroned upon Shri Pitha and worshipped by all celestials, holding the conch, discus, and mace—O Goddess Mahalakshmi, my prostrations unto You.',
      },
      {
        id: 2,
        title: 'Verse 2 — Remover of Sins',
        sanskrit: [
          'नमस्ते गरुडारूढे कोलासुरभयङ्करि।',
          'सर्वपापहरे देवि महालक्ष्मि नमोऽस्तुते॥२॥',
        ],
        transliteration: [
          'namaste garuḍārūḍhe kolāsurabhayaṅkari |',
          "sarvapāpahare devi mahālakṣmi namo'stute || 2 ||",
        ],
        meaning:
          'Salutations to You mounted upon Garuda, terror to the demon Kola, remover of all sins—O Goddess Mahalakshmi, obeisance unto You.',
      },
      {
        id: 3,
        title: 'Verse 3 — Giver of All Boons',
        sanskrit: [
          'सर्वज्ञे सर्ववरदे सर्वदुष्टभयङ्करि।',
          'सर्वदुःखहरे देवि महालक्ष्मि नमोऽस्तुते॥३॥',
        ],
        transliteration: [
          'sarvajñe sarvavarade sarvaduṣṭabhayaṅkari |',
          "sarvaduḥkhahare devi mahālakṣmi namo'stute || 3 ||",
        ],
        meaning:
          'O All-Knowing Goddess, granter of every virtuous boon, formidable to wicked forces, and reliever of all sorrows—Mahalakshmi, salutations to You.',
      },
      {
        id: 4,
        title: 'Verse 4 — Bestower of Bhukti & Mukti',
        sanskrit: [
          'सिद्धिबुद्धिप्रदे देवि भुक्तिमुक्तिप्रदायिनि।',
          'मन्त्रमूर्ते सदा देवि महालक्ष्मि नमोऽस्तुते॥४॥',
        ],
        transliteration: [
          'siddhibuddhiprade devi bhuktimuktipradāyini |',
          "mantramūrte sadā devi mahālakṣmi namo'stute || 4 ||",
        ],
        meaning:
          'O Goddess who grants accomplishment and sharp discernment, bestower of both worldly enjoyment and spiritual liberation, and embodiment of sacred mantras—Mahalakshmi, salutations forever.',
      },
      {
        id: 5,
        title: 'Verse 5 — Primordial Shakti',
        sanskrit: [
          'आद्यन्तरहिते देवि आद्यशक्तिमहेश्वरि।',
          'योगज्ञे योगसञ्भूते महालक्ष्मि नमोऽस्तुते॥५॥',
        ],
        transliteration: [
          'ādyantarahite devi ādyaśaktimaheśvari |',
          "yogajñe yogasañbhūte mahālakṣmi namo'stute || 5 ||",
        ],
        meaning:
          'O Goddess without beginning or end, Primordial Power and Supreme Queen, knower of Yoga and born of cosmic union—Mahalakshmi, my obeisance to You.',
      },
      {
        id: 6,
        title: 'Verse 6 — Gross & Subtle Sovereign',
        sanskrit: [
          'स्थूलसूक्ष्ममहारौद्रे महाशक्तिमहोदरे।',
          'महापापहरे देवि महालक्ष्मि नमोऽस्तुते॥६॥',
        ],
        transliteration: [
          'sthūlasūkṣmamahāraudre mahāśaktimahodare |',
          "mahāpāpahare devi mahālakṣmi namo'stute || 6 ||",
        ],
        meaning:
          'Encompassing both the gross and subtle cosmos, of boundless power holding the universe within, destroyer of great sins—Mahalakshmi, salutations to You.',
      },
      {
        id: 7,
        title: 'Verse 7 — Seated on the Lotus',
        sanskrit: [
          'पद्मासनस्थिते देवि परब्रह्मस्वरूपिणि।',
          'परमेशि जगन्मातर्महालक्ष्मि नमोऽस्तुते॥७॥',
        ],
        transliteration: [
          'padmāsanasthite devi parabrahmasvarūpiṇi |',
          "parameśi jaganmātarmahālakṣmi namo'stute || 7 ||",
        ],
        meaning:
          'Seated upon the sacred lotus, embodiment of Parabrahman, Supreme Goddess and Mother of the universe—Mahalakshmi, I bow to You.',
      },
      {
        id: 8,
        title: 'Verse 8 — Adorned in White & Jewels',
        sanskrit: [
          'श्वेताम्बरधरे देवि नानालङ्कारभूषिते।',
          'जगत्स्थिते जगन्मातर्महालक्ष्मि नमोऽस्तुते॥८॥',
        ],
        transliteration: [
          'śvetāmbaradhare devi nānālaṅkārabhūṣite |',
          "jagatsthite jaganmātarmahālakṣmi namo'stute || 8 ||",
        ],
        meaning:
          'Robed in pure white silk and graced with diverse sacred ornaments, pervading the universe as Mother of all worlds—Mahalakshmi, salutations unto You.',
      },
    ],
    phalashrutiHeading: 'फलश्रुतिः (Phalashruti)',
    phalashrutiPrefix: 'phala',
    phalashruti: [
      {
        id: 9,
        title: 'Phalashruti — Verse 9',
        sanskrit: [
          'महालक्ष्म्यष्टकं स्तोत्रं यः पठेद्भक्तिमान्नरः।',
          'सर्वसिद्धिमवाप्नोति राज्यं प्राप्नोति सर्वदा॥९॥',
        ],
        transliteration: [
          'mahālakṣmyaṣṭakaṁ stotraṁ yaḥ paṭhedbhaktimānnaraḥ |',
          'sarvasiddhimavāpnoti rājyaṁ prāpnoti sarvadā || 9 ||',
        ],
        meaning:
          'Whoever recites this Mahalakshmi Ashtakam with sincere devotion attains all noble accomplishments and enduring authority.',
      },
      {
        id: 10,
        title: 'Phalashruti — Verse 10',
        sanskrit: [
          'एककाले पठेन्नित्यं महापापविनाशनम्।',
          'द्विकालं यः पठेन्नित्यं धनधान्यसमन्वितः॥१०॥',
        ],
        transliteration: [
          'ekakāle paṭhennityaṁ mahāpāpavināśanam |',
          'dvikālaṁ yaḥ paṭhennityaṁ dhanadhānyasamanvitaḥ || 10 ||',
        ],
        meaning:
          'Chanting it once daily destroys heavy karmic impurities; chanting it twice daily blesses the devotee with abundant wealth and sustenance.',
      },
      {
        id: 11,
        title: 'Phalashruti — Verse 11',
        sanskrit: [
          'त्रिकालं यः पठेन्नित्यं महाशत्रुविनाशनम्।',
          'महालक्ष्मीर्भवेन्नित्यं प्रसन्ना वरदा शुभा॥११॥',
        ],
        transliteration: [
          'trikālaṁ yaḥ paṭhennityaṁ mahāśatruvināśanam |',
          'mahālakṣmīrbhavennityaṁ prasannā varadā śubhā || 11 ||',
        ],
        meaning:
          'Chanting it three times daily overcomes formidable obstacles; auspicious Goddess Mahalakshmi remains ever pleased and munificent.',
      },
    ],
    closingLine: '॥ इति श्रीइन्द्रकृतं महालक्ष्म्यष्टकम् सम्पूर्णम् ॥',
  },
];

const HYMN_DISPLAY_ORDER: Record<StotraDocument['slug'], number> = {
  'navagraha-stotram': 1,
  'surya-ashtakam': 2,
  'ganesha-pancharatnam': 3,
  'shiva-panchakshara-stotram': 4,
  'mahalakshmi-ashtakam': 5,
  'ganesh-stuti': 6,
  'saraswati-stuti': 7,
};

export function getGroupedStotras(): {
  stotrams: StotraDocument[];
  stutis: StotraDocument[];
  all: StotraDocument[];
} {
  const ordered = [...STOTRAS].sort(
    (a, b) => (HYMN_DISPLAY_ORDER[a.slug] ?? 99) - (HYMN_DISPLAY_ORDER[b.slug] ?? 99)
  );
  return {
    stotrams: ordered.filter((item) => item.kind === 'Stotram'),
    stutis: ordered.filter((item) => item.kind === 'Stuti'),
    all: ordered,
  };
}

export const STOTRAS_BY_SLUG: Record<StotraDocument['slug'], StotraDocument> = STOTRAS.reduce(
  (acc, item) => {
    acc[item.slug] = item;
    return acc;
  },
  {} as Record<StotraDocument['slug'], StotraDocument>
);

export function getStotraMetadata(slug: StotraDocument['slug']): Metadata {
  const stotra = STOTRAS_BY_SLUG[slug];
  return buildPageMetadata({
    title: stotra.metaTitle,
    description: stotra.metaDescription,
    path: stotra.href,
    keywords: stotra.keywords,
    ogAlt: `${stotra.metaTitle} - Bali Astrology`,
  });
}
