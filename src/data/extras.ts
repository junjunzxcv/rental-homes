/**
 * PLACEHOLDER reviews, nearby attractions and Tagalog copy for each home (fictional sample content).
 * Keyed by property slug. Attractions are real places; distances are approximate.
 */
import type { Attraction, Review } from "@/lib/types";

export const reviewsBySlug: Record<string, Review[]> = {
  "casa-alon-siargao": [
    { name: "Mara L.", from: "Quezon City", date: "2026-10", rating: 5, text: { en: "Waking up to the waves was magical. The pool was spotless and the host replied within minutes.", tl: "Ang sarap gumising sa tunog ng alon. Malinis na malinis ang pool at ilang minuto lang, sumasagot na ang host." } },
    { name: "Lukas B.", from: "Munich, Germany", date: "2026-09", rating: 5, text: { en: "Perfect surf base. Board rack, outdoor shower, and Cloud 9 an easy walk away. The generator kicked in during a brownout and we barely noticed.", tl: "Perpektong base para sa surfing. May lagayan ng board, outdoor shower, at lakad lang papuntang Cloud 9. Nag-brownout minsan pero may generator kaya halos hindi namin napansin." } },
    { name: "Bea S.", from: "Cebu City", date: "2026-08", rating: 5, text: { en: "We celebrated my sister's birthday here. The lanai is huge and the grill made for a great boodle fight night.", tl: "Dito namin ipinagdiwang ang birthday ng kapatid ko. Ang luwag ng lanai at ang saya ng boodle fight namin sa may ihawan." } },
    { name: "Hannah W.", from: "Sydney, Australia", date: "2026-06", rating: 4, text: { en: "Gorgeous villa surrounded by palms. Roads get dark at night so bring a torch, but the house itself was flawless.", tl: "Napakagandang villa na napapaligiran ng niyog. Madilim ang daan sa gabi kaya magdala ng flashlight, pero walang mapipintas sa bahay mismo." } },
    { name: "Paolo R.", from: "Makati", date: "2026-04", rating: 5, text: { en: "Fast Wi-Fi for remote work and a quiet setting. Already planning our return for the surf season.", tl: "Mabilis ang Wi-Fi kaya nakapag-remote work ako, at tahimik ang lugar. Babalik kami sa susunod na surf season." } },
  ],
  "pine-ridge-cabin-baguio": [
    { name: "Carla M.", from: "Pasig", date: "2026-11", rating: 5, text: { en: "The fireplace and the smell of pine made this the coziest weekend we've had in years. Fog rolling past the deck every morning.", tl: "Dahil sa fireplace at amoy ng pine, ito na ang pinaka-cozy na weekend namin sa loob ng ilang taon. Tuwing umaga, dumadaan ang hamog sa deck." } },
    { name: "Daniel K.", from: "Seoul, South Korea", date: "2026-10", rating: 5, text: { en: "Quiet, clean and close to Camp John Hay. The host left local coffee and strawberry jam for us.", tl: "Tahimik, malinis at malapit sa Camp John Hay. Nag-iwan pa ang host ng lokal na kape at strawberry jam para sa amin." } },
    { name: "Joy T.", from: "Dagupan", date: "2026-07", rating: 4, text: { en: "Lovely cabin, a little chilly at night in the rainy season, but there were plenty of blankets. Parking was easy.", tl: "Ang ganda ng cabin. Medyo malamig sa gabi kapag tag-ulan, pero maraming kumot. Madali rin ang parking." } },
    { name: "Miguel A.", from: "Quezon City", date: "2026-05", rating: 5, text: { en: "I worked from the desk by the window for a week. Reliable internet and the best view I've ever had from a workspace.", tl: "Isang linggo akong nagtrabaho sa mesa sa tabi ng bintana. Maaasahan ang internet at ito ang pinakamagandang view na nakita ko habang nagtatrabaho." } },
    { name: "Emma R.", from: "London, UK", date: "2026-03", rating: 5, text: { en: "A peaceful escape from Manila's heat. Ten minutes to Session Road yet it feels like a forest hideaway.", tl: "Payapang takas mula sa init ng Maynila. Sampung minuto lang papuntang Session Road pero pakiramdam mo nasa gitna ka ng gubat." } },
  ],
  "the-loft-bgc": [
    { name: "Rafael D.", from: "Davao City", date: "2026-11", rating: 5, text: { en: "Stunning skyline view at night. Walking distance to everything in High Street, perfect for my business trip.", tl: "Nakamamangha ang view ng skyline sa gabi. Lakad lang papuntang High Street, swak na swak sa business trip ko." } },
    { name: "Sophie L.", from: "Singapore", date: "2026-09", rating: 5, text: { en: "Spotless, stylish and the Wi-Fi was genuinely fast. Check-in with building security was smooth.", tl: "Malinis, stylish at talagang mabilis ang Wi-Fi. Maayos at mabilis ang check-in sa security ng building." } },
    { name: "Kat V.", from: "Iloilo City", date: "2026-08", rating: 4, text: { en: "Beautiful loft. Elevators get busy at rush hour but the pool and gym made up for it.", tl: "Ang ganda ng loft. Matagal minsan ang elevator kapag rush hour, pero bawi naman sa pool at gym." } },
    { name: "James O.", from: "Toronto, Canada", date: "2026-06", rating: 5, text: { en: "High ceilings, a proper desk and a great coffee shop downstairs. Would happily stay again.", tl: "Mataas ang kisame, may maayos na mesa at may masarap na coffee shop sa ibaba. Gusto kong bumalik ulit." } },
    { name: "Nico P.", from: "Baguio", date: "2026-04", rating: 5, text: { en: "We stayed for a concert weekend. Grab cars everywhere and lots of restaurants within a five-minute walk.", tl: "Nag-stay kami para sa isang concert weekend. Madaling makakuha ng Grab at maraming kainan na limang minutong lakad lang." } },
    { name: "Aiko S.", from: "Osaka, Japan", date: "2026-03", rating: 4, text: { en: "Very comfortable and safe. The washing machine was a big help on a long stay.", tl: "Komportable at ligtas. Malaking tulong ang washing machine lalo na sa matagal na stay." } },
  ],
  "bahay-kubo-retreat-batangas": [
    { name: "Liza G.", from: "Antipolo", date: "2026-11", rating: 5, text: { en: "Our family reunion of twelve fit comfortably. The kids lived in the pool and the adults sang videoke all evening.", tl: "Kasyang-kasya ang reunion naming labindalawa. Hindi umahon sa pool ang mga bata, at buong gabi namang nag-videoke ang matatanda." } },
    { name: "Mark C.", from: "Parañaque", date: "2026-09", rating: 5, text: { en: "Right on the sand, so you walk straight out of the garden onto the beach. Caretaker was very helpful.", tl: "Nasa mismong buhanginan, kaya mula sa garden diretso ka na sa dagat. Napakamatulungin ng caretaker." } },
    { name: "Olivia H.", from: "Melbourne, Australia", date: "2026-07", rating: 4, text: { en: "Wonderful house and beach. The road in is bumpy after rain, but once you arrive it's paradise.", tl: "Napakagandang bahay at beach. Lubak-lubak ang daan papasok kapag umulan, pero pagdating mo, paraiso talaga." } },
    { name: "Jun F.", from: "Lipa City", date: "2026-05", rating: 5, text: { en: "Long dining table under the trees is the best spot. We grilled fresh fish from the market every night.", tl: "Pinakamagandang puwesto ang mahabang mesa sa ilalim ng mga puno. Gabi-gabi kaming nag-ihaw ng sariwang isda galing palengke." } },
    { name: "Trish N.", from: "Mandaluyong", date: "2026-04", rating: 5, text: { en: "Our barkada's Holy Week trip was unforgettable. Generator kept the aircon running during an outage.", tl: "Hindi malilimutan ang Holy Week trip ng barkada namin. Tuloy-tuloy ang aircon kahit nag-brownout dahil sa generator." } },
  ],
  "lakeview-house-tagaytay": [
    { name: "Gabby Y.", from: "Alabang", date: "2026-10", rating: 5, text: { en: "That Taal view at sunrise is worth the trip alone. We brought our two dogs and they loved the garden.", tl: "Sulit na ang biyahe sa view ng Taal pagsikat ng araw. Dinala namin ang dalawang aso namin at tuwang-tuwa sila sa garden." } },
    { name: "Thomas M.", from: "Amsterdam, Netherlands", date: "2026-09", rating: 5, text: { en: "Cool air, a crackling fire pit and the best bulalo of my life ten minutes away. A perfect weekend.", tl: "Malamig na hangin, umaapoy na fire pit at ang pinakamasarap na bulalo na natikman ko, sampung minuto lang ang layo. Perpektong weekend." } },
    { name: "Rina J.", from: "Las Piñas", date: "2026-07", rating: 4, text: { en: "Beautiful home and very clean. It gets foggy in the afternoons so the view comes and goes, but it's part of the charm.", tl: "Maganda at napakalinis ng bahay. Mahamog tuwing hapon kaya minsan natatakpan ang view, pero parte iyon ng ganda nito." } },
    { name: "Enzo B.", from: "Manila", date: "2026-06", rating: 5, text: { en: "Easy one-hour drive from the city. Kitchen had everything we needed for a slow Sunday breakfast.", tl: "Isang oras lang ang biyahe mula sa siyudad. Kumpleto ang kusina para sa mabagal at masarap na almusal tuwing Linggo." } },
    { name: "Clara F.", from: "Lyon, France", date: "2026-03", rating: 5, text: { en: "Elegant, quiet and thoughtfully stocked. The host recommended cafés we would never have found.", tl: "Elegante, tahimik at kumpleto sa gamit. Nirekomenda ng host ang mga café na hindi sana namin natuklasan." } },
  ],
  "coral-townhouse-cebu": [
    { name: "Ivy D.", from: "Cagayan de Oro", date: "2026-11", rating: 5, text: { en: "Roof deck sunsets every evening. So close to the airport that our early flight was stress-free.", tl: "Gabi-gabi kaming nanood ng sunset sa roof deck. Malapit lang sa airport kaya hindi kami nataranta sa maagang flight." } },
    { name: "Marco T.", from: "Milan, Italy", date: "2026-08", rating: 4, text: { en: "Great base for diving. The townhouse is simple but very clean and the host arranged our island-hopping boat.", tl: "Magandang base para sa diving. Simple lang ang townhouse pero napakalinis, at ang host pa ang nag-ayos ng bangka namin pang-island hopping." } },
    { name: "Ella P.", from: "Taguig", date: "2026-07", rating: 5, text: { en: "We cooked fresh seafood from the market every night. Secure parking made us feel safe with our rental car.", tl: "Gabi-gabi kaming nagluto ng sariwang seafood mula sa palengke. Panatag kami sa rental car namin dahil sa secure na parking." } },
    { name: "Ryan K.", from: "Busan, South Korea", date: "2026-05", rating: 5, text: { en: "Comfortable beds, strong aircon and a quick ride to Mactan Newtown. Would book again.", tl: "Komportable ang kama, malakas ang aircon at mabilis ang biyahe papuntang Mactan Newtown. Magbu-book ulit kami." } },
    { name: "Grace L.", from: "Bacolod", date: "2026-03", rating: 4, text: { en: "Lovely stay with the family. Neighbourhood roosters start early, but everything else was perfect.", tl: "Masaya ang stay namin ng pamilya. Maaga lang tumilaok ang mga manok ng kapitbahay, pero lahat ng iba, perpekto." } },
  ],
};

export const attractionsBySlug: Record<string, Attraction[]> = {
  "casa-alon-siargao": [
    { name: "Cloud 9 Boardwalk", kind: "beach", distance: "5 min walk", description: { en: "Siargao's world-famous surf break and sunset boardwalk.", tl: "Ang sikat sa buong mundo na surf spot at boardwalk ng Siargao, lalo na pag sunset." } },
    { name: "Tourism Road cafés", kind: "food", distance: "8 min drive", description: { en: "General Luna's strip of cafés, smoothie bowls and late-night dining.", tl: "Hanay ng mga café, smoothie bowl at kainan sa General Luna hanggang gabi." } },
    { name: "Naked Island", kind: "beach", distance: "20 min boat ride", description: { en: "A bare white sandbar in turquoise water, first stop on the classic island-hopping trip.", tl: "Puting sandbar sa gitna ng turquoise na dagat, unang hinto sa klasikong island hopping." } },
    { name: "Maasin River", kind: "nature", distance: "25 min drive", description: { en: "Swing from the bent coconut tree into a calm, emerald river.", tl: "Tumalon mula sa nakabaluktot na puno ng niyog papunta sa payapa at berdeng ilog." } },
    { name: "Magpupungko Rock Pools", kind: "nature", distance: "50 min drive", description: { en: "Natural tidal pools in Pilar, best visited at low tide.", tl: "Mga natural na tidal pool sa Pilar, pinakamagandang puntahan kapag low tide." } },
    { name: "Sugba Lagoon", kind: "activity", distance: "1 hr drive + boat", description: { en: "Paddleboard and cliff-jump in a mangrove-ringed lagoon in Del Carmen.", tl: "Mag-paddleboard at mag-cliff jump sa lagoon na napapaligiran ng bakawan sa Del Carmen." } },
  ],
  "pine-ridge-cabin-baguio": [
    { name: "Camp John Hay", kind: "nature", distance: "5 min drive", description: { en: "Pine-shaded trails, the Historic Core and quiet picnic spots.", tl: "Mga trail sa lilim ng pine, ang Historic Core at mga tahimik na picnic spot." } },
    { name: "Session Road", kind: "shopping", distance: "10 min drive", description: { en: "Baguio's main street of bakeries, cafés and shops.", tl: "Pangunahing kalye ng Baguio na puno ng bakery, café at tindahan." } },
    { name: "Burnham Park", kind: "landmark", distance: "12 min drive", description: { en: "Rowboats on the lake, bike rentals and evening strolls in the city centre.", tl: "Bangkang de-sagwan sa lawa, paupahang bisikleta at pasyal sa gabi sa sentro ng lungsod." } },
    { name: "Mines View Park", kind: "landmark", distance: "15 min drive", description: { en: "Sweeping views over the Benguet mountains and old mining town.", tl: "Malawak na tanawin ng mga bundok ng Benguet at ng dating minahan." } },
    { name: "Good Shepherd Convent", kind: "food", distance: "15 min drive", description: { en: "Famous for ube jam and strawberry preserves, a must for pasalubong.", tl: "Sikat sa ube jam at strawberry preserves, hindi puwedeng kalimutan para sa pasalubong." } },
    { name: "BenCab Museum", kind: "activity", distance: "30 min drive", description: { en: "Contemporary Filipino art, Cordillera artefacts and a garden café in Tuba.", tl: "Kontemporaryong sining Pilipino, mga artefact ng Cordillera at garden café sa Tuba." } },
  ],
  "the-loft-bgc": [
    { name: "Bonifacio High Street", kind: "shopping", distance: "5 min walk", description: { en: "Open-air promenade of shops, restaurants and public art.", tl: "Open-air na pasyalan ng mga tindahan, restawran at pampublikong sining." } },
    { name: "Burgos Circle", kind: "food", distance: "8 min walk", description: { en: "A leafy park ringed by bars, bistros and brunch spots.", tl: "Parkeng may punong-kahoy na napapaligiran ng bar, bistro at brunch spot." } },
    { name: "The Mind Museum", kind: "activity", distance: "10 min walk", description: { en: "Hands-on science museum loved by kids and grown-ups alike.", tl: "Interactive na science museum na kinagigiliwan ng bata at matanda." } },
    { name: "Venice Grand Canal Mall", kind: "shopping", distance: "10 min drive", description: { en: "Venetian-style mall in McKinley Hill with gondola rides.", tl: "Mall na parang Venice sa McKinley Hill, may gondola ride pa." } },
    { name: "Track 30th", kind: "nature", distance: "12 min walk", description: { en: "Green urban park with a jogging loop, ideal for morning runs.", tl: "Luntiang parke sa lungsod na may jogging track, swak sa morning run." } },
  ],
  "bahay-kubo-retreat-batangas": [
    { name: "Laiya Beach", kind: "beach", distance: "On the doorstep", description: { en: "Kilometres of fine sand and calm, clear water right outside the gate.", tl: "Kilo-kilometrong pinong buhangin at malinaw, kalmadong dagat sa labas mismo ng gate." } },
    { name: "Laiya fish market", kind: "food", distance: "10 min drive", description: { en: "Fresh catch every morning, perfect for a beachside grill.", tl: "Sariwang huli tuwing umaga, perpekto para sa ihawan sa tabing-dagat." } },
    { name: "Tayabas Bay snorkelling", kind: "activity", distance: "15 min boat ride", description: { en: "Coral gardens and reef fish along the bay; boats arranged on the beach.", tl: "Mga coral garden at isda sa may bay; puwedeng umarkila ng bangka sa beach." } },
    { name: "Mount Daguldol", kind: "nature", distance: "20 min drive", description: { en: "A beginner-friendly hike with views over the coast, ending on the beach.", tl: "Madaling akyatin na bundok na tanaw ang baybayin, at sa beach nagtatapos ang trail." } },
    { name: "San Juan town proper", kind: "landmark", distance: "40 min drive", description: { en: "Heritage church, local bakeries and the famous lambanog distilleries.", tl: "Lumang simbahan, mga lokal na panaderya at ang sikat na gawaan ng lambanog." } },
  ],
  "lakeview-house-tagaytay": [
    { name: "Mahogany Market bulalo", kind: "food", distance: "10 min drive", description: { en: "Steaming bowls of beef bulalo, a Tagaytay rite of passage.", tl: "Mainit na bulalo, hindi kumpleto ang Tagaytay trip kung wala nito." } },
    { name: "Sky Ranch", kind: "activity", distance: "12 min drive", description: { en: "Ridge-top amusement park with the Sky Eye Ferris wheel over Taal.", tl: "Amusement park sa ridge na may Sky Eye Ferris wheel na tanaw ang Taal." } },
    { name: "Picnic Grove", kind: "nature", distance: "15 min drive", description: { en: "Pine-shaded picnic huts, zip-lines and horseback rides.", tl: "Mga kubong pang-picnic sa lilim ng pine, zip-line at pangangabayo." } },
    { name: "People's Park in the Sky", kind: "landmark", distance: "20 min drive", description: { en: "The highest point in Tagaytay with 360-degree views on clear days.", tl: "Pinakamataas na bahagi ng Tagaytay, may 360-degree na tanawin kapag maaliwalas." } },
    { name: "Taal Volcano viewpoints", kind: "nature", distance: "5 min drive", description: { en: "Roadside decks along the ridge for sunrise over the lake.", tl: "Mga viewing deck sa gilid ng ridge para sa pagsikat ng araw sa lawa." } },
  ],
  "coral-townhouse-cebu": [
    { name: "Magellan's Shrine", kind: "landmark", distance: "8 min drive", description: { en: "Historic site marking the 1521 Battle of Mactan and Lapu-Lapu's victory.", tl: "Makasaysayang lugar ng Labanan sa Mactan noong 1521 at ng tagumpay ni Lapu-Lapu." } },
    { name: "Shangri-La house reef", kind: "beach", distance: "10 min drive", description: { en: "One of Mactan's best-known dive and snorkel spots off Punta Engaño.", tl: "Isa sa pinakakilalang dive at snorkel spot ng Mactan sa may Punta Engaño." } },
    { name: "Mactan Newtown", kind: "shopping", distance: "12 min drive", description: { en: "Waterfront township with restaurants, cafés and a beach club.", tl: "Township sa tabing-dagat na may mga restawran, café at beach club." } },
    { name: "Hilutungan & Nalusuan island hopping", kind: "activity", distance: "30 min boat ride", description: { en: "Marine sanctuaries teeming with fish, perfect for a day on the water.", tl: "Mga marine sanctuary na punong-puno ng isda, swak para sa buong araw sa dagat." } },
    { name: "Lapu-Lapu fish market (Sutukil)", kind: "food", distance: "10 min drive", description: { en: "Pick your seafood and have it grilled, stewed or served kinilaw.", tl: "Pumili ng seafood at ipaihaw, ipasabaw o ipakilaw on the spot." } },
    { name: "Mactan-Cebu Airport", kind: "landmark", distance: "20 min drive", description: { en: "Close enough for stress-free early flights.", tl: "Malapit kaya hindi nakaka-stress ang maagang flight." } },
  ],
};

/** Optional Tagalog versions of each home's tagline and description. Falls back to English. */
export const tagalogBySlug: Record<string, { tagline: string; description: string[]; highlights?: string[] }> = {
  "casa-alon-siargao": {
    tagline: "Villa sa tabi ng surf, ilang hakbang lang mula sa Cloud 9",
    description: [
      "Isang maaliwalas na villa na may tatlong kuwarto, napapaligiran ng puno ng niyog, at maikling bike ride lang mula sa Cloud 9 at sa mga café ng Tourism Road.",
      "Gumising sa tunog ng dagat, magbanlaw sa outdoor shower pagkatapos mag-surf, at tapusin ang araw sa malawak na lanai habang nag-iihaw.",
    ],
    highlights: ["5 minutong lakad papuntang beach", "Sariling plunge pool", "Lagayan ng surfboard at outdoor shower"],
  },
  "pine-ridge-cabin-baguio": {
    tagline: "Maginhawang cabin na kahoy sa gitna ng mga pine ng Baguio",
    description: [
      "Isang mainit na cabin na yari sa kahoy na may dalawang kuwarto, nakatago sa pine forest at sampung minuto lang mula sa Session Road.",
      "Magsindi ng fireplace, magtimpla ng lokal na kape, at panoorin ang hamog na dumadaan sa mga puno mula sa deck.",
    ],
    highlights: ["Fireplace na gumagamit ng kahoy", "Deck na tanaw ang gubat", "Libreng parking para sa 2 sasakyan"],
  },
  "the-loft-bgc": {
    tagline: "Loft na tanaw ang skyline sa puso ng Bonifacio Global City",
    description: [
      "Isang loft na mataas ang kisame sa ika-32 palapag, may floor-to-ceiling na bintana na tanaw ang skyline ng BGC.",
      "Lakad lang papuntang High Street, mga restawran at opisina. Dahil sa mabilis na fiber internet at maayos na mesa, swak ito sa work trip.",
    ],
    highlights: ["Fiber internet, 300 Mbps", "Pool at gym ng building", "Lakad lang papuntang High Street"],
  },
  "bahay-kubo-retreat-batangas": {
    tagline: "Beach house ng pamilya sa baybayin ng Batangas",
    description: [
      "Isang malaki at relaks na beach house na ginawa para sa family reunion at barkada trip, nasa mismong buhanginan ng Laiya.",
      "May kumpletong kusina, mahabang hapag-kainan sa ilalim ng mga puno, at pool para sa mga bata, kaya masarap mag-stay buong weekend.",
    ],
    highlights: ["Beachfront, diretso sa buhangin", "Kasya ang 12 tao", "May videoke at outdoor dining area"],
  },
  "lakeview-house-tagaytay": {
    tagline: "Tanaw ang Taal Lake at presko ang hangin ng Tagaytay",
    description: [
      "Isang modernong bahay na may tatlong kuwarto sa ridge, may malawak na hardin na nakaharap sa Bulkang Taal at sa lawa.",
      "Malapit sa pinakamasasarap na bulaluhan at café, pero tahimik para sa isang mabagal na weekend malayo sa siyudad.",
    ],
    highlights: ["Walang harang na view ng Taal Lake", "Hardin na may fire pit", "Isang oras mula Maynila"],
  },
  "coral-townhouse-cebu": {
    tagline: "Townhouse sa isla, malapit sa mga dive spot ng Mactan",
    description: [
      "Isang maliwanag na dalawang-palapag na townhouse, 20 minuto mula sa Mactan airport at malapit sa island hopping at mga dive shop.",
      "Sunset sa roof deck, kumpletong kusina para sa sariwang seafood mula sa palengke, at ligtas na parking sa loob ng gate.",
    ],
    highlights: ["20 minuto mula sa airport", "Roof deck na tanaw ang sunset", "Malapit sa dive at island-hopping tours"],
  },
};

export const getReviews = (slug: string) => reviewsBySlug[slug] ?? [];
export const getAttractions = (slug: string) => attractionsBySlug[slug] ?? [];
