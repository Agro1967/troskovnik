import type { FolderProblem } from "../backup/backup-folder";
import type { BackupFrequency } from "../backup/backup-service";
import { systemWords } from "./system-words";

/**
 * The text of the Backups window, its tray item and the backup made when
 * Troškovnik closes. Part of `TEXT` (`strings.ts`, as `TEXT.backup`); kept in its
 * own file only for size.
 */
export function backupTextFor(platform: NodeJS.Platform) {
  const { trayIcon } = systemWords(platform);
  const problems: Readonly<Record<FolderProblem, string>> = {
    missing:
      "Fascikla nije pronađena. Ako je na disku ili u fascikli u oblaku, " +
      "poveži disk ili pokreni program za oblak.",
    "inside-data":
      "Ta fascikla je unutar Troškovnikove fascikle sa podacima, pa bi se " +
      "izgubila zajedno s njom. Izaberi drugu.",
    "not-writable": "Troškovnik nema dozvolu da upisuje u tu fasciklu.",
    "no-space": "U toj fascikli nema više mesta.",
  };
  const frequencies: Readonly<Record<BackupFrequency, string>> = {
    every6hours: "Svakih 6 sati",
    every12hours: "Svakih 12 sati",
    daily: "Svakog dana",
    weekly: "Svake nedelje",
  };
  return {
    tray: "Rezervne kopije...",
    trayAttention: "Rezervne kopije traže pažnju...",

    title: "Rezervne kopije",
    promptTitle: "Čuvaj kopiju svojih podataka na bezbednom mestu",
    intro:
      "Izaberi gde Troškovnik čuva kopije tvojih rezervnih kopija. Fascikla koju " +
      "održava OneDrive, iCloud Drive, Dropbox ili Google Drive je dobar izbor: " +
      "tvoji podaci tada prežive ako se ovaj uređaj izgubi ili pokvari.",
    encrypted:
      "Svaka rezervna kopija je šifrovana tvojom Troškovnik lozinkom. Ta lozinka " +
      "ti je potrebna za vraćanje, a niko ne može da je povrati umesto tebe.",

    folderHeading: "Gde",
    noFolder: "Fascikla još nije izabrana",
    chooseFolder: "Izaberi fasciklu...",
    changeFolder: "Promeni...",
    removeFolder: "Prestani sa kopiranjem",
    folderInside: (path: string) => `Kopije idu u ${path}`,
    folderSynced: (service: string) =>
      `${service} održava ovu fasciklu, pa se tvoje rezervne kopije čuvaju i na mreži.`,
    folderSyncedMaybe: (service: string) =>
      `Ako ${service} sinhronizuje ovu fasciklu, tvoje rezervne kopije se čuvaju i na mreži.`,
    pickTitle: "Izaberi fasciklu za rezervne kopije",
    pickButton: "Koristi ovu fasciklu",
    localToo: (path: string) =>
      `Troškovnik čuva i nedavne rezervne kopije na ovom uređaju, u ${path}`,

    whenHeading: "Kada",
    schedule: "Automatski pravi rezervne kopije",
    frequencies,
    at: "u",
    starting: "počevši od",
    missed:
      "Ako Troškovnik tada ne radi, rezervna kopija se pravi ubrzo nakon " +
      "sledećeg pokretanja.",
    onExit:
      "Napravi rezervnu kopiju i kad zatvorim Troškovnik, ako se nešto promenilo",

    statusHeading: "Sada",
    lastBackup: (when: string) => `Poslednja rezervna kopija: ${when}`,
    neverBackedUp: "Rezervna kopija još nije napravljena",
    lastCopy: (when: string) => `Kopije ažurne od: ${when}`,
    backingUp: "Pravim rezervnu kopiju...",
    copying: "Kopiram u tvoju fasciklu...",
    noAccount:
      "Rezervne kopije počinju kad napraviš Troškovnik nalog. Podešavanja " +
      "možeš da izabereš već sada.",
    noServer: "Troškovnikov server ne odgovara, pa se raspored ne prikazuje.",
    backupFailed: (reason: string) =>
      `Poslednja rezervna kopija nije uspela: ${reason}`,
    backupPartial:
      "Poslednja rezervna kopija je izostavila neke priloge, pa nije kopirana. " +
      "Administracija, Rezervne kopije u Troškovniku kaže koje.",
    copyFailed: (problem: FolderProblem) =>
      `Poslednje kopiranje nije uspelo. ${problems[problem]}`,
    unencrypted: (count: number) =>
      (count === 1
        ? "Rezervna kopija jednog naloga još nije šifrovana, pa nije kopirana. "
        : `Rezervne kopije naloga (${count}) još nisu šifrovane, pa nisu kopirane. `) +
      "Prijavi se na taj nalog, otvori Podešavanja, Rezervne kopije i vraćanje " +
      "i uključi šifrovanje rezervnih kopija svojom lozinkom. Zatim izaberi Napravi kopiju sada.",
    problems,

    save: "Sačuvaj",
    saved: "Sačuvano.",
    saveFailed: (reason: string) => `Ništa nije sačuvano: ${reason}`,
    backUpNow: "Napravi kopiju sada",
    showFolder: "Otvori fasciklu",
    later: "Podseti me kasnije",
    never: "Ne pitaj ponovo",

    failedNotificationTitle:
      "Troškovnik nije mogao da kopira tvoju rezervnu kopiju",
    failedNotificationBody: "Klikni ovde da vidiš zašto.",

    exitTitle: "Pravim rezervnu kopiju pre zatvaranja Troškovnika...",
    exitDetail: "Ovo obično traje nekoliko sekundi.",
    exitSkip: "Preskoči i zatvori",
    exitFailedTitle: "Rezervna kopija nije uspela",
    exitFailedDetail: (reason: string) =>
      `${reason} Tvoji podaci su bezbedni na ovom uređaju. Troškovnik se sam zatvara za ` +
      "dva minuta.",
    exitQuit: "Zatvori bez rezervne kopije",
    openLater: `Ovo možeš da promeniš bilo kada ovde: ${trayIcon}.`,
  } as const;
}

/** The text for the system this runs on. */
export const BACKUP_TEXT = backupTextFor(process.platform);
