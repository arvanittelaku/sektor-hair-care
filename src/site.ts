import { COMMON } from './i18n'
import { gallery, mapsDir, mapsEmbed, mapsSearch, u, type Hours, type Intent } from './base'
export type { Lang, Action } from './base'

// Verified on Google Maps (Dec 2026). Re-check before launch.
const PLACE = "Sektor Hair Care Culture, Ukshin Hoti, Prishtinë"
export const SITE = {
  name: "Sektor Hair Care Culture",
  short: "Sektor",
  tagline: {"sq": "Berber · Prishtinë", "en": "Barbershop · Prishtina"},
  storageKey: "sektor-lang",
  address: "Ukshin Hoti, Prishtinë 10000, Kosovo",
  phoneDisplay: "+383 46 133 969",
  phoneHref: "tel:+38346133969",
  rating: 5.0,
  reviews: 78,
  ratingBars: [78, 0, 0, 0, 0],
  mapsReviews: mapsSearch(PLACE),
  mapsDirections: mapsDir(PLACE),
  mapsEmbed: mapsEmbed(PLACE),
  timeZone: 'Europe/Belgrade',
  hours: [null, [540, 1260], [540, 1260], [540, 1260], [540, 1260], [540, 1260], null] as Hours,
}

// Stock photos (Unsplash License). NOT the business's own photos.
export const IMG = {
  hero: u("1585747860715-2ba37e788b70", 1400, 1600),
  heroPos: 'center',
  about: u("1512690459411-b9245aed614b", 1200, 1400),
  services: ["1622286342621-4bd786c2447c", "1517832606299-7ae9b720a186", "1503951914875-452162b0f3f1", "1593702295094-aea22597af65"].map((id) => u(id, 900, 675)),
  gallery: gallery(["1605497788044-5a32c7078486", "1512690459411-b9245aed614b", "1622286342621-4bd786c2447c", "1517832606299-7ae9b720a186", "1503951914875-452162b0f3f1", "1600948836101-f9ffda59d250"]),
}

export const T = {
  sq: {
    ...COMMON.sq,
    title: "Sektor Hair Care Culture | Berber në Prishtinë",
    nav: [["services", "Shërbimet"], ["reviews", "Vlerësimet"], ["gallery", "Galeria"], ["faq", "Pyetje"], ["contact", "Kontakti"]] as [string, string][],
    hero: { eyebrow: "Berber · Prishtinë", title: "Stil i mprehtë,", titleAccent: "vëmendje në detaje.", sub: "Prerje, mjekër dhe stilim nga berberë që e duan zanatin. 5.0 nga 78 vlerësime. E hënë – e premte, 09:00–21:00.", imgAlt: "Interier berberie (fotografi ilustruese)", card: { label: "E hënë – e premte", value: "09:00 – 21:00", sub: "Deri vonë në mbrëmje" } },
    stats: [["5.0★", "Vlerësimi në Google"], ["78", "Vlerësime, të gjitha 5★"], ["21:00", "Hapur deri"], ["5", "Ditë në javë"]] as [string, string][],
    services: { eyebrow: "Shërbimet", title: "Zanati ynë.", sub: "Shërbimet që klientët përmendin më shpesh në vlerësime.", ask: "Pyesni për këtë", items: [["Prerje flokësh", "Prerje me stil të mprehtë dhe vëmendje në detaje.", "Prerje flokësh (fotografi ilustruese)"], ["Mjekër", "Formësim dhe kujdes për mjekrën.", "Formësim mjekre (fotografi ilustruese)"], ["Rruajtje", "Rruajtje klasike me kujdes.", "Rruajtje klasike (fotografi ilustruese)"], ["Stilim", "Stilim që i përshtatet pamjes suaj.", "Berber në punë (fotografi ilustruese)"]] as [string, string, string][], note: "Shërbimet janë propozuar nga vlerësimet publike në Google dhe duhet të konfirmohen nga pronari." },
    about: { eyebrow: "Rreth nesh", title: "Më shumë se një prerje.", p: "Klientët e Sektor flasin për atmosferën e mirë, mikpritjen, berberët artistë dhe vëmendjen në detaje. Që nga hapja, 78 vlerësime, të gjitha me pesë yje.", points: ["Atmosferë e mirë", "Mikpritje", "Vëmendje në detaje", "Stil i mprehtë"], imgAlt: "Karrige klasike berberie (fotografi ilustruese)" },
    reviews: { eyebrow: "Vlerësimet", title: "78 vlerësime. Të gjitha 5 yje.", themes: [["Berber", 5], ["Atmosferë e mirë", 4], ["Vëmendje në detaje", 3], ["Stil i mprehtë", 2], ["Mikpritje", 2], ["Artist", 2]] as [string, number][] },
    gallery: { eyebrow: "Galeria", title: "Nga karrigia jonë.", alts: ["Berber duke tharë flokët", "Karrige klasike", "Prerje flokësh", "Formësim mjekre", "Rruajtje", "Sallon modern"] },
    faq: { eyebrow: "Pyetje", title: "Pyetjet më të shpeshta.", items: [["Cili është orari?", "E hënë – e premte 09:00–21:00. Të shtunën dhe të dielën jemi mbyllur."], ["Ku ndodheni?", "Në rrugën Ukshin Hoti, Prishtinë."], ["Si rezervoj termin?", "Na telefononi në +383 46 133 969."], ["Sa kushton një prerje?", "Na telefononi për çmimet aktuale."], ["A punoni të shtunën?", "Sipas Google, të shtunën jemi mbyllur. Telefononi për të konfirmuar."]] as [string, string][] },
    contact: { eyebrow: "Kontakti", title: "Rezervoni karrigen tuaj." },
  },
  en: {
    ...COMMON.en,
    title: "Sektor Hair Care Culture | Barbershop in Prishtina",
    nav: [["services", "Services"], ["reviews", "Reviews"], ["gallery", "Gallery"], ["faq", "FAQ"], ["contact", "Contact"]] as [string, string][],
    hero: { eyebrow: "Barbershop · Prishtina", title: "Sharp style,", titleAccent: "attention to detail.", sub: "Cuts, beards and styling from barbers who love the craft. Rated 5.0 from 78 reviews. Monday – Friday, 09:00–21:00.", imgAlt: "Barbershop interior (illustrative photo)", card: { label: "Monday – Friday", value: "09:00 – 21:00", sub: "Open late" } },
    stats: [["5.0★", "Google rating"], ["78", "Reviews, all 5★"], ["21:00", "Open until"], ["5", "Days a week"]] as [string, string][],
    services: { eyebrow: "Services", title: "Our craft.", sub: "The services clients mention most often in reviews.", ask: "Ask about this", items: [["Haircut", "Sharp cuts with attention to detail.", "Haircut (illustrative photo)"], ["Beard", "Beard shaping and care.", "Beard trim (illustrative photo)"], ["Shave", "Classic shave with care.", "Classic shave (illustrative photo)"], ["Styling", "Styling that suits your look.", "Barber at work (illustrative photo)"]] as [string, string, string][], note: "Services proposed from public Google reviews; to be confirmed by the owner." },
    about: { eyebrow: "About", title: "More than a haircut.", p: "Sektor clients talk about the great vibes, hospitality, artist barbers and attention to detail. 78 reviews since opening, all five stars.", points: ["Great vibes", "Hospitality", "Attention to detail", "Sharp style"], imgAlt: "Classic barber chair (illustrative photo)" },
    reviews: { eyebrow: "Reviews", title: "78 reviews. All 5 stars.", themes: [["Barber", 5], ["Great vibes", 4], ["Attention to detail", 3], ["Sharp style", 2], ["Hospitality", 2], ["Artist", 2]] as [string, number][] },
    gallery: { eyebrow: "Gallery", title: "From our chair.", alts: ["Barber blow-drying hair", "Classic chair", "Haircut", "Beard trim", "Shave", "Modern salon"] },
    faq: { eyebrow: "FAQ", title: "Frequently asked questions.", items: [["What are your hours?", "Monday – Friday 09:00–21:00. Closed Saturday and Sunday."], ["Where are you?", "On Ukshin Hoti street, Prishtina."], ["How do I book?", "Call us on +383 46 133 969."], ["How much is a haircut?", "Call us for current prices."], ["Are you open on Saturday?", "According to Google we are closed on Saturday. Call to confirm."]] as [string, string][] },
    contact: { eyebrow: "Contact", title: "Book your chair." },
  },
}

export const CHAT = {
  emoji: "💈",
  sq: { title: "Asistenti i Sektor", hello: "Përshëndetje! 👋 Jam asistenti virtual i Sektor. Si mund t’ju ndihmoj?", chips: ["A jeni hapur tani?", "Orari", "Ku ndodheni?", "Shërbimet", "Çmimet", "Rezervo termin"] },
  en: { title: "Sektor Assistant", hello: "Hi! 👋 I'm Sektor's virtual assistant. How can I help?", chips: ["Are you open now?", "Opening hours", "Where are you?", "Services", "Prices", "Book an appointment"] },
}

export const CHAT_INTENTS: Intent[] = [
  { re: /mjeker|rruaj|beard|shave/, sq: "Po, kujdesemi për mjekrën dhe bëjmë rruajtje. Telefononi për termin.", en: "Yes, we do beards and shaves. Call us to book.", actions: ['call'] },
  { re: /prerj|qeth|fade|haircut|\bcut/, sq: "Po, prerja është zanati ynë. 💈 Telefononi për të rezervuar karrigen.", en: "Yes, haircuts are our craft. 💈 Call us to book your chair.", actions: ['call'] },
]
