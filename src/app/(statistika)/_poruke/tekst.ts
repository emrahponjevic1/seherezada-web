import type { LocaleCode } from "@/data/site";

// ---------------------------------------------------------------------------
// BESEDILA STRANI /mnenje
//
// Stran ne teče skozi next-intl (isto kot /links in /anketa), zato besedila
// niso v messages/*.json.
//
// PRAVILO: stran gosta nikjer ne odvrača od javne ocene in mu glede na število
// zvezdic ne pokaže nič drugega. Google prepoveduje, da lokal zadovoljne goste
// pošilja na Google, nezadovoljne pa drugam. Oba gumba na strani s povezavami
// zato vidijo vsi gostje.
// ---------------------------------------------------------------------------

type PoJeziku = Record<LocaleCode, string>;

export const UI = {
  naslov: {
    sl: "Pišite neposredno vodji",
    en: "Write directly to the manager",
    de: "Schreiben Sie direkt an die Leitung",
    it: "Scrivete direttamente al responsabile",
    bs: "Pišite direktno menadžeru",
    tr: "Doğrudan yöneticiye yazın",
  },
  uvod: {
    sl: "Povejte nam, kako je bilo. Sporočilo gre vodstvu lokala in ni javno objavljeno.",
    en: "Tell us how it was. Your message goes to the restaurant's management and is not published.",
    de: "Sagen Sie uns, wie es war. Ihre Nachricht geht an die Leitung des Lokals und wird nicht veröffentlicht.",
    it: "Raccontateci com'è andata. Il messaggio arriva alla direzione del locale e non viene pubblicato.",
    bs: "Recite nam kako je bilo. Poruka ide vodstvu lokala i ne objavljuje se javno.",
    tr: "Nasıl geçtiğini bize anlatın. Mesajınız restoran yönetimine ulaşır ve herkese açık yayımlanmaz.",
  },
  ocjena: {
    sl: "Kako ste zadovoljni?",
    en: "How satisfied are you?",
    de: "Wie zufrieden sind Sie?",
    it: "Quanto siete soddisfatti?",
    bs: "Koliko ste zadovoljni?",
    tr: "Ne kadar memnun kaldınız?",
  },
  najnize: { sl: "Slabo", en: "Poor", de: "Schlecht", it: "Male", bs: "Loše", tr: "Kötü" },
  najvise: { sl: "Odlično", en: "Excellent", de: "Ausgezeichnet", it: "Ottimo", bs: "Odlično", tr: "Mükemmel" },
  poruka: {
    sl: "Kaj se je zgodilo?",
    en: "What happened?",
    de: "Was ist passiert?",
    it: "Che cosa è successo?",
    bs: "Šta se desilo?",
    tr: "Ne oldu?",
  },
  porukaPrimjer: {
    sl: "Kdaj ste bili pri nas, kaj ste naročili, kaj ni bilo v redu …",
    en: "When you visited, what you ordered, what wasn't right …",
    de: "Wann Sie bei uns waren, was Sie bestellt haben, was nicht gepasst hat …",
    it: "Quando siete venuti, cosa avete ordinato, cosa non andava …",
    bs: "Kad ste bili kod nas, šta ste naručili, šta nije bilo u redu …",
    tr: "Ne zaman geldiniz, ne sipariş ettiniz, ne yolunda değildi …",
  },
  kontakt: {
    sl: "Telefon ali e-pošta",
    en: "Phone or email",
    de: "Telefon oder E-Mail",
    it: "Telefono o e-mail",
    bs: "Telefon ili e-mail",
    tr: "Telefon veya e-posta",
  },
  neobavezno: {
    sl: "neobvezno",
    en: "optional",
    de: "freiwillig",
    it: "facoltativo",
    bs: "nije obavezno",
    tr: "isteğe bağlı",
  },
  kontaktPomoc: {
    sl: "Samo če želite, da vam odgovorimo.",
    en: "Only if you would like a reply.",
    de: "Nur wenn Sie eine Antwort möchten.",
    it: "Solo se desiderate una risposta.",
    bs: "Samo ako želite da vam odgovorimo.",
    tr: "Yalnızca yanıt almak isterseniz.",
  },
  posalji: {
    sl: "Pošlji sporočilo",
    en: "Send message",
    de: "Nachricht senden",
    it: "Invia il messaggio",
    bs: "Pošalji poruku",
    tr: "Mesajı gönder",
  },
  saljem: { sl: "Pošiljam …", en: "Sending …", de: "Wird gesendet …", it: "Invio …", bs: "Šaljem …", tr: "Gönderiliyor …" },
  prazno: {
    sl: "Izberite oceno ali napišite sporočilo.",
    en: "Choose a rating or write a message.",
    de: "Wählen Sie eine Bewertung oder schreiben Sie eine Nachricht.",
    it: "Scegliete un voto o scrivete un messaggio.",
    bs: "Izaberite ocjenu ili napišite poruku.",
    tr: "Bir puan seçin veya bir mesaj yazın.",
  },
  greska: {
    sl: "Sporočila ni bilo mogoče poslati. Poskusite znova.",
    en: "Your message could not be sent. Please try again.",
    de: "Die Nachricht konnte nicht gesendet werden. Bitte versuchen Sie es erneut.",
    it: "Non è stato possibile inviare il messaggio. Riprovate.",
    bs: "Poruka nije poslana. Pokušajte ponovo.",
    tr: "Mesaj gönderilemedi. Lütfen tekrar deneyin.",
  },
  hvala: {
    sl: "Hvala, sporočilo smo prejeli.",
    en: "Thank you, we have received your message.",
    de: "Danke, wir haben Ihre Nachricht erhalten.",
    it: "Grazie, abbiamo ricevuto il vostro messaggio.",
    bs: "Hvala, primili smo vašu poruku.",
    tr: "Teşekkürler, mesajınızı aldık.",
  },
  hvalaKontakt: {
    sl: "Oglasili se vam bomo na kontakt, ki ste ga pustili.",
    en: "We will get back to you using the contact you left.",
    de: "Wir melden uns unter dem Kontakt, den Sie angegeben haben.",
    it: "Vi risponderemo al contatto che avete lasciato.",
    bs: "Javit ćemo vam se na kontakt koji ste ostavili.",
    tr: "Bıraktığınız iletişim bilgisi üzerinden size döneceğiz.",
  },
  // Rok hrambe je MESECEV_HRAMBE v shema.ts; izvaja ga /statistika/budilica.
  privatnost: {
    sl: "Podatke uporabimo samo za obravnavo vašega sporočila in jih po 12 mesecih izbrišemo.",
    en: "We use this information only to handle your message and delete it after 12 months.",
    de: "Wir verwenden die Angaben nur zur Bearbeitung Ihrer Nachricht und löschen sie nach 12 Monaten.",
    it: "Usiamo questi dati solo per gestire il vostro messaggio e li cancelliamo dopo 12 mesi.",
    bs: "Podatke koristimo samo za obradu vaše poruke i brišemo ih nakon 12 mjeseci.",
    tr: "Bu bilgileri yalnızca mesajınızı değerlendirmek için kullanır, 12 ay sonra sileriz.",
  },
  politika: {
    sl: "Politika zasebnosti",
    en: "Privacy policy",
    de: "Datenschutz",
    it: "Privacy",
    bs: "Politika privatnosti",
    tr: "Gizlilik politikası",
  },
} satisfies Record<string, PoJeziku>;

export type TekstObrasca = Record<keyof typeof UI, string>;

/** Vsa besedila v enem jeziku; v brskalnik gre samo ta. */
export function tekstZa(j: LocaleCode): TekstObrasca {
  return Object.fromEntries(Object.entries(UI).map(([k, v]) => [k, v[j]])) as TekstObrasca;
}
