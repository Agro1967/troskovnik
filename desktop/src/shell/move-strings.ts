import { TargetProblem } from "../move/target";
import { MovePhase } from "../move/move-types";

/**
 * The text of "Move data folder". Part of `TEXT` (`strings.ts`, as
 * `TEXT.move`); kept in its own file only for size.
 */

const TARGET_PROBLEMS: Readonly<Record<TargetProblem, string>> = {
  "not-absolute": "To nije puna putanja do fascikle.",
  unstorable:
    "Ime fascikle sadrži znak sa kojim baza podataka ne može da radi " +
    "(navodnik ili prelom reda). Izaberite fasciklu sa jednostavnijim imenom.",
  network:
    "Ta fascikla je na mrežnom deljenju. Bazi podataka je potreban disk u " +
    "ovom računaru; na deljenju može da se ošteti kada veza pukne.",
  synced:
    "Tu fasciklu sinhronizuje, ili može da sinhronizuje, program kao što je " +
    "iCloud Drive, OneDrive ili Dropbox. Sinhronizacija kopira fajlove baze " +
    "jedan po jedan dok se menjaju, što može da je ošteti. Izaberite fasciklu " +
    "koja se ne sinhronizuje, a umesto nje sinhronizujte fajlove iz fascikle sa rezervnim kopijama.",
  root: "To je ceo disk. Izaberite ili napravite fasciklu na njemu, na primer sa imenom Troškovnik.",
  same: "To je fascikla u kojoj su vaši podaci već smešteni.",
  "inside-data":
    "Ta fascikla je unutar fascikle u kojoj su vaši podaci trenutno. Izaberite fasciklu na drugom mestu.",
  "inside-default":
    "Ta fascikla je unutar prvobitne fascikle sa podacima Troškovnika, koju " +
    "program za uklanjanje može da obriše. Izaberite fasciklu na drugom mestu.",
  "inside-install":
    "Ta fascikla je mesto na kome je instaliran sam Troškovnik. Svako ažuriranje briše " +
    "sve u instalacionoj fascikli, pa bi vaši podaci bili izgubljeni.",
  "parent-missing":
    "Fascikla koja bi je sadržala ne postoji. Prvo je napravite ili izaberite postojeću praznu fasciklu.",
  "not-a-folder": "To je fajl, a ne fascikla.",
  "not-empty":
    "Ta fascikla već sadrži fajlove. Izaberite praznu fasciklu ili napravite novu.",
  leftover:
    "Pored te fascikle već postoji fascikla istog imena sa nastavkom " +
    ".troskovnik-partial. Obrišite je ili izaberite drugu fasciklu.",
  "no-space": "Tamo nema dovoljno slobodnog prostora.",
};

const PHASES: Readonly<Record<MovePhase, string>> = {
  stopping: "Zaustavljanje Troškovnika i njegove baze podataka...",
  preparing: "Priprema za kopiranje...",
  copying: "Kopiranje vaših podataka...",
  verifying: "Provera kopije...",
  switching: "Prelazak na novu fasciklu...",
};

export const MOVE_TEXT = {
  trayItem: "Premesti fasciklu sa podacima...",

  notMovableTitle: "Fascikla sa podacima trenutno ne može da se premesti",
  envOverride:
    "Ovaj Troškovnik je pokrenut sa podešavanjem TROSKOVNIK_DATA_DIR, koje određuje " +
    "fasciklu sa podacima za jedno pokretanje i ima prednost nad premeštanjem. Pokrenite Troškovnik " +
    "bez njega da biste premestili fasciklu sa podacima.",
  updateRunning:
    "Ažuriranje se proverava, preuzima ili instalira. Pokušajte ponovo kada se završi.",

  oldCopyPending:
    "Kopija iz koje su vaši podaci prošli put premešteni još je na ovom " +
    "računaru. Troškovnik o njoj pita pri svakom pokretanju: izaberite da je obrišete " +
    "ili da je zadržite, pa ponovo premestite fasciklu sa podacima.",

  pickTitle: "Izaberite praznu fasciklu za vaše podatke Troškovnika",
  pickButton: "Premesti ovde",

  refusedTitle: "Troškovnik ne može da premesti vaše podatke tamo",
  targetProblem: TARGET_PROBLEMS,
  spaceDetail: (needed: string, free: string) =>
    `Za premeštanje je potrebno ${needed}; slobodno je ${free}.`,

  confirmTitle: "Premestiti vaše podatke Troškovnika?",
  confirmDetail: (from: string, to: string, size: string, files: number) =>
    `Iz: ${from}\nU: ${to}\nVeličina: ${size} u ${files} fajlova\n\n` +
    "Troškovnik se zaustavlja, kopira sve, proverava kopiju fajl po fajl i " +
    "ponovo se otvara iz nove fascikle. Ništa se ne briše: stara fascikla " +
    "ostaje kakva jeste dok ne odlučite da je obrišete. Biće potrebno da se " +
    "ponovo prijavite.\n\n" +
    "Izaberite disk koji je uvek povezan sa ovim računarom. Fascikla " +
    "van vašeg korisničkog profila može da bude čitljiva drugim nalozima na ovom " +
    "računaru.",
  confirmMove: "Premesti",

  progressTitle: "Premeštanje vaših podataka",
  phase: PHASES,
  progressDetail: (
    phase: string,
    done: string,
    total: string,
    percent: number,
  ) => `${phase} ${done} od ${total} (${percent}%)`,
  progressKeepOpen: "Ne isključujte računar.",

  failedTitle: "Vaši podaci nisu premešteni",
  failedDetail: (from: string, reason: string) =>
    `Troškovnik i dalje koristi ${from}; ništa u njoj nije izmenjeno.\n\n${reason}`,
  failedLeftover: (folders: string) =>
    `Nepotpuna kopija nije mogla da se ukloni i može da se obriše ručno: ${folders}`,
  uncertainDetail: (reason: string) =>
    "Kopiranje je završeno, ali upisivanje nove fascikle nije uspelo i Troškovnik " +
    "ne može da utvrdi koja je fascikla aktuelna. Ništa nije obrisano; Troškovnik to " +
    `utvrđuje kada se ponovo otvori.\n\n${reason}`,
  restart: "Ponovo pokreni Troškovnik",

  interruptedTitle: "Premeštanje vaših podataka nije završeno",
  interruptedDetail: (to: string, current: string) =>
    `Premeštanje u ${to} je prekinuto pre nego što je završeno. Troškovnik ` +
    `i dalje koristi ${current}, gde ništa nije izmenjeno, a nepotpuna ` +
    "kopija je uklonjena. Premeštanje možete ponovo da pokrenete iz menija Troškovnika.",
  interruptedLeftover: (folders: string) =>
    `Nepotpuna kopija nije mogla da se ukloni i može da se obriše ručno: ${folders}`,

  bootFailedTitle: "Troškovnik nije mogao da se pokrene iz nove fascikle",
  bootFailedDetail: (to: string, from: string) =>
    `Vaši podaci su premešteni u ${to}, a Troškovnik nije uspeo da se pokrene ` +
    `tamo. Prethodna fascikla, ${from}, je netaknuta. Povratak čini da ` +
    "Troškovnik ponovo koristi nju; nova fascikla se zadržava da biste mogli da vidite šta " +
    "nije u redu.",
  goBack: "Vrati se na prethodnu fasciklu",
  keepTrying: "Ostani ovde",
  rollbackRefusedTitle: "Troškovnik nije mogao da se vrati",
  rolledBackTitle: "Troškovnik ponovo koristi prethodnu fasciklu",

  missingTitle: "Troškovnik ne može da pronađe svoju fasciklu sa podacima",
  missingDetail: (dir: string) =>
    `Vaši podaci Troškovnika su premešteni u ${dir}, a te fascikle sada nema ` +
    "ili više ne sadrži podatke Troškovnika. Ako je na disku koji nije " +
    "povezan, povežite ga i ponovo pokrenite Troškovnik. Troškovnik nije napravio " +
    "ništa na njenom mestu.",
  movedAwayTitle: "Podaci iz ove fascikle su premešteni",
  movedAwayDetail: (dir: string, to: string) =>
    `Od Troškovnika je zatraženo da otvori ${dir}, ali su njeni podaci premešteni` +
    `${to === "" ? "" : ` u ${to}`}. Ova kopija je zastarela, pa je Troškovnik ` +
    "neće otvoriti: sve što bi se ovde unelo nedostajalo bi u " +
    "stvarnim podacima. Da biste ipak koristili ovu kopiju, obrišite iz nje fajl " +
    "moved-elsewhere.json.",

  cleanupTitle: "Obrisati staru kopiju vaših podataka?",
  cleanupDetail: (current: string, old: string) =>
    `Troškovnik sada čuva vaše podatke u ${current}. Kopija iz koje su premešteni ` +
    `još je u ${old}. Prvo pregledajte svoje račune; kada se uverite ` +
    "da je sve ovde, stara kopija može da se obriše. " +
    "Brisanje se ne može poništiti.",
  cleanupDelete: "Obriši staru kopiju",
  cleanupKeep: "Zadrži je",
  cleanupLater: "Pitaj me sledeći put",
  cleanupDoneTitle: "Stara kopija je obrisana",
  cleanupFolderRemains: (old: string) =>
    `${old} i dalje sadrži fajlove koje Troškovnik nije napravio, pa je sama fascikla ostavljena.`,
  cleanupFailedTitle: "Stara kopija nije obrisana",
} as const;
