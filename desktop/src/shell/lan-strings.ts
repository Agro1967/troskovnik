import { systemWords } from "./system-words";

/**
 * The text of local-network access: the tray items, the dialogs and the
 * "Set up another device" window. Part of `TEXT` (`strings.ts`, as
 * `TEXT.lan`); kept in its own file only for size.
 */

const FIREWALL_WINDOWS =
  "Windows će možda pitati da li da dozvoli Troškovniku prolaz kroz zaštitni " +
  "zid: dozvoli ga na privatnim mrežama. Na običnom Windows nalogu za to je " +
  "potrebna lozinka administratora.";
const FIREWALL_MAC =
  "macOS će možda pitati sme li Troškovnik da traži uređaje na tvojoj lokalnoj " +
  "mreži i sme li da prima dolazne mrežne veze: dozvoli oba.";

export function lanTextFor(platform: NodeJS.Platform) {
  const { computer, trayIcon, trayMenu } = systemWords(platform);
  return {
    trayAccess: "Dozvoli drugim uređajima na mojoj mreži",
    traySetup: "Podesi drugi uređaj...",

    enableTitle: "Dozvoliti drugim uređajima na tvojoj mreži?",
    enableMessage:
      "Telefoni, tableti i drugi računari na tvojoj kućnoj mreži moći će da " +
      "otvore Troškovnik i prijave se svojim Troškovnik nalogom. Niko van " +
      "kućne mreže ne može da se poveže, a svaka veza je šifrovana.",
    enableDetail:
      `${platform === "darwin" ? FIREWALL_MAC : FIREWALL_WINDOWS}\n\n` +
      "Svaki uređaj veruje Troškovniku jednom, instaliranjem Troškovnikovog " +
      "sertifikata; sledeći prozor pokazuje kako. Uređaj može da dođe do " +
      `Troškovnika samo dok je ${computer} uključen i dok Troškovnik radi.`,
    enableAllow: "Dozvoli",
    cancel: "Otkaži",

    failedTitle: "Troškovnik se nije mogao otvoriti prema tvojoj mreži",
    failedDetail:
      "Troškovnik i dalje radi kao i ranije. Dnevnici pokazuju šta se desilo; " +
      `ponovo možeš da pokušaš ovde: ${trayIcon}.`,

    setupTitle: "Podesi drugi uređaj",
    setupIntro:
      "Uradi ovo jednom na svakom telefonu, tabletu ili računaru na kome želiš da koristiš Troškovnik. " +
      "Uređaj mora biti na istoj mreži na kojoj je i Troškovnik.",
    stepCertificate: "1. Instaliraj Troškovnikov sertifikat na uređaj",
    stepCertificateBody:
      "Skeniraj ovaj kôd kamerom uređaja i preuzmi datoteku, ili sačuvaj " +
      "sertifikat i sam ga pošalji na uređaj. Pomoću njega uređaj proverava " +
      "da razgovara sa pravim Troškovnikom; ne može se koristiti ni za jedan sajt " +
      "na internetu.",
    saveCertificate: "Sačuvaj sertifikat...",
    fingerprint:
      "Otisak (SHA-256), da ga uporediš sa onim što prikazuje uređaj:",
    platformsHeading: "Kako se instalira",
    platforms: [
      {
        name: "iPhone i iPad",
        steps:
          "Otvori preuzetu datoteku iz Podešavanja (Profil preuzet) i " +
          "instaliraj je. Zatim je uključi u Podešavanja > Opšte > Informacije > " +
          "Podešavanja poverenja sertifikata.",
      },
      {
        name: "Android",
        steps:
          "Otvori Podešavanja i potraži „CA certificate“ (obično pod " +
          "Bezbednost > Šifrovanje i akreditivi > Instaliraj sertifikat), pa " +
          "izaberi preuzeti troskovnik-root.crt. Chrome mu tada veruje. " +
          "Firefox traži još jedno podešavanje: u Firefoxu otvori Podešavanja > O " +
          "Firefoxu i pet puta dodirni Firefox logotip, pa se vrati na " +
          "Podešavanja > Tajna podešavanja, uključi „Use third party CA " +
          "certificates“, a zatim zatvori i ponovo otvori Firefox.",
      },
      {
        name: "Windows",
        steps:
          "Otvori datoteku i izaberi Install Certificate, Current User, pa " +
          "Trusted Root Certification Authorities. Firefox ima sopstveni spisak: " +
          "uvezi datoteku u njegovim podešavanjima pod Certificates.",
      },
      {
        name: "Mac",
        steps:
          "Otvori datoteku da bi se dodala u Keychain Access, pa je tamo otvori i " +
          "postavi Trust na Always Trust.",
      },
    ],
    stepOpen: "2. Otvori Troškovnik na uređaju",
    stepOpenBody:
      "Skeniraj ovaj kôd ili ukucaj prvu adresu u pregledač uređaja. " +
      "Prijavi se kao i obično; iz menija pregledača zatim možeš da instaliraš " +
      "Troškovnik kao aplikaciju.",
    otherAddresses: "Ako se ta adresa ne otvara, probaj neku od ovih:",
    warningHeading: "Ako pregledač upozori da veza nije bezbedna",
    warningBody:
      "Ne biraj „Prihvati rizik“, „Nastavi“ niti „Idi na sajt“. " +
      "Upozorenje znači da uređaj još ne veruje Troškovnikovom sertifikatu: " +
      "vrati se na korak 1 i završi instalaciju. Pregledač kome dozvoliš da " +
      "prođe upozorenje to pamti i nastavlja da Troškovnik naziva nebezbednim " +
      "čak i kad je sertifikat instaliran.",
    warningRecovery:
      "Već si dozvolio prolaz? Obriši sve podatke tog pregledača, pa ponovo " +
      "otvori adresu. Na Androidu: Podešavanja > Aplikacije > pregledač > " +
      "Skladište > Obriši skladište. Pregledačevo „Obriši podatke pregledanja“ " +
      "nije uvek dovoljno. Brisanje skladišta uklanja i obeleživače, otvorene " +
      "kartice i sačuvane lozinke pregledača na tom uređaju, osim ako su sinhronizovani.",
    noMdnsName: (reason: string) =>
      `Ime troskovnik.local nije moglo da se podesi na ovoj mreži (${reason}), zato koristi neku od adresa ispod.`,
    replaceHeading: `Ako je ${computer} bio kompromitovan`,
    replaceBody:
      "Zamenom sertifikata svaki uređaj koji si podesio prestaje da veruje " +
      "Troškovniku dok na njega ne instaliraš novi.",
    replaceButton: "Zameni sertifikat...",

    replaceTitle: "Zameniti Troškovnikov sertifikat?",
    replaceMessage:
      "Svaki uređaj koji si podesio prestaje da veruje Troškovniku dok na njega " +
      `ne instaliraš novi sertifikat. Uradi ovo samo ako je ${computer} bio kompromitovan, ili ` +
      "ako više ne veruješ uređaju koji ima stari.",
    replaceConfirm: "Zameni",

    saveTitle: "Sačuvaj Troškovnikov sertifikat",
    saveFileName: "troskovnik-root.crt",
    saveFilter: "Sertifikat",
    notRunning:
      "Drugi uređaji trenutno ne mogu da dođu do Troškovnika. Uključi „Dozvoli " +
      `drugim uređajima na mojoj mreži“. Opcija je ovde: ${trayMenu}.`,
  } as const;
}

/** The text for the system this runs on. */
export const LAN_TEXT = lanTextFor(process.platform);
