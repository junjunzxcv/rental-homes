import type { Dict } from "../types";

/** "booking" strings. Keys are prefixed "booking." — add new keys here. Use {name} placeholders for variables. */
export const booking: Dict = {
  /* ---------- Shared ---------- */
  "booking.checkIn": { en: "Check-in", tl: "Check-in" },
  "booking.checkOut": { en: "Check-out", tl: "Check-out" },
  "booking.guests": { en: "Guests", tl: "Mga bisita" },
  "booking.guests.one": { en: "1 guest", tl: "1 bisita" },
  "booking.guests.other": { en: "{n} guests", tl: "{n} bisita" },
  "booking.nights.one": { en: "1 night", tl: "1 gabi" },
  "booking.nights.other": { en: "{n} nights", tl: "{n} gabi" },
  "booking.perNight": { en: "/ night", tl: "/ gabi" },

  /* ---------- Widget ---------- */
  "booking.widget.aria": { en: "Book {name}", tl: "I-book ang {name}" },
  "booking.widget.eyebrow": { en: "Reserve your stay", tl: "Ireserba ang iyong stay" },
  "booking.widget.weekendRate": { en: "{price} on Fri & Sat nights", tl: "{price} tuwing Biyernes at Sabado ng gabi" },
  "booking.widget.reviews": { en: "{n} reviews", tl: "{n} review" },
  "booking.widget.addDate": { en: "Add date", tl: "Pumili ng petsa" },
  "booking.widget.chooseDates": { en: "Choose your dates", tl: "Piliin ang iyong mga petsa" },
  "booking.widget.chooseDatesToContinue": { en: "Choose your dates to continue.", tl: "Piliin muna ang iyong mga petsa para magpatuloy." },
  "booking.widget.clearDates": { en: "Clear dates", tl: "I-clear ang mga petsa" },
  "booking.widget.close": { en: "Close", tl: "Isara" },
  "booking.widget.request": { en: "Request to book", tl: "Mag-request ng booking" },
  "booking.widget.loading": { en: "One moment…", tl: "Sandali lang…" },
  "booking.widget.noCharge": {
    en: "You won't be charged yet — the owner confirms availability first.",
    tl: "Wala ka pang babayaran — kukumpirmahin muna ng may-ari kung bakante ang mga petsa.",
  },
  "booking.widget.addDatesForTotal": { en: "Add your dates to see the total.", tl: "Ilagay ang iyong mga petsa para makita ang kabuuan." },
  "booking.widget.minStay": { en: "Minimum stay: {n} nights.", tl: "Minimum na stay: {n} gabi." },
  "booking.widget.longStayHint": { en: "Stay {n}+ nights and save {p}% automatically.", tl: "Mag-stay ng {n}+ gabi at awtomatikong makatipid ng {p}%." },
  "booking.widget.longStayApplied": { en: "{label} applied — {p}% off your nights.", tl: "Na-apply ang {label} — {p}% bawas sa iyong mga gabi." },

  /* ---------- Guest stepper ---------- */
  "booking.stepper.upTo": { en: "Up to {n}", tl: "Hanggang {n}" },
  "booking.stepper.remove": { en: "Remove a guest", tl: "Magbawas ng isang bisita" },
  "booking.stepper.add": { en: "Add a guest", tl: "Magdagdag ng isang bisita" },

  /* ---------- Price breakdown ---------- */
  "booking.price.weeknights.one": { en: "{rate} × 1 weeknight", tl: "{rate} × 1 gabi (weekday)" },
  "booking.price.weeknights.other": { en: "{rate} × {n} weeknights", tl: "{rate} × {n} gabi (weekday)" },
  "booking.price.weekendNights.one": { en: "{rate} × 1 weekend night", tl: "{rate} × 1 gabi (weekend)" },
  "booking.price.weekendNights.other": { en: "{rate} × {n} weekend nights", tl: "{rate} × {n} gabi (weekend)" },
  "booking.price.cleaning": { en: "Cleaning fee", tl: "Bayad sa paglilinis" },
  "booking.price.percentOff": { en: "{p}% off", tl: "{p}% bawas" },
  "booking.price.promo": { en: "Promo {code}", tl: "Promo {code}" },
  "booking.price.total": { en: "Total", tl: "Kabuuan" },
  "booking.price.youSave": { en: "You save {amount}", tl: "Makakatipid ka ng {amount}" },

  /* ---------- Promo code ---------- */
  "booking.promo.toggle": { en: "Have a promo code?", tl: "May promo code ka ba?" },
  "booking.promo.label": { en: "Promo code", tl: "Promo code" },
  "booking.promo.placeholder": { en: "Enter code", tl: "Ilagay ang code" },
  "booking.promo.apply": { en: "Apply", tl: "I-apply" },
  "booking.promo.remove": { en: "Remove", tl: "Alisin" },
  "booking.promo.applied": { en: "{code} applied — {label}", tl: "Na-apply ang {code} — {label}" },
  "booking.promo.pendingDates": { en: "Add your dates to see your savings.", tl: "Ilagay ang iyong mga petsa para makita ang matitipid mo." },
  "booking.promo.empty": { en: "Enter a promo code first.", tl: "Maglagay muna ng promo code." },
  "booking.promo.invalid": { en: "Sorry, that code isn't valid.", tl: "Pasensya, hindi valid ang code na iyan." },
  "booking.promo.expired": { en: "This code has expired for your check-in date.", tl: "Expired na ang code na ito para sa petsa ng iyong check-in." },
  "booking.promo.minNights": { en: "This code needs a stay of at least {n} nights.", tl: "Kailangan ng stay na hindi bababa sa {n} gabi para sa code na ito." },
  "booking.promo.notForThisHome": { en: "This code can't be used for this home.", tl: "Hindi puwedeng gamitin ang code na ito sa bahay na ito." },

  /* ---------- Stay validation ---------- */
  "booking.err.missingDates": { en: "Choose your check-in and check-out dates.", tl: "Piliin ang iyong check-in at check-out na petsa." },
  "booking.err.invalidOrder": { en: "Check-out must be after check-in.", tl: "Dapat mas huli ang check-out kaysa sa check-in." },
  "booking.err.past": { en: "Check-in can't be in the past.", tl: "Hindi puwedeng nakaraang petsa ang check-in." },
  "booking.err.minNights": { en: "This home has a {n}-night minimum stay.", tl: "May minimum na {n} gabi ang stay sa bahay na ito." },
  "booking.err.unavailable": {
    en: "Some of those nights are already booked. Please choose other dates.",
    tl: "May mga gabing naka-book na. Pumili ng ibang petsa.",
  },
  "booking.err.guests": { en: "This home sleeps up to {n} guests.", tl: "Hanggang {n} bisita lang ang kasya sa bahay na ito." },

  /* ---------- Date picker ---------- */
  "booking.picker.pickCheckIn": { en: "Pick your check-in date.", tl: "Piliin ang petsa ng iyong check-in." },
  "booking.picker.pickCheckOut": { en: "Now pick your check-out date.", tl: "Ngayon, piliin ang petsa ng iyong check-out." },
  "booking.picker.pickCheckOutMin": {
    en: "Now pick your check-out date (minimum {n} nights).",
    tl: "Ngayon, piliin ang petsa ng iyong check-out (minimum na {n} gabi).",
  },
  "booking.picker.pickLater": { en: "Pick a later check-out date.", tl: "Pumili ng mas huling petsa ng check-out." },

  /* ---------- Availability calendar ---------- */
  "booking.cal.aria": { en: "Availability for {name}", tl: "Mga bakanteng petsa sa {name}" },
  "booking.cal.available": { en: "Available", tl: "Bakante" },
  "booking.cal.booked": { en: "Booked", tl: "Naka-book" },
  "booking.cal.today": { en: "Today", tl: "Ngayon" },
  "booking.cal.note": {
    en: "Check-out is possible on the first booked day. Minimum stay: {n} nights.",
    tl: "Puwedeng mag-check-out sa unang araw na naka-book. Minimum na stay: {n} gabi.",
  },

  /* ---------- Booking request page ---------- */
  "booking.page.back": { en: "Back to {name}", tl: "Bumalik sa {name}" },
  "booking.page.eyebrow": { en: "Reservation request", tl: "Request ng reserbasyon" },
  "booking.page.title": { en: "Request to book", tl: "Mag-request ng booking" },
  "booking.page.titleEm": { en: "your stay", tl: "ang iyong stay" },
  "booking.page.intro": {
    en: "Send your details to the owner. Nothing is charged now — once your dates are confirmed you'll receive GCash or bank transfer details by email.",
    tl: "Ipadala ang iyong detalye sa may-ari. Walang singil ngayon — kapag nakumpirma na ang iyong mga petsa, matatanggap mo sa email ang detalye para sa GCash o bank transfer.",
  },

  /* ---------- Booking request form ---------- */
  "booking.form.fix.one": { en: "Please fix 1 thing below.", tl: "Pakiayos ang 1 bagay sa ibaba." },
  "booking.form.fix.other": { en: "Please fix {n} things below.", tl: "Pakiayos ang {n} bagay sa ibaba." },
  "booking.form.datesLegend": { en: "Your dates", tl: "Ang iyong mga petsa" },
  "booking.form.trip": { en: "Your trip", tl: "Ang iyong biyahe" },
  "booking.form.changeDates": { en: "Change dates", tl: "Palitan ang petsa" },
  "booking.form.done": { en: "Done", tl: "Tapos na" },
  "booking.form.chooseNewDates": { en: "Please choose new dates.", tl: "Pumili ng bagong petsa." },
  "booking.form.details": { en: "Your details", tl: "Ang iyong detalye" },
  "booking.form.fullName": { en: "Full name", tl: "Buong pangalan" },
  "booking.form.email": { en: "Email", tl: "Email" },
  "booking.form.phone": { en: "Mobile number", tl: "Mobile number" },
  "booking.form.phoneHint": {
    en: "PH mobile, e.g. 0917 123 4567 or +63 917 123 4567. Viber/WhatsApp friendly.",
    tl: "PH mobile, hal. 0917 123 4567 o +63 917 123 4567. Puwede rin sa Viber/WhatsApp.",
  },
  "booking.form.guests": { en: "Number of guests", tl: "Bilang ng bisita" },
  "booking.form.arrival": { en: "Estimated arrival", tl: "Tantiyang oras ng pagdating" },
  "booking.form.arrivalSelect": { en: "Select a time", tl: "Pumili ng oras" },
  "booking.form.arrivalHint": { en: "Check-in from {time}.", tl: "Puwedeng mag-check-in mula {time}." },
  "booking.form.arrivalLate": { en: "After 10:00 PM", tl: "Pagkalipas ng 10:00 PM" },
  "booking.form.arrivalUnsure": { en: "Not sure yet", tl: "Hindi pa sigurado" },
  "booking.form.special": { en: "Special requests", tl: "Mga espesyal na request" },
  "booking.form.optional": { en: "(optional)", tl: "(opsyonal)" },
  "booking.form.specialPlaceholder": {
    en: "Early check-in, airport pickup, celebrating a birthday…",
    tl: "Maagang check-in, sundo sa airport, may birthday na ise-celebrate…",
  },
  "booking.form.rules": { en: "House rules", tl: "Mga patakaran sa bahay" },
  "booking.form.rulesTimes": { en: "Check-in from {in} · Check-out by {out}", tl: "Check-in mula {in} · Check-out bago mag-{out}" },
  "booking.form.agree": { en: "I've read and agree to the house rules.", tl: "Nabasa ko at sumasang-ayon ako sa mga patakaran sa bahay." },
  "booking.form.submit": { en: "Send booking request", tl: "Ipadala ang booking request" },
  "booking.form.sending": { en: "Sending request…", tl: "Ipinapadala ang request…" },
  "booking.form.note": {
    en: "You won't be charged yet. The owner confirms availability first, then sends GCash or bank transfer details.",
    tl: "Wala ka pang babayaran. Kukumpirmahin muna ng may-ari kung bakante, saka ipapadala ang detalye para sa GCash o bank transfer.",
  },
  "booking.form.submitFailed": {
    en: "We couldn't send your request. Please check your connection and try again.",
    tl: "Hindi naipadala ang iyong request. Pakitingnan ang iyong koneksyon at subukan ulit.",
  },
  "booking.form.err.fullName": { en: "Please enter your full name.", tl: "Pakilagay ang iyong buong pangalan." },
  "booking.form.err.emailRequired": { en: "Please enter your email address.", tl: "Pakilagay ang iyong email address." },
  "booking.form.err.emailInvalid": { en: "That email address doesn't look right.", tl: "Mukhang mali ang email address na iyan." },
  "booking.form.err.phoneRequired": {
    en: "Please enter a mobile number so the owner can reach you.",
    tl: "Pakilagay ang iyong mobile number para makontak ka ng may-ari.",
  },
  "booking.form.err.phoneInvalid": {
    en: "Use a PH mobile number, e.g. 0917 123 4567 or +63 917 123 4567.",
    tl: "Gumamit ng PH mobile number, hal. 0917 123 4567 o +63 917 123 4567.",
  },
  "booking.form.err.arrival": { en: "Please choose an estimated arrival time.", tl: "Pumili ng tantiyang oras ng pagdating." },
  "booking.form.err.agree": { en: "Please confirm you agree to the house rules.", tl: "Pakikumpirma na sumasang-ayon ka sa mga patakaran sa bahay." },

  /* ---------- Summary ---------- */
  "booking.summary.aria": { en: "Booking summary", tl: "Buod ng booking" },
  "booking.summary.eyebrow": { en: "Your stay", tl: "Ang iyong stay" },
  "booking.summary.chooseValidDates": { en: "Choose valid dates to see your total.", tl: "Pumili ng tamang petsa para makita ang kabuuan." },
  "booking.summary.noPayment": {
    en: "No payment now. Pay by GCash or bank transfer after the owner confirms.",
    tl: "Walang bayad ngayon. Magbayad sa GCash o bank transfer kapag nakumpirma na ng may-ari.",
  },

  /* ---------- Confirmation ---------- */
  "booking.confirm.eyebrow": { en: "Salamat", tl: "Salamat" },
  "booking.confirm.title": { en: "Request sent", tl: "Naipadala na ang request" },
  "booking.confirm.intro": {
    en: "Your booking request is with the owner. You haven't been charged — we'll confirm availability first.",
    tl: "Natanggap na ng may-ari ang iyong booking request. Wala ka pang binayaran — kukumpirmahin muna namin kung bakante.",
  },
  "booking.confirm.ref": { en: "Reference code", tl: "Reference code" },
  "booking.confirm.summaryAria": { en: "Request summary", tl: "Buod ng request" },
  "booking.confirm.estimate": {
    en: "Estimated total — the owner will confirm the final amount.",
    tl: "Tantiyang kabuuan — kukumpirmahin ng may-ari ang huling halaga.",
  },
  "booking.confirm.nextTitle": { en: "What happens next", tl: "Ano ang susunod" },
  "booking.confirm.step1.title": { en: "The owner reviews your request", tl: "Rerepasuhin ng may-ari ang iyong request" },
  "booking.confirm.step1.body": {
    en: "We'll reply by email or phone within 24 hours to confirm your dates.",
    tl: "Sasagot kami sa email o telepono sa loob ng 24 oras para kumpirmahin ang iyong mga petsa.",
  },
  "booking.confirm.step1.bodyNamed": {
    en: "We'll reply by email or phone within 24 hours to confirm your dates at {name}.",
    tl: "Sasagot kami sa email o telepono sa loob ng 24 oras para kumpirmahin ang iyong mga petsa sa {name}.",
  },
  "booking.confirm.step2.title": { en: "Pay by GCash or bank transfer", tl: "Magbayad sa GCash o bank transfer" },
  "booking.confirm.step2.body": {
    en: "Once confirmed, you'll receive GCash and bank transfer details with the amount due. Your booking is secured when payment is received.",
    tl: "Kapag nakumpirma, matatanggap mo ang detalye ng GCash at bank transfer kasama ang halagang babayaran. Sigurado na ang iyong booking kapag natanggap na ang bayad.",
  },
  "booking.confirm.step3.title": { en: "Get your check-in instructions", tl: "Tanggapin ang mga tagubilin sa check-in" },
  "booking.confirm.step3.body": {
    en: "A few days before arrival we'll send directions, the house manual and how to get the keys.",
    tl: "Ilang araw bago ka dumating, ipapadala namin ang direksyon, ang house manual, at kung paano makukuha ang susi.",
  },
  "booking.confirm.step3.bodyTimed": {
    en: "A few days before arrival we'll send directions, the house manual and how to get the keys (check-in from {time}).",
    tl: "Ilang araw bago ka dumating, ipapadala namin ang direksyon, ang house manual, at kung paano makukuha ang susi (check-in mula {time}).",
  },
  "booking.confirm.contactTitle": { en: "Questions in the meantime?", tl: "May tanong habang naghihintay?" },
  "booking.confirm.contactBody": {
    en: "Mention your reference code so we can find your request quickly.",
    tl: "Banggitin ang iyong reference code para mabilis naming mahanap ang iyong request.",
  },
  "booking.confirm.browse": { en: "Browse more homes", tl: "Tumingin ng iba pang bahay" },
  "booking.confirm.back": { en: "Back to {name}", tl: "Bumalik sa {name}" },
};
