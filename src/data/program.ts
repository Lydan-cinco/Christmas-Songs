export type ProgramPart = 'caroling' | 'mass' | 'recessional';
export type Language = 'English' | 'Tagalog' | 'Latin';

export interface LyricBlock {
  label?: string;
  direction?: string;
  lines: string[];
  emphasis?: 'chorus' | 'refrain' | 'pause' | 'reading' | 'verse' | 'ending';
}

export interface ProgramItem {
  id: string;
  number: string;
  part: ProgramPart;
  role: string;
  title: string;
  subtitle?: string;
  language: Language;
  group?: string;
  cue?: string;
  blocks: LyricBlock[];
}

export const PARISH_INFO = {
  name: 'Our Lady of the Holy Rosary',
  address: '2227 Highway 39 North, Louisburg, NC',
  phone: '919-340-0556',
  occasion: 'Christmas Caroling & Holy Mass',
  season: 'Christmas Celebration',
};

export const IMAGES = {
  heroSanctuary: '/src/assets/images/hero_sanctuary_parol_1798134199823.jpg',
  carolingBanner: '/src/assets/images/caroling_medley_banner_1798134200994.jpg',
  communionCandles: '/src/assets/images/communion_candles_1798134200363.jpg',
};

export const PROGRAM_PARTS: {
  id: ProgramPart;
  label: string;
  shortLabel: string;
  heading: string;
  description: string;
}[] = [
  {
    id: 'caroling',
    label: 'A. Caroling',
    shortLabel: 'Caroling',
    heading: 'Christmas Caroling',
    description:
      'A joyful prelude of Filipino and English Christmas carols celebrating faith, family, and the warmth of Noche Buena.',
  },
  {
    id: 'mass',
    label: 'B. Holy Mass',
    shortLabel: 'Holy Mass',
    heading: 'Order of the Holy Mass',
    description:
      'Liturgical hymns, prayers, and communion reflections sung together in English, Tagalog, and Latin.',
  },
  {
    id: 'recessional',
    label: 'Sending Forth',
    shortLabel: 'Recessional',
    heading: 'Sending Forth & Recessional',
    description:
      'Closing hymns of thanksgiving as we carry the light and joy of Christ’s birth into our homes and community.',
  },
];

export const PROGRAM_ITEMS: ProgramItem[] = [
  // A. CAROLING
  {
    id: 'christmas-in-our-hearts',
    number: '01',
    part: 'caroling',
    role: 'Caroling',
    title: 'Christmas in Our Hearts',
    language: 'English',
    cue: 'Solo & Congregation',
    blocks: [
      {
        label: 'Solo',
        emphasis: 'verse',
        lines: [
          'Whenever I see girls and boys selling lanterns on the street',
          'I remember the child in the manger as he sleeps',
          'Wherever there are people giving gifts, exchanging cards',
          'I believe that Christmas is truly in their hearts',
        ],
      },
      {
        emphasis: 'verse',
        lines: [
          'Let’s light our Christmas trees for a bright tomorrow',
          'Where nations are at peace, and all are one in God',
        ],
      },
      {
        label: 'All',
        emphasis: 'chorus',
        lines: [
          'Let’s sing Merry Christmas and a happy holiday',
          'This season may we never forget the love we have for Jesus',
          'Let him be the one to guide us as another new year starts',
          'And may the spirit of Christmas be always in our hearts',
        ],
      },
      {
        label: 'Solo',
        emphasis: 'verse',
        lines: [
          'In every prayer and every song the community unites',
          'Celebrating the birth of our Savior Jesus Christ',
          'Let love like that starlight on that first Christmas morn',
          'Lead us back to the manger where Christ the child was born',
        ],
      },
      {
        emphasis: 'verse',
        lines: [
          'So come let us rejoice, come and sing the Christmas carol',
          'With one big joyful voice proclaim the name of the Lord',
        ],
      },
      {
        label: 'All',
        emphasis: 'chorus',
        lines: [
          'Let’s sing Merry Christmas and a happy holiday',
          'This season may we never forget the love we have for Jesus',
          'Let him be the one to guide us as another new year starts',
          'And may the spirit of Christmas be always in our hearts',
        ],
      },
      {
        emphasis: 'chorus',
        lines: [
          'Let’s sing Merry Christmas and a happy holiday',
          'The season may we never forget the love we have for Jesus',
          'Let him be the one to guide us as another new year starts',
          'And may the spirit of Christmas be always in our hearts',
        ],
      },
    ],
  },
  {
    id: 'noche-buena',
    number: '02',
    part: 'caroling',
    role: 'Filipino Christmas Medley · Part 1',
    group: 'Filipino Christmas Medley',
    title: 'Noche Buena',
    language: 'Tagalog',
    cue: 'Medley · Pause after chorus',
    blocks: [
      {
        label: 'Verse 1',
        emphasis: 'verse',
        lines: [
          'Kay sigla ng gabi',
          'Ang lahat ay kay saya',
          'Nagluto ang Ate ng manok na tinola',
          'Sa bahay ng Kuya ay mayro’ng litsonan pa',
          'Ang bawat tahanan may handang iba’t-iba',
        ],
      },
      {
        label: 'Chorus',
        emphasis: 'chorus',
        lines: [
          'Tayo na giliw',
          'Magsalo na tayo',
          'Mayro’n na tayong',
          'Tinapay at keso',
          '’Di ba Noche Buena',
          'Sa gabing ito',
          'At bukas ay araw ng Pasko',
        ],
      },
      {
        direction: 'Repeat Chorus',
        emphasis: 'pause',
        lines: ['Pause before continuing to “Sa May Bahay”'],
      },
    ],
  },
  {
    id: 'sa-may-bahay',
    number: '03',
    part: 'caroling',
    role: 'Filipino Christmas Medley · Part 2',
    group: 'Filipino Christmas Medley',
    title: 'Sa May Bahay',
    language: 'Tagalog',
    cue: 'Medley · Pause after verse 2',
    blocks: [
      {
        label: 'Verse 1',
        emphasis: 'verse',
        lines: [
          'Sa may bahay ang aming bati',
          'Merry Christmas na maluwalhati',
          'Ang pag-ibig, ’pag siyang naghari',
          'Araw-araw ay magiging Paskong lagi',
        ],
      },
      {
        label: 'Verse 2',
        emphasis: 'verse',
        lines: [
          'Ang sanhi po ng pagparito',
          'Hihingi po ng aginaldo',
          'Kung sakaling kami’y perwisyo',
          'Pasensiya na ’pagkat kami’y namamasko',
        ],
      },
      {
        emphasis: 'pause',
        lines: ['Pause before continuing to “Ang Pasko ay Sumapit”'],
      },
    ],
  },
  {
    id: 'ang-pasko-ay-sumapit',
    number: '04',
    part: 'caroling',
    role: 'Filipino Christmas Medley · Part 3',
    group: 'Filipino Christmas Medley',
    title: 'Ang Pasko ay Sumapit',
    language: 'Tagalog',
    cue: 'Medley Finale',
    blocks: [
      {
        label: 'Verse 1',
        emphasis: 'verse',
        lines: [
          'Ang Pasko ay sumapit',
          'Tayo ay mangagsiawit',
          'Ng magagandang himig',
          'Dahil sa Diyos ay pag-ibig',
          'Nang si Kristo’y isilang',
          'May tatlong haring nagsidalaw',
          'At ang bawat isa',
          'Ay nagsipaghandog ng tanging alay',
        ],
      },
      {
        label: 'Chorus',
        emphasis: 'chorus',
        lines: [
          'Bagong taon ay magbagong-buhay',
          'Nang lumigaya ang ating bayan',
          'Tayo’y magsikap upang makamtan natin ang',
          'Kasaganahan',
        ],
      },
      {
        label: 'Verse 2',
        emphasis: 'verse',
        lines: [
          'Tayo’y mangagsiawit',
          'Habang ang mundo’y tahimik',
          'Ang araw ay sumapit',
          'Sa sanggol na dulot ng langit',
          'Tayo ay magmahalan',
          'Ating sundin ang gintong aral',
          'At magbuhat ngayon',
          'Kahit hindi Pasko ay magbigayan!',
        ],
      },
      {
        label: 'Ending',
        direction: 'Repeat Chorus and Verse 2',
        emphasis: 'ending',
        lines: [
          'At magbuhat ngayon',
          'Kahit hindi Pasko ay magbigayan!',
        ],
      },
    ],
  },

  // B. HOLY MASS
  {
    id: 'come-o-ye-faithful',
    number: '05',
    part: 'mass',
    role: 'Entrance Song',
    title: 'Come, O Ye Faithful',
    language: 'English',
    blocks: [
      {
        label: 'Verse 1',
        emphasis: 'verse',
        lines: [
          'O come, all ye faithful, joyful and triumphant,',
          'O come ye, O come ye to Bethlehem!',
          'Come, and behold Him, born the King of angels!',
        ],
      },
      {
        label: 'Refrain',
        emphasis: 'refrain',
        lines: [
          'O come, let us adore Him;',
          'O come, let us adore Him;',
          'O come, let us adore Him, Christ, the Lord!',
        ],
      },
      {
        label: 'Verse 2',
        emphasis: 'verse',
        lines: [
          'Sing, choirs of angels; sing in exultation;',
          'Sing, all ye citizens of heav’n above!',
          'Glory to God, all glory in the highest!',
        ],
      },
      {
        direction: 'Repeat Refrain',
        emphasis: 'ending',
        lines: [],
      },
    ],
  },
  {
    id: 'kyrie-eleison',
    number: '06',
    part: 'mass',
    role: 'Kyrie Eleison',
    title: 'Panginoon, Maawa Ka',
    subtitle: 'Lord, Have Mercy',
    language: 'Tagalog',
    blocks: [
      {
        emphasis: 'verse',
        lines: [
          'Panginoon, maawa Ka. Panginoon, maawa Ka.',
          'Panginoon, maa-wa Ka.',
        ],
      },
      {
        emphasis: 'verse',
        lines: [
          'Kristo, maawa Ka. Kristo, maawa Ka.',
          'Kristo, Kristo, maawa Ka.',
        ],
      },
      {
        emphasis: 'verse',
        lines: [
          'Panginoon, maawa Ka. Panginoon, maawa Ka.',
          'Panginoon, maawa Ka. Panginoon, maawa Ka.',
        ],
      },
    ],
  },
  {
    id: 'glory-to-god',
    number: '07',
    part: 'mass',
    role: 'Gloria',
    title: 'Glory to God in the Highest',
    language: 'English',
    blocks: [
      {
        emphasis: 'verse',
        lines: [
          'Glory to God in the highest,',
          'and on earth peace to people of good will.',
          'We praise you, we bless you,',
          'we adore you, we glorify you,',
          'we give you thanks for your great glory,',
          'Lord God, heavenly King,',
          'O God, almighty Father.',
        ],
      },
      {
        emphasis: 'verse',
        lines: [
          'Lord Jesus Christ, Only Begotten Son,',
          'Lord God, Lamb of God, Son of the Father,',
          'you take away the sins of the world,',
          'have mercy on us;',
          'you take away the sins of the world,',
          'receive our prayer;',
          'you are seated at the right hand of the Father,',
          'have mercy, have mercy on us.',
        ],
      },
      {
        emphasis: 'verse',
        lines: [
          'For you alone are the Holy One,',
          'you alone are the Lord,',
          'you alone are the Most High, Jesus Christ,',
          'with the Holy Spirit,',
          'in the glory of God the Father.',
          'Amen, amen.',
        ],
      },
    ],
  },
  {
    id: 'liturgy-of-the-word',
    number: '08',
    part: 'mass',
    role: 'Liturgy of the Word',
    title: 'Scripture Readings & Psalm',
    language: 'English',
    cue: 'Please be seated for the readings; stand for the Gospel',
    blocks: [
      {
        emphasis: 'reading',
        lines: [
          'First Reading',
          'Responsorial Psalm',
          'Second Reading',
          'Gospel',
        ],
      },
    ],
  },
  {
    id: 'paghahandog-ng-sarili',
    number: '09',
    part: 'mass',
    role: 'Preparation of Gifts / Offertory',
    title: 'Paghahandog ng Sarili',
    language: 'Tagalog',
    blocks: [
      {
        label: 'Verse 1',
        emphasis: 'verse',
        lines: [
          'Kunin Mo O Diyos, at tanggapin Mo.',
          'Ang aking kalayaan, ang aking kalooban,',
          'Ang isip at gunita ko, lahat ng hawak ko,',
          'Lahat ng loob ko. Lahat ay aking alay sa ’Yo.',
        ],
      },
      {
        label: 'Verse 2',
        emphasis: 'verse',
        lines: [
          'Mula sa ’Yo ang lahat ng ito,',
          'Muli kong handog sa Iyo, patnubayan Mo’t',
          'Paghariang lahat ayon sa kalooban Mo.',
          'Mag-utos Ka Panginoon ko, dagling tatalima ako.',
          'Ipagkaloob Mo lamang ang pag-ibig Mo,',
          'Ang lahat tatalikdan ko.',
        ],
      },
      {
        direction: 'Repeat Verse 2',
        emphasis: 'ending',
        lines: [],
      },
    ],
  },
  {
    id: 'holy-holy',
    number: '10',
    part: 'mass',
    role: 'Sanctus',
    title: 'Holy, Holy, Holy',
    language: 'English',
    blocks: [
      {
        emphasis: 'verse',
        lines: [
          'Holy, Holy, Holy, Lord God of hosts.',
          'Heaven and earth are full of your glory.',
          'Hosanna! Hosanna in the highest.',
          'Blessed is he who comes in the name of the Lord.',
          'Hosanna! Hosanna in the highest.',
        ],
      },
    ],
  },
  {
    id: 'when-we-eat-this-bread',
    number: '11',
    part: 'mass',
    role: 'Memorial Acclamation',
    title: 'When We Eat This Bread',
    language: 'English',
    blocks: [
      {
        emphasis: 'verse',
        lines: [
          'When we eat this bread and drink this cup,',
          'we proclaim your death, O Lord,',
          'until you come again.',
        ],
      },
    ],
  },
  {
    id: 'great-amen',
    number: '12',
    part: 'mass',
    role: 'Doxology Response',
    title: 'The Great Amen',
    language: 'English',
    blocks: [
      {
        emphasis: 'verse',
        lines: ['A-men, A-men, Aa-men, Aa-men,', 'Aa-men.'],
      },
    ],
  },
  {
    id: 'lords-prayer',
    number: '13',
    part: 'mass',
    role: 'The Lord’s Prayer',
    title: 'Our Father',
    language: 'English',
    blocks: [
      {
        emphasis: 'verse',
        lines: [
          'Our Father, who art in heaven, hallowed be thy name;',
          'thy kingdom come, thy will be done on earth as it is in heaven.',
          'Give us this day our daily bread,',
          'and forgive us our trespasses',
          'as we forgive those who trespass against us;',
          'and lead us not into temptation,',
          'but deliver us from evil.',
        ],
      },
    ],
  },
  {
    id: 'agnus-dei',
    number: '14',
    part: 'mass',
    role: 'Lamb of God',
    title: 'Agnus Dei',
    language: 'Latin',
    blocks: [
      {
        emphasis: 'verse',
        lines: [
          'Agnus Dei, qui tollis peccata mundi: miserere nobis.',
          'Agnus Dei, qui tollis peccata mundi: dona nobis pacem.',
        ],
      },
    ],
  },
  {
    id: 'silent-night',
    number: '15',
    part: 'mass',
    role: 'Communion Song 1',
    title: 'Silent Night',
    language: 'English',
    blocks: [
      {
        label: 'Verse 1',
        emphasis: 'verse',
        lines: [
          'Silent night, holy night, all is calm, all is bright',
          'Round yon virgin mother and Child.',
          'Holy Infant, so tender and mild,',
          'Sleep in heavenly peace, sleep in heavenly peace.',
        ],
      },
      {
        label: 'Verse 2',
        emphasis: 'verse',
        lines: [
          'Silent night, holy night, shepherds quake at the sight;',
          'Glories stream from heaven afar,',
          'Heavenly hosts sing Alleluia!',
          'Christ the Savior is born, Christ the Savior is born!',
        ],
      },
    ],
  },
  {
    id: 'himig-ng-pasko',
    number: '16',
    part: 'mass',
    role: 'Communion Song 2',
    title: 'Himig ng Pasko',
    language: 'Tagalog',
    blocks: [
      {
        label: 'Verse 1',
        emphasis: 'verse',
        lines: [
          'Malamig ang simoy ng hangin',
          'Kay saya ng bawat damdamin',
          'Ang tibok ng puso sa dibdib',
          'Para bang hulog na ng langit',
        ],
      },
      {
        label: 'Refrain',
        emphasis: 'refrain',
        lines: [
          'Himig pasko’y laganap',
          'Mayro’ng sigla ang lahat',
          'Walang kalungkutan',
          'Lubos ang kasiyahan',
        ],
      },
      {
        label: 'Verse 2',
        emphasis: 'verse',
        lines: [
          'Himig ng pasko’y umiiral',
          'Sa loob ng bawat tahanan',
          'Masaya ang mga tanawin',
          'May awit ang simoy ng hangin',
        ],
      },
      {
        label: 'Ending',
        emphasis: 'ending',
        lines: [
          'Ang tibok ng puso sa dibdib',
          'Para bang hulog na ng langit',
        ],
      },
    ],
  },
  {
    id: 'o-holy-night',
    number: '17',
    part: 'mass',
    role: 'Communion Song 3',
    title: 'O Holy Night',
    language: 'English',
    blocks: [
      {
        label: 'Verse 1',
        emphasis: 'verse',
        lines: [
          'O holy night! The stars are brightly shining,',
          'It is the night of the dear Savior’s birth.',
          'Long lay the world in sin and error pining,',
          'Till He appeared and the soul felt its worth.',
          'A thrill of hope the weary world rejoices,',
          'For yonder breaks a new and glorious morn.',
          'Fall on your knees! Oh hear the angel voices!',
        ],
      },
      {
        label: 'Chorus',
        emphasis: 'chorus',
        lines: [
          'O night divine! O night when Christ was born.',
          'O night, O holy night, O night divine!',
        ],
      },
    ],
  },
  {
    id: 'soul-of-christ',
    number: '18',
    part: 'mass',
    role: 'After Communion',
    title: 'Soul of Christ (Anima Christi)',
    language: 'English',
    blocks: [
      {
        emphasis: 'verse',
        lines: [
          'Soul of Christ, bless me. Body of Christ, save me.',
          'Blood of Christ, purify me.',
          'Water flowing from His side, sanctify and wash me.',
          'The Passion and cross of Christ, strengthen me.',
          'Within Your wounds, hide me and keep me safe from my enemies.',
          'In the hour of death bid me come to Thee,',
          'That I may praise You through all eternity.',
        ],
      },
    ],
  },

  // RECESSIONAL
  {
    id: 'pasko-na-naman',
    number: '19',
    part: 'recessional',
    role: 'Sending Forth Hymn 1',
    title: 'Pasko na Naman',
    language: 'Tagalog',
    blocks: [
      {
        label: 'Verse 1',
        emphasis: 'verse',
        lines: [
          'Pasko na naman',
          'O, kay tulin ng araw',
          'Paskong nagdaan',
          'Tila ba kung kailan lang',
          'Ngayon ay Pasko',
          'Dapat pasalamatan',
          'Ngayon ay Pasko',
          'Tayo ay mag-awitan',
        ],
      },
      {
        label: 'Chorus',
        emphasis: 'chorus',
        lines: [
          'Pasko (Pasko), Pasko (Pasko)',
          'Pasko na namang muli',
          'Tanging araw na ating pinakamimithi',
          'Pasko (Pasko), Pasko (Pasko)',
          'Pasko na namang muli',
          'Ang pag-ibig naghahari',
        ],
      },
      {
        label: 'Verse 2',
        emphasis: 'verse',
        lines: [
          'Pasko na naman',
          'O, kay tulin ng araw',
          'Paskong nagdaan',
          'Tila ba kung kailan lang',
          'Ngayon ay Pasko',
          'Dapat pasalamatan',
          'Ngayon ay Pasko',
          'Tayo ay mag-awitan',
        ],
      },
      {
        label: 'Chorus',
        direction: 'Repeat Chorus (2x)',
        emphasis: 'chorus',
        lines: [
          'Pasko (Pasko), Pasko (Pasko)',
          'Pasko na namang muli',
          'Tanging araw nating pinakamimithi',
          'Pasko (Pasko), Pasko (Pasko)',
          'Pasko na namang muli',
          'Ang pag-ibig naghahari',
        ],
      },
    ],
  },
  {
    id: 'joy-to-the-world',
    number: '20',
    part: 'recessional',
    role: 'Sending Forth Hymn 2',
    title: 'Joy to the World',
    language: 'English',
    blocks: [
      {
        label: 'Verse 1',
        emphasis: 'verse',
        lines: [
          'Joy to the world! The Lord is come;',
          'Let earth receive her King;',
          'Let every heart prepare Him room,',
          'And heaven and nature sing,',
          'And heaven and nature sing,',
          'And heaven, and heaven and nature sing.',
        ],
      },
      {
        label: 'Verse 2',
        emphasis: 'verse',
        lines: [
          'Joy to the earth! The Savior reigns;',
          'Let men their songs employ;',
          'While fields and floods, rocks, hills and plains',
          'Repeat the sounding joy,',
          'Repeat the sounding joy,',
          'Repeat, repeat the sounding joy.',
        ],
      },
      {
        label: 'Verse 3',
        emphasis: 'verse',
        lines: [
          'He rules the world with truth and grace,',
          'And makes the nations prove',
          'The glories of His righteousness,',
          'And wonders of His love,',
          'And wonders of His love,',
          'And wonders, wonders of His love.',
        ],
      },
    ],
  },
];
