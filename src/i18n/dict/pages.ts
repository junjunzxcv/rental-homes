import type { Dict } from "../types";

/** "pages" strings. Keys are prefixed "pages." — add new keys here. Use {name} placeholders for variables. */
export const pages: Dict = {
  // Floating chat button
  "pages.chat.open": { en: "Chat with us", tl: "Mag-chat sa amin" },
  "pages.chat.close": { en: "Close chat options", tl: "Isara ang chat options" },
  "pages.chat.title": { en: "Chat with us", tl: "Mag-chat sa amin" },
  "pages.chat.replies": { en: "Usually replies within an hour", tl: "Karaniwang sumasagot sa loob ng isang oras" },
  "pages.chat.messengerHint": { en: "Message our Facebook page", tl: "I-message ang aming Facebook page" },
  "pages.chat.whatsappHint": { en: "Chat with the host directly", tl: "Direktang kausapin ang host" },
  "pages.chat.newTab": { en: "(opens in a new tab)", tl: "(magbubukas sa bagong tab)" },
  "pages.chat.greeting": {
    en: "Hi {brand}! I'd like to ask about a stay.",
    tl: "Hi {brand}! Gusto ko sanang magtanong tungkol sa isang stay.",
  },

  // Homes list
  "pages.list.eyebrow": { en: "The collection", tl: "Ang koleksyon" },
  "pages.list.titleA": { en: "Find your", tl: "Hanapin ang iyong" },
  "pages.list.titleB": { en: "place to stay", tl: "matutuluyan" },
  "pages.list.intro": {
    en: "{homes} private homes across {cities} destinations. Choose your dates to see what's open, then book directly with the owner.",
    tl: "{homes} pribadong bahay sa {cities} destinasyon. Piliin ang iyong mga petsa para makita kung ano ang bakante, saka mag-book nang direkta sa may-ari.",
  },
  "pages.list.homeOne": { en: "home", tl: "bahay" },
  "pages.list.homeMany": { en: "homes", tl: "bahay" },
  "pages.list.inCity": { en: "in {city}", tl: "sa {city}" },
  "pages.list.available": { en: "Available {from} – {to}", tl: "Bakante {from} – {to}" },
  "pages.list.weekdayNote": { en: "Nightly rates shown are weekday prices", tl: "Presyo sa weekday ang ipinapakitang rate kada gabi" },
  "pages.list.emptyEyebrow": { en: "Nothing quite fits", tl: "Wala pang tugma" },
  "pages.list.emptyTitle": { en: "No homes match those filters", tl: "Walang bahay na tugma sa mga filter na iyan" },
  "pages.list.emptyBody": {
    en: "Try different dates, fewer guests or another destination — or message us and we'll help you find the right home.",
    tl: "Subukan ang ibang petsa, mas kaunting bisita o ibang destinasyon — o i-message kami at tutulungan ka naming makahanap ng tamang bahay.",
  },
  "pages.list.clear": { en: "Clear filters", tl: "I-clear ang filters" },
  "pages.list.contact": { en: "Contact us", tl: "Makipag-ugnayan" },

  // Filters
  "pages.filters.aria": { en: "Filter homes", tl: "I-filter ang mga bahay" },
  "pages.filters.destination": { en: "Destination", tl: "Destinasyon" },
  "pages.filters.anywhere": { en: "Anywhere", tl: "Kahit saan" },
  "pages.filters.checkIn": { en: "Check-in", tl: "Check-in" },
  "pages.filters.checkOut": { en: "Check-out", tl: "Check-out" },
  "pages.filters.guests": { en: "Guests", tl: "Bisita" },
  "pages.filters.any": { en: "Any", tl: "Kahit ilan" },
  "pages.filters.guestOne": { en: "{n}+ guest", tl: "{n}+ bisita" },
  "pages.filters.guestMany": { en: "{n}+ guests", tl: "{n}+ bisita" },
  "pages.filters.type": { en: "Type", tl: "Uri" },
  "pages.filters.allTypes": { en: "All types", tl: "Lahat ng uri" },
  "pages.filters.maxPrice": { en: "Max / night", tl: "Max / gabi" },
  "pages.filters.anyPrice": { en: "Any price", tl: "Kahit anong presyo" },
  "pages.filters.upTo": { en: "Up to {price}", tl: "Hanggang {price}" },
  "pages.filters.sort": { en: "Sort by", tl: "Ayusin ayon sa" },
  "pages.filters.sortRecommended": { en: "Recommended", tl: "Rekomendado" },
  "pages.filters.sortPriceAsc": { en: "Price: low to high", tl: "Presyo: mababa hanggang mataas" },
  "pages.filters.sortPriceDesc": { en: "Price: high to low", tl: "Presyo: mataas hanggang mababa" },
  "pages.filters.sortRating": { en: "Top rated", tl: "Pinakamataas ang rating" },
  "pages.filters.updating": { en: "Updating results…", tl: "Ina-update ang resulta…" },
  "pages.filters.pickCheckout": {
    en: "Pick a check-out date after check-in to check availability.",
    tl: "Pumili ng check-out na petsa pagkatapos ng check-in para makita kung bakante.",
  },
  "pages.filters.clearAll": { en: "Clear all", tl: "I-clear lahat" },
  "pages.type.Villa": { en: "Villa", tl: "Villa" },
  "pages.type.House": { en: "House", tl: "Bahay" },
  "pages.type.Cabin": { en: "Cabin", tl: "Cabin" },
  "pages.type.Condo": { en: "Condo", tl: "Condo" },
  "pages.type.Townhouse": { en: "Townhouse", tl: "Townhouse" },

  // About
  "pages.about.eyebrow": { en: "Our story", tl: "Ang aming kuwento" },
  "pages.about.titleA": { en: "A family of hosts,", tl: "Isang pamilya ng mga host," },
  "pages.about.titleB": { en: "one home at a time", tl: "isang bahay sa bawat pagkakataon" },
  "pages.about.story1": {
    en: "{brand} began with a single beach house our family shared with friends of friends on long weekends. Guests kept returning — and kept asking whether we had a place in the mountains, or in the city.",
    tl: "Nagsimula ang {brand} sa isang beach house na ipinapagamit ng aming pamilya sa mga kaibigan ng kaibigan tuwing long weekend. Bumabalik-balik ang mga bisita — at lagi nilang tinatanong kung may lugar din kami sa bundok, o sa siyudad.",
  },
  "pages.about.story2": {
    en: "Today we look after {homes} homes across {cities} destinations, from surf towns to pine forests. We still run everything ourselves — answering messages, welcoming guests, making sure every stay feels like coming home. That is what tahanan means.",
    tl: "Ngayon, inaalagaan namin ang {homes} bahay sa {cities} destinasyon, mula sa mga surf town hanggang sa mga pine forest. Kami pa rin ang humahawak sa lahat — sumasagot sa mga mensahe, sumasalubong sa mga bisita, at sinisigurong bawat stay ay parang pag-uwi. Iyan ang ibig sabihin ng tahanan.",
  },
  "pages.about.placeholder": {
    en: "Placeholder story — replace with the host's real story.",
    tl: "Halimbawang kuwento lamang — palitan ng tunay na kuwento ng host.",
  },
  "pages.about.quote": {
    en: "We don't want guests to feel like they've checked in. We want them to feel like they've come home.",
    tl: "Ayaw naming maramdaman ng bisita na nag-check in lang sila. Gusto naming maramdaman nilang umuwi sila.",
  },
  "pages.about.quoteBy": { en: "The family behind {brand}", tl: "Ang pamilya sa likod ng {brand}" },
  "pages.about.valuesEyebrow": { en: "What we stand for", tl: "Ang aming pinahahalagahan" },
  "pages.about.valuesTitle": { en: "Quiet luxury, warm hospitality", tl: "Tahimik na karangyaan, mainit na pagtanggap" },
  "pages.about.values.one.title": { en: "Homes we would stay in ourselves", tl: "Mga bahay na tutuluyan din namin" },
  "pages.about.values.one.body": {
    en: "Every house is one we know personally — we check the water pressure, test the Wi-Fi and choose the mattresses ourselves.",
    tl: "Personal naming kilala ang bawat bahay — kami mismo ang nagche-check ng tubig, nagte-test ng Wi-Fi at pumipili ng mga kutson.",
  },
  "pages.about.values.two.title": { en: "Book directly, talk to a real person", tl: "Direktang mag-book, kausapin ang totoong tao" },
  "pages.about.values.two.body": {
    en: "No call centres and no middlemen. You message us, and the same family that owns the home answers.",
    tl: "Walang call center at walang middleman. Kapag nag-message ka, ang mismong pamilyang may-ari ng bahay ang sasagot.",
  },
  "pages.about.values.three.title": { en: "Warm Filipino hospitality", tl: "Mainit na pagtanggap ng Pilipino" },
  "pages.about.values.three.body": {
    en: "Local tips, a stocked coffee corner, and caretakers nearby who are happy to help — without hovering.",
    tl: "Mga lokal na tip, kumpletong coffee corner, at mga caretaker sa malapit na handang tumulong — nang hindi nakakaistorbo.",
  },
  "pages.about.values.four.title": { en: "Fair, transparent pricing", tl: "Patas at malinaw na presyo" },
  "pages.about.values.four.body": {
    en: "The nightly rate and cleaning fee you see are what you pay. No surprise service charges at checkout.",
    tl: "Ang rate kada gabi at cleaning fee na nakikita mo ang siya mong babayaran. Walang biglaang service charge sa checkout.",
  },
  "pages.about.statsTitle": { en: "{brand} in numbers", tl: "Ang {brand} sa mga numero" },
  "pages.about.stats.homes": { en: "Private homes", tl: "Pribadong bahay" },
  "pages.about.stats.cities": { en: "Destinations", tl: "Destinasyon" },
  "pages.about.stats.rating": { en: "Average rating", tl: "Average na rating" },
  "pages.about.stats.reviews": { en: "Guest reviews", tl: "Review ng mga bisita" },
  "pages.about.ctaTitle": { en: "Find your next stay", tl: "Hanapin ang susunod mong stay" },
  "pages.about.ctaBody": {
    en: "Browse our homes in {cities} and send us a booking request — we usually reply within a few hours.",
    tl: "Tingnan ang aming mga bahay sa {cities} at magpadala ng booking request — karaniwan kaming sumasagot sa loob ng ilang oras.",
  },
  "pages.about.ctaBrowse": { en: "Browse homes", tl: "Tingnan ang mga bahay" },
  "pages.about.ctaContact": { en: "Talk to us", tl: "Kausapin kami" },

  // Contact
  "pages.contact.eyebrow": { en: "Contact", tl: "Makipag-ugnayan" },
  "pages.contact.titleA": { en: "Let's plan", tl: "Planuhin natin" },
  "pages.contact.titleB": { en: "your stay", tl: "ang iyong stay" },
  "pages.contact.intro": {
    en: "Ask us anything about our homes, dates or group trips. We usually reply within a few hours.",
    tl: "Itanong sa amin ang kahit ano tungkol sa aming mga bahay, petsa o group trip. Karaniwan kaming sumasagot sa loob ng ilang oras.",
  },
  "pages.contact.directEyebrow": { en: "Direct line", tl: "Direktang linya" },
  "pages.contact.directTitle": { en: "Reach us directly", tl: "Direktang makipag-ugnayan" },
  "pages.contact.ch.email": { en: "Email", tl: "Email" },
  "pages.contact.ch.phone": { en: "Phone / Viber", tl: "Telepono / Viber" },
  "pages.contact.ch.whatsapp": { en: "WhatsApp", tl: "WhatsApp" },
  "pages.contact.ch.whatsappValue": { en: "Chat on WhatsApp", tl: "Mag-chat sa WhatsApp" },
  "pages.contact.ch.messenger": { en: "Messenger", tl: "Messenger" },
  "pages.contact.ch.messengerValue": { en: "Chat on Messenger", tl: "Mag-chat sa Messenger" },
  "pages.contact.ch.instagram": { en: "Instagram", tl: "Instagram" },
  "pages.contact.ch.instagramValue": { en: "Follow on Instagram", tl: "I-follow sa Instagram" },
  "pages.contact.ch.facebook": { en: "Facebook", tl: "Facebook" },
  "pages.contact.ch.facebookValue": { en: "Visit our Facebook page", tl: "Bisitahin ang aming Facebook page" },
  "pages.contact.hours": {
    en: "Message hours: 8:00 AM – 9:00 PM, Philippine time.",
    tl: "Oras ng pagsagot: 8:00 AM – 9:00 PM, oras sa Pilipinas.",
  },
  "pages.contact.formEyebrow": { en: "Write to us", tl: "Sumulat sa amin" },
  "pages.contact.formTitle": { en: "Send an inquiry", tl: "Magpadala ng tanong" },

  // Contact form
  "pages.form.name": { en: "Name", tl: "Pangalan" },
  "pages.form.email": { en: "Email", tl: "Email" },
  "pages.form.home": { en: "Home", tl: "Bahay" },
  "pages.form.optional": { en: "(optional)", tl: "(opsyonal)" },
  "pages.form.general": { en: "General question", tl: "Pangkalahatang tanong" },
  "pages.form.message": { en: "Message", tl: "Mensahe" },
  "pages.form.placeholder": {
    en: "Your dates, number of guests, and any questions…",
    tl: "Ang iyong mga petsa, bilang ng bisita, at anumang tanong…",
  },
  "pages.form.send": { en: "Send message", tl: "Ipadala ang mensahe" },
  "pages.form.sending": { en: "Sending…", tl: "Ipinapadala…" },
  "pages.form.err.name": { en: "Please enter your name.", tl: "Pakilagay ang iyong pangalan." },
  "pages.form.err.email": { en: "Please enter a valid email address.", tl: "Pakilagay ang tamang email address." },
  "pages.form.err.message": {
    en: "Please write a short message (at least 10 characters).",
    tl: "Pakisulat ang maikling mensahe (hindi bababa sa 10 character).",
  },
  "pages.form.sentTitle": { en: "Message sent", tl: "Naipadala na ang mensahe" },
  "pages.form.sentBody": {
    en: "Thank you, {name}! We'll get back to you at {email} soon.",
    tl: "Salamat, {name}! Babalikan ka namin sa {email} sa lalong madaling panahon.",
  },
  "pages.form.demo": {
    en: "(Demo only — messages are not delivered yet.)",
    tl: "(Demo lamang — hindi pa naipapadala ang mga mensahe.)",
  },
  "pages.form.another": { en: "Send another message", tl: "Magpadala ng isa pang mensahe" },

  // FAQ (PLACEHOLDER policies — confirm with the owner)
  "pages.faq.eyebrow": { en: "Good to know", tl: "Mabuting malaman" },
  "pages.faq.title": { en: "Frequently asked questions", tl: "Mga madalas itanong" },
  "pages.faq.booking.q": { en: "How does booking work?", tl: "Paano mag-book?" },
  "pages.faq.booking.a": {
    en: "Pick a home, choose your dates and send a booking request. We confirm availability (usually within a few hours), then send payment details. Your dates are reserved once the deposit is received.",
    tl: "Pumili ng bahay, piliin ang iyong mga petsa at magpadala ng booking request. Kukumpirmahin namin kung bakante (karaniwan sa loob ng ilang oras), saka ipapadala ang payment details. Naka-reserve na ang iyong mga petsa kapag natanggap na ang deposit.",
  },
  "pages.faq.payment.q": { en: "What payment methods do you accept?", tl: "Anong paraan ng pagbabayad ang tinatanggap ninyo?" },
  "pages.faq.payment.a": {
    en: "GCash and bank transfer (BPI, BDO and other local banks). We send the account details together with your booking confirmation. Online card payments are coming soon.",
    tl: "GCash at bank transfer (BPI, BDO at iba pang lokal na bangko). Ipapadala namin ang account details kasama ng iyong booking confirmation. Malapit na rin ang online card payments.",
  },
  "pages.faq.deposit.q": { en: "Is there a deposit?", tl: "May deposit ba?" },
  "pages.faq.deposit.a": {
    en: "Yes — a 50% down payment secures your dates and the balance is due 7 days before check-in. A refundable security deposit may apply for larger homes and is returned within 3 days after checkout.",
    tl: "Oo — ang 50% down payment ang magse-secure ng iyong mga petsa, at ang balanse ay babayaran 7 araw bago ang check-in. Maaaring may refundable security deposit para sa mas malalaking bahay, na ibabalik sa loob ng 3 araw pagkatapos ng checkout.",
  },
  "pages.faq.promo.q": { en: "Do you have promo codes?", tl: "May promo code ba kayo?" },
  "pages.faq.promo.a": {
    en: "Yes! First-time guests can use WELCOME10 for 10% off their stay. Enter the code in the promo code field when you book and the discount is shown in your price breakdown before you send the request. One code per booking.",
    tl: "Oo! Puwedeng gamitin ng mga first-time guest ang WELCOME10 para sa 10% diskwento. Ilagay ang code sa promo code field kapag nagbu-book ka at makikita agad ang diskwento sa price breakdown bago mo ipadala ang request. Isang code lang kada booking.",
  },
  "pages.faq.longStay.q": { en: "Are there discounts for longer stays?", tl: "May diskwento ba sa mas mahabang stay?" },
  "pages.faq.longStay.a": {
    en: "Yes — long-stay discounts apply automatically: 10% off the nightly total for stays of 7 nights or more, and 20% off for 28 nights or more. The cleaning fee is not discounted.",
    tl: "Oo — awtomatikong may long-stay discount: 10% bawas sa kabuuang presyo kada gabi para sa 7 gabi o higit pa, at 20% bawas para sa 28 gabi o higit pa. Hindi kasama sa diskwento ang cleaning fee.",
  },
  "pages.faq.cancel.q": { en: "What is your cancellation policy?", tl: "Ano ang inyong cancellation policy?" },
  "pages.faq.cancel.a": {
    en: "Full refund of the down payment if you cancel at least 14 days before check-in, 50% refund between 7 and 14 days, and no refund within 7 days. Date changes are free once, subject to availability.",
    tl: "Buong refund ng down payment kung magka-cancel ka nang hindi bababa sa 14 araw bago ang check-in, 50% refund kung 7 hanggang 14 araw, at walang refund kung wala nang 7 araw. Libre ang isang beses na pagpapalit ng petsa, depende sa availability.",
  },
  "pages.faq.checkin.q": { en: "How do check-in and check-out work?", tl: "Paano ang check-in at check-out?" },
  "pages.faq.checkin.a": {
    en: "Check-in and check-out times are listed on each home's page. A caretaker or a smart lock code will be ready for you — we send directions and instructions a day before arrival. Early check-in or late check-out is possible on request.",
    tl: "Nakalista sa page ng bawat bahay ang oras ng check-in at check-out. May caretaker o smart lock code na nakahanda para sa iyo — ipapadala namin ang direksyon at instructions isang araw bago ka dumating. Puwede ang early check-in o late check-out kung hihilingin.",
  },
  "pages.faq.pets.q": { en: "Are pets allowed?", tl: "Puwede ba ang alagang hayop?" },
  "pages.faq.pets.a": {
    en: "Some of our homes are pet-friendly — look for the pet-friendly amenity or the house rules on each listing, or ask us. A small cleaning fee may apply.",
    tl: "Pet-friendly ang ilan sa aming mga bahay — hanapin ang pet-friendly amenity o ang house rules sa bawat listing, o magtanong sa amin. Maaaring may maliit na cleaning fee.",
  },
  "pages.faq.extraGuests.q": { en: "Can I bring extra guests?", tl: "Puwede ba akong magdala ng dagdag na bisita?" },
  "pages.faq.extraGuests.a": {
    en: "Each home has a maximum guest count for safety and comfort. Day visitors or extra guests beyond the listed capacity need to be arranged with us in advance and may incur a small fee.",
    tl: "May maximum na bilang ng bisita ang bawat bahay para sa kaligtasan at ginhawa. Ang mga day visitor o dagdag na bisita lampas sa nakalistang capacity ay kailangang i-arrange sa amin nang maaga at maaaring may maliit na bayad.",
  },
  "pages.faq.parking.q": { en: "Is there parking?", tl: "May parking ba?" },
  "pages.faq.parking.a": {
    en: "Most homes have free on-site parking; condos use the building's guest parking. Check the amenities list on each home's page, or ask us for details.",
    tl: "Karamihan sa mga bahay ay may libreng parking sa loob; ang mga condo ay gumagamit ng guest parking ng building. Tingnan ang amenities list sa page ng bawat bahay, o magtanong sa amin.",
  },

  // 404
  "pages.notFound.eyebrow": { en: "Page not found", tl: "Hindi nahanap ang page" },
  "pages.notFound.title": { en: "This page went on vacation", tl: "Nagbakasyon ang page na ito" },
  "pages.notFound.body": {
    en: "We couldn't find the page you were looking for. It may have moved, or the link might be mistyped.",
    tl: "Hindi namin mahanap ang page na hinahanap mo. Maaaring nailipat na ito, o mali ang pagkaka-type ng link.",
  },
  "pages.notFound.home": { en: "Back to home", tl: "Bumalik sa home" },
  "pages.notFound.browse": { en: "Browse homes", tl: "Tingnan ang mga bahay" },
};
