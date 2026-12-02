import type { Dict } from "../types";

/** "property" strings. Keys are prefixed "property." — add new keys here. Use {name} placeholders for variables. */
export const property: Dict = {
  // Breadcrumb
  "property.crumb.home": { en: "Home", tl: "Home" },
  "property.crumb.homes": { en: "Homes", tl: "Mga Bahay" },

  // Sub-nav
  "property.nav.label": { en: "Sections of this page", tl: "Mga bahagi ng pahinang ito" },
  "property.nav.overview": { en: "Overview", tl: "Pangkalahatan" },
  "property.nav.amenities": { en: "Amenities", tl: "Amenities" },
  "property.nav.reviews": { en: "Reviews", tl: "Mga Review" },
  "property.nav.location": { en: "Location", tl: "Lokasyon" },
  "property.nav.nearby": { en: "Nearby", tl: "Malapit" },
  "property.nav.book": { en: "Reserve", tl: "Mag-book" },

  // Title block
  "property.rating.outOf": { en: "out of 5 stars", tl: "sa 5 bituin" },
  "property.reviews.count": { en: "{n} reviews", tl: "{n} na review" },
  "property.type.Villa": { en: "Villa", tl: "Villa" },
  "property.type.House": { en: "House", tl: "Bahay" },
  "property.type.Cabin": { en: "Cabin", tl: "Cabin" },
  "property.type.Condo": { en: "Condo", tl: "Condo" },
  "property.type.Townhouse": { en: "Townhouse", tl: "Townhouse" },

  // Gallery
  "property.gallery.label": { en: "Photos of {name}", tl: "Mga larawan ng {name}" },
  "property.gallery.showAll": { en: "View all {n} photos", tl: "Tingnan ang {n} larawan" },
  "property.gallery.open": { en: "Open photo {i} of {n}: {room}", tl: "Buksan ang larawan {i} sa {n}: {room}" },
  "property.gallery.carousel": { en: "Photo carousel, swipe to see more", tl: "Carousel ng larawan, i-swipe para makakita pa" },
  "property.gallery.dialog": { en: "{name} photos", tl: "Mga larawan ng {name}" },
  "property.gallery.close": { en: "Close", tl: "Isara" },
  "property.gallery.prev": { en: "Previous photo", tl: "Nakaraang larawan" },
  "property.gallery.next": { en: "Next photo", tl: "Susunod na larawan" },
  "property.gallery.thumbs": { en: "Photo thumbnails", tl: "Maliliit na larawan" },
  "property.gallery.goTo": { en: "Show photo {i}", tl: "Ipakita ang larawan {i}" },
  "property.gallery.scroll": { en: "Scroll", tl: "Mag-scroll" },

  // Overview
  "property.overview.eyebrow": { en: "The residence", tl: "Ang tahanan" },
  "property.overview.title": { en: "An entire {type}, hosted by the owner", tl: "Buong {type}, ang may-ari mismo ang host" },
  "property.fact.guests": { en: "Guests", tl: "Bisita" },
  "property.fact.guestsValue": { en: "Up to {n}", tl: "Hanggang {n}" },
  "property.fact.bedrooms": { en: "Bedrooms", tl: "Kuwarto" },
  "property.fact.beds": { en: "Beds", tl: "Kama" },
  "property.fact.baths": { en: "Baths", tl: "Banyo" },
  "property.highlights.title": { en: "Highlights", tl: "Mga tampok" },
  "property.about.eyebrow": { en: "The story", tl: "Ang kuwento" },
  "property.about.title": { en: "About this home", tl: "Tungkol sa bahay na ito" },

  // Amenities
  "property.amenities.eyebrow": { en: "Comforts", tl: "Mga kaginhawahan" },
  "property.amenities.title": { en: "What this place offers", tl: "Ang mga alok ng lugar na ito" },
  "property.amenity.wifi": { en: "Fast Wi-Fi", tl: "Mabilis na Wi-Fi" },
  "property.amenity.aircon": { en: "Air conditioning", tl: "Aircon" },
  "property.amenity.kitchen": { en: "Full kitchen", tl: "Kumpletong kusina" },
  "property.amenity.parking": { en: "Free parking", tl: "Libreng parking" },
  "property.amenity.pool": { en: "Swimming pool", tl: "Swimming pool" },
  "property.amenity.tv": { en: "Smart TV", tl: "Smart TV" },
  "property.amenity.washer": { en: "Washing machine", tl: "Washing machine" },
  "property.amenity.hot-shower": { en: "Hot shower", tl: "Mainit na shower" },
  "property.amenity.workspace": { en: "Dedicated workspace", tl: "Sariling workspace" },
  "property.amenity.beach-access": { en: "Beach access", tl: "Daan papuntang beach" },
  "property.amenity.balcony": { en: "Balcony or deck", tl: "Balkonahe o deck" },
  "property.amenity.bbq-grill": { en: "BBQ grill", tl: "Ihawan" },
  "property.amenity.pet-friendly": { en: "Pet friendly", tl: "Puwede ang alagang hayop" },
  "property.amenity.generator": { en: "Backup generator", tl: "Backup na generator" },
  "property.amenity.security": { en: "24/7 security", tl: "24/7 na seguridad" },

  // Availability
  "property.availability.eyebrow": { en: "Plan your stay", tl: "Planuhin ang iyong stay" },
  "property.availability.title": { en: "Availability", tl: "Mga bakanteng petsa" },
  "property.availability.note": { en: "Minimum stay of {n} night(s). Greyed-out dates are already booked.", tl: "Minimum na {n} gabi. Naka-book na ang mga petsang kulay abo." },

  // Reviews
  "property.reviews.eyebrow": { en: "Guest book", tl: "Mula sa mga bisita" },
  "property.reviews.title": { en: "What guests are saying", tl: "Ang sabi ng mga bisita" },
  "property.reviews.average": { en: "Average rating", tl: "Average na rating" },
  "property.reviews.basedOn": { en: "Based on {n} reviews", tl: "Batay sa {n} na review" },
  "property.reviews.stars": { en: "{n} stars", tl: "{n} bituin" },
  "property.reviews.star": { en: "{n} star", tl: "{n} bituin" },
  "property.reviews.share": { en: "{pct}% of featured reviews", tl: "{pct}% ng mga itinampok na review" },
  "property.reviews.featured": { en: "Showing {n} recent reviews", tl: "Ipinapakita ang {n} pinakabagong review" },
  "property.reviews.empty": { en: "No reviews yet. Be the first to stay.", tl: "Wala pang review. Ikaw na ang mauna." },
  "property.reviews.showMore": { en: "Show all reviews", tl: "Ipakita lahat ng review" },
  "property.reviews.showLess": { en: "Show fewer", tl: "Bawasan" },
  "property.reviews.rated": { en: "Rated {n} out of 5", tl: "Na-rate ng {n} sa 5" },

  // Location
  "property.location.eyebrow": { en: "The setting", tl: "Ang lugar" },
  "property.location.title": { en: "Where you'll be", tl: "Kung saan ka mananatili" },
  "property.location.mapTitle": { en: "Map showing the area around {name}", tl: "Mapa ng paligid ng {name}" },
  "property.location.open": { en: "Open in Google Maps", tl: "Buksan sa Google Maps" },
  "property.location.newTab": { en: "(opens in a new tab)", tl: "(magbubukas sa bagong tab)" },
  "property.location.privacy": { en: "The exact address is shared after your booking is confirmed.", tl: "Ibibigay ang eksaktong address kapag kumpirmado na ang booking mo." },

  // Nearby
  "property.nearby.eyebrow": { en: "Around the neighbourhood", tl: "Sa paligid" },
  "property.nearby.title": { en: "Nearby places worth the trip", tl: "Mga kalapit na lugar na sulit puntahan" },
  "property.nearby.kind.beach": { en: "Beach", tl: "Beach" },
  "property.nearby.kind.food": { en: "Food & drink", tl: "Kainan" },
  "property.nearby.kind.nature": { en: "Nature", tl: "Kalikasan" },
  "property.nearby.kind.shopping": { en: "Shopping", tl: "Pamilihan" },
  "property.nearby.kind.activity": { en: "Activity", tl: "Aktibidad" },
  "property.nearby.kind.landmark": { en: "Landmark", tl: "Palatandaan" },

  // House rules
  "property.rules.eyebrow": { en: "Good to know", tl: "Dapat malaman" },
  "property.rules.title": { en: "House rules", tl: "Mga patakaran sa bahay" },
  "property.rules.checkIn": { en: "Check-in", tl: "Check-in" },
  "property.rules.checkOut": { en: "Check-out", tl: "Check-out" },
  "property.rules.after": { en: "After {time}", tl: "Pagkatapos ng {time}" },
  "property.rules.before": { en: "Before {time}", tl: "Bago mag-{time}" },

  // Booking column
  "property.book.label": { en: "Book this home", tl: "I-book ang bahay na ito" },

  // More homes
  "property.more.eyebrow": { en: "Continue exploring", tl: "Mag-explore pa" },
  "property.more.title": { en: "More homes you may love", tl: "Iba pang bahay na magugustuhan mo" },
  "property.more.all": { en: "View all homes", tl: "Tingnan lahat ng bahay" },

  // Mobile bar
  "property.mobile.perNight": { en: "/ night", tl: "/ gabi" },
  "property.mobile.min": { en: "{n} night min", tl: "min. {n} gabi" },
  "property.mobile.cta": { en: "Check availability", tl: "Tingnan ang petsa" },
};
