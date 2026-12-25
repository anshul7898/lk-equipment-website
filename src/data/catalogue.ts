/**
 * Product catalogue.
 *
 * Every specification below is taken from L. K. Equipment's existing product
 * listings (www.lkequipment.in, captured December 2026). Prices, minimum order
 * quantities, brand fields, certification claims and values that contradict
 * each other have been left out. See docs/content-audit.md for the source of
 * each product and the details that still need the owner's confirmation.
 *
 * Products marked `origin: "catalogue"` group models from the printed product
 * catalogue (see catalogue-models.ts and docs/catalogue-audit.md); their
 * specifications are the model codes and sizes as printed.
 */
import { modelImagesFor, modelSpecs } from "./catalogue-models.ts";
import { imageSets, type ImageAsset } from "./images.generated.ts";

export type Lane = "cyan" | "yellow" | "red" | "green";

export type Spec = { label: string; value: string };

export type VariantTable = { caption: string; columns: string[]; rows: string[][] };

export type Product = {
  slug: string;
  name: string;
  category: CategorySlug;
  sub: string;
  summary: string;
  description: string[];
  specs: Spec[];
  variants?: VariantTable;
  applications: string[];
  /** Short phrase used in page titles, e.g. "FRP water slide manufacturer". */
  seoTitle?: string;
  seoDescription?: string;
  /** Old listing pages this product was built from. */
  sources: string[];
  /** Built from the printed catalogue alone: its specifications are the catalogue models. */
  origin?: "catalogue";
};

/** A question buyers ask, answered only with facts from the listings and the company profile. */
export type Faq = { question: string; answer: string };

export type GuidePoint = { title: string; text: string };

export type Subcategory = {
  slug: string;
  name: string;
  summary: string;
  /** The page's h1. Defaults to the name. */
  heading?: string;
  /** Page title, without the " | L. K. Equipment" suffix. */
  seoTitle: string;
  seoDescription: string;
  /** Paragraphs shown under the heading: what the range covers and how to choose. */
  intro: string[];
  faqs?: Faq[];
};

export type CategorySlug = "water-park-equipment" | "playground-equipment" | "outdoor-gym-equipment" | "park-furniture";

export type Category = {
  slug: CategorySlug;
  name: string;
  shortName: string;
  lane: Lane;
  summary: string;
  /** The page's h1. */
  heading: string;
  intro: string[];
  seoTitle: string;
  seoDescription: string;
  /** What a buyer should tell us, with the listed figures that help them plan. */
  guide: { title: string; points: GuidePoint[] };
  faqs: Faq[];
  subcategories: Subcategory[];
};

export const categories: Category[] = [
  {
    slug: "water-park-equipment",
    name: "Water park equipment",
    shortName: "Water parks",
    lane: "cyan",
    summary: "FRP water slides, aqua play stations, rain dance setups and complete water park projects.",
    heading: "Water park equipment manufacturer",
    intro: [
      "We make FRP water slides, aqua play stations and rain dance setups for resorts, amusement parks, farmhouses and public parks, and take on complete water park projects as design only, design and build, or turnkey work.",
      "Slide shapes, the number of slides and play station layouts are customised for each site. We supply from Nagpur, Maharashtra, to sites across India. Send your site plan or a rough sketch with your enquiry and we will suggest a layout.",
    ],
    seoTitle: "Water park equipment manufacturer in India",
    seoDescription:
      "FRP water slides, aqua play stations, kids water play setups, rain dance setups and turnkey water parks, from L. K. Equipment, Nagpur, for sites across India.",
    guide: {
      title: "Planning a water park or splash area",
      points: [
        {
          title: "The site and the pool",
          text: "Send the site plan or a sketch with dimensions, and tell us whether the pool exists or is still to be built. Slides and play stations are designed around it, and the slides in our range finish in a pool.",
        },
        {
          title: "Who will ride",
          text: "Tell us the age groups and how many visitors you expect at once. The kids water play setup is listed for 20 to 25 riders; the pendulum slide is listed for riders aged 18 to 45.",
        },
        {
          title: "The space you have",
          text: "The listed setups give a sense of scale: about 4,000 sq ft for a kids water play setup, about 6,000 sq ft for a mini water park, and 20,001 to 50,000 sq ft for the listed turnkey project.",
        },
        {
          title: "How much of the work we do",
          text: "Choose design only, design and build, or a turnkey project. Our design team prepares layouts and 3D renders, so you can review the design before fabrication starts.",
        },
      ],
    },
    faqs: [
      {
        question: "Do you supply water park equipment outside Maharashtra?",
        answer:
          "Yes. Our works are in Nagpur, and we supply water slides, aqua play stations and rain dance setups to sites across India. Equipment is packed to suit the journey and sent by road or by cargo.",
      },
      {
        question: "Can you build a complete water park?",
        answer:
          "Yes. We take on water parks as design only, design and build, or turnkey projects within India. One listed project covered 20,001 to 50,000 sq ft for up to 200 people, with a family slide, water slides, an activity pool, a tunnel slide and a filtration system.",
      },
      {
        question: "What are your water slides made of?",
        answer:
          "Our water slides are FRP (fibre-reinforced plastic). The listed pendulum slide, for example, is 8 mm thick FRP on a GI structure. The mini water park also uses roto-moulded LLDPE parts.",
      },
      {
        question: "Can the slides be designed for our site?",
        answer:
          "Yes. Slide shapes, the number of slides and lanes, heights and play station layouts are set during design for each site, and our team prepares drawings and 3D renders before fabrication.",
      },
      {
        question: "How much does water park equipment cost?",
        answer:
          "Prices depend on the type, size and number of slides, the materials, the quantity and the delivery location, so we quote each project separately. Send your site plan and requirements and we will reply with a quotation.",
      },
    ],
    subcategories: [
      {
        slug: "frp-water-slides",
        name: "FRP water slides",
        summary: "Multilane racers, tube, pendulum, wave and tower slides in FRP.",
        heading: "FRP water slides for water parks and resorts",
        seoTitle: "FRP water slide manufacturer in India",
        seoDescription:
          "Multilane racers, spiral tube slides, pendulum, wave and family slides and slide towers in FRP, designed for each site, from L. K. Equipment, Nagpur.",
        intro: [
          "Our water slides are made in FRP (fibre-reinforced plastic) and designed for each site: multilane racers with parallel lanes, open and enclosed spiral tube slides, a large pendulum half-pipe, wave and family slides, and towers that launch several slides from one platform.",
          "The listed models show the range of sizes: a 36 inch tube diameter for tube slides, about 125 ft of slide for the pendulum, and up to 30 ft of vertical height for a combination tower. Shape, height and the number of slides are set during design, and each slide finishes in a splash pool.",
        ],
        faqs: [
          {
            question: "Which water slide suits our park?",
            answer:
              "It depends on your riders and your space. Wave and family slides suit mixed age groups, multilane racers let a group race side by side, and the pendulum slide is listed for riders aged 18 to 45. Tell us about your visitors and the site, and we will suggest a mix.",
          },
          {
            question: "Can several slides share one tower?",
            answer:
              "Yes. A slide tower groups tube, wave and open slides around one staircase and start platform, which saves space and gives visitors a choice of rides from one climb. The listed combination slide has a maximum vertical height of 30 ft (9.1 m).",
          },
        ],
      },
      {
        slug: "aqua-play-stations",
        name: "Aqua play stations",
        summary: "Water play structures for splash pools, from kids setups to mini water parks.",
        heading: "Aqua play stations and kids water play equipment",
        seoTitle: "Aqua play stations for pools and water parks",
        seoDescription:
          "FRP aqua multiplay stations, kids water play setups and mini water parks with slides and splash features for shallow pools at resorts and water parks.",
        intro: [
          "Aqua play stations put slides, ladders, bridges and water features into one structure standing in shallow water, so many children can play at the same time. They are used at resorts, hotels, farmhouses, amusement parks and water parks.",
          "The range runs from a kids water play setup for 20 to 25 riders on about 4,000 sq ft, through a mini water park with 8 slides on about 6,000 sq ft, to a 50 x 50 ft aqua multiplay station 25 ft high. Layouts and themes are customised to the pool.",
        ],
      },
      {
        slug: "water-park-projects",
        name: "Water park projects",
        summary: "Design, design and build, and turnkey water parks.",
        seoTitle: "Water park projects: design, build and turnkey",
        seoDescription:
          "Complete water park projects from L. K. Equipment, Nagpur: design only, design and build, or turnkey, with slides, activity pools and filtration.",
        intro: [
          "We take on complete water parks within India as design only, design and build, or turnkey projects. The project page below describes what a listed project included and how our design team prepares layouts and 3D renders before fabrication.",
        ],
      },
      {
        slug: "rain-dance-and-water-features",
        name: "Rain dance and water features",
        summary: "Rain dance frames and FRP water features for pools and parks.",
        heading: "Rain dance setups and water features",
        seoTitle: "Rain dance and water features for pools and resorts",
        seoDescription:
          "Rain dance frames in GI pipe with 2 to 5 HP pumps, and FRP mushroom waterfall umbrellas, for resorts, hotels, water parks and pool sides.",
        intro: [
          "A rain dance area showers guests from an overhead frame of GI pipes and sprinklers, fed by a pump. Permanent setups for resorts, hotels and water parks use pumps of 2 to 5 HP and are listed with installation in 3 to 5 hours.",
          "Water features give a pool or play area a focal point. The mushroom waterfall umbrella pours a ring-shaped curtain of water from an 8 ft FRP top with a gelcoat finish, in colours that follow your theme.",
        ],
      },
    ],
  },
  {
    slug: "playground-equipment",
    name: "Playground equipment",
    shortName: "Playgrounds",
    lane: "yellow",
    summary: "Multiplay systems, slides, swings, see-saws, merry-go-rounds and climbers.",
    heading: "Playground equipment manufacturer",
    intro: [
      "Our playground range covers everything from a single slide for a play school to multiplay stations for 30 or more children in a municipal park. Frames are galvanised iron or mild steel; slides, seats and panels are FRP or roto-moulded LLDPE.",
      "Each product page lists the age group and capacity given for that product. Colours and sizes can be adapted for most items. We supply schools, parks, housing societies and resorts across India from our base in Nagpur.",
    ],
    seoTitle: "Playground equipment manufacturer in Nagpur, India",
    seoDescription:
      "Multiplay systems, FRP slides, swings, see-saws, merry-go-rounds and climbers for schools, parks, societies and resorts across India. L. K. Equipment, Nagpur.",
    guide: {
      title: "Planning a play area",
      points: [
        {
          title: "The age group",
          text: "Each product page gives the listed age group, from 2 to 5 years for the horse merry-go-round to 5 to 16 years for the net climber. Tell us who will use the play area so we can suggest suitable pieces.",
        },
        {
          title: "How many children",
          text: "Multiplay stations are listed for 5 to 10 children (the all-in-one combo set) up to more than 30 (larger LLDPE stations). Swings, see-saws and merry-go-rounds add capacity around them.",
        },
        {
          title: "The space",
          text: "Listed footprints include 18 x 12 ft for the combo set, 20 x 20 ft for the children's park multiplay station and about 10 x 8 ft for a two-seater swing. Send us the dimensions of the area.",
        },
        {
          title: "Materials and finish",
          text: "Frames are galvanised iron or mild steel, with FRP or roto-moulded LLDPE slides, seats and panels, finished in epoxy paint, powder coat or galvanising. Tell us if your tender names a material or finish.",
        },
      ],
    },
    faqs: [
      {
        question: "Do you supply playground equipment for schools and municipal parks?",
        answer:
          "Yes. Our playground equipment is listed for schools, play schools, public parks, residential societies, resorts and government and panchayat projects. Each product page shows where that item is used.",
      },
      {
        question: "Which age groups is your playground equipment for?",
        answer:
          "It depends on the item. Rocking boats are listed for 3 to 6 years, the 4 ft mini slide for 2 to 8 years, most slides and climbers for children up to 12, and the net climber for 5 to 16 years. Each product page gives the listed age group.",
      },
      {
        question: "What is the difference between FRP and LLDPE play equipment?",
        answer:
          "FRP (fibre-reinforced plastic) parts are moulded from glass fibre and resin; we use them for slides, seats, panels and figures on GI frames. LLDPE (linear low-density polyethylene) parts are roto-moulded plastic, used on our LLDPE multiplay stations, the children's park multiplay station and the rotary chair merry-go-round.",
      },
      {
        question: "Do you install the equipment?",
        answer:
          "Our team supports installation when the equipment reaches your site. Most playground pieces are fixed in the ground; rocking boats stand free.",
      },
      {
        question: "How is playground equipment priced?",
        answer:
          "Each order is quoted on the items, their sizes, the quantity and the delivery location. Send us your list or the size of the area, or use the quotation form.",
      },
    ],
    subcategories: [
      {
        slug: "multiplay-systems",
        name: "Multiplay systems",
        summary: "Play towers with slides, bridges, tunnels and activity panels.",
        heading: "Multiplay systems for parks and schools",
        seoTitle: "Multiplay playground equipment manufacturer",
        seoDescription:
          "FRP and LLDPE multiplay stations with slides, bridges, tunnels and climbers, for 5 to more than 30 children, for parks, schools and housing societies.",
        intro: [
          "A multiplay system, also called a multiplay station or play station, combines towers, slides, bridges, tunnels, climbers and activity panels in one structure, so a group of children can play together in a compact area.",
          "We build them on galvanised iron frames with FRP or roto-moulded LLDPE play components. Listed models range from the all-in-one combo set for 5 to 10 children on 18 x 12 ft, to the four-way canopy play station for 25 to 30 children, to larger LLDPE stations for more than 30. Layout, canopy shapes and colours are planned for each site.",
        ],
        faqs: [
          {
            question: "Should we choose an FRP or an LLDPE multiplay station?",
            answer:
              "Both are built on galvanised frames. FRP stations use moulded fibreglass slides and panels, with canopy shapes and colours that vary from project to project. LLDPE stations use roto-moulded plastic slides, panels and roofs in bright colours. Tell us about the site and the children, and we will suggest options in both.",
          },
          {
            question: "How many children can a multiplay station take?",
            answer:
              "Listed capacities run from 5 to 10 children for the all-in-one combo set, 20 to 25 for the FRP multiplay and children's park stations, 25 to 30 for the four-way canopy station, and above 30 for larger LLDPE models.",
          },
        ],
      },
      {
        slug: "slides",
        name: "Slides",
        summary: "Straight, spiral, wave, canopy, nursery, multi-lane and tube slides.",
        heading: "Playground slides",
        seoTitle: "FRP playground slides: straight, spiral and wave",
        seoDescription:
          "FRP straight, spiral, wave and canopy slides and nursery slide sets for parks, schools and play schools, from a 4 ft mini slide to a 12 ft jumbo set.",
        intro: [
          "Most of our playground slides are moulded in FRP and mounted on steel frames with ladders and platforms. Choose a straight slide from 4 ft to 10 ft, a spiral slide that fits a longer ride into an 8 x 5 ft footprint, a wave slide, a slide with a canopy roof, or the 12 ft jumbo nursery set with a straight slide and a roller slide.",
          "Listed age groups run from 2 to 8 years for the 4 ft mini slide to 4 to 14 years for the slide with canopy, so there are sizes for play schools as well as public parks.",
        ],
      },
      {
        slug: "swings",
        name: "Swings",
        summary: "Two-seater, arch, circular, party, canopy bench and multi-seat swings.",
        heading: "Playground swings",
        seoTitle: "Playground swing manufacturer: 2 to 6 seater swings",
        seoDescription:
          "Two-seater and arch swings with FRP seats, four-seater circular and party swings, and a six-seater canopy bench swing, on GI and steel frames.",
        intro: [
          "Our swings hang FRP or metal seats from painted GI or steel frames. The two-seater swing and the arch swings (two and four seater) are 9 ft high; the circular, party and canopy bench swings let three to six children ride together.",
          "Listed age groups are mostly 3 to 10 or 3 to 12 years, with the party swing listed for 5 to 15. Each product page gives the height, the area needed and the weight capacity where they are listed.",
        ],
      },
      {
        slug: "see-saws-and-rockers",
        name: "See-saws and rockers",
        summary: "Two-seater, multi-seater and double see-saws, rocking boats and spring riders.",
        heading: "See-saws and rocking boats",
        seoTitle: "Playground see-saws and rocking boats",
        seoDescription:
          "Two-seater, multi-seater and double see-saws with FRP seats on steel frames, and free-standing FRP rocking boats for children aged 3 to 6.",
        intro: [
          "Our see-saws have FRP seats on mild steel or galvanised frames: a single-beam two-seater, a double see-saw with two seats at each end, and a multi-seater with four seats on crossed beams.",
          "Rocking boats are free-standing FRP boats that two or four small children rock with their own weight. They are listed for ages 3 to 6, for play schools, primary schools and parks.",
        ],
      },
      {
        slug: "merry-go-rounds",
        name: "Merry-go-rounds",
        summary: "Rotary chair, star, duck, horse, standing, seating and platform models.",
        heading: "Merry-go-rounds",
        seoTitle: "Playground merry-go-rounds: 4 and 6 seater",
        seoDescription:
          "Rotary chair, star, duck, horse, standing and four-seater merry-go-rounds in GI and iron with FRP or LLDPE seats, for parks, schools and play schools.",
        intro: [
          "Our merry-go-rounds carry four to six children on LLDPE chairs, FRP seats or FRP figures such as ducks and horses, on GI or iron frames. The standing model is a 6 ft round platform with handrails.",
          "The duck and horse models are listed for children from 2 years, and the standing and four-seater models for 5 to 12 years. Most listed models are 5 or 6 ft in diameter, and colours and designs can be customised.",
        ],
      },
      {
        slug: "climbers",
        name: "Climbers",
        summary: "Rainbow, ring, letter, globe, spider, dome and net climbers, and activity climbing frames.",
        heading: "Playground climbers",
        seoTitle: "Playground climbers: rainbow, dome, net and ring",
        seoDescription:
          "Rainbow, Roman ring, A-B-C letter, globe, spider, dome and rope net climbers in GI and steel for parks, schools and play areas.",
        intro: [
          "Our climbers are frames of GI or steel pipe that children climb over, through or hang from: a rainbow arch, Roman rings, ladder frames shaped as letters, a globe, a spider frame, a dome and a rope net.",
          "Most are listed for children aged 5 to 12, and the net climber for 5 to 16. The letter, globe and spider climbers take 5 to 12 children at a time, depending on the model, with powder-coated, epoxy-painted or anticorrosion finishes.",
        ],
      },
    ],
  },
  {
    slug: "outdoor-gym-equipment",
    name: "Outdoor gym equipment",
    shortName: "Outdoor gyms",
    lane: "red",
    summary: "Air walkers, twisters, cross trainers, surf boards, rowers and complete park gyms.",
    heading: "Outdoor gym equipment manufacturer",
    intro: [
      "Our outdoor gym stations, often called open gyms or green gyms, are built for open-air use in parks, housing societies, schools and campuses. They are manual machines in B-class heavy pipe, finished in powder coat, epoxy paint or zinc plating, and fixed to the ground.",
      "Order single stations or a complete set planned for your park. We supply them from Nagpur to sites across India.",
    ],
    seoTitle: "Outdoor and open gym equipment manufacturer in India",
    seoDescription:
      "Open green gym equipment for parks, societies and schools: air walkers, twisters, cross trainers, surf boards, rowers and complete park gyms, from Nagpur.",
    guide: {
      title: "Planning an open gym",
      points: [
        {
          title: "The users",
          text: "Listed stations are for teens and adults. The surf board is listed for users aged 12 to 60, and the air walkers for users up to 100 or 120 kg, depending on the model.",
        },
        {
          title: "How many people at once",
          text: "Single-user stations such as the rider and the rower suit small spaces. The double air walker, double surf board and triple twister let two or three people exercise together.",
        },
        {
          title: "The area",
          text: "Stations are ground or floor mounted. Send us the size of the area, and we will plan a set of stations to fit it.",
        },
        {
          title: "Finish",
          text: "Stations are built in B-class heavy pipe with zinc-plated, epoxy-painted or powder-coated finishes. Tell us if your tender names a finish.",
        },
      ],
    },
    faqs: [
      {
        question: "What is an open gym or green gym?",
        answer:
          "It is a set of manual exercise stations installed outdoors, usually in a public park, housing society or campus, that people use without electricity. Our stations are built in B-class heavy pipe and fixed to the ground.",
      },
      {
        question: "Which outdoor gym equipment do you make?",
        answer:
          "Single and double air walkers, cross trainers, triple twisters, double surf boards, rowers, riders and multi-station units. Our park gym setups combine these and can also include outdoor cycles and push-up bars.",
      },
      {
        question: "Can you supply a complete gym for a park or society?",
        answer:
          "Yes. We put a set of stations together to suit the space and the users, and supply it as one area. Send us the size of the area and who will use it.",
      },
      {
        question: "Do the machines need electricity?",
        answer: "No. They are manual stations worked by the user's own movement.",
      },
      {
        question: "How much does an outdoor gym cost?",
        answer:
          "It depends on the number and type of stations, the finish, the quantity and the delivery location. Send your list or the size of the area and we will send a quotation.",
      },
    ],
    subcategories: [
      {
        slug: "walkers-and-trainers",
        name: "Walkers and cross trainers",
        summary: "Air walkers, cross trainers, a sky walker, a roller treadmill and an exo cycle.",
        heading: "Air walkers and cross trainers",
        seoTitle: "Outdoor air walkers and cross trainers",
        seoDescription:
          "Single and double air walkers (sky walkers) and outdoor cross trainers for parks, housing societies and open gyms, for users up to 120 kg. L. K. Equipment.",
        intro: [
          "Air walkers and cross trainers are the cardio stations of an outdoor gym. On an air walker the user strides on swinging footplates, a low-impact walking movement; the cross trainer adds arm movement for a full-body workout.",
          "The double air walker, also called a sky walker, lets two people exercise at once on one frame with a 100 mm main pipe. Listed walkers take users up to 100 or 120 kg, depending on the model.",
        ],
      },
      {
        slug: "strength-and-mobility",
        name: "Strength and mobility stations",
        summary: "Twisters, surf boards, rowers, riders, press stations, wheels, bars and multi-station units.",
        heading: "Strength and mobility stations",
        seoTitle: "Outdoor gym strength and mobility stations",
        seoDescription:
          "Triple twisters, double surf boards, outdoor rowers, riders and multi-station units in B-class heavy GI pipe for parks, societies and school grounds.",
        intro: [
          "These stations work the waist, back, arms and legs: the triple twister for three users at once, the double surf board for side-to-side movement, the rower and the rider for pulling and pushing, and multi-station units that group several exercises around one frame.",
          "All are built in B-class heavy pipe, ground mounted and finished in powder coat or epoxy paint. The surf board is listed for users aged 12 to 60.",
        ],
      },
      {
        slug: "park-gym-setups",
        name: "Complete park gyms",
        summary: "Full sets of stations planned for a park or society.",
        seoTitle: "Complete park gyms for parks and societies",
        seoDescription:
          "Complete outdoor gyms for parks, housing societies and campuses, planned from our range of open gym stations and supplied as one area. L. K. Equipment.",
        intro: [
          "For a park, housing society or campus we plan a full set of stations together, chosen to suit the space and the users. The page below lists the stations we combine and the finishes available.",
        ],
      },
    ],
  },
  {
    slug: "park-furniture",
    name: "Park furniture and amenities",
    shortName: "Park furniture",
    lane: "green",
    summary: "Park benches, dustbins, gazebos, FRP cabins and urinals, and mobile toilet vans.",
    heading: "Park benches, dustbins, gazebos and FRP toilets",
    intro: [
      "Three-seater benches for parks, gardens, campuses, railway stations, hospitals and bus stands, in cast iron with slatted seats or in moulded FRP, supplied from Nagpur to sites across India.",
      "Our printed catalogue adds more bench models, picnic and desk benches, dustbins in animal and novelty shapes, gazebos, FRP cabins and urinals, and mobile toilet vans. Each is listed below with its model code and size as printed.",
    ],
    seoTitle: "Park benches, dustbins, gazebos and FRP toilets",
    seoDescription:
      "Cast iron, FRP and MS park benches, novelty dustbins, gazebos, FRP cabins and urinals, and mobile toilet vans for parks and public places. L. K. Equipment.",
    guide: {
      title: "Which bench to choose",
      points: [
        {
          title: "Cast iron park bench",
          text: "A slatted seat and backrest on decorative cast iron side legs, with armrests. 5 ft (1524 mm) long, listed as weather resistant and easy to maintain.",
        },
        {
          title: "FRP strip bench with cast iron frame",
          text: "FRP strips in a brown, textured finish on a cast iron frame, with backrest and armrests. 1500 mm long.",
        },
        {
          title: "FRP garden bench",
          text: "A one-colour moulded FRP bench, 5 ft long, with a backrest and no armrests, fixed in the ground. Assembly is required on site.",
        },
      ],
    },
    faqs: [
      {
        question: "Where are these benches used?",
        answer:
          "They are made for outdoor public places: parks, gardens, railway stations, bus stands, hospitals, schools and office campuses, as listed on each product page.",
      },
      {
        question: "Do you take bulk and tender orders for benches?",
        answer:
          "Yes. Benches are quoted on quantity and delivery location. For a tender or a large order, send the specification and the quantity, and we will tell you what we can supply against it.",
      },
    ],
    subcategories: [
      {
        slug: "benches",
        name: "Benches",
        summary: "Cast iron, FRP strip, FRP, MS, picnic and desk benches.",
        heading: "Park benches",
        seoTitle: "Park benches: cast iron, FRP and MS benches",
        seoDescription: "Cast iron, FRP strip, FRP and MS park benches, picnic benches and desk benches for parks, gardens, campuses and public places, from L. K. Equipment.",
        intro: [
          "Our three-seater benches come in cast iron with slatted seats, FRP strips on a cast iron frame, or moulded FRP.",
          "Our printed catalogue lists fifteen bench models from 3 ft to 7 ft long, including MS benches, a perforated bench, a backless sleek bench, a picnic bench with its table and a desk bench.",
        ],
      },
      {
        slug: "dustbins",
        name: "Dustbins",
        summary: "Dustbins shaped as animals, an ice cream cone and a pencil, and a hanging bin.",
        heading: "Animal and novelty dustbins",
        seoTitle: "Park dustbins in animal and novelty shapes",
        seoDescription: "Dustbins for parks and schools shaped as an ice cream cone, a monkey, rabbits, an elephant, a penguin and a pencil, from the L. K. Equipment catalogue.",
        intro: ["Dustbins from our printed catalogue, most of them moulded figures. Heights are printed for each model."],
      },
      {
        slug: "gazebos",
        name: "Gazebos",
        summary: "A gazebo, a square gazebo and a hexagonal gazebo.",
        seoTitle: "Gazebos for parks, resorts and townships",
        seoDescription: "Gazebos for parks, resorts and townships: two 10 x 10 models, one of them square, and a hexagonal gazebo, from the L. K. Equipment catalogue.",
        intro: ["Three gazebo models from our printed catalogue, with the sizes as printed."],
      },
      {
        slug: "toilets-and-cabins",
        name: "FRP toilets and cabins",
        summary: "FRP cabins and urinals, and mobile toilet vans with 4 to 10 seats.",
        heading: "FRP cabins, urinals and mobile toilet vans",
        seoTitle: "FRP cabins, urinals and mobile toilet vans",
        seoDescription: "FRP cabins, multi-urinals, single and double FRP urinals, and mobile toilet vans with 4, 6, 8 and 10 seats, from the L. K. Equipment catalogue.",
        intro: [
          "FRP cabins and urinals, and mobile toilet vans built on wheeled trailers, from our printed catalogue. Model codes and sizes are as printed; the catalogue prints no sizes for the vans.",
        ],
      },
    ],
  },
];

const AGE = "Age group (listed)";

/** Who the printed catalogue says the company supplies (About us page). */
const CATALOGUE_CUSTOMERS = ["Public and international schools", "Builders' townships", "Hotels and resorts", "Government and public sector", "Private and corporate sector", "NGOs"];
const CATALOGUE_QUOTE = "The model codes and sizes below are as printed in the catalogue. Quote the model code in your enquiry; your quotation confirms the size, materials and colours.";
const CATALOGUE_GYM = "The catalogue prints model codes but no sizes for its green gym equipment, so sizes are given in your quotation.";

export const products: Product[] = [
  // ---------------------------------------------------------------- Water park
  {
    slug: "multilane-racer-slide",
    name: "Multilane racer slide",
    category: "water-park-equipment",
    sub: "frp-water-slides",
    summary: "Parallel FRP lanes from one start platform, so a group of riders can race down side by side.",
    description: [
      "A multilane racer puts several FRP lanes side by side on one structure, each lane in its own colour, all starting from a shared platform.",
      "The number of lanes, the length and the height are set during design to suit your site and the number of visitors you expect.",
    ],
    specs: [
      { label: "Material", value: "FRP (fibre-reinforced plastic)" },
      { label: "Number of lanes", value: "Customised for each project" },
      { label: "Installation", value: "Outdoor" },
    ],
    applications: ["Water parks", "Resorts", "Amusement parks"],
    seoTitle: "Multilane racer water slide (FRP)",
    seoDescription:
      "FRP multilane racer water slides with side-by-side lanes, designed to suit your site. Made by L. K. Equipment, Nagpur. Request a quote.",
    sources: ["water-park-slides.html#out-door-water-slide", "water-park-equipment.html#water-park-equipment"],
  },
  {
    slug: "spiral-tube-slide",
    name: "Spiral and tube slides",
    category: "water-park-equipment",
    sub: "frp-water-slides",
    summary: "Open and enclosed FRP tube slides that spiral down from a tower into a pool.",
    description: [
      "Tube slides wind down from a tower in open or closed FRP sections and finish in a splash pool. Several tubes can share one tower, as in the installations shown here.",
      "The listed tube slide has a 36 inch tube diameter. Shape and the number of slides are customised for each project.",
    ],
    specs: [
      { label: "Material", value: "FRP" },
      { label: "Tube diameter (listed model)", value: "36 in" },
      { label: "Exit", value: "Pool" },
      { label: "Shape and number of slides", value: "Customised" },
    ],
    applications: ["Water parks", "Resorts"],
    seoTitle: "FRP spiral tube water slides",
    seoDescription:
      "Open and enclosed FRP spiral tube water slides that finish in a pool, customised for each water park. L. K. Equipment, Nagpur.",
    sources: ["water-park-slides.html#frp-water-park-slides", "water-park-slides.html#water-slides-frp"],
  },
  {
    slug: "pendulum-slide",
    name: "Pendulum slide",
    category: "water-park-equipment",
    sub: "frp-water-slides",
    summary: "A large FRP half-pipe slide for adult riders, about 125 ft long on a GI steel structure.",
    description: [
      "The listed pendulum slide is about 125 ft long, made from 8 mm thick FRP and supported on a GI structure built with ISI pipes.",
      "It is meant for riders aged 18 to 45 and ends in a pool. The photographs show the structure during installation and after completion.",
    ],
    specs: [
      { label: "Length (listed model)", value: "About 125 ft" },
      { label: "FRP thickness", value: "8 mm" },
      { label: "Support structure", value: "GI structure, ISI pipes" },
      { label: "Rider age group", value: "18 to 45 years" },
      { label: "Exit", value: "Pool" },
      { label: "Installation", value: "Outdoor" },
    ],
    applications: ["Water parks", "Large resorts"],
    seoTitle: "Pendulum water slide (FRP half-pipe)",
    seoDescription:
      "FRP pendulum half-pipe water slide, about 125 ft long, 8 mm FRP on a GI structure, for riders aged 18 to 45. L. K. Equipment, Nagpur.",
    sources: ["water-park-slides.html#swimming-pool-water-slide"],
  },
  {
    slug: "wave-family-slide",
    name: "Wave and family slides",
    category: "water-park-equipment",
    sub: "frp-water-slides",
    summary: "Open FRP slides with wave profiles, for families and mixed age groups.",
    description: [
      "Wave slides add a series of humps to an open FRP chute, giving riders a rolling descent into the pool. Wider family versions take more than one rider at a time.",
      "They can stand alone on a tower or form part of a combined slide complex.",
    ],
    specs: [
      { label: "Material", value: "FRP" },
      { label: "Exit", value: "Pool" },
      { label: "Installation", value: "Outdoor" },
      { label: AGE, value: "All age groups" },
    ],
    applications: ["Water parks", "Resorts", "Amusement parks"],
    seoTitle: "FRP wave and family water slides",
    seoDescription: "Open FRP wave slides and wide family slides for water parks and resorts, from L. K. Equipment, Nagpur.",
    sources: ["water-park-equipment.html#water-park-equipment-manufacturing", "water-park-equipment.html#rain-dance-water-park-equipment"],
  },
  {
    slug: "slide-tower",
    name: "Slide towers and combination slides",
    category: "water-park-equipment",
    sub: "frp-water-slides",
    summary: "Several FRP slides launched from one tower and designed together as one attraction.",
    description: [
      "A slide tower groups tube, wave and open slides around one staircase and start platform, which saves space and gives visitors a choice of rides from one climb.",
      "The listed combination slide has a maximum vertical height of 30 ft (9.1 m). Tower design follows the client's requirements.",
    ],
    specs: [
      { label: "Type", value: "Combination and tower slides" },
      { label: "Maximum vertical height (listed model)", value: "30 ft (9.1 m)" },
      { label: "Material", value: "FRP" },
      { label: "Exit", value: "Pool" },
      { label: "Rider capacity", value: "Above 10 persons" },
      { label: "Design", value: "As per client requirements" },
    ],
    applications: ["Water parks", "Resorts", "Amusement parks"],
    seoTitle: "Water slide towers and combination slides",
    seoDescription:
      "FRP combination water slides and slide towers up to 30 ft vertical height, designed to client requirements. L. K. Equipment, Nagpur.",
    sources: ["water-park.html#frp-water-park-slides", "water-park.html#water-park-equipment"],
  },
  {
    slug: "aqua-multiplay-station",
    name: "Aqua multiplay station",
    category: "water-park-equipment",
    sub: "aqua-play-stations",
    summary: "A multi-level water play structure with slides, ladders and water features in a shallow splash pool.",
    description: [
      "Aqua multiplay stations combine slides, ladders, bridges and water features in one fibreglass structure, so many children can play at once in shallow water.",
      "The listed model covers 50 x 50 ft and stands 25 ft high. Layouts are customised to the pool and the theme.",
    ],
    specs: [
      { label: "Material", value: "Fibreglass (FRP)" },
      { label: "Size (listed model)", value: "50 x 50 ft, 25 ft high" },
      { label: "Rider capacity", value: "Above 10 persons" },
      { label: AGE, value: "All age groups" },
      { label: "Installation", value: "Outdoor" },
    ],
    applications: ["Water parks", "Resorts"],
    seoTitle: "Aqua multiplay station for water parks",
    seoDescription:
      "Fibreglass aqua multiplay stations with slides and water features for splash pools, customised to your pool. L. K. Equipment, Nagpur.",
    sources: ["water-park-slides.html#aqua-multi-play-station", "water-park.html#water-multiplay-stations"],
  },
  {
    slug: "kids-water-play-setup",
    name: "Kids water play setup",
    category: "water-park-equipment",
    sub: "aqua-play-stations",
    summary: "A compact FRP water play area with small slides and splash features for 20 to 25 riders.",
    description: [
      "A smaller aqua play station planned around children, with low slides, ladders and themed figures in a shallow pool.",
      "The listed setup needs a minimum area of about 4,000 sq ft and takes 20 to 25 riders at a time. Design is customised for each site.",
    ],
    specs: [
      { label: "Rider capacity", value: "20 to 25 people" },
      { label: "Minimum area", value: "4,000 sq ft" },
      { label: "Material", value: "FRP" },
      { label: "Exit", value: "Pool" },
      { label: "Design", value: "Customised" },
    ],
    applications: ["Resort and hotel pools", "Water parks", "Amusement parks"],
    seoTitle: "Kids water park play equipment",
    seoDescription:
      "FRP kids water play setups for 20 to 25 riders on about 4,000 sq ft, customised for resorts and water parks. L. K. Equipment, Nagpur.",
    sources: ["water-multiple-station.html#water-park-equipment-setup-for-kids"],
  },
  {
    slug: "mini-water-park",
    name: "Mini water park",
    category: "water-park-equipment",
    sub: "aqua-play-stations",
    summary: "A small water park package with eight slides and play features on about 6,000 sq ft.",
    description: [
      "For sites that want a full water play area in a small footprint, the mini water park combines an aqua play station with several slides in one pool.",
      "The listed set uses GRP (FRP) and roto-moulded LLDPE parts, covers about 6,000 sq ft (70 x 80 ft), has 8 slides and a maximum height of 20 ft.",
    ],
    specs: [
      { label: "Area (listed set)", value: "About 6,000 sq ft (70 x 80 ft)" },
      { label: "Number of slides", value: "8" },
      { label: "Maximum height", value: "20 ft" },
      { label: "Materials", value: "GRP (FRP) and roto-moulded LLDPE" },
      { label: "Rider capacity", value: "Above 10 persons" },
      { label: "Design", value: "Customised" },
    ],
    applications: ["Resorts", "Farmhouses", "Amusement parks", "Water parks"],
    seoTitle: "Mini water park equipment setup",
    seoDescription:
      "Mini water park with 8 slides and an aqua play station on about 6,000 sq ft, in FRP and LLDPE. L. K. Equipment, Nagpur.",
    sources: ["mini-water-park.html#water-park-equipment", "amusement-park.html#mini-water-park-equipment-setup"],
  },
  {
    slug: "turnkey-water-park",
    name: "Water park design and turnkey projects",
    category: "water-park-equipment",
    sub: "water-park-projects",
    summary: "Planning, design and build of complete water parks, from one splash pool to a park with several slides.",
    description: [
      "We take on water park work in three ways: design only, design and build, or a full turnkey project. A listed project of this type covered 20,001 to 50,000 sq ft for up to 200 people, with a family slide, water slides, an activity pool, a tunnel slide and a filtration system.",
      "Our design team prepares layouts and 3D renders before fabrication starts, like the examples shown here. Projects are taken up within India.",
    ],
    specs: [
      { label: "Service options", value: "Design only, design and build, turnkey" },
      { label: "Rides in the listed project", value: "Family slide, water slides, activity pool, tunnel slide" },
      { label: "Area of the listed project", value: "20,001 to 50,000 sq ft" },
      { label: "Capacity of the listed project", value: "Up to 200 people" },
      { label: "Water treatment", value: "Filtration system" },
      { label: "Project location", value: "Within India" },
    ],
    applications: ["Resorts", "Amusement parks", "Farmhouses", "Public parks"],
    seoTitle: "Turnkey water park design and construction",
    seoDescription:
      "Water park projects as design only, design and build or turnkey, with slides, activity pools and filtration, anywhere in India. L. K. Equipment, Nagpur.",
    sources: ["water-park-equipment.html#water-park-equipment", "water-park.html#frp-water-park-slides"],
  },
  {
    slug: "rain-dance-setup",
    name: "Rain dance setup",
    category: "water-park-equipment",
    sub: "rain-dance-and-water-features",
    summary: "Overhead sprinkler frames in GI pipe for resorts, water parks and hotels, with pumps from 2 to 5 HP.",
    description: [
      "A rain dance area showers guests from an overhead frame of GI pipes and sprinklers. Permanent setups are built for resorts, water parks and hotels, with installation in 3 to 5 hours and service across India.",
      "Rental setups for parties and college events are listed for use within the city, covering up to 400 sq ft with a water tank of up to 2,000 litres and a pump of up to 2 HP.",
    ],
    specs: [
      { label: "Structure", value: "GI pipe frame" },
      { label: "Pump, permanent setup", value: "2 to 5 HP" },
      { label: "Installation time, permanent setup", value: "3 to 5 hours" },
      { label: "Service region, permanent setup", value: "All India" },
      { label: "Area, rental setup", value: "Up to 400 sq ft" },
      { label: "Water tank, rental setup", value: "Up to 2,000 L" },
      { label: "Pump, rental setup", value: "Up to 2 HP" },
      { label: "Service region, rental setup", value: "Within city" },
    ],
    applications: ["Resorts", "Water parks", "Hotels", "Party and college events"],
    seoTitle: "Rain dance setup manufacturer and installer",
    seoDescription:
      "Permanent rain dance setups in GI pipe with 2 to 5 HP pumps for resorts, water parks and hotels, plus rental event setups. L. K. Equipment, Nagpur.",
    sources: ["rain-dance-setup-and-installation-service.html#rain-dance-setup", "rain-dance.html#rain-dance-setup"],
  },
  {
    slug: "mushroom-waterfall-umbrella",
    name: "Mushroom waterfall umbrella",
    category: "water-park-equipment",
    sub: "rain-dance-and-water-features",
    summary: "An 8 ft FRP mushroom that pours a curtain of water, for pool sides, water parks and play areas.",
    description: [
      "Water flows over the edge of the FRP top and falls as a ring-shaped curtain. The top has a gelcoat finish and the colours can follow your theme.",
      "The listed size is 8 ft in diameter and 8 ft high, on an MS structure, floor mounted.",
    ],
    specs: [
      { label: "Diameter", value: "8 ft" },
      { label: "Height", value: "8 ft" },
      { label: "Structure", value: "MS (mild steel)" },
      { label: "Top", value: "FRP, gelcoat finish" },
      { label: "Water feature", value: "Waterfall type" },
      { label: "Installation", value: "Floor mounted" },
      { label: "Colour", value: "Custom theme" },
    ],
    applications: ["Pool sides", "Water parks", "Gardens and parks", "Playgrounds"],
    seoTitle: "Mushroom waterfall umbrella for pools",
    seoDescription:
      "8 ft FRP mushroom waterfall umbrella with gelcoat finish on an MS structure, for pools and water parks. L. K. Equipment, Nagpur.",
    sources: ["swimming-pool.html#swimming-pool-mushroom-umbrella"],
  },

  // ---------------------------------------------------------- Multiplay systems
  {
    slug: "frp-multiplay-station",
    name: "FRP multiplay stations",
    category: "playground-equipment",
    sub: "multiplay-systems",
    summary: "GI-framed play towers with FRP slides, bridges and activity panels for 20 to 25 children at a time.",
    description: [
      "These multiplay stations combine towers, canopies, bridges and several slides (spiral, straight and wave) on a galvanised iron frame, planned around the space, the age group and the number of children.",
      "Listed models have five or more slides, take 20 to 25 children and are fixed in the ground. Canopy shapes and colours vary from project to project, as the photographs show.",
    ],
    specs: [
      { label: "Main structure", value: "Galvanised iron (GI)" },
      { label: "Play components", value: "FRP" },
      { label: "Slides", value: "5 or more: spiral, straight and wave" },
      { label: "Components", value: "Slides, bridge, activity panel, tunnel" },
      { label: "Kids capacity", value: "20 to 25 children" },
      { label: "Installation", value: "In-ground mount" },
    ],
    applications: ["Parks", "Schools", "Residential societies", "Resorts and hotels", "Government and panchayat projects"],
    seoTitle: "FRP multiplay station for parks and schools",
    seoDescription:
      "GI-framed FRP multiplay stations with spiral, straight and wave slides for 20 to 25 children. Made by L. K. Equipment, Nagpur. Request a quote.",
    sources: ["children-park-equipment.html#outdoor-playground-multiplay-station", "multiplay-playground-equipment.html#multi-play-station"],
  },
  {
    slug: "children-park-multiplay-station",
    name: "Children's park multiplay station",
    category: "playground-equipment",
    sub: "multiplay-systems",
    summary: "A 20 x 20 ft play structure with four slides, a climber and a bridge, for 20 to 25 children.",
    description: [
      "This listed model packs four slides, an activity panel, a bridge and a climber into a 20 x 20 ft footprint, 12 ft high. Play components are roto-moulded LLDPE on a GI main structure.",
      "It suits public parks and school grounds where many children play at the same time.",
    ],
    specs: [
      { label: "Size", value: "20 x 20 ft, 12 ft high" },
      { label: "Slides", value: "4" },
      { label: "Components", value: "Slides, activity panel, bridge, climber" },
      { label: "Play components", value: "LLDPE, roto-moulded" },
      { label: "Main structure", value: "GI" },
      { label: "Kids capacity", value: "20 to 25 children" },
      { label: "Ideal age group", value: "5 to 12 years" },
    ],
    applications: ["Public parks", "Schools", "Residential societies"],
    seoTitle: "Children's park multiplay station 20 x 20 ft",
    seoDescription:
      "Children's park multiplay station, 20 x 20 x 12 ft, with 4 slides, a climber and a bridge for 20 to 25 children. L. K. Equipment, Nagpur.",
    sources: ["multiplay-playground-equipment.html#children-park-multi-play-station"],
  },
  {
    slug: "four-way-canopy-play-station",
    name: "Four-way canopy play station",
    category: "playground-equipment",
    sub: "multiplay-systems",
    summary: "A large FRP play station under four canopies with five or more slides, for 25 to 30 children.",
    description: [
      "Four canopy-topped towers are linked by bridges and tunnels, with slides leaving in different directions. The listed model is 18 x 15 ft and 15 ft high on a GI main structure.",
      "With room for 25 to 30 children, it is sized for busy parks and schools.",
    ],
    specs: [
      { label: "Size", value: "18 x 15 ft, 15 ft high" },
      { label: "Slides", value: "5 or more" },
      { label: "Components", value: "Slides, activity panel, bridge, tunnel" },
      { label: "Play components", value: "FRP" },
      { label: "Main structure", value: "GI" },
      { label: "Kids capacity", value: "25 to 30 children" },
      { label: "Ideal age group", value: "5 to 12 years" },
    ],
    applications: ["Parks", "Schools", "Residential societies", "Resorts"],
    seoTitle: "Four-way canopy play station",
    seoDescription:
      "Four-way canopy multiplay station in FRP on a GI frame, 18 x 15 x 15 ft, five or more slides, for 25 to 30 children. L. K. Equipment.",
    sources: ["original-pics-at-site.html#4-way-canopy-play-station"],
  },
  {
    slug: "all-in-one-combo-set",
    name: "All-in-one combo set",
    category: "playground-equipment",
    sub: "multiplay-systems",
    summary: "A compact FRP play set with two slides, a bridge and an activity panel on a GI frame, for 5 to 10 children.",
    description: [
      "The combo set gives smaller sites a complete play structure in an 18 x 12 ft footprint, 12 ft high.",
      "It is designed for children aged 5 to 12 and is listed in red and yellow.",
    ],
    specs: [
      { label: "Size", value: "18 x 12 ft, 12 ft high" },
      { label: "Slides", value: "2" },
      { label: "Components", value: "Slides, bridge, activity panel" },
      { label: "Play components", value: "FRP" },
      { label: "Main structure", value: "GI" },
      { label: "Kids capacity", value: "5 to 10 children" },
      { label: "Ideal age group", value: "5 to 12 years" },
    ],
    applications: ["Schools", "Play schools", "Residential societies", "Gardens"],
    seoTitle: "All-in-one playground combo set",
    seoDescription:
      "Compact all-in-one FRP playground combo set, 18 x 12 x 12 ft, with 2 slides, a bridge and an activity panel. L. K. Equipment, Nagpur.",
    sources: ["multiplay-playground-equipment.html#all-in-one-combo-set"],
  },
  {
    slug: "lldpe-multiplay-station",
    name: "LLDPE multiplay stations",
    category: "playground-equipment",
    sub: "multiplay-systems",
    summary: "Roto-moulded LLDPE slides, panels and roofs in bright colours on a galvanised pipe frame.",
    description: [
      "These multiplay stations use roto-moulded LLDPE (linear low-density polyethylene) slides, panels and roofs on a galvanised pipe frame. The listed specification names imported LLDPE, with PVC and EPE parts.",
      "Larger listed models have five or more slides with tunnels, climbers and bridges and take more than 30 children at a time.",
    ],
    specs: [
      { label: "Frame", value: "Galvanised pipe" },
      { label: "Play components", value: "Roto-moulded LLDPE (imported, as listed)" },
      { label: "Other materials", value: "PVC, EPE" },
      { label: "Slides", value: "Up to 5 or more" },
      { label: "Components", value: "Slides, tunnel, climber, bridge, activity panel" },
      { label: "Kids capacity, larger models", value: "Above 30 children" },
      { label: AGE, value: "3 to 16 years" },
    ],
    applications: ["Schools", "Play schools", "Parks", "Townships", "Gardens"],
    seoTitle: "LLDPE multiplay station (roto-moulded)",
    seoDescription:
      "Roto-moulded LLDPE multiplay stations on galvanised pipe frames for schools, parks and townships. L. K. Equipment, Nagpur. Request a quote.",
    sources: ["lldpe-multiplay-station.html#lldpe-multiplay-station", "lldpe-multiplay-station.html#multi-play-station", "multiplay-playground-equipment.html#multi-play-station"],
  },
  {
    slug: "swing-with-slide",
    name: "Party swing with slide",
    category: "playground-equipment",
    sub: "multiplay-systems",
    summary: "A swing and a 14 ft FRP slide sharing one iron frame, 8 ft high.",
    description: [
      "This combination hangs a party swing under the platform and runs a straight FRP slide off one side, with a ladder and a wide landing base.",
      "Listed size: 8 ft high with a 14 ft (427 cm) slide.",
    ],
    specs: [
      { label: "Height", value: "8 ft" },
      { label: "Slide length", value: "14 ft (427 cm)" },
      { label: "Slide type", value: "Straight" },
      { label: "Materials", value: "FRP slide on an iron base" },
      { label: "Features", value: "Ladder, platform, wide landing base" },
      { label: AGE, value: "5 to 15 years" },
    ],
    applications: ["Gardens", "Playgrounds", "Schools", "Residential societies", "Public parks", "Resorts and hotels"],
    seoTitle: "Party swing with slide",
    seoDescription: "Party swing with a 14 ft FRP straight slide on one iron frame, 8 ft high, for parks and schools. L. K. Equipment, Nagpur.",
    sources: ["multiplay-playground-equipment.html#swing-with-slide", "watching-tower-machines.html#party-swing-with-slide"],
  },
  {
    slug: "play-way-system",
    name: "Play way system (3 lanes)",
    category: "playground-equipment",
    sub: "multiplay-systems",
    summary: "Three slides (spiral, wave and straight) from one structure, for three riders at a time.",
    description: [
      "The play way system lines up three different slides so children can choose their ride from a shared platform. It is built in FRP with stainless steel, in a glossy finish.",
      "Listed as suitable for kids and adults, for societies, hotels, farmhouses and resorts.",
    ],
    specs: [
      { label: "Lanes", value: "3" },
      { label: "Slide types", value: "Spiral, wave, straight" },
      { label: "Rider capacity", value: "3 at a time" },
      { label: "Materials", value: "FRP, stainless steel" },
      { label: "Finish", value: "Glossy" },
      { label: AGE, value: "4 to 15 years" },
    ],
    applications: ["Societies", "Hotels", "Farmhouses", "Resorts"],
    seoTitle: "Three-lane play way slide system",
    seoDescription: "Play way system with spiral, wave and straight slides from one FRP structure, for three riders at a time. L. K. Equipment.",
    sources: ["multiplay-playground-equipment.html#play-way-system"],
  },

  // --------------------------------------------------------------------- Slides
  {
    slug: "frp-straight-slide",
    name: "FRP straight slides (4 to 10 ft)",
    category: "playground-equipment",
    sub: "slides",
    summary: "Single-chute FRP slides on steel frames, from a 4 ft mini slide to a 10 ft standard slide.",
    description: [
      "Each chute is a one-piece FRP moulding fixed to a mild steel frame with a ladder. The range runs from a 4 ft mini slide for play schools to a 10 ft standard slide for parks.",
      "Listed sizes are shown below. Colours and heights can be customised.",
    ],
    variants: {
      caption: "Listed sizes",
      columns: ["Model", "Height", "Slide length", "Width", "Notes"],
      rows: [
        ["4 ft mini slide", "4 ft", "4 ft", "2 ft", "Ages 2 to 8, FRP steps, 20 kg weight capacity"],
        ["6 ft slide", "6 ft", "8 ft", "2 ft", "Wave profile, mild steel structure"],
        ["8 ft slide", "7 ft platform", "10 ft", "2 ft", "Ages 4 to 12"],
        ["10 ft standard slide", "10 ft", "On request", "On request", "Ages 3 to 10"],
      ],
    },
    specs: [
      { label: "Chute", value: "FRP, one-piece moulding" },
      { label: "Structure", value: "Mild steel" },
      { label: "Chutes", value: "Single" },
      { label: "Installation", value: "Ground mounted" },
    ],
    applications: ["Parks", "Schools", "Play schools", "Day care centres", "Residential societies"],
    seoTitle: "FRP straight slide for playgrounds, 4 to 10 ft",
    seoDescription:
      "One-piece FRP straight playground slides on mild steel frames, 4 ft, 6 ft, 8 ft and 10 ft. L. K. Equipment, Nagpur. Request a quote.",
    sources: ["playground-slide.html#8-ft-frp-slide", "playground-slide.html#10-ft-frp-standard-slide", "frp-playground-slide.html#6-ft-frp-simple-slide", "playground-slide.html#4-ft-tini-mini-slide"],
  },
  {
    slug: "slide-with-canopy",
    name: "Slide with canopy",
    category: "playground-equipment",
    sub: "slides",
    summary: "A 10 ft FRP slide with a roofed platform, ladder and wide landing base.",
    description: [
      "The canopy roof covers the platform at the top of the ladder.",
      "Listed size: 10 ft high, 12 ft long and 2 ft wide, needing an area of about 12 x 12 ft.",
    ],
    specs: [
      { label: "Height", value: "10 ft" },
      { label: "Length", value: "12 ft" },
      { label: "Width", value: "2 ft" },
      { label: "Area needed", value: "12 x 12 ft" },
      { label: "Slide type", value: "Straight" },
      { label: "Material", value: "FRP" },
      { label: "Features", value: "Canopy roof, platform, ladder, wide landing base" },
      { label: AGE, value: "4 to 14 years" },
    ],
    applications: ["Parks", "Schools", "Play schools", "Resorts", "Residential societies", "Amusement parks"],
    seoTitle: "FRP slide with canopy",
    seoDescription: "10 ft FRP slide with canopy roof, platform, ladder and wide landing base for parks and schools. L. K. Equipment, Nagpur.",
    sources: ["playground-slide.html#slide-with-canopy", "playground-slide.html#frp-slide-with-canopy"],
  },
  {
    slug: "frp-spiral-slide",
    name: "FRP spiral slide",
    category: "playground-equipment",
    sub: "slides",
    summary: "An 8 ft spiral FRP slide with a platform and ladder, 12 ft high overall.",
    description: [
      "The spiral chute fits a longer ride into a compact footprint of about 8 x 5 ft.",
      "Listed model: 8 ft slide and platform height, 12 ft overall height and a weight capacity of 100 kg, for ages 4 to 12.",
    ],
    specs: [
      { label: "Overall height", value: "12 ft" },
      { label: "Slide height", value: "8 ft" },
      { label: "Footprint", value: "8 x 5 ft" },
      { label: "Materials", value: "FRP, stainless steel" },
      { label: "Weight capacity", value: "100 kg" },
      { label: AGE, value: "4 to 12 years" },
    ],
    applications: ["Public parks", "Resorts", "Residential societies", "School playgrounds", "Amusement parks"],
    seoTitle: "FRP spiral slide for playgrounds",
    seoDescription: "FRP spiral playground slide, 8 ft slide height, 12 ft overall, 8 x 5 ft footprint, 100 kg capacity. L. K. Equipment, Nagpur.",
    sources: ["playground-slide.html#frp-spiral-slide", "playground-slide.html#spiral-roto-slide"],
  },
  {
    slug: "wave-slide",
    name: "Wave slide",
    category: "playground-equipment",
    sub: "slides",
    summary: "A single-lane wave slide for one rider at a time, for children aged 5 to 12.",
    description: ["The wave profile adds gentle humps to the descent. The listed model is a single-wave, single-lane design."],
    specs: [
      { label: "Profile", value: "Single wave" },
      { label: "Lanes", value: "1" },
      { label: "Rider capacity", value: "1 at a time" },
      { label: AGE, value: "5 to 12 years" },
    ],
    applications: ["Farmhouses", "Amusement parks", "Resorts", "Societies", "Hotels"],
    seoTitle: "Playground wave slide",
    seoDescription: "Single-lane playground wave slide for children aged 5 to 12, for parks, resorts and societies. L. K. Equipment, Nagpur.",
    sources: ["play-ground-equipment.html#wave-lldp-roto-slide", "playground-slide.html#lldp-roto-slide"],
  },
  {
    slug: "jumbo-nursery-slide",
    name: "Jumbo nursery slide",
    category: "playground-equipment",
    sub: "slides",
    summary: "A 12 ft high set with a straight slide and a roller slide under a canopy roof, for nursery-age children.",
    description: [
      "Two slides leave the same canopy-roofed platform: a straight FRP slide and a roller slide. The base is iron, with a wide landing area.",
      "Listed size: 12 ft high, with a slide length of 15 ft.",
    ],
    specs: [
      { label: "Height", value: "12 ft" },
      { label: "Slide length", value: "15 ft" },
      { label: "Slide types", value: "Straight and roller" },
      { label: "Materials", value: "FRP slide, iron base, PVC" },
      { label: "Features", value: "Platform, ladder, canopy roof, wide landing base" },
    ],
    applications: ["Schools", "Public parks", "Resorts and hotels", "Residential societies", "Gardens"],
    seoTitle: "Jumbo nursery slide with roller slide",
    seoDescription: "Jumbo nursery slide set, 12 ft high, with a straight FRP slide and a roller slide under a canopy roof. L. K. Equipment.",
    sources: ["play-ground-equipment.html#jumbo-nursery-slide"],
  },

  // --------------------------------------------------------------------- Swings
  {
    slug: "double-swing",
    name: "Two-seater swing",
    category: "playground-equipment",
    sub: "swings",
    summary: "A 9 ft swing frame with two FRP seats on metal chains.",
    description: [
      "A painted steel frame set in the ground, with two FRP seats hung on metal chains.",
      "Listed models are 9 ft high and need an area of about 10 x 8 ft.",
    ],
    specs: [
      { label: "Seats", value: "2, FRP" },
      { label: "Frame", value: "GI or mild steel, paint coated" },
      { label: "Height", value: "9 ft" },
      { label: "Area needed", value: "10 x 8 ft" },
      { label: "Chains", value: "Metal" },
      { label: "Installation", value: "In ground" },
      { label: "Recommended age", value: "3 to 10 years" },
    ],
    applications: ["Public parks", "Play schools", "Schools", "Societies", "Resorts"],
    seoTitle: "Two-seater playground swing",
    seoDescription: "Two-seater playground swing, 9 ft steel frame with FRP seats on metal chains, for parks and schools. L. K. Equipment, Nagpur.",
    sources: ["multiplay-playground-equipment.html#2-seater-swing", "original-pics-at-site.html#playground-double-swing", "playground-swing.html#double-seater-swing"],
  },
  {
    slug: "arch-swing",
    name: "Arch swings (2 and 4 seater)",
    category: "playground-equipment",
    sub: "swings",
    summary: "Swings with curved GI arch frames, 9 ft high, in two-seater and four-seater sizes.",
    description: ["Arch swings use curved GI pipe frames with FRP seats, finished in epoxy paint and fixed in the ground. Listed sizes are below."],
    variants: {
      caption: "Listed sizes",
      columns: ["Model", "Seats", "Height", "Length", "Width"],
      rows: [
        ["2-seater arch swing", "2", "9 ft", "8 ft", "5 ft"],
        ["4-seater arch swing", "4", "9 ft", "16 ft", "5 ft"],
      ],
    },
    specs: [
      { label: "Frame", value: "GI pipe, arc shape" },
      { label: "Seats", value: "FRP" },
      { label: "Finish", value: "Epoxy painted" },
      { label: "Installation", value: "Ground fixed" },
    ],
    applications: ["Gardens", "Residential societies", "Play areas", "Parks", "Resorts and hotels", "Schools", "Government and panchayat projects"],
    seoTitle: "Arch swing 2 seater and 4 seater",
    seoDescription: "GI arch swings with FRP seats, 9 ft high, in 2-seater and 4-seater sizes, epoxy painted. L. K. Equipment, Nagpur.",
    sources: ["playground-swing.html#arch-swing-4-seater", "playground-swing.html#arch-swing-2-seater", "playground-swing.html#double-arch-swing"],
  },
  {
    slug: "circular-swing",
    name: "Four-seater circular swing",
    category: "playground-equipment",
    sub: "swings",
    summary: "A round plate swing for three or four children, 6 ft high, with a 50 mm NB top bar.",
    description: [
      "Children sit around a circular seat ring that swings from a steel frame, so a small group can ride together.",
      "Listed model: 6 ft high, needing an area of about 5 x 6 ft, with a 50 mm NB top bar and 40 mm NB legs.",
    ],
    specs: [
      { label: "Seats", value: "3 to 4" },
      { label: "Seat", value: "Metal, circular" },
      { label: "Frame", value: "Steel pipe, paint coated" },
      { label: "Top bar", value: "50 mm NB pipe" },
      { label: "Legs", value: "40 mm NB pipe" },
      { label: "Height", value: "6 ft" },
      { label: "Area needed", value: "5 x 6 ft" },
      { label: "Recommended age", value: "3 to 10 years" },
    ],
    applications: ["Playgrounds", "Schools", "Hotels", "Restaurants", "Homes"],
    seoTitle: "Four-seater circular swing",
    seoDescription: "Four-seater circular swing, 6 ft high, 50 mm NB top bar and 40 mm NB legs, for playgrounds and schools. L. K. Equipment.",
    sources: ["playground-swing.html#four-seater-circular-swing", "playground-swing.html#circular-swing-4-seater"],
  },
  {
    slug: "party-swing",
    name: "Party swing (4 seater)",
    category: "playground-equipment",
    sub: "swings",
    summary: "A four-seat swing with seats facing each other, about 5 x 5 ft and 6 ft high.",
    description: [
      "Two seats face each other on a swinging frame, so four children can ride together. The listed model is 5 x 5 ft and 6 ft high, with a weight capacity of 100 kg.",
      "Colours can be customised.",
    ],
    specs: [
      { label: "Seats", value: "4" },
      { label: "Size", value: "5 x 5 ft, 6 ft high" },
      { label: "Weight capacity", value: "100 kg" },
      { label: "Installation", value: "Ground mounted" },
      { label: AGE, value: "5 to 15 years" },
    ],
    applications: ["Parks", "Schools", "Societies", "Resorts"],
    seoTitle: "Four-seater party swing",
    seoDescription: "Four-seater party swing, 5 x 5 x 6 ft, 100 kg capacity, for parks, schools and resorts. L. K. Equipment, Nagpur.",
    sources: ["playground-swing.html#party-swing-4-seater"],
  },
  {
    slug: "canopy-bench-swing",
    name: "Bench swing with canopy",
    category: "playground-equipment",
    sub: "swings",
    summary: "A covered six-seater bench swing with two facing benches and a footrest.",
    description: [
      "Two benches hang facing each other under a canopy roof, with a footrest between them. It can also be installed for party use, as listed.",
      "The listed unit is 7 ft (84 in) wide and 7 ft high on a GI frame, with a weight capacity of 100 to 150 kg.",
    ],
    specs: [
      { label: "Seats", value: "6, on two benches" },
      { label: "Unit size", value: "7 ft (84 in)" },
      { label: "Height", value: "7 ft" },
      { label: "Area needed", value: "5 x 5 ft" },
      { label: "Frame", value: "GI" },
      { label: "Weight capacity", value: "100 to 150 kg" },
      { label: "Features", value: "Canopy, footrest, all-weather and rust-proof finish" },
      { label: AGE, value: "3 to 12 years" },
    ],
    applications: ["Parks", "Gardens", "Resorts", "Societies", "Party venues"],
    seoTitle: "Bench swing with canopy (6 seater)",
    seoDescription: "Six-seater bench swing with canopy roof and footrest on a GI frame, 7 ft high, 100 to 150 kg capacity. L. K. Equipment.",
    sources: ["playground-swing.html#swing-with-canopy"],
  },

  // -------------------------------------------------------- See-saws and rockers
  {
    slug: "two-seater-see-saw",
    name: "Two-seater see-saw",
    category: "playground-equipment",
    sub: "see-saws-and-rockers",
    summary: "A single-beam see-saw with FRP seats on a mild steel frame, for two children.",
    description: ["The listed model has FRP seats on a mild steel frame, weighs about 15 kg and is meant for children aged 5 to 12."],
    specs: [
      { label: "Seats", value: "2, FRP" },
      { label: "Main material", value: "Mild steel" },
      { label: "Weight", value: "15 kg" },
      { label: AGE, value: "5 to 12 years" },
    ],
    applications: ["Play schools", "Farmhouses", "Parks", "Societies", "Resorts", "Schools"],
    seoTitle: "Two-seater see-saw",
    seoDescription: "Two-seater playground see-saw with FRP seats on a mild steel frame, for children aged 5 to 12. L. K. Equipment, Nagpur.",
    sources: ["see-saw.html#two-seater-see-saw"],
  },
  {
    slug: "multi-seater-see-saw",
    name: "Multi-seater see-saw",
    category: "playground-equipment",
    sub: "see-saws-and-rockers",
    summary: "Four FRP seats on crossed galvanised beams, 250 x 250 cm, for children aged 3 to 6.",
    description: ["Four children ride at once on two crossed beams with T handles and FRP seats. The listed model has no spring."],
    specs: [
      { label: "Seats", value: "4, FRP" },
      { label: "Size", value: "250 x 250 x 70 cm" },
      { label: "Frame", value: "Galvanised pipe, mild steel" },
      { label: "Handles", value: "T handle" },
      { label: "Spring", value: "No" },
      { label: AGE, value: "3 to 6 years" },
    ],
    applications: ["Societies", "Resorts", "Farmhouses", "Parks", "Schools"],
    seoTitle: "Multi-seater see-saw (4 seater)",
    seoDescription: "Four-seater multi see-saw with crossed galvanised beams and FRP seats, 250 x 250 x 70 cm. L. K. Equipment, Nagpur.",
    sources: ["new-items.html#multi-seater-see-saw"],
  },
  {
    slug: "double-see-saw",
    name: "Double see-saw (4 seater)",
    category: "playground-equipment",
    sub: "see-saws-and-rockers",
    summary: "A four-seater see-saw with two FRP seats at each end and T handles.",
    description: ["Two seats at each end of the beam let four children play together. The frame is mild steel with FRP seats and T handles, without springs."],
    specs: [
      { label: "Seats", value: "4, FRP" },
      { label: "Main material", value: "Mild steel" },
      { label: "Handles", value: "T handle" },
      { label: "Spring", value: "No" },
      { label: AGE, value: "5 to 15 years" },
    ],
    applications: ["Parks", "Farmhouses", "Resorts", "Play schools", "Schools", "Societies"],
    seoTitle: "Double see-saw (4 seater)",
    seoDescription: "Four-seater double see-saw with FRP seats and T handles on a mild steel frame. L. K. Equipment, Nagpur.",
    sources: ["see-saw.html#double-see-saw"],
  },
  {
    slug: "rocking-boat",
    name: "Rocking boats (2 and 4 seater)",
    category: "playground-equipment",
    sub: "see-saws-and-rockers",
    summary: "Free-standing FRP rocking boats, 4 x 2 x 2 ft, for children aged 3 to 6.",
    description: ["Children sit facing each other and rock the boat with their own weight. It stands free on the ground."],
    variants: {
      caption: "Listed sizes",
      columns: ["Model", "Seats", "Length", "Width", "Height"],
      rows: [
        ["2-seater rocking boat", "2", "4 ft", "2 ft", "2 ft"],
        ["4-seater rocking boat", "4", "4 ft", "2 ft", "2 ft"],
      ],
    },
    specs: [
      { label: "Material", value: "FRP" },
      { label: "Finish", value: "Paint coated" },
      { label: "Installation", value: "Free standing" },
      { label: AGE, value: "3 to 6 years" },
    ],
    applications: ["Play schools", "Primary schools", "Society parks", "Public parks"],
    seoTitle: "FRP rocking boat 2 and 4 seater",
    seoDescription: "Free-standing FRP rocking boats, 2-seater and 4-seater, 4 x 2 x 2 ft, for children aged 3 to 6. L. K. Equipment.",
    sources: ["play-ground-equipment.html#4-seater-rocking-boat", "play-ground-equipment.html#2-seater-rocking-boat"],
  },

  // ------------------------------------------------------------ Merry-go-rounds
  {
    slug: "rotary-chair-merry-go-round",
    name: "Rotary chair merry-go-round",
    category: "playground-equipment",
    sub: "merry-go-rounds",
    summary: "Four chairs around a 5 ft rotating frame, 4 ft high, for young children.",
    description: [
      "Children sit in moulded LLDPE chairs that turn around a central post. The listed model is 5 ft in diameter and 4 ft high.",
      "It is designed for young children and can be customised to the client's specification.",
    ],
    specs: [
      { label: "Seats", value: "4" },
      { label: "Diameter", value: "5 ft" },
      { label: "Height", value: "4 ft" },
      { label: "Size", value: "180 x 110 cm" },
      { label: "Chairs", value: "LLDPE plastic" },
      { label: AGE, value: "3 to 6 years" },
    ],
    applications: ["Parks", "Gardens", "Resorts", "Residential societies", "Play areas", "Government and panchayat projects"],
    seoTitle: "Rotary chair merry-go-round",
    seoDescription: "Four-seater rotary chair merry-go-round, 5 ft diameter, 4 ft high, with LLDPE chairs. L. K. Equipment, Nagpur.",
    sources: ["merry-go-round.html#rotary-chair-merry-go-round", "play-ground-equipment.html#rotary-chair-mgr"],
  },
  {
    slug: "star-merry-go-round",
    name: "Star merry-go-round (6 seater)",
    category: "playground-equipment",
    sub: "merry-go-rounds",
    summary: "Six FRP seats on a star-shaped steel frame, 5 ft in diameter.",
    description: [
      "The seats sit at the points of a star-shaped frame that turns on a central post. Seat shapes can be varied for the customer.",
      "Listed for amusement parks, schools, crèches and residential parks.",
    ],
    specs: [
      { label: "Seats", value: "6, FRP" },
      { label: "Diameter", value: "5 ft" },
      { label: "Frame", value: "Iron" },
      { label: AGE, value: "3 to 6 years" },
    ],
    applications: ["Amusement parks", "Schools", "Crèches", "Residential parks"],
    seoTitle: "Star shape merry-go-round (6 seater)",
    seoDescription: "Six-seater star shape merry-go-round with FRP seats on an iron frame, 5 ft diameter. L. K. Equipment, Nagpur.",
    sources: ["merry-go-round.html#star-shape-merry-go-round", "merry-go-round.html#star-shape-mgr"],
  },
  {
    slug: "duck-merry-go-round",
    name: "Duck merry-go-round",
    category: "playground-equipment",
    sub: "merry-go-rounds",
    summary: "Four FRP duck seats on a GI frame, 170 x 70 x 110 cm, for children aged 2 to 10.",
    description: ["Brightly coloured FRP ducks are mounted on a turning GI frame, so four small children can ride together. The frame is epoxy painted and fixed in the ground."],
    specs: [
      { label: "Seats", value: "4, duck shaped" },
      { label: "Size", value: "170 x 70 x 110 cm" },
      { label: "Materials", value: "FRP ducks on a GI frame" },
      { label: "Finish", value: "Epoxy painted" },
      { label: "Installation", value: "Ground fixed" },
      { label: AGE, value: "2 to 10 years" },
    ],
    applications: ["Resorts and hotels", "Parks", "Schools", "Play areas", "Gardens", "Residential societies"],
    seoTitle: "Duck merry-go-round",
    seoDescription: "Four-seater duck merry-go-round with FRP duck seats on a GI frame, 170 x 70 x 110 cm. L. K. Equipment, Nagpur.",
    sources: ["merry-go-round.html#duck-merry-go-round", "merry-go-round.html#duck-shape-mgr"],
  },
  {
    slug: "standing-merry-go-round",
    name: "Standing merry-go-round",
    category: "playground-equipment",
    sub: "merry-go-rounds",
    summary: "A 6 ft round GI platform with handrails, 4 ft high, for children aged 5 to 12.",
    description: [
      "Children hold the handrails while the round platform turns. The listed model is 6 ft in diameter and 4 ft high, in galvanised iron.",
      "It can be custom made, as the different colour schemes in the photographs show.",
    ],
    specs: [
      { label: "Diameter", value: "6 ft" },
      { label: "Height", value: "4 ft" },
      { label: "Material", value: "Galvanised iron" },
      { label: AGE, value: "5 to 12 years" },
    ],
    applications: ["Amusement parks", "Residential parks", "Schools"],
    seoTitle: "Standing merry-go-round 6 ft",
    seoDescription: "Standing merry-go-round, 6 ft diameter, 4 ft high, in galvanised iron, for parks and schools. L. K. Equipment, Nagpur.",
    sources: ["merry-go-round.html#merry-go-round", "play-ground-equipment.html#standing-merry-gr"],
  },
  {
    slug: "four-seater-merry-go-round",
    name: "Four-seater merry-go-round",
    category: "playground-equipment",
    sub: "merry-go-rounds",
    summary: "A seating merry-go-round with four seats on a 5 ft GI platform.",
    description: [
      "Four seats are fixed around the turning platform, with rails to hold. The listed model is 5 ft in diameter and 4 ft high.",
      "Colours and designs can be customised.",
    ],
    specs: [
      { label: "Seats", value: "4" },
      { label: "Diameter", value: "5 ft" },
      { label: "Height", value: "4 ft" },
      { label: "Material", value: "Galvanised iron" },
      { label: AGE, value: "5 to 12 years" },
    ],
    applications: ["Amusement parks", "Parks", "Schools", "Societies"],
    seoTitle: "Four-seater merry-go-round",
    seoDescription: "Four-seater seating merry-go-round, 5 ft diameter, 4 ft high, in galvanised iron. L. K. Equipment, Nagpur.",
    sources: ["merry-go-round.html#four-seater-merry-go-round", "merry-go-round.html#merry-go-round"],
  },
  {
    slug: "horse-merry-go-round",
    name: "Horse merry-go-round",
    category: "playground-equipment",
    sub: "merry-go-rounds",
    summary: "Four FRP seats, including horse figures, on a turning GI platform for children aged 2 to 5.",
    description: ["A manual merry-go-round with FRP horse figures and seats on a powder-coated GI base, fixed to the ground."],
    specs: [
      { label: "Seats", value: "4" },
      { label: "Operation", value: "Manual" },
      { label: "Materials", value: "FRP and GI" },
      { label: "Finish", value: "Powder coated" },
      { label: "Installation", value: "Ground fixed" },
      { label: AGE, value: "2 to 5 years" },
    ],
    applications: ["Play schools", "Parks", "Resorts", "Societies"],
    seoTitle: "Horse merry-go-round",
    seoDescription: "Four-seater horse merry-go-round with FRP figures on a powder-coated GI base, for children aged 2 to 5. L. K. Equipment.",
    sources: ["play-ground-equipment.html#horse-merry-go-round"],
  },

  // ------------------------------------------------------------------- Climbers
  {
    slug: "rainbow-climber",
    name: "Rainbow climber",
    category: "playground-equipment",
    sub: "climbers",
    summary: "An arched ladder climber, 12 ft long, 2 ft wide and 5 ft high, in powder-coated GI and MS.",
    description: [
      "Children climb over the arch from one side to the other. The rainbow climber is made in galvanised iron and mild steel, powder coated in several colours, and can be customised.",
    ],
    specs: [
      { label: "Size", value: "L 12 ft x W 2 ft x H 5 ft" },
      { label: "Materials", value: "GI and MS" },
      { label: "Finish", value: "Powder coated" },
      { label: "Installation", value: "Ground fixed" },
      { label: AGE, value: "5 to 12 years" },
    ],
    applications: ["Play areas", "Parks", "Schools", "Government and panchayat projects", "Gardens"],
    seoTitle: "Rainbow playground climber",
    seoDescription: "Rainbow arch climber, L 12 x W 2 x H 5 ft, in powder-coated GI and MS, for parks and schools. L. K. Equipment, Nagpur.",
    sources: ["playground-climber.html#rainbow-playground-climber"],
  },
  {
    slug: "roman-ring-climber",
    name: "Roman ring climber",
    category: "playground-equipment",
    sub: "climbers",
    summary: "A 10 ft frame with hanging rings for upper-body play, in steel pipe covered with PE.",
    description: [
      "Children swing from ring to ring or hang and pull themselves up. The listed model is 10 ft high and needs an area of about 6 x 4 ft.",
      "The steel pipe frame is covered with PE and epoxy painted.",
    ],
    specs: [
      { label: "Height", value: "10 ft" },
      { label: "Area needed", value: "6 x 4 ft" },
      { label: "Material", value: "Steel pipe covered with PE" },
      { label: "Finish", value: "Epoxy painted" },
      { label: "Installation", value: "Ground fixed" },
      { label: AGE, value: "5 to 12 years" },
    ],
    applications: ["Parks", "Schools", "Residential societies", "Play areas", "Government and panchayat projects"],
    seoTitle: "Roman ring climber",
    seoDescription: "Roman ring playground climber, 10 ft high, steel pipe covered with PE, epoxy painted. L. K. Equipment, Nagpur.",
    sources: ["playground-climber.html#roman-ring-climber"],
  },
  {
    slug: "abc-climber",
    name: "A-B and A-B-C letter climbers",
    category: "playground-equipment",
    sub: "climbers",
    summary: "Ladder frames shaped as letters, 12 ft long, 2 ft wide and 6 ft high, in GI pipe.",
    description: ["Each letter is a ladder frame that children climb through and over. The listed model takes 5 to 8 children at a time and is made in GI pipe with anticorrosion treatment."],
    specs: [
      { label: "Size", value: "L 12 ft x W 2 ft x H 6 ft" },
      { label: "Pipe", value: "GI" },
      { label: "Surface", value: "Anticorrosion treatment" },
      { label: "Capacity", value: "5 to 8 children" },
      { label: "Installation", value: "Freestanding" },
      { label: AGE, value: "5 to 12 years" },
    ],
    applications: ["Schools", "Play schools", "Parks"],
    seoTitle: "A-B-C letter climber for playgrounds",
    seoDescription: "A-B and A-B-C letter climbers in GI pipe, L 12 x W 2 x H 6 ft, for 5 to 8 children. L. K. Equipment, Nagpur.",
    sources: ["play-ground-equipment.html#a-b-playground-climber", "playground-climber.html#ab-playground-climber"],
  },
  {
    slug: "globe-climber",
    name: "Globe (moon) climber",
    category: "playground-equipment",
    sub: "climbers",
    summary: "A 12 ft round climbing frame in GI pipe, for 5 to 8 children.",
    description: ["A round frame of rings and ladders that children climb inside and around. The listed model is 12 ft high, needs an area of about 5 x 5 ft and takes 5 to 8 children."],
    specs: [
      { label: "Height", value: "12 ft" },
      { label: "Area needed", value: "5 x 5 ft" },
      { label: "Pipe", value: "GI" },
      { label: "Capacity", value: "5 to 8 children" },
      { label: "Installation", value: "Freestanding" },
      { label: AGE, value: "5 to 12 years" },
    ],
    applications: ["Parks", "Schools", "Residential societies"],
    seoTitle: "Globe (moon) climber",
    seoDescription: "Globe or moon climber in GI pipe, 12 ft high, for 5 to 8 children, for parks and schools. L. K. Equipment, Nagpur.",
    sources: ["playground-climber.html#playground-moon-climber"],
  },
  {
    slug: "spider-climber",
    name: "Spider climber",
    category: "playground-equipment",
    sub: "climbers",
    summary: "An 8 ft GI climbing frame for 9 to 12 children at a time.",
    description: ["A ring-topped frame on several posts gives children many routes to climb at once. The listed model is 8 ft high and holds 9 to 12 children."],
    specs: [
      { label: "Height", value: "8 ft" },
      { label: "Pipe", value: "GI" },
      { label: "Features", value: "Ladder" },
      { label: "Capacity", value: "9 to 12 children" },
      { label: "Installation", value: "Freestanding" },
      { label: AGE, value: "5 to 12 years" },
    ],
    applications: ["Parks", "Schools", "Residential societies"],
    seoTitle: "Spider climber",
    seoDescription: "Spider climbing frame in GI pipe, 8 ft high, for 9 to 12 children at a time. L. K. Equipment, Nagpur.",
    sources: ["playground-climber.html#spider-climber"],
  },
  {
    slug: "dome-climber",
    name: "Dome climber",
    category: "playground-equipment",
    sub: "climbers",
    summary: "A 300 cm galvanised steel dome for 3 to 5 children.",
    description: ["Curved frames form a dome that children climb over and sit inside. It is paint coated and listed as weather and rust resistant."],
    specs: [
      { label: "Diameter", value: "300 cm" },
      { label: "Frame", value: "Galvanised steel" },
      { label: "Finish", value: "Paint coated" },
      { label: "Installation", value: "In-ground fixed" },
      { label: "Play capacity", value: "3 to 5 children" },
      { label: AGE, value: "5 to 10 years" },
    ],
    applications: ["Parks", "Schools", "Play schools"],
    seoTitle: "Dome playground climber",
    seoDescription: "Dome climber, 300 cm diameter, galvanised steel, paint coated, for 3 to 5 children. L. K. Equipment, Nagpur.",
    sources: ["net-climber.html#dome-playground-climber"],
  },
  {
    slug: "net-climber",
    name: "Net climber",
    category: "playground-equipment",
    sub: "climbers",
    summary: "A rope net on a steel frame for climbing play, in blue and yellow.",
    description: ["A rope net stretched on a steel frame forms a climbing wall. Listed for ages 5 to 16."],
    specs: [
      { label: "Frame", value: "Steel" },
      { label: "Net", value: "Rope" },
      { label: "Colours", value: "Blue and yellow" },
      { label: AGE, value: "5 to 16 years" },
    ],
    applications: ["Parks", "Schools", "Adventure play areas"],
    seoTitle: "Playground net climber",
    seoDescription: "Rope net climber on a steel frame for parks and schools, for ages 5 to 16. L. K. Equipment, Nagpur.",
    sources: ["net-climber.html#playground-net-climber"],
  },

  // ----------------------------------------------------------------- Outdoor gym
  {
    slug: "air-walker",
    name: "Air walker (single)",
    category: "outdoor-gym-equipment",
    sub: "walkers-and-trainers",
    summary: "A single-user air walker on a GI frame, for teens and adults up to 100 or 120 kg depending on the model.",
    description: [
      "The user stands on two swinging footplates and strides forward and back while holding the handles, a low-impact walking movement.",
      "Listed models have a paint-coated GI frame with MS pipe handles and are floor mounted.",
    ],
    specs: [
      { label: "Users", value: "1" },
      { label: "Frame", value: "GI, paint coated" },
      { label: "Handles", value: "MS pipe" },
      { label: "Maximum user weight", value: "100 kg or 120 kg, by model" },
      { label: "Installation", value: "Floor mounted" },
      { label: "User age group", value: "Teens and adults" },
    ],
    applications: ["Parks", "Gardens", "Society gyms", "School grounds"],
    seoTitle: "Outdoor air walker (open gym)",
    seoDescription: "Single-user outdoor air walker on a GI frame for parks, societies and school grounds, up to 120 kg. L. K. Equipment, Nagpur.",
    sources: ["green-outdoor-gym.html#outdoor-air-walker", "green-outdoor-gym.html#green-gym-air-walker", "outdoor-fitness-and-gym-equipment.html#air-walker-outdoor-fitness-equipment"],
  },
  {
    slug: "double-air-walker",
    name: "Double air walker",
    category: "outdoor-gym-equipment",
    sub: "walkers-and-trainers",
    summary: "Two air walkers on one centre-drive frame in B-class heavy GI pipe, for two users up to 120 kg each.",
    description: [
      "The double air walker is designed for low-impact cardiovascular exercise. It works on balance, coordination and leg strength with a natural walking or jogging motion that does not strain the joints.",
      "Two people can exercise at the same time, which suits public parks, outdoor gyms and wellness centres.",
    ],
    specs: [
      { label: "Users", value: "2" },
      { label: "Frame", value: "GI, B-class heavy pipe" },
      { label: "Main pipe", value: "100 mm (4 in)" },
      { label: "Maximum user weight", value: "120 kg" },
      { label: "Finish", value: "Powder coated or epoxy painted" },
      { label: "Installation", value: "Floor mounted" },
      { label: "User age group", value: "Teens and adults" },
    ],
    applications: ["Public parks", "Outdoor gyms", "Wellness centres", "Society gyms", "School grounds"],
    seoTitle: "Double air walker and sky walker",
    seoDescription: "Double air walker (sky walker) for two users in B-class heavy GI pipe, 100 mm main pipe, 120 kg per user. L. K. Equipment.",
    sources: ["new-items.html#air-walker-double", "green-outdoor-gym.html#outdoor-double-sky-walker", "open-gym-equipment.html#outdoor-green-gym", "open-gym-equipment.html#green-gym-outdoor-gym-equipment"],
  },
  {
    slug: "cross-trainer",
    name: "Cross trainer",
    category: "outdoor-gym-equipment",
    sub: "walkers-and-trainers",
    summary: "A single-station outdoor cross trainer in B-class heavy pipe, epoxy painted.",
    description: ["The cross trainer combines arm and leg movement in one action for a full-body workout outdoors. It is ground mounted and can be customised."],
    specs: [
      { label: "Users", value: "1" },
      { label: "Pipe class", value: "B-class heavy" },
      { label: "Materials", value: "Metal, LLDPE" },
      { label: "Finish", value: "Epoxy painted" },
      { label: "Installation", value: "Ground mounted" },
      { label: "Customisation", value: "Available" },
    ],
    applications: ["Parks", "Gardens", "Schools", "Club houses"],
    seoTitle: "Outdoor cross trainer for open gyms",
    seoDescription: "Outdoor cross trainer in B-class heavy pipe, epoxy painted, for parks, schools and club houses. L. K. Equipment, Nagpur.",
    sources: ["open-green-gym-equipment.html#outdoor-green-gym-cross-trainer"],
  },
  {
    slug: "triple-twister",
    name: "Triple twister",
    category: "outdoor-gym-equipment",
    sub: "strength-and-mobility",
    summary: "Three rotating footplates around one GI post, for three users at a time.",
    description: ["Users stand on the footplates, hold the handle bar and twist at the waist. The three-station layout lets three people use it at once. It is built in B-class heavy GI pipe and powder coated."],
    specs: [
      { label: "Users", value: "3" },
      { label: "Material", value: "Galvanised iron (GI)" },
      { label: "Pipe class", value: "B-class heavy" },
      { label: "Finish", value: "Powder coated" },
      { label: "Installation", value: "Ground mounted" },
    ],
    applications: ["Parks", "Societies", "Open gyms", "Schools"],
    seoTitle: "Triple twister outdoor gym equipment",
    seoDescription: "Triple twister for three users in B-class heavy GI pipe, powder coated, for parks and open gyms. L. K. Equipment, Nagpur.",
    sources: ["green-outdoor-gym.html#outdoor-gym-triple-twister"],
  },
  {
    slug: "surf-board",
    name: "Double surf board",
    category: "outdoor-gym-equipment",
    sub: "strength-and-mobility",
    summary: "A two-user surf board station in GI, B-class heavy pipe, for users aged 12 to 60.",
    description: ["Users stand on the swinging board and move side to side, working the waist, hips and legs. The listed station takes two users with a capacity of 100 kg and needs no power."],
    specs: [
      { label: "Users", value: "2" },
      { label: "Material", value: "GI" },
      { label: "Pipe class", value: "B-class heavy" },
      { label: "Capacity", value: "100 kg" },
      { label: "Finish", value: "Epoxy painted or powder coated" },
      { label: "Power", value: "Not required" },
      { label: AGE, value: "12 to 60 years" },
      { label: "Installation", value: "Ground mounted" },
    ],
    applications: ["Parks", "Open gyms", "Societies"],
    seoTitle: "Double surf board for open gyms",
    seoDescription: "Two-user outdoor surf board station in B-class heavy GI pipe, 100 kg capacity, for users aged 12 to 60. L. K. Equipment.",
    sources: ["open-green-gym-equipment.html#open-green-gym-surf-board"],
  },
  {
    slug: "rower",
    name: "Outdoor rower",
    category: "outdoor-gym-equipment",
    sub: "strength-and-mobility",
    summary: "A seated rowing station in galvanised iron, B-class heavy pipe, for one user.",
    description: ["The user pulls the handles while pushing with the legs, a rowing action for the back, arms and legs."],
    specs: [
      { label: "Users", value: "1" },
      { label: "Materials", value: "Galvanised iron, stainless steel" },
      { label: "Pipe class", value: "B-class heavy" },
      { label: "Finish", value: "Epoxy painted" },
      { label: "Installation", value: "Ground mounted" },
    ],
    applications: ["Parks", "Open gyms", "Societies"],
    seoTitle: "Outdoor rower for open gyms",
    seoDescription: "Outdoor rowing station in galvanised iron, B-class heavy pipe, epoxy painted, for parks and societies. L. K. Equipment.",
    sources: ["play-ground-equipment.html#outdoor-gym-rower-machine"],
  },
  {
    slug: "rider",
    name: "Outdoor rider",
    category: "outdoor-gym-equipment",
    sub: "strength-and-mobility",
    summary: "A single-user seated rider station in B-class heavy pipe, epoxy painted.",
    description: ["A seated station with footrests and a handlebar, worked by pushing with the legs and pulling with the arms."],
    specs: [
      { label: "Users", value: "1" },
      { label: "Material", value: "Iron" },
      { label: "Pipe class", value: "B-class heavy" },
      { label: "Finish", value: "Epoxy painted" },
      { label: "Installation", value: "Ground mounted" },
    ],
    applications: ["Parks", "Open gyms", "Societies"],
    seoTitle: "Outdoor rider for open gyms",
    seoDescription: "Single-user outdoor rider station in B-class heavy pipe, epoxy painted, for parks and open gyms. L. K. Equipment, Nagpur.",
    sources: ["open-gym-equipment.html#open-green-gym-equipment"],
  },
  {
    slug: "outdoor-gym-multi-station",
    name: "Multi-station outdoor gym",
    category: "outdoor-gym-equipment",
    sub: "strength-and-mobility",
    summary: "Several exercise stations on one GI structure, for several users at once.",
    description: ["Multi-station units save space by grouping exercises such as sit-ups and arm work around one frame. They are built in B-class heavy GI pipe, galvanised and powder coated or epoxy painted."],
    specs: [
      { label: "Users", value: "Several at once" },
      { label: "Material", value: "Galvanised iron (GI)" },
      { label: "Pipe class", value: "B-class heavy" },
      { label: "Finish", value: "Galvanised and powder coated, or epoxy painted" },
      { label: "Installation", value: "Ground mounted" },
    ],
    applications: ["Parks", "Societies", "Schools", "Open gyms"],
    seoTitle: "Multi-station outdoor gym",
    seoDescription: "Multi-station outdoor gym units in B-class heavy GI pipe for parks, societies and schools. L. K. Equipment, Nagpur.",
    sources: ["outdoor-physical-fitness-exercise-range.html#outdoor-gym-equipment", "outdoor-physical-fitness-exercise-range.html#outdoor-gym-equipments"],
  },
  {
    slug: "park-gym-setup",
    name: "Outdoor gym setups for parks",
    category: "outdoor-gym-equipment",
    sub: "park-gym-setups",
    summary: "A complete open-air gym for a park, society or campus, chosen from our range of stations and supplied as one area.",
    description: [
      "For a park, housing society or campus, a full set of stations is usually planned together. We put a set together to suit the space and the users from our range: air walkers, cross trainers, twisters, surf boards, rowers, riders, outdoor cycles, push-up bars and multi-station units.",
      "All stations use B-class heavy pipe with zinc-plated, epoxy-painted or powder-coated finishes, and can be customised.",
    ],
    specs: [
      { label: "Stations", value: "Chosen to suit the site" },
      { label: "Pipe class", value: "B-class heavy" },
      { label: "Finishes", value: "Zinc plated, epoxy painted or powder coated" },
      { label: "Materials", value: "GI, with LLDPE parts" },
      { label: "Installation", value: "Ground mounted" },
      { label: "Customisation", value: "Available" },
    ],
    applications: ["Municipal parks", "Housing societies", "Schools and colleges", "Campuses", "Open gyms"],
    seoTitle: "Open green gym setup for parks and societies",
    seoDescription:
      "Complete outdoor green gym setups for municipal parks, housing societies and campuses, with stations chosen for your site. L. K. Equipment, Nagpur.",
    sources: ["green-outdoor-gym.html#amma-gym-for-parks", "open-green-gym-equipment.html#arogya-outdoor-fitness-equipment", "outdoor-green-gym-equipment.html#outdoor-green-gym-equipment", "outdoor-fitness-and-gym-equipment.html#push-up-bars-outdoor-fitness-equipment"],
  },

  // -------------------------------------------------------------- Park furniture
  {
    slug: "cast-iron-bench",
    name: "Cast iron park bench (3 seater)",
    category: "park-furniture",
    sub: "benches",
    summary: "A 5 ft three-seater bench with cast iron side legs, backrest and armrests.",
    description: [
      "Slatted seat and backrest on decorative cast iron side legs, with armrests, for parks, gardens, railway stations, hospitals, schools, campuses and bus stands.",
      "Listed features: easy to maintain, rugged construction and weather resistance.",
    ],
    specs: [
      { label: "Seats", value: "3" },
      { label: "Length", value: "5 ft (1524 mm)" },
      { label: "Height", value: "3.25 ft" },
      { label: "Width", value: "3 ft" },
      { label: "Legs", value: "Cast iron side legs" },
      { label: "Backrest", value: "Yes" },
      { label: "Armrests", value: "Yes" },
    ],
    applications: ["Parks", "Gardens", "Public places", "Railway stations", "Hospitals", "Schools", "Office campuses", "Resorts", "Bus stands"],
    seoTitle: "Cast iron park bench (3 seater)",
    seoDescription: "Three-seater cast iron park bench, 5 ft long, with backrest and armrests, for parks and public places. L. K. Equipment, Nagpur.",
    sources: ["cast-iron-bench.html#garden-cast-iron-benches", "fibre-reinforced-plastic-boat.html#cast-iron-bench", "playground-bench.html#cast-iron-park-benches"],
  },
  {
    slug: "frp-strip-cast-iron-bench",
    name: "FRP strip bench with cast iron frame",
    category: "park-furniture",
    sub: "benches",
    summary: "A 1500 mm three-seater bench with FRP strips on a cast iron frame, with backrest and armrests.",
    description: ["FRP strips in a brown, textured finish are fixed to a cast iron frame with backrest and armrests. Listed features: high comfort and long life."],
    specs: [
      { label: "Seats", value: "3" },
      { label: "Length", value: "1500 mm" },
      { label: "Frame", value: "Cast iron" },
      { label: "Seat and back", value: "FRP strips" },
      { label: "Finish", value: "Textured" },
      { label: "Colour", value: "Brown" },
      { label: "Backrest", value: "Yes" },
      { label: "Armrests", value: "Yes" },
    ],
    applications: ["Campuses", "Pool sides", "Parks", "Gardens", "Schools"],
    seoTitle: "FRP strip bench with cast iron frame",
    seoDescription: "Three-seater FRP strip bench on a cast iron frame, 1500 mm, with backrest and armrests. L. K. Equipment, Nagpur.",
    sources: ["garden-benches.html#frp-strip-c-i-bench"],
  },
  {
    slug: "frp-garden-bench",
    name: "FRP garden bench",
    category: "park-furniture",
    sub: "benches",
    summary: "A 5 ft moulded FRP bench with a backrest and no armrests, fixed in the ground.",
    description: ["A one-colour FRP bench for gardens and public spaces. Listed size: 5 ft (1500 mm) long, 2 ft deep and 3.25 ft high. Assembly is required on site."],
    specs: [
      { label: "Length", value: "5 ft (1500 mm)" },
      { label: "Area", value: "5 x 2 ft" },
      { label: "Height", value: "3.25 ft" },
      { label: "Material", value: "FRP" },
      { label: "Backrest", value: "Yes" },
      { label: "Armrests", value: "No" },
      { label: "Mounting", value: "In ground" },
      { label: "Assembly", value: "Required" },
    ],
    applications: ["Public parks", "Gardens", "Residential societies", "School campuses", "Hospital campuses", "Railway stations", "Bus stops"],
    seoTitle: "FRP garden bench",
    seoDescription: "5 ft moulded FRP garden bench with backrest, in-ground mounting, for parks and public places. L. K. Equipment, Nagpur.",
    sources: ["park-garden-bench.html#frp-garden-bench"],
  },
  // ------------------------------------------------------ From the printed catalogue
  // Grouped catalogue models with no matching product above. Text uses only what the
  // catalogue prints; the specifications are the models' codes and printed sizes.
  {
    slug: "combination-slides",
    name: "Multi-lane, tube and combination slides",
    category: "playground-equipment",
    sub: "slides",
    summary: "Elephant, wide, double, triple, tube, roller and net loop slides, and slides with a swing or a climber.",
    description: [
      "These slides from our printed catalogue go beyond a single straight chute: an FRP elephant slide, a wide slide, a double slide, a 14 ft tri-wave slide, 12 ft triple slides with plain or wave lanes, a turbo tube slide and a 10 ft roller slide.",
      "Three models combine a slide with something else: a slide with a swing, a slide with a climber, and a 6 ft net loop slide.",
      CATALOGUE_QUOTE,
    ],
    specs: modelSpecs("combination-slides"),
    applications: CATALOGUE_CUSTOMERS,
    seoTitle: "Multi-lane, tube and combination playground slides",
    seoDescription: "Elephant, wide, double, tri-wave, triple, tube, roller and net loop slides, and slides with a swing or climber, from the L. K. Equipment catalogue.",
    sources: ["Printed catalogue, pages 25 to 28"],
    origin: "catalogue",
  },
  {
    slug: "multi-seat-swings",
    name: "Multi-seat and family swings",
    category: "playground-equipment",
    sub: "swings",
    summary: "A six-seater multi-lane swing, a 2 in 1 swing and a family swing with a bench seat.",
    description: [
      "Swings with more seats on one frame: the multi-lane swing carries six seats along a 30 ft frame, the 2 in 1 swing hangs single seats and a bench seat from one 16 ft frame, and the family swing hangs a bench seat.",
      CATALOGUE_QUOTE,
    ],
    specs: modelSpecs("multi-seat-swings"),
    applications: CATALOGUE_CUSTOMERS,
    seoTitle: "Multi-seat and family playground swings",
    seoDescription: "Six-seater multi-lane swing, 2 in 1 swing and family bench swing for parks, schools and townships, with sizes from the L. K. Equipment catalogue.",
    sources: ["Printed catalogue, pages 29 and 30"],
    origin: "catalogue",
  },
  {
    slug: "spring-riders-and-rockers",
    name: "Spring riders and rockers",
    category: "playground-equipment",
    sub: "see-saws-and-rockers",
    summary: "A multi-seater spring see-saw, a cradle see-saw, a rocking duck, a double horse rocker and a duck spring rider.",
    description: [
      "Small rides from our printed catalogue: a multi-seater see-saw on springs, a cradle see-saw, a rocking duck, a horse double with two horse seats on one rocker, and a duck spring rider.",
      CATALOGUE_QUOTE,
    ],
    specs: modelSpecs("spring-riders-and-rockers"),
    applications: CATALOGUE_CUSTOMERS,
    seoTitle: "Spring riders and rockers for playgrounds",
    seoDescription: "Multi-seater spring see-saw, cradle see-saw, rocking duck, double horse rocker and duck spring rider, with sizes from the L. K. Equipment catalogue.",
    sources: ["Printed catalogue, pages 34 and 35"],
    origin: "catalogue",
  },
  {
    slug: "platform-merry-go-rounds",
    name: "Platform and seated merry-go-rounds",
    category: "playground-equipment",
    sub: "merry-go-rounds",
    summary: "FRP platform, standard, circular, twister, saucer and six-seater merry-go-rounds, and a six-seater rotator.",
    description: [
      "Merry-go-rounds from our printed catalogue built around a round platform: an FRP platform model, a standard model, circular and twister models, a saucer, a six-seater and a six-seater rotator.",
      "Sizes are printed as the diameter (DIA) and height (H or Ht); the catalogue does not print units for most of these models, so your quotation confirms them.",
    ],
    specs: modelSpecs("platform-merry-go-rounds"),
    applications: CATALOGUE_CUSTOMERS,
    seoTitle: "Platform and seated merry-go-rounds",
    seoDescription: "FRP platform, standard, circular, twister, saucer and six-seater merry-go-rounds for parks and schools, with sizes from the L. K. Equipment catalogue.",
    sources: ["Printed catalogue, pages 31 and 33"],
    origin: "catalogue",
  },
  {
    slug: "activity-climbers",
    name: "Climbing frames and activity climbers",
    category: "playground-equipment",
    sub: "climbers",
    summary: "A climbing wall, a rock net climber, dome and crystal frames, a loop ring, a Burma bridge and multi-activity climbers.",
    description: [
      "Thirteen climbing models from our printed catalogue: a climbing wall 20 ft high, a rock net climber, the Skipden and semi crystal dome frames, the snake router, the 'n' climber, a walking cylinder, a loop ring, a Burma bridge and a spring vehicle.",
      "The Semisildo, the multi activity climber and the cube adventure put several activities on one frame, up to 25 ft long.",
      CATALOGUE_QUOTE,
    ],
    specs: modelSpecs("activity-climbers"),
    applications: CATALOGUE_CUSTOMERS,
    seoTitle: "Climbing frames and activity climbers",
    seoDescription: "Climbing wall, rock net climber, dome frames, loop ring, Burma bridge, cube adventure and multi-activity climbers, with sizes from the L. K. Equipment catalogue.",
    sources: ["Printed catalogue, pages 39 to 43"],
    origin: "catalogue",
  },
  {
    slug: "outdoor-cardio-stations",
    name: "Sky walker, roller treadmill and exo cycle",
    category: "outdoor-gym-equipment",
    sub: "walkers-and-trainers",
    summary: "Three more cardio stations from the green gym pages of our catalogue.",
    description: ["Cardio stations from the green gym pages of our printed catalogue: a sky walker, a roller tread mill and an exo cycle.", CATALOGUE_GYM],
    specs: modelSpecs("outdoor-cardio-stations"),
    applications: CATALOGUE_CUSTOMERS,
    seoTitle: "Outdoor sky walker, roller treadmill and exo cycle",
    seoDescription: "Outdoor sky walker, roller treadmill and exo cycle stations for open green gyms in parks and societies, from the L. K. Equipment catalogue.",
    sources: ["Printed catalogue, pages 51 to 53"],
    origin: "catalogue",
  },
  {
    slug: "shoulder-and-tai-chi-wheels",
    name: "Shoulder wheel and tai chi wheel",
    category: "outdoor-gym-equipment",
    sub: "strength-and-mobility",
    summary: "Two wheel stations, turned by hand, from the green gym pages of our catalogue.",
    description: ["The shoulder wheel and the tai chi wheel are wheel stations turned by hand, from the green gym pages of our printed catalogue.", CATALOGUE_GYM],
    specs: modelSpecs("shoulder-and-tai-chi-wheels"),
    applications: CATALOGUE_CUSTOMERS,
    seoTitle: "Outdoor shoulder wheel and tai chi wheel",
    seoDescription: "Outdoor shoulder wheel and tai chi wheel stations for open green gyms in parks, societies and schools, from the L. K. Equipment catalogue.",
    sources: ["Printed catalogue, pages 51 and 52"],
    origin: "catalogue",
  },
  {
    slug: "press-stations",
    name: "Press and leg stations",
    category: "outdoor-gym-equipment",
    sub: "strength-and-mobility",
    summary: "Chest press and shoulder press stations, single and double, with a leg extension and a leg press.",
    description: [
      "Strength stations from the green gym pages of our printed catalogue: chest press and shoulder press, each in single and double versions, a leg extension and a leg press.",
      CATALOGUE_GYM,
    ],
    specs: modelSpecs("press-stations"),
    applications: CATALOGUE_CUSTOMERS,
    seoTitle: "Outdoor chest press, shoulder press and leg stations",
    seoDescription: "Outdoor chest press, shoulder press, leg extension and leg press stations, single and double, for open green gyms, from the L. K. Equipment catalogue.",
    sources: ["Printed catalogue, pages 53 and 54"],
    origin: "catalogue",
  },
  {
    slug: "bars-and-body-weight-stations",
    name: "Bars and body-weight stations",
    category: "outdoor-gym-equipment",
    sub: "strength-and-mobility",
    summary: "Push-up bar, ABS board, pommel horse, warm up bar, uneven, horizontal and double bars, leg lift post and pull up station.",
    description: [
      "Fixed stations from the green gym pages of our printed catalogue: a push-up bar, an ABS board, a pommel horse, a warm up bar, an uneven bar, a leg lift post, a pull up station, a horizontal bar and a double bar.",
      CATALOGUE_GYM,
    ],
    specs: modelSpecs("bars-and-body-weight-stations"),
    applications: CATALOGUE_CUSTOMERS,
    seoTitle: "Outdoor pull-up, push-up and parallel bar stations",
    seoDescription: "Outdoor push-up bar, ABS board, pommel horse, pull-up station, uneven, horizontal and double bars for open green gyms, from the L. K. Equipment catalogue.",
    sources: ["Printed catalogue, pages 52 to 55"],
    origin: "catalogue",
  },
  {
    slug: "slatted-park-benches",
    name: "Slatted and perforated park benches",
    category: "park-furniture",
    sub: "benches",
    summary: "Heavy MS, MS deluxe, royal, standard, sleek and perforated benches, 4 to 6 ft long.",
    description: [
      "Six more bench models from our printed catalogue: the heavy MS bench and the MS deluxe bench, the royal and standard benches, a backless sleek bench and a perforated bench.",
      "Lengths run from 4 ft to 6 ft, as printed for each model below.",
      CATALOGUE_QUOTE,
    ],
    specs: modelSpecs("slatted-park-benches"),
    applications: CATALOGUE_CUSTOMERS,
    seoTitle: "MS, slatted and perforated park benches",
    seoDescription: "Heavy MS, MS deluxe, royal, standard, sleek and perforated park benches, 4 to 6 ft long, with sizes from the L. K. Equipment catalogue.",
    sources: ["Printed catalogue, pages 45 to 47"],
    origin: "catalogue",
  },
  {
    slug: "picnic-and-desk-benches",
    name: "Picnic, work and desk benches",
    category: "park-furniture",
    sub: "benches",
    summary: "A picnic bench with its table, 7 ft long, a work bench and a desk bench.",
    description: ["A picnic bench with its table, 7 ft long and 5 ft wide, a work bench and a desk bench, from our printed catalogue.", CATALOGUE_QUOTE],
    specs: modelSpecs("picnic-and-desk-benches"),
    applications: CATALOGUE_CUSTOMERS,
    seoTitle: "Picnic, work and desk benches",
    seoDescription: "Picnic bench with table, work bench and desk bench for parks, schools and campuses, with sizes from the L. K. Equipment catalogue.",
    sources: ["Printed catalogue, page 46"],
    origin: "catalogue",
  },
  {
    slug: "park-dustbins",
    name: "Animal and novelty dustbins",
    category: "park-furniture",
    sub: "dustbins",
    summary: "Dustbins shaped as an ice cream cone, a monkey, rabbits, an elephant, a penguin and a pencil, and a small hanging bin.",
    description: [
      "Eight dustbin models from our printed catalogue. Most are moulded figures: FRP rabbits in two sizes, the FRP Jumbo elephant and the FRP Jr. penguin, with an ice cream cone, a monkey and a pencil. A small hanging bin completes the range.",
      "Heights are printed for each model below, from 2 ft to 4 ft. The pencil's size is confirmed in your quotation.",
    ],
    specs: modelSpecs("park-dustbins"),
    applications: CATALOGUE_CUSTOMERS,
    seoTitle: "Animal and novelty dustbins for parks and schools",
    seoDescription: "Ice cream cone, monkey, rabbit, elephant, penguin, pencil and hanging dustbins, 2 to 4 ft high, from the L. K. Equipment catalogue.",
    sources: ["Printed catalogue, page 44"],
    origin: "catalogue",
  },
  {
    slug: "gazebos",
    name: "Gazebos",
    category: "park-furniture",
    sub: "gazebos",
    summary: "A gazebo and a square gazebo, both 10 x 10 x 12 ft, and a hexagonal gazebo.",
    description: [
      "Three gazebo models from our printed catalogue: a gazebo printed as 10' x 10' x 12', a square gazebo printed as 10 x 10 x 12 HT, and a hexa gazebo printed as DIA 12' / H 12.",
      CATALOGUE_QUOTE,
    ],
    specs: modelSpecs("gazebos"),
    applications: CATALOGUE_CUSTOMERS,
    seoTitle: "Square and hexagonal gazebos",
    seoDescription: "Square and hexagonal gazebos, 10 x 10 ft and 12 ft across and 12 ft high, for parks, resorts and townships, from the L. K. Equipment catalogue.",
    sources: ["Printed catalogue, page 50"],
    origin: "catalogue",
  },
  {
    slug: "frp-cabins-and-urinals",
    name: "FRP cabins and urinals",
    category: "park-furniture",
    sub: "toilets-and-cabins",
    summary: "An FRP cabin, a multi-urinal, single and double FRP urinals, and single urinals for gents and ladies.",
    description: [
      "FRP cabins and urinals from our printed catalogue: an FRP cabin, a multi-urinal, FRP single and double urinals, and single urinals marked for gents (HE) and ladies (SHE).",
      "Sizes are printed for each model below. Only the FRP single urinal is printed with units (feet), so your quotation confirms the others.",
    ],
    specs: modelSpecs("frp-cabins-and-urinals"),
    applications: CATALOGUE_CUSTOMERS,
    seoTitle: "FRP cabins and urinals",
    seoDescription: "FRP cabin, multi-urinal, single and double FRP urinals and gents and ladies urinals for public places, from the L. K. Equipment catalogue.",
    sources: ["Printed catalogue, page 48"],
    origin: "catalogue",
  },
  {
    slug: "mobile-toilet-vans",
    name: "Mobile toilet vans",
    category: "park-furniture",
    sub: "toilets-and-cabins",
    summary: "Mobile toilet vans with 4, 6, 8 and 10 seats, built on wheeled trailers.",
    description: [
      "Mobile toilet vans in four sizes, with 4, 6, 8 and 10 seats. The photographs in our catalogue show them built on wheeled trailers.",
      "The catalogue prints no sizes for the vans, so sizes and fittings are given in your quotation.",
    ],
    specs: modelSpecs("mobile-toilet-vans"),
    applications: CATALOGUE_CUSTOMERS,
    seoTitle: "Mobile toilet vans: 4 to 10 seater",
    seoDescription: "Mobile toilet vans with 4, 6, 8 and 10 seats, built on wheeled trailers, for government and public sector use, from the L. K. Equipment catalogue.",
    sources: ["Printed catalogue, page 49"],
    origin: "catalogue",
  },
];

// ------------------------------------------------------------------- Helpers

export function getCategory(slug: string) {
  return categories.find((c) => c.slug === slug);
}

export function getSubcategory(category: Category, slug: string) {
  return category.subcategories.find((s) => s.slug === slug);
}

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}

export function productsIn(category: string, sub?: string) {
  return products.filter((p) => p.category === category && (!sub || p.sub === sub));
}

/** The product's own photos, then the pictures of its models from the printed catalogue. */
export function productImages(slug: string): ImageAsset[] {
  return [...(imageSets[slug] ?? []), ...modelImagesFor(slug)];
}

export function productHref(p: Pick<Product, "category" | "sub" | "slug">) {
  return `/products/${p.category}/${p.sub}/${p.slug}`;
}

export function categoryHref(category: string) {
  return `/products/${category}`;
}

export function subcategoryHref(category: string, sub: string) {
  return `/products/${category}/${sub}`;
}

/**
 * The address search engines should index for a subcategory. A subcategory that
 * repeats another page is consolidated into it: the only subcategory of a range
 * (Park furniture > Benches) points to the range, and a subcategory holding one
 * product (Water park projects, Complete park gyms) points to that product.
 * Those pages stay in the menus but carry that canonical URL and are left out
 * of the sitemap.
 */
export function subcategoryCanonical(category: Category, sub: Subcategory) {
  if (category.subcategories.length === 1) return categoryHref(category.slug);
  const list = productsIn(category.slug, sub.slug);
  if (list.length === 1) return productHref(list[0]);
  return subcategoryHref(category.slug, sub.slug);
}

/** Products from the same subcategory first, then the rest of the category. */
export function relatedProducts(p: Product, limit = 4) {
  const same = products.filter((x) => x.slug !== p.slug && x.sub === p.sub && x.category === p.category);
  const rest = products.filter((x) => x.slug !== p.slug && x.sub !== p.sub && x.category === p.category);
  return [...same, ...rest].slice(0, limit);
}

/** Grouped options for the quotation form's product select. */
export function productOptions() {
  return categories.map((c) => ({
    label: c.name,
    items: products.filter((p) => p.category === c.slug).map((p) => ({ value: p.slug, label: p.name })),
  }));
}

/** Data for a product card. */
export function productCard(p: Product, withCategory = false) {
  const cat = getCategory(p.category);
  return {
    slug: p.slug,
    href: productHref(p),
    name: p.name,
    summary: p.summary,
    lane: cat?.lane ?? "cyan",
    image: productImages(p.slug)[0],
    categoryName: withCategory ? cat?.name : undefined,
  };
}
