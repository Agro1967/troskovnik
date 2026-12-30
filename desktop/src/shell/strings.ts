import { SupervisorStatus } from "../supervisor/types";
import { backupTextFor } from "./backup-strings";
import { lanTextFor } from "./lan-strings";
import { MOVE_TEXT } from "./move-strings";
import { REPAIR_TEXT } from "./repair-strings";
import { systemWords } from "./system-words";

/**
 * Every sentence the shell shows a person, in one place and keyed by id.
 *
 * Serbian (Latin, ekavica) only: the shell has no translation framework yet.
 * Keeping the text here, and out of the glue that shows it, is what lets a
 * later translation change one module.
 */

export const APP_NAME = "Troškovnik";

/**
 * What the splash says while the supervisor is in each status. A `Record` over
 * the closed list, so a new status fails the typecheck until it has text.
 */
export const STATUS_TEXT: Readonly<Record<SupervisorStatus, string>> = {
  idle: "Priprema...",
  postgres: "Pokreće se baza podataka...",
  "db-init": "Priprema se baza podataka...",
  "db-migrate": "Ažurira se baza podataka...",
  backend: "Pokreće se server...",
  frontend: "Pokreće se veb aplikacija...",
  ready: "Spremno.",
  "restarting-backend": "Server se neočekivano zaustavio. Ponovo se pokreće...",
  "restarting-frontend":
    "Veb aplikacija se neočekivano zaustavila. Ponovo se pokreće...",
  fatal: "Troškovnik je prestao da radi.",
  failed: "Troškovnik nije mogao da se pokrene.",
  stopping: "Gasi se...",
  stopped: "Zaustavljeno.",
};

export function textFor(platform: NodeJS.Platform) {
  const { system, account, computer, trayIcon, trayMenu } =
    systemWords(platform);
  return {
    splashPreparing: "Otvara se fascikla sa podacima...",
    slowStart:
      "Ovo može potrajati nekoliko minuta kad se Troškovnik prvi put pokrene " +
      "posle instalacije ili ažuriranja. Sačekajte.",
    bootFailedTitle: "Troškovnik nije mogao da se pokrene",
    bootFailedAt: "Ovaj korak nije uspeo:",
    startupErrorTitle: "Troškovnik nije mogao da se pokrene",
    startupErrorUnknown:
      "Neočekivana greška sprečila je pokretanje Troškovnika:",
    retry: "Pokušaj ponovo",
    quit: "Zatvori program",
    showLogs: "Prikaži zapise",
    close: "Zatvori",
    copy: "Kopiraj",
    cancel: "Otkaži",

    fatalTitle: "Troškovnik je prestao da radi",
    fatalMessage:
      "Jedan deo Troškovnika se zaustavio i nije mogao ponovo da se pokrene. Vaši podaci su bezbedni; " +
      "zatvorite Troškovnik i otvorite ga ponovo. Zapisi pokazuju šta se desilo.",
    fatalChild: {
      backend: "Server se zaustavio:",
      frontend: "Veb aplikacija se zaustavila:",
    },

    addressChangedTitle: "Troškovnik ima novu adresu",
    addressChangedMessage:
      "Port koji je Troškovnik ranije koristio zauzet je drugim programom, pa se " +
      "Troškovnik preselio na novu adresu:",
    addressChangedDetail:
      "Obeleživači, pregledač u kome je Troškovnik instaliran kao aplikacija, " +
      "provajderi prijave registrovani za staru adresu i AI asistenti povezani " +
      "preko MCP-a treba da dobiju novu adresu. Troškovnik ubuduće zadržava ovu adresu.",

    recoveryConfirmTitle: "Prikazati ključ za oporavak?",
    recoveryConfirmMessage:
      "Ključ za oporavak prikazuje se na ekranu u celosti. Proverite da niko ne " +
      "može da vidi vaš ekran.",
    recoveryConfirmShow: "Prikaži ključ",
    recoveryKeyTitle: "Ključ za oporavak",
    recoveryKeyMessage:
      "Ovaj ključ otključava tajne za dvostepenu prijavu i svaku šifrovanu " +
      `vrednost u vašim podacima u Troškovniku. ${system} čuva sopstvenu kopiju Troškovnika zaključanu za ` +
      `${account}, pa nestaje ako se izgubi ${computer}; za čitanje tih vrednosti ` +
      "iz kopije podataka na bilo kom drugom mestu potreban je ovaj ključ. Čuvajte ga " +
      "na bezbednom mestu, na primer u menadžeru lozinki, i nikome ga ne dajte.",
    recoveryKeyCopied: "Ključ za oporavak je kopiran u privremenu memoriju.",

    recoveryReminderTitle: "Sačuvajte ključ za oporavak",
    recoveryReminderMessage:
      "Troškovnik je napravio ključ za oporavak koji otključava zaštićene vrednosti u vašim " +
      "podacima, kao što su tajne za dvostepenu prijavu i sačuvani podaci za " +
      `prijavu na poštansko sanduče i banku. ${system} ga čuva zaključanog za ${account}, pa ` +
      `nestaje ako se izgubi ${computer}. Sačuvajte kopiju sada u menadžeru lozinki ili na drugom ` +
      `bezbednom mestu koje nije ${computer}.\n\nTakođe čuvajte rezervne kopije iz aplikacije (Podešavanja, ` +
      `Rezervne kopije i vraćanje) na mestu koje nije ${computer}: mogu da se vrate na bilo kom računaru.` +
      `\n\nKljuč možete sačuvati u svakom trenutku: ${trayIcon} ima stavke Prikaži ključ za ` +
      "oporavak i Izvezi ključ za oporavak.",
    recoveryReminderButtons: {
      export: "Izvezi u fajl...",
      show: "Prikaži ključ...",
      later: "Podseti me kasnije",
      never: "Ne podsećaj me više",
    },

    recoveryExportConfirmTitle: "Izvesti ključ za oporavak?",
    recoveryExportConfirmMessage:
      "Ključ za oporavak otključava tajne za dvostepenu prijavu i svaku " +
      `šifrovanu vrednost u vašim podacima u Troškovniku. ${system} čuva sopstvenu kopiju Troškovnika ` +
      `zaključanu za ${account}, pa je ovaj fajl kopija koja preživljava ` +
      `${computer}. Fajl koji sačuvate sadrži ` +
      `ključ u običnom tekstu: čuvajte ga na bezbednom mestu koje nije ${computer}, na primer u ` +
      "menadžeru lozinki ili na USB disku na sigurnom mestu, i nikome ga ne dajte.",
    recoveryExportConfirmSave: "Izaberite gde da se sačuva",
    recoveryExportSaveTitle: "Sačuvaj ključ za oporavak",
    recoveryExportSavedTitle: "Ključ za oporavak je sačuvan",
    recoveryExportSavedMessage: (path: string) =>
      `Fajl je ${path}. Premestite ga na bezbedno mesto koje nije ${computer}.`,
    recoveryExportFailedTitle: "Ključ za oporavak nije mogao da se sačuva",
    recoveryExportFailedMessage: (reason: string) =>
      `Ništa nije sačuvano. ${reason}`,
    recoveryExportFileExplanation:
      "Ovaj ključ otključava tajne za dvostepenu prijavu i svaku šifrovanu " +
      "vrednost u vašim podacima u Troškovniku. Sopstvena kopija Troškovnika zaključana je za jedan " +
      `${account}; za čitanje tih vrednosti iz kopije podataka na bilo kom drugom mestu ` +
      "potreban je ovaj ključ.",
    recoveryExportFileKeepSafe:
      "Čuvajte ovaj fajl na bezbednom mestu, van računara na kome radi Troškovnik, i " +
      "nikome ga ne dajte: ko ga ima može da pročita vaše šifrovane podatke.",

    logViewerTitle: "Zapisi Troškovnika",
    logViewerSourceLabel: "Zapis",
    logViewerPause: "Pauziraj osvežavanje",
    logViewerRefresh: "Osveži",
    logViewerEmpty: "Ovde još ništa nije zapisano.",
    logViewerMissing: "Ovaj zapis još nije napisan.",
    logViewerFailed: "Ovaj zapis nije mogao da se pročita.",
    logViewerSources: {
      main: "Troškovnik",
      backend: "Server",
      frontend: "Veb aplikacija",
      postgres: "Baza podataka (iz ugla Troškovnika)",
      "postgres-server": "Server baze podataka",
    },
    /** "Move data folder" (`move-strings.ts`). */
    move: MOVE_TEXT,
    /** A damaged database, and a synced data folder (`repair-strings.ts`). */
    repair: REPAIR_TEXT,
    /** Local-network access (`lan-strings.ts`). */
    lan: lanTextFor(platform),
    /** Backups to a chosen folder (`backup-strings.ts`). */
    backup: backupTextFor(platform),

    trayTooltip: "Troškovnik",
    trayOpen: "Otvori Troškovnik",
    trayOpenInBrowser: "Otvori u pregledaču",
    trayViewLogs: "Pregledaj zapise",
    trayShowLogs: "Prikaži fasciklu sa zapisima",
    trayShowRecoveryKey: "Prikaži ključ za oporavak...",
    trayExportRecoveryKey: "Izvezi ključ za oporavak...",
    trayStartAtLogin: "Pokreni Troškovnik kad se prijavim",
    trayCheckForUpdates: "Proveri ažuriranja",
    trayCheckingForUpdates: "Proverava se ažuriranje...",
    trayDownloadingUpdate: (percent: number) =>
      `Preuzima se ažuriranje... ${percent}%`,
    trayRestartToUpdate: (version: string) =>
      `Ponovo pokreni i ažuriraj na ${version}`,
    trayInstallingUpdate: "Instalira se ažuriranje...",
    trayQuit: "Zatvori Troškovnik",
    /** The window's menu bar entry; "&" makes Alt+M open it. */
    appMenuTroskovnik: "&Troškovnik",

    updateUpToDateTitle: "Troškovnik je ažuran",
    updateUpToDateMessage: (version: string) =>
      `Imate najnoviju verziju, ${version}.`,
    updateNoBuildTitle: "Još nema ažuriranja za instalaciju",
    updateNoBuildMessage: (version: string) =>
      `Najnovije izdanje Troškovnika još nema preuzimanje za ${computer}. ` +
      `Pokušajte ponovo kasnije. Imate verziju ${version}, koja i dalje radi.`,
    updateFailedTitle: "Troškovnik nije mogao da proveri ažuriranja",
    updateFailedMessage:
      "Provera ili preuzimanje nije završeno. Proverite internet " +
      `vezu i pokušajte ponovo (${trayIcon} ima stavku Proveri ažuriranja); zapisi pokazuju šta se desilo. ` +
      "Troškovnik nastavlja da radi kao i do sada.",
    updateReadyTitle: (version: string) =>
      `Troškovnik ${version} je spreman za instalaciju`,
    updateReadyMessage:
      "Troškovnik se zatvara, zaustavlja bazu podataka i instalira ažuriranje, pa se ponovo " +
      "otvara. Ovo traje minut ili dva; vaši podaci ostaju gde jesu.",
    updateRestartNow: "Ponovo pokreni sada",
    updateLater: "Kasnije",
    updateNotificationBody: `Kliknite ovde ili izaberite „Ponovo pokreni i ažuriraj“ (${trayMenu}), kad vam odgovara.`,

    // macOS, while builds are not signed (`mac-app.ts`): the person installs it.
    trayGetUpdate: (version: string) => `Preuzmi Troškovnik ${version}...`,
    updateAvailableTitle: (version: string) =>
      `Troškovnik ${version} je dostupan`,
    updateAvailableMessage:
      "Vaš pregledač preuzima novu verziju. Kad se završi, zatvorite " +
      "Troškovnik, otvorite preuzeti fajl i prevucite Troškovnik na fasciklu Applications " +
      "i zamenite staru verziju. Vaši podaci ostaju gde jesu.",
    updateAvailableNotificationBody: "Kliknite ovde da je preuzmete.",
    updateDownload: "Preuzmi",

    moveToApplicationsTitle: "Premestiti Troškovnik u fasciklu Applications?",
    moveToApplicationsMessage:
      "Troškovnik radi iz fajla u kome je preuzet. Mora biti u " +
      "fasciklu Applications da bi nastavio da radi kad se taj fajl izbaci ili " +
      "obriše. Troškovnik koji je već tamo biće zamenjen; vaši podaci ostaju " +
      "gde jesu.",
    moveToApplications: "Premesti i otvori",
    moveToApplicationsLater: "Ne sada",
    moveToApplicationsFailed: "Troškovnik nije mogao da se premesti",
    moveToApplicationsFailedMessage: (reason: string) =>
      `Prevucite Troškovnik sami na fasciklu Applications. ${reason}`,

    // The page composes each notification's own title and body in the reader's
    // language; only the summary for a burst is the shell's.
    notificationsMoreTitle: "Troškovnik",
    notificationsMoreBody: (count: number) =>
      count === 1
        ? "Još 1 obaveštenje čeka u Troškovniku."
        : `Još obaveštenja koja čekaju u Troškovniku: ${count}.`,
  } as const;
}

/** The text for the system this runs on. */
export const TEXT = textFor(process.platform);
