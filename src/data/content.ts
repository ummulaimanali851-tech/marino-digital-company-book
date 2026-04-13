export type Language = "en" | "sw";

type Copy = {
  en: string;
  sw: string;
};

export type Chapter = {
  id: string;
  title: Copy;
  summary: Copy;
  paragraphs: Copy[];
  bullets?: Copy[];
  quote?: Copy;
};

export type BookSection = {
  id: string;
  label: Copy;
  eyebrow: Copy;
  title: Copy;
  intro: Copy;
  purpose: Copy;
  metrics: Array<{
    label: Copy;
    value: Copy;
  }>;
  chapters: Chapter[];
};

export const interfaceCopy = {
  appTitle: { en: "Digital Company Book", sw: "Kitabu Kidijitali cha Kampuni" },
  libraryTitle: { en: "Marino Library", sw: "Maktaba ya Marino" },
  tagline: {
    en: "Investor-grade transport intelligence from Musoma to East Africa.",
    sw: "Mfumo wa kisasa wa usafiri wa wawekezaji kutoka Musoma hadi Afrika Mashariki."
  },
  export: { en: "Download PDF", sw: "Pakua PDF" },
  admin: { en: "Admin mode", sw: "Hali ya msimamizi" },
  notes: { en: "Executive notes", sw: "Maelezo ya uongozi" },
  notesPlaceholder: {
    en: "Add board notes, investor talking points, or meeting-specific edits here. Saved on this device.",
    sw: "Ongeza maelezo ya bodi, hoja za wawekezaji, au maboresho ya mkutano hapa. Huhifadhiwa kwenye kifaa hiki."
  },
  chapters: { en: "Chapters", sw: "Sura" },
  keySignals: { en: "Key signals", sw: "Viashiria muhimu" },
  saved: { en: "Reading state saved locally", sw: "Hali ya usomaji imehifadhiwa ndani" },
  language: { en: "Language", sw: "Lugha" },
  vision: {
    en: "One operating system for investors, partners, lenders, regulators, and the Marino leadership team.",
    sw: "Mfumo mmoja wa kazi kwa wawekezaji, washirika, wakopeshaji, wadhibiti, na timu ya uongozi ya Marino."
  }
} as const;

export const sections: BookSection[] = [
  {
    id: "business-plan",
    label: { en: "Business Plan", sw: "Mpango wa Biashara" },
    eyebrow: { en: "Book One", sw: "Kitabu cha Kwanza" },
    title: {
      en: "A disciplined transport company designed to become the mobility backbone of secondary cities.",
      sw: "Kampuni ya usafiri iliyopangwa kwa nidhamu ili kuwa uti wa mgongo wa uhamaji katika miji ya ngazi ya pili."
    },
    intro: {
      en: "Marino Transport Ltd begins with a simple conviction: transport in fast-growing regional cities should feel safe, dignified, predictable, and economically fair. Our business plan translates that conviction into a practical operating model that starts in Musoma and scales with discipline into the wider Lake Zone and East Africa.",
      sw: "Marino Transport Ltd inaanza na imani moja rahisi: usafiri katika miji ya kikanda inayokua haraka unapaswa kuwa salama, wenye heshima, wenye kutabirika, na wa haki kiuchumi. Mpango wetu wa biashara unatafsiri imani hiyo kuwa mfumo wa utekelezaji unaoanzia Musoma na kupanuka kwa nidhamu ndani ya Kanda ya Ziwa na Afrika Mashariki."
    },
    purpose: {
      en: "This book defines why Marino exists, how it will win, and what operational discipline is required to build a transport brand that outlasts short-term hype.",
      sw: "Kitabu hiki kinaeleza kwa nini Marino ipo, namna itakavyoshinda, na nidhamu gani ya utekelezaji inahitajika kujenga chapa ya usafiri inayodumu zaidi ya msisimko wa muda mfupi."
    },
    metrics: [
      { label: { en: "Launch city", sw: "Mji wa kuanzia" }, value: { en: "Musoma", sw: "Musoma" } },
      { label: { en: "Phase-one fleet network", sw: "Mtandao wa awamu ya kwanza" }, value: { en: "120 active drivers", sw: "Madereva 120 hai" } },
      { label: { en: "Core model", sw: "Mfumo mkuu" }, value: { en: "Ride-hailing + fleet enablement", sw: "Usafiri kwa maombi + uwezeshaji wa magari" } }
    ],
    chapters: [
      {
        id: "bp-vision",
        title: { en: "Why Marino must exist now", sw: "Kwa nini Marino lazima iwepo sasa" },
        summary: {
          en: "The company responds to a regional transport gap that is structural, not temporary.",
          sw: "Kampuni inajibu pengo la usafiri la kikanda ambalo ni la kimuundo, si la muda."
        },
        paragraphs: [
          {
            en: "Musoma is large enough to support organized transport demand, yet underserved enough for customers to still experience uncertainty in pickup times, pricing confidence, driver accountability, and service consistency. Marino steps into that gap with a local-first platform built for trust before scale.",
            sw: "Musoma ni kubwa vya kutosha kuhimili mahitaji ya usafiri uliopangwa, lakini bado haijahudumiwa kikamilifu kiasi kwamba wateja wanakabiliwa na kutokuwa na uhakika wa muda wa kuchukuliwa, uhakika wa bei, uwajibikaji wa dereva, na uthabiti wa huduma. Marino inaingia kwenye pengo hilo kwa jukwaa la kwanza la ndani linalojengwa juu ya uaminifu kabla ya ukubwa."
          },
          {
            en: "Our thesis is that secondary African cities will not be won by imported playbooks alone. They will be won by operators who understand local payment behavior, street geography, driver economics, seasonal demand, and public trust. Marino is structured as that operator.",
            sw: "Nadharia yetu ni kwamba miji ya pili ya Afrika haitashindwa kwa kunakili mifumo ya nje pekee. Itashindwa na waendeshaji wanaoelewa tabia za malipo za ndani, jiografia ya mitaa, uchumi wa madereva, mahitaji ya misimu, na imani ya umma. Marino imeundwa kuwa mwendeshaji huyo."
          }
        ],
        quote: {
          en: "We are not digitizing disorder. We are designing order where demand already exists.",
          sw: "Hatubadilishi vurugu kuwa za kidijitali. Tunaunda mpangilio mahali ambapo mahitaji tayari yapo."
        }
      },
      {
        id: "bp-model",
        title: { en: "Commercial model and revenue engine", sw: "Mfumo wa kibiashara na injini ya mapato" },
        summary: {
          en: "Multiple revenue streams reduce dependence on one transaction type.",
          sw: "Vyanzo vingi vya mapato hupunguza utegemezi kwa aina moja ya miamala."
        },
        paragraphs: [
          {
            en: "Marino generates revenue through trip commissions, driver onboarding fees, premium fleet partnership packages, in-app business account transport, branded logistics extensions, and future financial services for drivers. This layered model protects gross margin while increasing strategic relevance.",
            sw: "Marino inapata mapato kupitia kamisheni za safari, ada za usajili wa madereva, vifurushi vya washirika wa magari vya kiwango cha juu, usafiri wa akaunti za biashara ndani ya mfumo, upanuzi wa huduma za vifaa zenye chapa, na huduma za kifedha za baadaye kwa madereva. Mfumo huu wa tabaka hulinda faida ghafi huku ukiongeza umuhimu wa kimkakati."
          },
          {
            en: "Commission income establishes immediate recurring cash flow. Driver enablement and business subscriptions then deepen economics by monetizing reliability, not only movement. Over time, Marino becomes a platform that monetizes trust, data, and operational predictability.",
            sw: "Mapato ya kamisheni huanzisha mtiririko wa fedha wa mara kwa mara haraka. Uwezeshaji wa madereva na usajili wa biashara huimarisha uchumi kwa kuuza uhakika, si harakati pekee. Kwa muda, Marino inakuwa jukwaa linalouza uaminifu, data, na uwezo wa kutabirika wa uendeshaji."
          }
        ],
        bullets: [
          { en: "Trip commission: 12% to 18% depending on service class", sw: "Kamisheni ya safari: 12% hadi 18% kulingana na daraja la huduma" },
          { en: "Driver onboarding package: training, verification, branding, and starter kit", sw: "Kifurushi cha usajili wa dereva: mafunzo, uthibitisho, chapa, na vifaa vya kuanzia" },
          { en: "Business mobility accounts for hotels, schools, offices, and events", sw: "Akaunti za usafiri wa biashara kwa hoteli, shule, ofisi, na matukio" }
        ]
      }
    ]
  },
  {
    id: "company-profile",
    label: { en: "Company Profile", sw: "Wasifu wa Kampuni" },
    eyebrow: { en: "Book Two", sw: "Kitabu cha Pili" },
    title: {
      en: "A modern East African transport brand built on trust, service discipline, and local insight.",
      sw: "Chapa ya kisasa ya usafiri ya Afrika Mashariki iliyojengwa juu ya uaminifu, nidhamu ya huduma, na uelewa wa ndani."
    },
    intro: {
      en: "Marino Transport Ltd presents itself not as a casual startup, but as an organized mobility institution in formation. The company profile explains our identity, our standards, and the tone of leadership we want every stakeholder to feel when they encounter the Marino brand.",
      sw: "Marino Transport Ltd inajionesha si kama startup ya kawaida, bali kama taasisi ya uhamaji inayojipanga. Wasifu wa kampuni unaeleza utambulisho wetu, viwango vyetu, na mtazamo wa uongozi tunaotaka kila mdau auhisie anapokutana na chapa ya Marino."
    },
    purpose: {
      en: "This section defines the brand, the founding logic, and the culture that make Marino legible to investors and partners.",
      sw: "Sehemu hii inaeleza chapa, mantiki ya uanzishaji, na utamaduni unaoifanya Marino kueleweka kwa wawekezaji na washirika."
    },
    metrics: [
      { label: { en: "Head office", sw: "Makao makuu" }, value: { en: "NMB Building, Musoma", sw: "Jengo la NMB, Musoma" } },
      { label: { en: "Founding posture", sw: "Msimamo wa uanzishaji" }, value: { en: "Technology-enabled transport", sw: "Usafiri unaowezeshwa na teknolojia" } },
      { label: { en: "Brand promise", sw: "Ahadi ya chapa" }, value: { en: "Safe, fair, and dependable mobility", sw: "Uhamaji salama, wa haki, na wa kutegemewa" } }
    ],
    chapters: [
      {
        id: "cp-identity",
        title: { en: "Brand identity and positioning", sw: "Utambulisho wa chapa na nafasi yake" },
        summary: {
          en: "Marino must look and behave like a category leader before the market formally names it one.",
          sw: "Marino lazima ionekane na kutenda kama kiongozi wa sekta kabla hata soko halijaitambua rasmi."
        },
        paragraphs: [
          {
            en: "The Marino identity is calm, deliberate, and dignified. We are not selling speed alone; we are selling confidence. Customers should feel that every interaction with Marino reduces uncertainty. Partners should feel that Marino is serious enough to build with. Investors should feel that the leadership team understands both ambition and restraint.",
            sw: "Utambulisho wa Marino ni tulivu, wa makusudi, na wenye heshima. Hatuuzi kasi pekee; tunauza uhakika. Wateja wanapaswa kuhisi kwamba kila mawasiliano na Marino yanapunguza kutokuwa na uhakika. Washirika wanapaswa kuona Marino ni makini kiasi cha kujenga nayo. Wawekezaji wanapaswa kuona timu ya uongozi inaelewa tamaa ya ukuaji na pia kujizuia."
          },
          {
            en: "This is why the visual language leans premium and controlled: teal for trust and motion, gold for confidence and forward intent, and a minimal brand mark that can travel from mobile interface to vehicle branding to institutional documents without losing coherence.",
            sw: "Ndiyo maana lugha ya muonekano inaelekea kuwa ya kiwango cha juu na yenye udhibiti: kijani-bluu kwa uaminifu na harakati, dhahabu kwa kujiamini na nia ya mbele, na alama ya chapa iliyorahisishwa inayoweza kutumika katika simu, magari, na nyaraka rasmi bila kupoteza mshikamano."
          }
        ]
      }
    ]
  },
  {
    id: "financials",
    label: { en: "Financial Projections", sw: "Makadirio ya Fedha" },
    eyebrow: { en: "Book Three", sw: "Kitabu cha Tatu" },
    title: {
      en: "Measured numbers, realistic assumptions, and a path to profitability rooted in execution.",
      sw: "Namba zenye kipimo, makadirio halisi, na njia ya kupata faida inayotegemea utekelezaji."
    },
    intro: {
      en: "Marino’s financial story is intentionally sober. The objective is not to impress with inflated scale, but to show an investable company that understands how demand converts into contribution margin, cash discipline, and expansion timing.",
      sw: "Hadithi ya kifedha ya Marino imekusudiwa kuwa ya busara. Lengo si kuvutia kwa ukubwa uliopitiliza, bali kuonyesha kampuni inayofaa kuwekeza inayofahamu jinsi mahitaji yanavyobadilika kuwa faida ya mchango, nidhamu ya fedha, na muda wa upanuzi."
    },
    purpose: {
      en: "This book shows how Marino reaches operational stability, what funding unlocks, and when scale begins to compound.",
      sw: "Kitabu hiki kinaonyesha jinsi Marino itakavyofikia uthabiti wa uendeshaji, fedha zinapofungua nini, na ni lini ukuaji utaanza kujizidisha."
    },
    metrics: [
      { label: { en: "Target raise", sw: "Fedha zinazolengwa" }, value: { en: "TZS 400M", sw: "TZS milioni 400" } },
      { label: { en: "Projected break-even", sw: "Muda wa kufikia mlingano" }, value: { en: "Month 17", sw: "Mwezi wa 17" } },
      { label: { en: "Year-three revenue", sw: "Mapato ya mwaka wa tatu" }, value: { en: "TZS 3.8B", sw: "TZS bilioni 3.8" } }
    ],
    chapters: [
      {
        id: "fin-assumptions",
        title: { en: "Forecast assumptions", sw: "Misingi ya makadirio" },
        summary: {
          en: "Assumptions are built from adoption pacing, driver productivity, and disciplined expansion.",
          sw: "Makadirio yamejengwa kutoka kasi ya upokeaji, tija ya dereva, na upanuzi wenye nidhamu."
        },
        paragraphs: [
          {
            en: "Our model assumes gradual density before geographic sprawl. Year one focuses on proving demand loops in Musoma, increasing active driver productivity, and establishing customer repeat behavior. Year two adds deeper business accounts and structured neighboring-market learning. Year three introduces multi-city operating leverage.",
            sw: "Mfumo wetu unadhania msongamano wa taratibu kabla ya kusambaa kijiografia. Mwaka wa kwanza unalenga kuthibitisha mizunguko ya mahitaji Musoma, kuongeza tija ya madereva hai, na kuanzisha tabia ya kurudi kwa wateja. Mwaka wa pili unaongeza akaunti za biashara na kujifunza kwa muundo katika masoko jirani. Mwaka wa tatu unaanzisha nguvu ya uendeshaji wa miji mingi."
          },
          {
            en: "The projections assume conservative take rates, moderate customer growth, and active operational investment in training, support, compliance, and brand-building. These are not vanity numbers. They are designed to stand up in a financing conversation.",
            sw: "Makadirio yanadhania viwango vya kamisheni vya kihafidhina, ukuaji wa wastani wa wateja, na uwekezaji hai katika mafunzo, usaidizi, uzingatiaji, na ujenzi wa chapa. Hizi si namba za kujipamba. Zimeundwa kustahimili kwenye mazungumzo ya ufadhili."
          }
        ]
      }
    ]
  },
  {
    id: "pitch-deck",
    label: { en: "Investor Pitch", sw: "Onyesho kwa Wawekezaji" },
    eyebrow: { en: "Book Four", sw: "Kitabu cha Nne" },
    title: {
      en: "A funding narrative that explains the problem, the scale, the timing, and the leadership resolve behind Marino.",
      sw: "Simulizi ya ufadhili inayoeleza tatizo, ukubwa wa fursa, muda wake, na dhamira ya uongozi nyuma ya Marino."
    },
    intro: {
      en: "The investor pitch is more than a slide sequence. It is the disciplined story of why this company matters, why the market is opening, and why the founding team is determined to build a transport institution rather than a temporary app.",
      sw: "Onyesho la wawekezaji ni zaidi ya mlolongo wa slaidi. Ni simulizi lenye nidhamu kuhusu kwa nini kampuni hii ni muhimu, kwa nini soko linafunguka, na kwa nini timu ya waanzilishi imeamua kujenga taasisi ya usafiri badala ya programu ya muda."
    },
    purpose: {
      en: "This section frames Marino in investor language: problem clarity, market logic, business quality, and funding readiness.",
      sw: "Sehemu hii inaweka Marino katika lugha ya wawekezaji: uwazi wa tatizo, mantiki ya soko, ubora wa biashara, na utayari wa ufadhili."
    },
    metrics: [
      { label: { en: "Raise use", sw: "Matumizi ya fedha" }, value: { en: "Platform, ops, growth, compliance", sw: "Jukwaa, uendeshaji, ukuaji, uzingatiaji" } },
      { label: { en: "Story arc", sw: "Mtiririko wa simulizi" }, value: { en: "Trust -> density -> expansion", sw: "Uaminifu -> msongamano -> upanuzi" } },
      { label: { en: "Investor appeal", sw: "Mvuto kwa mwekezaji" }, value: { en: "Large informal market becoming organized", sw: "Soko kubwa lisilo rasmi linaanza kupangwa" } }
    ],
    chapters: [
      {
        id: "pitch-problem",
        title: { en: "The problem worth solving", sw: "Tatizo linalostahili kutatuliwa" },
        summary: {
          en: "Transport pain is frequent, emotional, and economically expensive.",
          sw: "Maumivu ya usafiri hutokea mara kwa mara, yana hisia, na ni ghali kiuchumi."
        },
        paragraphs: [
          {
            en: "In regional cities, transport failure is not a minor inconvenience. It disrupts work, school, healthcare access, family obligations, and the rhythm of commerce. Riders lose time. Drivers lose income stability. Businesses lose certainty. Marino’s pitch begins here because this is where value creation begins.",
            sw: "Katika miji ya kikanda, kushindwa kwa usafiri si usumbufu mdogo. Kunavuruga kazi, shule, upatikanaji wa huduma za afya, majukumu ya familia, na mdundo wa biashara. Wasafiri hupoteza muda. Madereva hupoteza uthabiti wa mapato. Biashara hupoteza uhakika. Onyesho la Marino linaanzia hapa kwa sababu hapa ndipo thamani inaanzia."
          },
          {
            en: "The pitch therefore avoids abstract technology language and instead focuses on human reliability. Investors do not need another mobility story. They need a credible operator who knows how to convert broken transport behavior into recurring value.",
            sw: "Kwa hiyo, onyesho linaepuka lugha isiyoeleweka ya teknolojia na badala yake linaweka mkazo kwenye utegemevu wa kibinadamu. Wawekezaji hawahitaji simulizi jingine la uhamaji. Wanahitaji mwendeshaji anayeaminika anayejua kubadilisha tabia iliyovunjika ya usafiri kuwa thamani inayojirudia."
          }
        ]
      }
    ]
  },
  {
    id: "market-analysis",
    label: { en: "Market Analysis", sw: "Uchambuzi wa Soko" },
    eyebrow: { en: "Book Five", sw: "Kitabu cha Tano" },
    title: {
      en: "A market with visible inefficiency, fragmented service, and room for a disciplined local category leader.",
      sw: "Soko lenye upungufu unaoonekana, huduma zilizogawanyika, na nafasi kwa kiongozi wa ndani mwenye nidhamu."
    },
    intro: {
      en: "Market analysis for Marino is not an exercise in inflated total addressable market slides. It is a grounded reading of how people move, pay, decide, and complain in real East African city environments.",
      sw: "Uchambuzi wa soko kwa Marino si zoezi la kuongeza ukubwa wa soko kwenye slaidi. Ni usomaji wa msingi wa jinsi watu wanavyosafiri, kulipa, kuamua, na kulalamika katika mazingira halisi ya miji ya Afrika Mashariki."
    },
    purpose: {
      en: "This section explains demand logic, target segments, competitive behavior, and why Musoma is the right launch geography.",
      sw: "Sehemu hii inaeleza mantiki ya mahitaji, makundi lengwa, tabia za ushindani, na kwa nini Musoma ni eneo sahihi la uzinduzi."
    },
    metrics: [
      { label: { en: "Primary users", sw: "Watumiaji wakuu" }, value: { en: "Daily riders, students, workers, visitors", sw: "Wasafiri wa kila siku, wanafunzi, wafanyakazi, wageni" } },
      { label: { en: "Demand profile", sw: "Muundo wa mahitaji" }, value: { en: "Frequent, fragmented, under-standardized", sw: "Mara kwa mara, yaliyogawanyika, yasiyosanifiwa" } },
      { label: { en: "Launch advantage", sw: "Faida ya uzinduzi" }, value: { en: "Local trust and regional focus", sw: "Uaminifu wa ndani na umakini wa kikanda" } }
    ],
    chapters: [
      {
        id: "market-customers",
        title: { en: "Customer behavior in context", sw: "Tabia za wateja katika mazingira halisi" },
        summary: {
          en: "Customers are not only looking for rides; they are looking for confidence.",
          sw: "Wateja hawatafuti safari pekee; wanatafuta uhakika."
        },
        paragraphs: [
          {
            en: "The transport user in Musoma often makes decisions under uncertainty. They may not know the final fare, the reliability of pickup, or whether the service provider will behave professionally. Marino’s opportunity lies in reducing that uncertainty at every stage of the journey.",
            sw: "Mtumiaji wa usafiri Musoma mara nyingi hufanya maamuzi akiwa na kutokuwa na uhakika. Huenda asijue nauli ya mwisho, utegemevu wa kuchukuliwa, au kama mtoa huduma atatenda kitaalamu. Fursa ya Marino iko katika kupunguza kutokuwa na uhakika huo katika kila hatua ya safari."
          },
          {
            en: "That is why our target customer definition extends beyond riders to include parents arranging transport, institutions moving people, hospitality businesses protecting guest experience, and professionals who value punctuality. The market is broader than casual ride demand.",
            sw: "Ndiyo maana ufafanuzi wetu wa mteja lengwa unaenda zaidi ya wasafiri na kujumuisha wazazi wanaopanga usafiri, taasisi zinazosafirisha watu, biashara za ukarimu zinazolinda uzoefu wa wageni, na wataalamu wanaothamini muda. Soko ni pana kuliko mahitaji ya kawaida ya safari."
          }
        ]
      }
    ]
  },
  {
    id: "operations",
    label: { en: "Operational Plan", sw: "Mpango wa Uendeshaji" },
    eyebrow: { en: "Book Six", sw: "Kitabu cha Sita" },
    title: {
      en: "Operational discipline is the product: dispatch quality, driver quality, customer recovery, and daily control.",
      sw: "Nidhamu ya uendeshaji ndiyo bidhaa: ubora wa ugawaji, ubora wa dereva, urejeshaji wa wateja, na udhibiti wa kila siku."
    },
    intro: {
      en: "Marino’s operating plan translates ambition into routines. It defines what must happen every day for the brand promise to remain believable, especially in the first 24 months when reputation compounds quickly in either direction.",
      sw: "Mpango wa uendeshaji wa Marino unatafsiri maono kuwa taratibu. Unaeleza nini lazima kifanyike kila siku ili ahadi ya chapa ibaki kuaminika, hasa katika miezi 24 ya kwanza ambapo sifa hujizidisha haraka kwa upande wowote."
    },
    purpose: {
      en: "This section covers dispatch, onboarding, support, quality control, and scaling systems.",
      sw: "Sehemu hii inahusu ugawaji wa safari, usajili, usaidizi, udhibiti wa ubora, na mifumo ya kupanua."
    },
    metrics: [
      { label: { en: "Support target", sw: "Lengo la usaidizi" }, value: { en: "< 5 min first response", sw: "< dakika 5 majibu ya kwanza" } },
      { label: { en: "Driver readiness", sw: "Utayari wa dereva" }, value: { en: "Training + verification before activation", sw: "Mafunzo + uthibitisho kabla ya kuwashwa" } },
      { label: { en: "Service control", sw: "Udhibiti wa huduma" }, value: { en: "Daily performance review cadence", sw: "Mzunguko wa mapitio ya kila siku" } }
    ],
    chapters: [
      {
        id: "ops-driver",
        title: { en: "Driver operations and standards", sw: "Uendeshaji wa madereva na viwango" },
        summary: {
          en: "Every activated driver must be professionally usable on day one.",
          sw: "Kila dereva anayewashwa lazima awe tayari kutumika kitaalamu siku ya kwanza."
        },
        paragraphs: [
          {
            en: "Driver operations begin before the first trip. Marino screens documentation, verifies identity, reviews vehicle condition, delivers service training, and issues clear operating expectations. This protects riders and also protects the company from preventable quality failures.",
            sw: "Uendeshaji wa madereva huanza kabla ya safari ya kwanza. Marino huchuja nyaraka, kuthibitisha utambulisho, kukagua hali ya gari, kutoa mafunzo ya huduma, na kutoa matarajio ya wazi ya kazi. Hili hulinda abiria na pia hulinda kampuni dhidi ya kushindwa kwa ubora kunakoweza kuzuilika."
          },
          {
            en: "Once active, drivers are monitored through trip completion behavior, customer ratings, complaint trends, punctuality patterns, and support interactions. Standards are communicated as a growth tool, not merely a punishment framework.",
            sw: "Baada ya kuwashwa, madereva hufuatiliwa kupitia tabia ya kukamilisha safari, tathmini za wateja, mwenendo wa malalamiko, mifumo ya kutunza muda, na mawasiliano ya usaidizi. Viwango huwasilishwa kama chombo cha ukuaji, si mfumo wa adhabu pekee."
          }
        ]
      }
    ]
  },
  {
    id: "marketing",
    label: { en: "Marketing Strategy", sw: "Mkakati wa Masoko" },
    eyebrow: { en: "Book Seven", sw: "Kitabu cha Saba" },
    title: {
      en: "Marketing that earns trust in the street, in institutions, and in the minds of repeat riders.",
      sw: "Masoko yanayojenga uaminifu mtaani, kwenye taasisi, na katika akili za wateja wanaorudia."
    },
    intro: {
      en: "Marino’s marketing strategy is intentionally practical. The goal is not vanity reach. The goal is to create believable preference among riders, drivers, and institutions that influence local transport behavior.",
      sw: "Mkakati wa masoko wa Marino umejengwa kwa vitendo. Lengo si kufikia watu kwa kujionesha tu. Lengo ni kuunda upendeleo unaoaminika kwa wasafiri, madereva, na taasisi zinazoathiri tabia ya usafiri wa ndani."
    },
    purpose: {
      en: "This book explains positioning, channel strategy, launch campaigns, and how Marino turns trust into repeat demand.",
      sw: "Kitabu hiki kinaeleza nafasi ya chapa, mkakati wa njia, kampeni za uzinduzi, na jinsi Marino inavyobadilisha uaminifu kuwa mahitaji yanayorudi."
    },
    metrics: [
      { label: { en: "Primary channels", sw: "Njia kuu" }, value: { en: "Street visibility, referrals, institutions, digital", sw: "Mwonekano wa mtaani, rufaa, taasisi, kidijitali" } },
      { label: { en: "Growth engine", sw: "Injini ya ukuaji" }, value: { en: "Retention-led acquisition", sw: "Upatikanaji unaoendeshwa na uhifadhi" } },
      { label: { en: "Brand behavior", sw: "Tabia ya chapa" }, value: { en: "Polished, local, confident", sw: "Nadhifu, ya ndani, yenye kujiamini" } }
    ],
    chapters: [
      {
        id: "mkt-launch",
        title: { en: "Launch strategy", sw: "Mkakati wa uzinduzi" },
        summary: {
          en: "Launch is designed as a trust event, not merely an ad burst.",
          sw: "Uzinduzi umeundwa kama tukio la kujenga imani, si mlipuko wa matangazo pekee."
        },
        paragraphs: [
          {
            en: "The launch plan combines visible city presence, strategic institutional introductions, rider education, driver pride, and founder visibility. Marino should feel like a company arriving with structure, not a campaign passing through town.",
            sw: "Mpango wa uzinduzi unachanganya uwepo unaoonekana mjini, utambulisho wa kimkakati kwa taasisi, elimu kwa wasafiri, fahari ya madereva, na mwonekano wa waanzilishi. Marino inapaswa kuonekana kama kampuni inayowasili ikiwa na mfumo, si kampeni inayopita tu mjini."
          },
          {
            en: "This includes branded driver activation, launch-day service guarantees, partner endorsements, physical touchpoints in high-traffic zones, and a refined digital voice that mirrors the premium trust of the brand.",
            sw: "Hii inajumuisha uanzishaji wa madereva wenye chapa, dhamana za huduma siku ya uzinduzi, mapendekezo ya washirika, vituo vya kimwili katika maeneo yenye watu wengi, na sauti ya kidijitali iliyo makini inayolingana na uaminifu wa kiwango cha juu wa chapa."
          }
        ]
      }
    ]
  },
  {
    id: "roadmap",
    label: { en: "Growth Roadmap", sw: "Ramani ya Ukuaji" },
    eyebrow: { en: "Book Eight", sw: "Kitabu cha Nane" },
    title: {
      en: "A sequenced expansion plan from launch readiness to regional scale.",
      sw: "Mpango wa upanuzi uliopangwa kutoka utayari wa uzinduzi hadi ukubwa wa kikanda."
    },
    intro: {
      en: "Growth at Marino is not imagined as a straight line. It is a sequence of earned milestones: service proof, repeat demand, operational density, category recognition, and then expansion into adjacent geographies.",
      sw: "Ukuaji wa Marino haujawazi kama mstari wa moja kwa moja. Ni mfuatano wa hatua zinazostahiliwa: uthibitisho wa huduma, mahitaji yanayorudi, msongamano wa uendeshaji, kutambulika kwa sekta, na kisha upanuzi katika maeneo jirani."
    },
    purpose: {
      en: "This section maps phases, timing, market readiness, and what leadership must protect at each stage.",
      sw: "Sehemu hii inaweka ramani ya awamu, muda, utayari wa soko, na kile ambacho uongozi lazima ulinde katika kila hatua."
    },
    metrics: [
      { label: { en: "Phase one", sw: "Awamu ya kwanza" }, value: { en: "Musoma proof of model", sw: "Musoma uthibitisho wa mfano" } },
      { label: { en: "Phase two", sw: "Awamu ya pili" }, value: { en: "Lake Zone cluster expansion", sw: "Upanuzi wa mkusanyiko wa Kanda ya Ziwa" } },
      { label: { en: "Phase three", sw: "Awamu ya tatu" }, value: { en: "National and East African playbook", sw: "Mfumo wa taifa na Afrika Mashariki" } }
    ],
    chapters: [
      {
        id: "roadmap-phase",
        title: { en: "Phase-based scale plan", sw: "Mpango wa ukuaji kwa awamu" },
        summary: {
          en: "Expansion follows evidence, not excitement.",
          sw: "Upanuzi unafuata ushahidi, si msisimko."
        },
        paragraphs: [
          {
            en: "The first phase builds depth in Musoma through service quality, rider education, business accounts, and operational consistency. The second phase extends into nearby corridors only after the company has reliable dispatch logic, driver retention, and support maturity. The third phase adapts the model to larger population clusters with institutional partnerships and stronger technology automation.",
            sw: "Awamu ya kwanza inajenga kina Musoma kupitia ubora wa huduma, elimu kwa wasafiri, akaunti za biashara, na uthabiti wa uendeshaji. Awamu ya pili inaenea katika njia jirani baada ya kampuni kuwa na mantiki ya kuaminika ya ugawaji, uhifadhi wa madereva, na ukomavu wa usaidizi. Awamu ya tatu inarekebisha mfumo huo kwa makundi makubwa ya watu kwa ushirikiano wa taasisi na otomatiki ya teknolojia iliyo imara zaidi."
          },
          {
            en: "Every phase has a protection principle. In early scale, protect service. In regional scale, protect standards. In national scale, protect culture and data discipline. The roadmap is as much about what not to break as it is about where to go.",
            sw: "Kila awamu ina kanuni ya ulinzi. Katika ukuaji wa awali, linda huduma. Katika ukuaji wa kikanda, linda viwango. Katika ukuaji wa kitaifa, linda utamaduni na nidhamu ya data. Ramani ya ukuaji inahusu pia kile kisichopaswa kuvunjika sawa na mahali pa kwenda."
          }
        ]
      }
    ]
  },
  {
    id: "legal",
    label: { en: "Legal & Registration", sw: "Sheria na Usajili" },
    eyebrow: { en: "Book Nine", sw: "Kitabu cha Tisa" },
    title: {
      en: "Institutional readiness built on compliance, documentation, and stakeholder confidence.",
      sw: "Utayari wa taasisi uliyojengwa juu ya uzingatiaji, nyaraka, na uaminifu wa wadau."
    },
    intro: {
      en: "Transport is a trust-sensitive business. Legal hygiene is therefore not a back-office task; it is a visible part of the company’s credibility with drivers, riders, investors, and regulators.",
      sw: "Usafiri ni biashara inayohitaji imani kubwa. Kwa hiyo usafi wa kisheria si kazi ya nyuma ya pazia; ni sehemu inayoonekana ya uaminifu wa kampuni kwa madereva, wasafiri, wawekezaji, na wadhibiti."
    },
    purpose: {
      en: "This section defines the company’s documentation posture, regulatory seriousness, and legal roadmap for growth.",
      sw: "Sehemu hii inaeleza msimamo wa nyaraka za kampuni, uzito wa udhibiti, na ramani ya kisheria ya ukuaji."
    },
    metrics: [
      { label: { en: "Entity", sw: "Taasisi" }, value: { en: "Marino Transport Ltd", sw: "Marino Transport Ltd" } },
      { label: { en: "Priority", sw: "Kipaumbele" }, value: { en: "Compliance before scale", sw: "Uzingatiaji kabla ya ukuaji" } },
      { label: { en: "Legal posture", sw: "Msimamo wa kisheria" }, value: { en: "Documentation-led and investor-ready", sw: "Unaoongozwa na nyaraka na tayari kwa mwekezaji" } }
    ],
    chapters: [
      {
        id: "legal-structure",
        title: { en: "Corporate structure and compliance path", sw: "Muundo wa kampuni na njia ya uzingatiaji" },
        summary: {
          en: "Regulatory trust compounds as the company grows.",
          sw: "Uaminifu wa kisheria hujijenga kadri kampuni inavyokua."
        },
        paragraphs: [
          {
            en: "Marino is being built with the discipline expected of a company intending to raise capital, sign institutional partnerships, and scale into regulated mobility operations. That requires clean corporate records, robust shareholder documentation, clear operating agreements, and a compliance calendar that leadership actually uses.",
            sw: "Marino inajengwa kwa nidhamu inayotarajiwa kutoka kwa kampuni inayolenga kukusanya mtaji, kusaini ushirikiano wa taasisi, na kupanuka katika shughuli za uhamaji zilizo chini ya udhibiti. Hilo linahitaji rekodi safi za kampuni, nyaraka imara za wanahisa, makubaliano ya uendeshaji yaliyo wazi, na kalenda ya uzingatiaji ambayo uongozi hutumia kweli."
          }
        ]
      }
    ]
  },
  {
    id: "leadership",
    label: { en: "Team & Leadership", sw: "Timu na Uongozi" },
    eyebrow: { en: "Book Ten", sw: "Kitabu cha Kumi" },
    title: {
      en: "A founding team expected to operate with clarity, accountability, and long-range conviction.",
      sw: "Timu ya waanzilishi inayotarajiwa kuendesha kwa uwazi, uwajibikaji, na msimamo wa muda mrefu."
    },
    intro: {
      en: "Investors back judgment as much as they back markets. Marino’s leadership narrative is therefore built around responsibility, execution temperament, and the willingness to build a company that can survive scrutiny.",
      sw: "Wawekezaji huwekeza kwenye maamuzi sawa na wanavyowekeza kwenye masoko. Kwa hiyo simulizi la uongozi wa Marino limejengwa juu ya uwajibikaji, tabia ya utekelezaji, na utayari wa kujenga kampuni inayoweza kustahimili uchunguzi."
    },
    purpose: {
      en: "This section introduces founder intent, leadership responsibilities, and the governance philosophy behind Marino.",
      sw: "Sehemu hii inatambulisha dhamira ya waanzilishi, majukumu ya uongozi, na falsafa ya utawala nyuma ya Marino."
    },
    metrics: [
      { label: { en: "Leadership style", sw: "Mtindo wa uongozi" }, value: { en: "Hands-on, disciplined, mission-led", sw: "Wa karibu, wenye nidhamu, wenye kuongozwa na dhamira" } },
      { label: { en: "Founder focus", sw: "Mwelekeo wa waanzilishi" }, value: { en: "Execution over image", sw: "Utekelezaji kuliko mwonekano" } },
      { label: { en: "Governance ambition", sw: "Lengo la utawala" }, value: { en: "Institutional credibility", sw: "Uaminifu wa kitaasisi" } }
    ],
    chapters: [
      {
        id: "leader-team",
        title: { en: "Leadership mandate", sw: "Mamlaka ya uongozi" },
        summary: {
          en: "The leadership team must be trusted to tell the truth about the company while building it.",
          sw: "Timu ya uongozi lazima iaminike kusema ukweli kuhusu kampuni huku ikiijenga."
        },
        paragraphs: [
          {
            en: "Marino’s founders are expected to combine local intelligence with institutional discipline. Their role is not merely to inspire; it is to make hard decisions on hiring, capital use, quality standards, and market timing while keeping the company’s mission clear.",
            sw: "Waanzilishi wa Marino wanatarajiwa kuunganisha uelewa wa ndani na nidhamu ya taasisi. Jukumu lao si kuhamasisha pekee; ni kufanya maamuzi magumu kuhusu uajiri, matumizi ya mtaji, viwango vya ubora, na muda wa soko huku wakidumisha uwazi wa dhamira ya kampuni."
          },
          {
            en: "As the business grows, leadership quality will be measured by the strength of the operating system they build around themselves. A founder-led company becomes investable when it is no longer dependent on improvisation.",
            sw: "Kadri biashara inavyokua, ubora wa uongozi utapimwa kwa uimara wa mfumo wa uendeshaji wanaoujenga kuzunguka wao wenyewe. Kampuni inayoongozwa na waanzilishi huwa ya kuvutia uwekezaji pale inapokoma kutegemea kubahatisha."
          }
        ]
      }
    ]
  },
  {
    id: "future-vision",
    label: { en: "Future Vision", sw: "Dira ya Baadaye" },
    eyebrow: { en: "Book Eleven", sw: "Kitabu cha Kumi na Moja" },
    title: {
      en: "From transport company to trusted mobility infrastructure across East Africa.",
      sw: "Kutoka kampuni ya usafiri hadi miundombinu ya kuaminika ya uhamaji Afrika Mashariki."
    },
    intro: {
      en: "The future of Marino is not limited to ride-hailing. The long-term ambition is to become an operating layer for movement, earnings, and trusted transport access across multiple customer categories.",
      sw: "Mustakabali wa Marino hauishii katika usafiri wa maombi. Tamanio la muda mrefu ni kuwa tabaka la uendeshaji kwa harakati, mapato, na upatikanaji wa usafiri unaoaminika katika makundi mengi ya wateja."
    },
    purpose: {
      en: "This closing book describes the long-range ambition, platform extensions, and institutional legacy Marino intends to build.",
      sw: "Kitabu hiki cha mwisho kinaeleza tamanio la muda mrefu, upanuzi wa jukwaa, na urithi wa taasisi Marino inalenga kujenga."
    },
    metrics: [
      { label: { en: "Long-term vision", sw: "Dira ya muda mrefu" }, value: { en: "Regional mobility operating system", sw: "Mfumo wa kikanda wa uendeshaji wa uhamaji" } },
      { label: { en: "Expansion vectors", sw: "Njia za upanuzi" }, value: { en: "Passenger, fleet, logistics, finance", sw: "Abiria, magari, vifaa, fedha" } },
      { label: { en: "Legacy goal", sw: "Lengo la urithi" }, value: { en: "Reliable transport as a civic standard", sw: "Usafiri wa kuaminika kama kiwango cha kijamii" } }
    ],
    chapters: [
      {
        id: "future-platform",
        title: { en: "The platform beyond rides", sw: "Jukwaa zaidi ya safari" },
        summary: {
          en: "Marino can become infrastructure for trusted movement and income.",
          sw: "Marino inaweza kuwa miundombinu ya harakati na mapato yanayoaminika."
        },
        paragraphs: [
          {
            en: "Once Marino earns trust at the ride level, the company can extend into fleet services, route intelligence, school transport coordination, visitor mobility, light logistics, and financial services that stabilize driver earnings. The common thread is organized movement with accountable service.",
            sw: "Mara Marino itakapopata uaminifu katika kiwango cha safari, kampuni inaweza kupanuka katika huduma za magari, akili ya njia, uratibu wa usafiri wa shule, uhamaji wa wageni, vifaa nyepesi, na huduma za kifedha zinazotuliza mapato ya madereva. Uzi unaounganisha yote ni harakati zilizopangwa zenye huduma yenye uwajibikaji."
          },
          {
            en: "This is how Marino transitions from an app people use into an institution people rely on. The long-term value is not only in rides completed. It is in becoming part of how a region organizes movement with dignity.",
            sw: "Hivi ndivyo Marino inavyobadilika kutoka programu inayotumiwa na watu kuwa taasisi wanayoitegemea. Thamani ya muda mrefu haipo kwenye safari zinazokamilika pekee. Ipo katika kuwa sehemu ya jinsi eneo linavyopanga harakati kwa heshima."
          }
        ],
        quote: {
          en: "Our end state is not to be known as an app. It is to be trusted as transport infrastructure.",
          sw: "Mwisho tunaoulenga si kujulikana kama programu. Ni kuaminika kama miundombinu ya usafiri."
        }
      }
    ]
  }
];
