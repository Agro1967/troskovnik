# Troškovnik za macOS

Troškovnik za macOS je ceo Troškovnik u jednoj aplikaciji: veb aplikacija, njen server i njena PostgreSQL baza podataka rade na tvom Mac računaru, iza ikone u traci menija. Ništa drugo ne mora prvo da se instalira: ni Docker, ni Homebrew, ni zasebni PostgreSQL.

Odmah po instalaciji može da ga otvori samo ovaj Mac. Jednim podešavanjem možeš da omogućiš da ga koriste i telefoni, tableti i drugi računari u tvojoj kućnoj mreži: pogledaj [Korišćenje Troškovnika na drugim uređajima](#using-troskovnik-on-other-devices). Nikada nije dostupan sa interneta; za to pokreni [Docker ili Kubernetes instalaciju](getting-started.md#installation) na serveru. [Šta Mac aplikacija ne može](#what-the-mac-app-cannot-do) navodi sve što iz toga proizlazi.

---

## Preuzimanje

**Potrebno ti je** Mac sa M1 čipom ili novijim (Apple silicon) i macOS 13 ili noviji. Da proveriš, otvori Apple meni i izaberi **About This Mac**. Mac računari sa Intel procesorom nisu podržani; na njima pokreni [Docker instalaciju](getting-started.md#installation).

| Kanal | Šta je | Gde |
|-------|--------|-----|
| **Release** | Aktuelno izdanje Troškovnika. Preporučuje se. | [Najnovije izdanje](https://github.com/Agro1967/troskovnik/releases/latest): preuzmi `Troskovnik-<version>-arm64.dmg` pod **Assets** |
| **Beta** | Pregled sledećeg izdanja. Manje je testirana, zato prvo [napravi rezervnu kopiju](#backups-and-disaster-recovery). | [Stranica izdanja](https://github.com/Agro1967/troskovnik/releases): izdanje označeno kao **Pre-release** sa nazivom **Windows/macOS beta**. Preuzmi `Troskovnik-<version>-arm64.dmg` pod **Assets** |

Povremeno izrada za macOS ne uspe, pa izdanje ili beta verzija izađu bez `.dmg` datoteke. Uzmi najnovije izdanje sa [stranice izdanja](https://github.com/Agro1967/troskovnik/releases) koje je ima.

---

## Instalacija

1. Otvori preuzetu `.dmg` datoteku i prevuci **Troškovnik** na **Applications**.
2. Otvori Troškovnik iz fascikle Applications. Prvi put macOS to odbija, jer Troškovnik još nije potpisan Apple sertifikatom. Zatvori poruku.
3. Otvori **System Settings > Privacy & Security**, pomeri se nadole do poruke o Troškovniku i klikni **Open Anyway**. Potvrdi lozinkom ili Touch ID-jem ako macOS to zatraži.
4. Ako macOS pita sme li Troškovnik da koristi **Troškovnik Safe Storage** u tvom privezku ključeva (keychain), unesi lozinku svog Mac računara i klikni **Always Allow**. Ta stavka zaključava lozinke koje Troškovnik koristi za sopstvenu bazu podataka.
5. Prvo pokretanje može da potraje nekoliko minuta dok Troškovnik pravi svoju bazu podataka. Prozor kaže šta trenutno radi. Ako javi da se neki korak nije završio na vreme, klikni **Pokušaj ponovo**.

Kada je spreman, prozor se otvara na stranici za prijavu. Klikni **Napravi nalog**: prvi nalog koji napraviš postaje administrator. Zatim nastavi sa [Prvim podešavanjem](getting-started.md#first-time-setup).

> [!IMPORTANT]
> Kada se prozor prvi put otvori, Troškovnik traži da **sačuvaš svoj ključ za oporavak**. Uradi to: izvezi ga u datoteku ili ga kopiraj u menadžer lozinki, i drži ga van ovog Mac računara. [Ključ za oporavak](#the-recovery-key) objašnjava zašto.

---

## Ikona u traci menija

Zatvaranje prozora ne zaustavlja Troškovnik: nastavlja da radi iza svoje ikone u traci menija, pa se podsetnici i zakazane rezervne kopije i dalje odvijaju. Klikni na ikonu za:

| Stavka | Šta radi |
|--------|----------|
| **Otvori Troškovnik** | Otvara prozor. Isto radi i ikona u Dock-u. |
| **Otvori u pregledaču** | Otvara Troškovnik u tvom podrazumevanom pregledaču na adresi `http://127.0.0.1:<port>`. |
| **Dozvoli druge uređaje u mojoj mreži** | Omogućava telefonima, tabletima i drugim računarima u tvojoj kućnoj mreži da otvore Troškovnik (pogledaj [Korišćenje Troškovnika na drugim uređajima](#using-troskovnik-on-other-devices)). Isključeno je dok ga ne uključiš. |
| **Podesi drugi uređaj...** | Prikazuje kako da povežeš telefon, tablet ili računar, sa kodovima za skeniranje. |
| **Rezervne kopije...** | Bira gde idu kopije tvojih rezervnih kopija i kada se prave (pogledaj [Kopije u fascikli koju izabereš](#copies-in-a-folder-you-choose)). Piše **Rezervne kopije zahtevaju pažnju...** kada neka nije uspela. |
| **Prikaži evidenciju** / **Prikaži fasciklu sa evidencijom** | Prikazuje evidenciju (logove) baze podataka, servera i aplikacije, za otklanjanje problema. |
| **Prikaži ključ za oporavak...** / **Izvezi ključ za oporavak...** | Prikazuje ili čuva ključ za oporavak. |
| **Premesti fasciklu sa podacima...** | Premešta tvoje podatke u drugu fasciklu ili na drugi disk (pogledaj [Gde se nalaze tvoji podaci](#where-your-data-lives)). |
| **Pokreni Troškovnik kada se prijavim** | Pokreće Troškovnik u traci menija, bez prozora, kada se prijaviš na svoj Mac. |
| **Proveri ažuriranja** | Odmah traži noviju verziju. |
| **Zatvori Troškovnik** | Zaustavlja aplikaciju, njen server i njenu bazu podataka. **Command-Q** radi isto. |

Iste stavke nalaze se i u meniju **Troškovnik** pri vrhu ekrana dok je prozor ispred, kao i u samom prozoru: klikni **?** u gornjoj traci i izaberi **Meni desktop aplikacije**.

### Obaveštenja

macOS još ne prikazuje obaveštenja Troškovnika, jer aplikacija nije potpisana Apple sertifikatom. Podsetnici i dalje stižu iza zvonca u Troškovniku. Da bi ih dobijao i van njega, [podesi svoj telefon](#using-troskovnik-on-other-devices), instaliraj Troškovnik na njega i tamo uključi push obaveštenja, ili izaberi **Otvori u pregledaču** i uključi push obaveštenja u tom pregledaču.

---

## Korišćenje Troškovnika na drugim uređajima

Troškovnik može da služi telefone, tablete i druge računare u tvojoj kućnoj mreži. Isključeno je dok ga ne uključiš i nikada ne čini Troškovnik dostupnim sa interneta.

### Uključivanje

1. Klikni na ikonu u traci menija i izaberi **Dozvoli druge uređaje u mojoj mreži**, pa **Dozvoli**.
2. macOS može da pita sme li Troškovnik da pronalazi uređaje u tvojoj lokalnoj mreži i sme li da prima dolazne veze. Dozvoli oba.
3. Otvara se prozor **Podesi drugi uređaj**. Ostavi ga otvorenim dok podešavaš prvi uređaj.

Ponovni izbor iste stavke isključuje je.

### Podešavanje uređaja

Svaki uređaj mora jednom da veruje Troškovniku, instaliranjem sertifikata Troškovnika. On omogućava uređaju da proveri da razgovara sa tvojim Mac računarom i čuva vezu šifrovanom. Napravljen je za tvoju instalaciju i nikada ne može da garantuje za veb lokaciju na internetu.

1. Poveži uređaj na istu mrežu kao ovaj Mac, ne na mrežu za goste.
2. Skeniraj prvi kod u prozoru kamerom uređaja i preuzmi sertifikat. Možeš i da klikneš **Sačuvaj sertifikat...** i pošalješ datoteku na uređaj, na primer preko AirDrop-a.
3. Instaliraj ga:
   - **iPhone i iPad:** otvori **Settings**, dodirni **Profile Downloaded** i instaliraj ga. Zatim ga uključi pod **Settings > General > About > Certificate Trust Settings**. Potrebna su oba koraka.
   - **Android:** otvori **Settings** i potraži *CA certificate* (obično pod **Security > Encryption & credentials > Install a certificate**), pa izaberi preuzeti `troskovnik-root.crt`. Firefox traži [još jedno podešavanje](windows.md#setting-up-a-device).
   - **Drugi Mac:** otvori datoteku da bi se dodala u Keychain Access, zatim je tamo otvori i postavi **Trust** na **Always Trust**.
   - **Windows:** otvori datoteku i izaberi **Install Certificate**, **Current User**, pa **Trusted Root Certification Authorities**.
4. Skeniraj drugi kod, ili ukucaj adresu koju prozor prikazuje (`https://troskovnik.local:3382`) u pregledač uređaja, i prijavi se kao i obično. Iz menija pregledača zatim možeš da instaliraš Troškovnik kao aplikaciju.

**Ako pregledač upozori da veza nije bezbedna, ne zaobilazi upozorenje.** Uređaj još ne veruje sertifikatu: prvo završi korak 3. Ako si ga već zaobišao, pogledaj [Rešavanje problema](#troubleshooting).

Ako se adresa ne otvara, probaj druge koje prozor navodi. Uređaj može da dođe do Troškovnika samo dok je ovaj Mac budan i dok Troškovnik radi.

---

## Gde se nalaze tvoji podaci

Sve što Troškovnik čuva nalazi se u jednoj fascikli tvog korisničkog naloga na Mac računaru, `~/Library/Application Support/Troškovnik`. Da je otvoriš, izaberi **Go > Go to Folder...** u Finder-u i nalepi tu putanju.

| Fascikla ili datoteka | Sadrži |
|-----------------------|--------|
| `pgdata` | PostgreSQL bazu podataka: svaki račun, transakciju i podešavanje svakog korisnika. |
| `attachments` | Račune, uputstva i druge datoteke priložene uz transakcije i garancije. |
| `backups` | Automatske rezervne kopije (pogledaj [Rezervna kopija i vraćanje](backup-and-restore.md#automatic-backups)). |
| `logs` | Datoteke evidencije. |
| `config.json` | Portove koje Troškovnik koristi, njegove lozinke i ključeve, šifrovane ključem iz privezka ključeva tvog Mac računara. |
| `shell` | Sopstveni profil pregledača u prozoru: tvoja sačuvana prijava, [adresa e-pošte koju stranica za prijavu popunjava](settings-and-security.md#keep-me-signed-in), keševi. |

**Premesti fasciklu sa podacima...** u meniju premešta sve u drugu fasciklu, na primer na drugom disku. Troškovnik se zaustavlja, kopira podatke, proverava svaku datoteku kopije, prelazi na nju i ponovo se pokreće; posle toga se ponovo prijavljuješ. Stara fascikla se čuva dok ne izabereš da je obrišeš. Koristi disk koji je uvek povezan: Troškovnik se ne pokreće dok fascikla sa podacima nedostaje. To ne može biti fascikla koju iCloud Drive, OneDrive, Dropbox ili sličan program održava sinhronizovanom: sinhronizovanje datoteka baze dok se menjaju može da ih ošteti. Iz istog razloga ne može biti u fascikli **Desktop** ili **Documents**, koje iCloud Drive može da sinhronizuje.

---

## Ključ za oporavak

Troškovnik šifruje osetljive vrednosti u svojoj bazi podataka (tajne za dvofaktorsku prijavu, ključeve AI provajdera, akreditive poštanskog sandučeta i skladišta) ključem koji pravi pri prvom pokretanju. Docker instalacija postavlja isti ključ kao `ENCRYPTION_KEY`. Tvoj privezak ključeva ga drži zaključanog za tvoj korisnički nalog na Mac računaru, pa je bezbedan na ovom računaru, ali može da se izgubi zajedno sa njim.

**Prikaži ključ za oporavak...** i **Izvezi ključ za oporavak...** u meniju daju ti kopiju. Čuvaj je u menadžeru lozinki ili na USB disku na bezbednom mestu, nikada na istom Mac računaru, i nikada je ne deli: svako ko ima ključ i kopiju tvoje baze podataka može da pročita šifrovane vrednosti.

---

## Ažuriranja

Troškovnik proverava postoji li nova verzija ubrzo po pokretanju, i kad god izabereš **Proveri ažuriranja**. Zasad ne može sam da je instalira, jer macOS to dozvoljava samo potpisanim aplikacijama. Umesto toga:

1. U meniju izaberi **Preuzmi Troškovnik** i broj nove verzije. Pregledač je preuzima.
2. Zatvori Troškovnik.
3. Otvori preuzetu datoteku i prevuci **Troškovnik** na **Applications**. Izaberi **Replace**.
4. Otvori Troškovnik. Kao pri prvom pokretanju, macOS traži **Open Anyway** u **System Settings > Privacy & Security** i može ponovo da pita za privezak ključeva: izaberi **Always Allow**.

Tvoji podaci ostaju gde jesu, a nova verzija ažurira tvoju bazu podataka pri prvom pokretanju. Izdanju se nude samo novija izdanja. Beta verziji se nudi sledeća beta ili sledeće izdanje, šta god je novije.

---

## Šta Mac aplikacija ne može

Troškovnik za macOS pokreće istu aplikaciju kao serverska instalacija, ali na jednom Mac računaru, za jedan korisnički nalog, bez serverskih podešavanja koja možeš da menjaš.

| Ne možeš | Šta da uradiš umesto toga |
|----------|---------------------------|
| Da koristiš Troškovnik van kuće ili sa interneta | Pokreni [Docker ili Kubernetes instalaciju](getting-started.md#installation) na serveru i [vrati svoje podatke](backup-and-restore.md#restoring-from-a-backup) u nju. |
| Da dozvoliš drugim korisničkim nalozima na ovom Mac računaru da koriste iste podatke | Napravi nalog u Troškovniku za svaku osobu ili deli preko [Deljenog pristupa](shared-access.md). Oni se prijavljuju na svom uređaju, ili na ovom Mac računaru pod korisničkim nalogom koji pokreće Troškovnik. |
| Da šalješ e-poštu: resetovanje lozinke, pozivnice, obaveštenja e-poštom i kopije rezervnih kopija | Koristi obaveštenja u Troškovniku. Administrator direktno postavlja lozinke drugih korisnika. |
| Da koristiš [Hitni pristup](emergency-access.md) | Potrebna mu je e-pošta. Zapiši gde su tvoje rezervne kopije i ključ za oporavak i kako se vraćaju, i ostavi to nekome kome veruješ. |
| Da se prijaviš jedinstvenom prijavom (OIDC) | Koristi lozinku sa dvofaktorskom autentifikacijom. |
| Da povežeš poštansko sanduče sa [Računima iz e-pošte](email-receipts.md) preko **Poveži preko Googlea** ili **Poveži preko Microsofta** | Poveži Gmail [pomoću lozinke aplikacije](email-receipts.md#gmail-with-an-app-password) ili bilo koji [drugi IMAP server](email-receipts.md#any-other-imap-server). |
| Da povežeš AI klijent preko **Add Connector** (OAuth) | Koristi [lični pristupni token i lokalni most](ai.md#option-2-personal-access-token--local-bridge) na ovom Mac računaru, sa adresom koju prikazuje **Otvori u pregledaču**. |
| Da sinhronizuješ banku preko Enable Banking sa produkcionom aplikacijom | Koristi [SimpleFIN](settings-and-security.md#simplefin) ili [uvoz iz datoteka](importing-transactions.md). |
| Da čuvaš rezervne kopije u S3 skladištu koje bira server, ili da postaviš druge podrazumevane vrednosti za ceo server | [Izaberi fasciklu](#copies-in-a-folder-you-choose) za kopije svojih rezervnih kopija ili dodaj sopstvenu [S3 kopiju van lokacije](backup-and-restore.md#off-site-copies). |

Sve ostalo radi kao na serveru: računi, transakcije, investicije, budžeti, izveštaji, uvoz (uključujući datoteke [Microsoft Money](importing-from-microsoft-money.md) i [Quicken](importing-from-quicken.md)), pravila, AI asistent sa tvojim sopstvenim provajderom, dvofaktorska autentifikacija, prilozi, garancije, kao i rezervna kopija i vraćanje.

---

## Rezervne kopije i oporavak posle katastrofe

Tvoji podaci su na jednom Mac računaru, pa ih otkaz diska ili izgubljen ili ukraden laptop odnosi ako kopija ne postoji negde drugde.

- **Čuvaj rezervne kopije iz aplikacije van ovog Mac računara.** [Rezervna kopija iz aplikacije](backup-and-restore.md) sadrži račune, transakcije, podešavanja i priloge jednog korisnika i vraća se u bilo koji Troškovnik: ovaj Mac, novi, Windows računar ili server. Automatske rezervne kopije završavaju u fascikli sa podacima, na istom disku kao i baza podataka, zato [izaberi fasciklu](#copies-in-a-folder-you-choose) na drugom disku ili u oblaku, ili dodaj [S3 kopiju van lokacije](backup-and-restore.md#off-site-copies).
- **Sačuvaj ključ za oporavak** (pogledaj [gore](#the-recovery-key)).
- **Time Machine** obuhvata fasciklu sa podacima, ali nemoj se oslanjati samo na njega. Lozinke u `config.json` otvaraju se samo tvojim privezkom ključeva, pa se sama fascikla ne pokreće na drugom Mac računaru. Ako fasciklu kopiraš sam, prvo zatvori Troškovnik: kopija baze koja radi možda neće moći da se pokrene.

### Kopije u fascikli koju izabereš

Troškovnik sam pravi rezervnu kopiju svakog naloga, u fasciklu `backups` na ovom Mac računaru. Može i da kopira svaku rezervnu kopiju u fasciklu koju izabereš: na drugi disk ili u fasciklu koju održava iCloud Drive, Dropbox ili Google Drive, da bi kopija preživela ako se ovaj Mac izgubi ili pokvari.

Troškovnik traži fasciklu pri otvaranju, dok jednu ne izabereš. **Podseti me kasnije** zatvara prozor do sledećeg pokretanja, a **Ne pitaj ponovo** zaustavlja pitanje. Da sam otvoriš prozor, izaberi **Rezervne kopije...** sa ikone Troškovnika.

![Prozor Rezervne kopije](images/macos-backups.png)

- **Gde:** **Izaberi fasciklu...** bira fasciklu. Troškovnik stavlja kopije u fasciklu pod nazivom `Troškovnik backups` unutar nje, sa po jednom fasciklom za svaku osobu koja ima nalog. Sopstvena fascikla sa podacima Troškovnika se odbija.
- **Kada:** svakih 6 ili 12 sati, svaki dan ili svake nedelje, u sat koji izabereš. Ako Troškovnik tada ne radi, rezervna kopija se pravi ubrzo nakon sledećeg pokretanja. Isti je raspored kao pod **Administracija > Rezervne kopije**.
- **Napravi rezervnu kopiju i kada zatvorim Troškovnik:** ako se nešto promenilo od poslednje rezervne kopije, Troškovnik pravi jednu pre zatvaranja. **Preskoči i zatvori** zatvara bez čekanja. Rezervna kopija se ne pravi kada se Mac isključi, ponovo pokrene ili odjavi dok je Troškovnik još otvoren; pokriva je sledeća zakazana.
- **Napravi sada** pravi rezervnu kopiju svakog naloga i kopira je, a **Otvori fasciklu** prikazuje kopije.

Kopije su šifrovane lozinkom svake osobe za njen Troškovnik, onom koju je imala kada je rezervna kopija napravljena, i niko ne može da ih otvori bez nje. Osobe koje se prijavljuju preko druge usluge umesto toga postavljaju lozinku za rezervne kopije. Rezervna kopija koja još nije šifrovana nikada se ne kopira; prozor to kaže i šta da uradiš. Ne kopira se ni rezervna kopija u kojoj je morao da se izostavi neki prilog.

Troškovnik čuva onoliko kopija koliko čuva rezervnih kopija (pogledaj [Automatske rezervne kopije](backup-and-restore.md#automatic-backups)) i uklanja starije. Nikada ne uklanja najnoviju i nikada ne dira druge datoteke u fascikli. Da vratiš kopiju, koristi [Vraćanje iz rezervne kopije](backup-and-restore.md#restoring-from-a-backup).

### Oporavak na novom Mac računaru

1. Instaliraj Troškovnik na novi Mac i napravi nalog. Prvi nalog postaje administrator.
2. Idi na **Podešavanja > Rezervna kopija i vraćanje** i vrati svoju najnoviju datoteku rezervne kopije iz aplikacije, na primer iz fascikle `Troškovnik backups` u tvojoj fascikli u oblaku (pogledaj [Vraćanje iz rezervne kopije](backup-and-restore.md#restoring-from-a-backup)). Ako je šifrovana, treba ti lozinka koju si postavio za nju.
3. Svaki drugi korisnik ponovo pravi nalog i vraća sopstvenu rezervnu kopiju.
4. Ponovo podesi dvofaktorsku autentifikaciju: tajne za prijavu nisu deo rezervne kopije.
5. Sačuvaj ključ za oporavak nove instalacije.

---

## Uklanjanje Troškovnika

Zatvori Troškovnik i prevuci ga iz fascikle Applications u Trash. Tvoji podaci ostaju, pa kada ponovo instaliraš Troškovnik, nastavlja odakle si stao.

Da ukloniš i podatke, obriši i `~/Library/Application Support/Troškovnik`, kao i fasciklu u koju si premestio podatke ako si ih premeštao. To ne može da se poništi, zato prvo izvezi rezervnu kopiju ako ti kasnije može zatrebati.

---

## Rešavanje problema

| Problem | Šta da uradiš |
|---------|---------------|
| macOS kaže da nije mogao da proveri Troškovnik ili ga ne otvara | Zatvori poruku, pa izaberi **Open Anyway** u **System Settings > Privacy & Security**. Dugme je tu otprilike sat vremena nakon pokušaja otvaranja Troškovnika; otvori ga ponovo ako je nestalo. |
| macOS stalno pita za **Troškovnik Safe Storage** | Izaberi **Always Allow**, ne **Allow**. Može ponovo da pita nakon ažuriranja. |
| Troškovnik traži da se premesti u fasciklu Applications | Otvoren je iz preuzete datoteke. Izaberi **Move and open**. |
| **Proveri ažuriranja** kaže da još nema ažuriranja za instalaciju | Najnovija verzija nema preuzimanje za macOS. Verzija koju imaš nastavlja da radi; probaj ponovo kasnije. |
| *"Troškovnik ima novu adresu"* | Drugi program je zauzeo port koji je Troškovnik koristio. Troškovnik je prešao na slobodan i od sada ga zadržava; ažuriraj sve obeleživače i podešavanja AI klijenata. |
| *"Baza podataka je oštećena"* | Klikni **Popravi...**. Troškovnik prikazuje najnoviju automatsku rezervnu kopiju i, ako pristaneš, odlaže oštećenu bazu i pokreće se sa praznom. Ponovo napravi nalog, pa [vrati rezervnu kopiju](backup-and-restore.md#restoring-from-a-backup). Sve uneto posle te rezervne kopije nedostaje. Ništa se ne briše: oštećena baza ostaje u fascikli sa podacima, u fascikli čiji naziv počinje sa `pgdata.damaged`. Ako su se drugi uređaji u tvojoj mreži mogli povezati, to se isključuje; uključi to ponovo kada napraviš nalog. |
| *"Tvoji podaci Troškovnika su u fascikli koju ... održava sinhronizovanom"* | Izaberi **Premesti fasciklu sa podacima...** i izaberi fasciklu koja nije sinhronizovana. Da rezervne kopije čuvaš u sinhronizovanoj fascikli, izaberi je pod [**Rezervne kopije...**](#copies-in-a-folder-you-choose). |
| Troškovnik se ne pokreće nakon premeštanja fascikle sa podacima | Disk na kome se nalazi nije povezan. Poveži ga i ponovo pokreni Troškovnik. |
| Telefon ne može da otvori `https://troskovnik.local:3382` | Probaj IP adresu koju navodi prozor **Podesi drugi uređaj**. Ako se nijedna adresa ne otvara, proveri da je telefon u istoj mreži, da je Troškovnik uključen pod **System Settings > Privacy & Security > Local Network** (macOS 15 i noviji) i da ga zaštitni zid pod **System Settings > Network** ne blokira. |
| Telefon kaže da veza nije privatna ili nije bezbedna | Još ne veruje sertifikatu: ponovo prođi kroz [Podešavanje uređaja](#setting-up-a-device). Na iPhone-u proveri **Certificate Trust Settings**. Ako si ranije zaobišao ovo upozorenje, obriši sve podatke tog pregledača i ponovo otvori adresu. |
| Bilo šta drugo | **Prikaži evidenciju** u meniju. Kada prijavljuješ problem, priloži `main.log` i `backend.log` iz fascikle sa evidencijom. |
