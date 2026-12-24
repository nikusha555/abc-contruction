import { LanguageCode } from '../../common/enums/language-code.enum';

export interface ServiceTranslationSeed {
  title: string;
  shortDescription: string;
  description: string;
}

export interface ServiceSeed {
  slug: string;
  sortOrder: number;
  translations: Record<LanguageCode, ServiceTranslationSeed>;
}

export const SERVICE_SEEDS: readonly ServiceSeed[] = [
  {
    slug: 'external-sewerage-networks',
    sortOrder: 1,
    translations: {
      [LanguageCode.English]: {
        title: 'External Sewerage Networks',
        shortDescription:
          'Construction of external sewerage networks, including pipelines, manholes and connections.',
        description:
          'Installation of external gravity and pressure sewerage pipelines, manholes and connections to the main network, carried out in accordance with the approved design and applicable construction standards.',
      },
      [LanguageCode.Georgian]: {
        title: 'გარე საკანალიზაციო ქსელები',
        shortDescription:
          'გარე საკანალიზაციო ქსელების მშენებლობა, მილსადენების, ჭებისა და მიერთებების ჩათვლით.',
        description:
          'გარე თვითდენითი და დაწნევითი საკანალიზაციო მილსადენების, ჭებისა და მაგისტრალურ ქსელთან მიერთებების მოწყობა დამტკიცებული პროექტისა და მოქმედი სამშენებლო ნორმების შესაბამისად.',
      },
      [LanguageCode.Russian]: {
        title: 'Наружные сети канализации',
        shortDescription:
          'Строительство наружных сетей канализации, включая трубопроводы, колодцы и подключения.',
        description:
          'Прокладка наружных самотёчных и напорных канализационных трубопроводов, устройство колодцев и подключение к магистральной сети в соответствии с утверждённым проектом и действующими строительными нормами.',
      },
    },
  },
  {
    slug: 'stormwater-drainage-systems',
    sortOrder: 2,
    translations: {
      [LanguageCode.English]: {
        title: 'Stormwater Drainage Systems',
        shortDescription:
          'Construction of stormwater drainage systems for the collection and discharge of surface water.',
        description:
          'Installation of storm sewers, rainwater inlets, drainage channels and manholes that collect surface runoff from roads, yards and building sites and convey it safely away, in accordance with the approved design.',
      },
      [LanguageCode.Georgian]: {
        title: 'სანიაღვრე სისტემები',
        shortDescription:
          'სანიაღვრე სისტემების მშენებლობა ზედაპირული წყლების შეგროვებისა და არინებისთვის.',
        description:
          'სანიაღვრე კოლექტორების, წყალმიმღები ცხაურების, სადრენაჟო არხებისა და ჭების მოწყობა, რომლებიც აგროვებს ზედაპირულ ჩამონადენს გზებიდან, ეზოებიდან და სამშენებლო ტერიტორიებიდან და უსაფრთხოდ არინებს მას, დამტკიცებული პროექტის შესაბამისად.',
      },
      [LanguageCode.Russian]: {
        title: 'Системы ливневой канализации',
        shortDescription:
          'Строительство систем ливневой канализации для сбора и отвода поверхностных вод.',
        description:
          'Устройство ливневых коллекторов, дождеприёмников, водоотводных лотков и колодцев для сбора поверхностного стока с дорог, дворов и строительных площадок и его безопасного отвода в соответствии с утверждённым проектом.',
      },
    },
  },
  {
    slug: 'drinking-water-supply-networks',
    sortOrder: 3,
    translations: {
      [LanguageCode.English]: {
        title: 'Drinking Water Supply Networks',
        shortDescription:
          'Construction of drinking water supply networks, from water mains to service connections.',
        description:
          'Installation of water mains and distribution pipelines, valve chambers and service connections for a reliable drinking water supply, with pressure testing and disinfection before commissioning.',
      },
      [LanguageCode.Georgian]: {
        title: 'სასმელი წყალმომარაგების ქსელები',
        shortDescription:
          'სასმელი წყალმომარაგების ქსელების მშენებლობა — მაგისტრალებიდან აბონენტურ შეერთებებამდე.',
        description:
          'წყალსადენის მაგისტრალური და გამანაწილებელი მილსადენების, ურდულების ჭებისა და აბონენტური შეერთებების მოწყობა სასმელი წყლით საიმედო მომარაგებისთვის, ექსპლუატაციაში გაშვებამდე ჰიდრავლიკური გამოცდითა და დეზინფექციით.',
      },
      [LanguageCode.Russian]: {
        title: 'Сети питьевого водоснабжения',
        shortDescription:
          'Строительство сетей питьевого водоснабжения — от магистралей до абонентских вводов.',
        description:
          'Прокладка магистральных и распределительных водопроводов, устройство колодцев с запорной арматурой и абонентских вводов для надёжного снабжения питьевой водой, с гидравлическими испытаниями и дезинфекцией перед вводом в эксплуатацию.',
      },
    },
  },
  {
    slug: 'road-construction',
    sortOrder: 4,
    translations: {
      [LanguageCode.English]: {
        title: 'Road Construction',
        shortDescription:
          'Construction and reconstruction of roads, from subgrade preparation to asphalt surfacing.',
        description:
          'Earthworks, subgrade preparation, sub-base and base courses and asphalt concrete pavement for roads, streets and driveways, carried out in accordance with the approved design and applicable road construction standards.',
      },
      [LanguageCode.Georgian]: {
        title: 'გზების მშენებლობა',
        shortDescription:
          'გზების მშენებლობა და რეკონსტრუქცია — ვაკისის მომზადებიდან ასფალტის საფარის დაგებამდე.',
        description:
          'მიწის სამუშაოები, ვაკისის მომზადება, ქვესაფუძვლისა და საფუძვლის ფენების მოწყობა და ასფალტბეტონის საფარის დაგება გზებზე, ქუჩებსა და მისასვლელებზე, დამტკიცებული პროექტისა და მოქმედი საგზაო ნორმების შესაბამისად.',
      },
      [LanguageCode.Russian]: {
        title: 'Строительство дорог',
        shortDescription:
          'Строительство и реконструкция дорог — от подготовки земляного полотна до укладки асфальта.',
        description:
          'Земляные работы, подготовка земляного полотна, устройство подстилающих слоёв и основания, укладка асфальтобетонного покрытия на дорогах, улицах и подъездах в соответствии с утверждённым проектом и действующими дорожными нормами.',
      },
    },
  },
  {
    slug: 'curbstone-installation',
    sortOrder: 5,
    translations: {
      [LanguageCode.English]: {
        title: 'Curbstone Installation',
        shortDescription: 'Installation of road and garden curbstones on a concrete base.',
        description:
          'Setting out and installation of road and garden curbstones on a concrete base to define the edges of carriageways, sidewalks, parking areas and landscaped zones.',
      },
      [LanguageCode.Georgian]: {
        title: 'ბორდიურების მონტაჟი',
        shortDescription: 'გზისა და ბაღის ბორდიურების მონტაჟი ბეტონის საფუძველზე.',
        description:
          'გზისა და ბაღის ბორდიურების დაკვალვა და მონტაჟი ბეტონის საფუძველზე სავალი ნაწილის, ტროტუარების, ავტოსადგომებისა და გამწვანებული ზონების კიდეების გასამიჯნად.',
      },
      [LanguageCode.Russian]: {
        title: 'Установка бордюрного камня',
        shortDescription: 'Установка дорожного и садового бордюрного камня на бетонное основание.',
        description:
          'Разбивка и установка дорожного и садового бордюрного камня на бетонное основание для оформления границ проезжей части, тротуаров, парковок и озеленённых зон.',
      },
    },
  },
  {
    slug: 'paving-works',
    sortOrder: 6,
    translations: {
      [LanguageCode.English]: {
        title: 'Paving Works',
        shortDescription:
          'Paving of sidewalks, squares, yards and parking areas with paving stones and slabs.',
        description:
          'Base preparation and laying of concrete paving stones and slabs for sidewalks, pedestrian zones, squares, yards and parking areas, with proper drainage slopes and a durable surface.',
      },
      [LanguageCode.Georgian]: {
        title: 'მოკირწყვლის სამუშაოები',
        shortDescription:
          'ტროტუარების, მოედნების, ეზოებისა და ავტოსადგომების მოკირწყვლა ფილებითა და ქვაფენილით.',
        description:
          'საფუძვლის მომზადება და ბეტონის ფილებისა და ქვაფენილის დაგება ტროტუარებზე, ფეხით მოსიარულეთა ზონებში, მოედნებზე, ეზოებსა და ავტოსადგომებზე, წყალარინების ქანობებისა და საფარის გამძლეობის გათვალისწინებით.',
      },
      [LanguageCode.Russian]: {
        title: 'Работы по мощению',
        shortDescription:
          'Мощение тротуаров, площадей, дворов и парковок тротуарной плиткой и брусчаткой.',
        description:
          'Подготовка основания и укладка бетонной тротуарной плитки и брусчатки на тротуарах, пешеходных зонах, площадях, дворах и парковках с соблюдением водоотводных уклонов и долговечности покрытия.',
      },
    },
  },
];
