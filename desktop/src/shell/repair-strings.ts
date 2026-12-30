/**
 * The text for a database that cannot be opened, and for a data folder in a
 * synced folder. Part of `TEXT` (`strings.ts`, as `TEXT.repair`); kept in its
 * own file only for size.
 */
export const REPAIR_TEXT = {
  splashTitle: "Baza podataka je oštećena",
  splashDetail:
    "Troškovnik ne može da otvori svoju bazu podataka. Ništa nije obrisano. Izaberite " +
    "Popravi da vidite koja rezervna kopija postoji i da počnete ponovo od nje.",
  /** The last move's old folder is still there: going back comes first. */
  splashDetailGoBack:
    "Troškovnik ne može da otvori bazu podataka u fascikli u koju su premešteni vaši podaci. " +
    "Ništa nije obrisano. Vratite se na prethodnu fasciklu kada Troškovnik " +
    "pita; izaberite Pokušaj ponovo da vas pita ponovo.",
  button: "Popravi...",

  confirmTitle: "Početi ispočetka sa novom bazom podataka?",
  confirmDetail: (backup: string) =>
    "Troškovnik odlaže oštećenu bazu podataka i počinje sa praznom. " +
    "Zatim se ponovo registrujete i vraćate podatke iz rezervne kopije.\n\n" +
    `${backup}\n\n` +
    "Ništa se ne briše: oštećena baza podataka ostaje u fascikli sa podacima, pa " +
    "može da se pogleda i kasnije.",
  newestBackup: (file: string, users: number) =>
    `Najnovija automatska rezervna kopija:\n${file}\n\n` +
    "Sve što je uneto posle nje nedostajaće. Ako je šifrovana, potrebna vam je " +
    "lozinka koju ste imali kada je napravljena." +
    (users > 1
      ? ` Postoje rezervne kopije za ${users} korisnika; svako vraća svoju.`
      : ""),
  noBackup: (folder: string) =>
    `Troškovnik nije našao nijednu potpunu automatsku rezervnu kopiju u ${folder}. Ako nemate ` +
    "rezervnu kopiju na drugom mestu, izaberite Otkaži i prvo potražite pomoć.",
  confirmStart: "Počni sa novom bazom podataka",

  failedTitle: "Oštećena baza podataka nije mogla da se odloži",

  doneTitle: "Troškovnik radi sa novom, praznom bazom podataka",
  doneDetail: (backup: string | null, aside: string, lanWasOn: boolean) =>
    "Da biste vratili svoje podatke:\n\n" +
    "1. Ponovo se registrujte. Prvi nalog postaje administrator.\n" +
    "2. Otvorite Podešavanja, Rezervne kopije i vraćanje, pa izaberite Vrati iz rezervne kopije.\n" +
    `3. Izaberite ${backup === null ? "svoj fajl rezervne kopije" : `ovaj fajl:\n${backup}`}\n\n` +
    (lanWasOn
      ? "Drugi uređaji na vašoj mreži više ne mogu da se povežu. Ponovo to uključite " +
        "tek pošto se registrujete: prva osoba koja se registruje " +
        "postaje administrator.\n\n"
      : "") +
    `Oštećena baza podataka je sada u:\n${aside}`,
  showBackup: "Prikaži fajl rezervne kopije",

  syncedTitle: (service: string) =>
    `Vaši podaci Troškovnika su u fascikli koju ${service} sinhronizuje`,
  syncedDetail: (dir: string, service: string) =>
    `${dir}\n\n${service} kopira fajlove baze podataka jedan po jedan dok se ` +
    "menjaju, što može da ošteti bazu tako da Troškovnik više ne može da se pokrene. " +
    "Premestite podatke u fasciklu koja se ne sinhronizuje. Da biste zadržali kopiju u " +
    `${service}, umesto toga tamo kopirajte fajlove rezervnih kopija.`,
  syncedMove: "Premesti fasciklu sa podacima...",
  syncedLater: "Ne sada",
} as const;
