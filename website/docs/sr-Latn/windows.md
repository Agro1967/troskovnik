# Troškovnik za Windows

Troškovnik za Windows je ceo Troškovnik u jednom instalacionom programu: veb aplikacija, njen server i njena PostgreSQL baza podataka rade na tvom sopstvenom računaru, sa stavkom u Start meniju, ikonom u sistemskoj traci, automatskim ažuriranjima i programom za deinstalaciju. Ništa drugo ne mora prvo da se instalira: nema Dockera, nema WSL-a, nema Node-a i nema zasebnog PostgreSQL-a.

Odmah po instalaciji to je instalacija na jednom računaru: sve sluša samo na `127.0.0.1`, pa je Troškovnik dostupan sa ovog računara i ni sa jednog drugog mesta. Možeš da dozvoliš i telefonima, tabletima i drugim računarima u tvojoj kućnoj mreži da ga koriste, jednim podešavanjem u meniju sistemske trake: vidi [Korišćenje Troškovnika na drugim uređajima](#using-troskovnik-on-other-devices). Nikada nije dostupan sa interneta; za to umesto toga pokreni [Docker ili Kubernetes instalaciju](getting-started.md#installation) na serveru. [Šta Windows aplikacija ne može](#what-the-windows-app-cannot-do) navodi sve što iz toga proizlazi.

---

## Preuzimanje

| Kanal | Šta je | Gde |
|-------|--------|-----|
| **Izdanje** | Aktuelno izdanje Troškovnika. Preporučuje se. | [Najnovije izdanje](https://github.com/Agro1967/troskovnik/releases/latest): preuzmi `Troskovnik-Setup-<version>.exe` pod **Assets** |
| **Beta** | Pregledna verzija izgrađena od svake izmene spojene od poslednjeg izdanja. Manje testirana. | [Stranica izdanja](https://github.com/Agro1967/troskovnik/releases): izdanje označeno sa **Pre-release**, nazvano **Windows/macOS beta** (ili **Windows beta**, kada nema instalacioni program za macOS). Preuzmi `Troskovnik-Setup-<version>.exe` pod **Assets** |

Uvek postoji samo jedna beta: svaka nova zamenjuje prethodnu. Instalirana beta sama se ažurira na sledeću betu ili na sledeće izdanje, šta god je novije. Instalirano izdanje se nikada ne ažurira na betu. Da napustiš beta kanal, deinstaliraj (zadržavajući svoje podatke) i instaliraj izdanje; prvo [napravi rezervnu kopiju](#backups-and-disaster-recovery).

**Sistemski zahtevi:** Windows 10 ili 11, 64-bitni (x64). Administratorska prava nisu potrebna.

Aplikacija i njen instalacioni program su potpisani, u skladu sa [politikom potpisivanja koda](#code-signing-policy) ispod.

---

## Instalacija

1. Pokreni `Troskovnik-Setup-<version>.exe`.
2. Instalacioni program je potpisan probnim sertifikatom dok SignPath Foundation ne izda sopstveni, a Windows ne veruje probnom sertifikatu, pa Windows SmartScreen kaže *"Windows protected your PC"*. Klikni **More info**, pa **Run anyway**.
3. Izaberi fasciklu za instalaciju ili zadrži podrazumevanu, `%LOCALAPPDATA%\Programs\Troškovnik`. Troškovnik se instalira samo za tvoj Windows nalog i ne traži administratorska prava.
4. Spisak miruje dok instalacioni program raspakuje Troškovnik. To može da potraje nekoliko minuta, duže dok antivirusni program skenira datoteke. Pusti da se završi.
5. Troškovnik se pokreće kada se instalacioni program zatvori.

**Prvo pokretanje posle instalacije ili ažuriranja može da potraje nekoliko minuta.** Troškovnik pravi svoju bazu podataka, zatim prvi put učitava server, što antivirusni program skenira. Početni prozor kaže šta radi i napominje kada je neki korak spor. Ako javi da se neki korak nije završio na vreme, klikni **Pokušaj ponovo**.

Kada je spreman, prozor se otvara na stranici za prijavu. Klikni **Registruj se**: prvi nalog koji napraviš postaje administrator instance. Zatim nastavi sa [Prvim podešavanjem](getting-started.md#first-time-setup).

> [!IMPORTANT]
> Prvi put kada se prozor otvori, Troškovnik traži da **sačuvaš svoj ključ za oporavak**. Uradi to: izvezi ga u datoteku ili ga kopiraj u menadžer lozinki i čuvaj ga van ovog računara. [Ključ za oporavak](#the-recovery-key) objašnjava zašto.

---

## Ikona u sistemskoj traci

Zatvaranje prozora ne zaustavlja Troškovnik: nastavlja da radi u sistemskoj traci, tako da se podsetnici i zakazane rezervne kopije i dalje dešavaju. Klikni desnim tasterom na ikonu u traci za:

| Stavka | Šta radi |
|--------|----------|
| **Otvori Troškovnik** | Otvara prozor. Klik na ikonu radi isto. |
| **Otvori u pregledaču** | Otvara Troškovnik u tvom podrazumevanom pregledaču na `http://127.0.0.1:<port>`. Koristi ga da instaliraš Troškovnik kao aplikaciju pregledača ili da dobijaš push obaveštenja pregledača na ovom računaru. |
| **Dozvoli druge uređaje u mojoj mreži** | Omogućava telefonima, tabletima i drugim računarima u tvojoj kućnoj mreži da otvore Troškovnik (vidi [Korišćenje Troškovnika na drugim uređajima](#using-troskovnik-on-other-devices)). Isključeno dok ga ne uključiš. |
| **Podesi drugi uređaj...** | Prikazuje kako da povežeš telefon, tablet ili računar, sa kodovima za skeniranje. Dostupno dok je **Dozvoli druge uređaje u mojoj mreži** uključeno. |
| **Rezervne kopije...** | Bira gde idu kopije tvojih rezervnih kopija i kada se prave (vidi [Kopije u fascikli koju izabereš](#copies-in-a-folder-you-choose)). Piše **Rezervne kopije traže pažnju...** kada neka nije uspela. |
| **Prikaži evidencije** / **Prikaži fasciklu sa evidencijama** | Prikazuje evidencije baze podataka, servera i aplikacije, za rešavanje problema. |
| **Prikaži ključ za oporavak...** / **Izvezi ključ za oporavak...** | Prikazuje ili čuva ključ za oporavak. |
| **Premesti fasciklu sa podacima...** | Premešta tvoje podatke u drugu fasciklu ili na drugi disk (vidi [Premeštanje podataka](#moving-your-data)). |
| **Pokreni Troškovnik kada se prijavim** | Pokreće Troškovnik u sistemskoj traci kada se prijaviš u Windows. |
| **Proveri ažuriranja** | Odmah traži noviju verziju. |
| **Zatvori Troškovnik** | Zaustavlja aplikaciju, njen server i njenu bazu podataka. |

Iste stavke, osim **Otvori Troškovnik**, nalaze se i unutar prozora, tako da ne moraš da tražiš ikonu u traci:

- **Meni Pomoć:** klikni **?** u gornjoj traci i izaberi **Meni aplikacije za računar**. Meni se otvara tamo gde si kliknuo.
- **Traka menija:** pritisni **Alt** da prikažeš traku menija prozora, pa otvori **Troškovnik** (ili pritisni **Alt+M**). Traka ima i menije Izmena, Prikaz i Prozor za kopiranje i lepljenje, zumiranje i ponovno učitavanje.

Na računaru čija traka zadataka nema oblast sistemske trake, ova dva su jedini način da dođeš do stavki.

---

## Korišćenje Troškovnika na drugim uređajima

Troškovnik može da služi telefonima, tabletima i drugim računarima u tvojoj kućnoj mreži, tako da ga možeš koristiti sa kauča ili ga instalirati na telefon kao aplikaciju, sa push obaveštenjima. Isključen je dok ga ne uključiš i nikada ne čini Troškovnik dostupnim sa interneta.

### Uključivanje

1. Klikni desnim tasterom na ikonu u traci i izaberi **Dozvoli druge uređaje u mojoj mreži**, pa **Dozvoli**.
2. Windows može da pita da li da dozvoli Troškovnik kroz svoj zaštitni zid. Dozvoli ga na **privatnim mrežama**. Na standardnom Windows nalogu za to je potrebna lozinka administratora.
3. Otvara se prozor **Podesi drugi uređaj**. Drži ga otvorenim dok podešavaš prvi uređaj.

Ponovni izbor stavke isključuje ga: drugi uređaji se više ne mogu povezati, a Troškovnik na ovom računaru radi kao i ranije.

### Podešavanje uređaja

Svaki uređaj mora jednom da poveruje Troškovniku, instaliranjem Troškovnikovog sertifikata. Sertifikat omogućava uređaju da proveri da razgovara sa tvojim računarom i čuva vezu šifrovanom. Pravi se za tvoju instalaciju i može da garantuje samo za adrese u tvojoj kućnoj mreži, nikada za veb sajt na internetu.

1. Na ovom računaru otvori **Podesi drugi uređaj...** iz menija sistemske trake.
2. Na uređaju skeniraj prvi kod kamerom i preuzmi sertifikat. Možeš i da klikneš **Sačuvaj sertifikat...** i sam pošalješ datoteku uređaju, na primer e-poštom ili preko AirDrop-a.
3. Instaliraj ga:
   - **iPhone i iPad:** otvori **Settings**, dodirni **Profile Downloaded** i instaliraj ga. Zatim ga uključi pod **Settings > General > About > Certificate Trust Settings**.
   - **Android:** otvori **Settings** i potraži *CA certificate* (obično pod **Security > Encryption & credentials > Install a certificate**), pa izaberi preuzeti `troskovnik-root.crt`. Chrome mu tada veruje. Firefox traži još jedno podešavanje: u Firefoxu otvori **Settings > About Firefox** i dodirni Firefox logo pet puta, zatim se vrati na **Settings > Secret Settings**, uključi **Use third party CA certificates** i zatvori pa ponovo otvori Firefox.
   - **Windows:** otvori datoteku i izaberi **Install Certificate**, **Current User**, pa **Trusted Root Certification Authorities**. Firefox drži sopstveni spisak: uvezi datoteku u njegovim podešavanjima pod **Certificates**.
   - **Mac:** otvori datoteku da je dodaš u Keychain Access, pa je tamo otvori i podesi **Trust** na **Always Trust**.
4. Skeniraj drugi kod, ili ukucaj adresu koju prozor prikazuje (`https://troskovnik.local:3382`) u pregledač uređaja, i prijavi se kao i obično. Iz menija pregledača zatim možeš da instaliraš Troškovnik kao aplikaciju.

**Ako pregledač upozori da veza nije bezbedna, ne biraj *Accept the risk*, *Proceed* ni *Continue to the site*.** Upozorenje znači da uređaj još ne veruje Troškovnikovom sertifikatu: prvo završi njegovu instalaciju. Pregledač kome si dozvolio da prođe upozorenje to pamti i nastavlja da Troškovnik naziva nebezbednim čak i pošto je sertifikat instaliran.

Ako si ga već pustio da prođe, obriši sve podatke tog pregledača, pa ponovo otvori adresu. Na Androidu, to je **Settings > Apps >** pregledač **> Storage > Clear storage**: sopstveno *Clear browsing data* pregledača nije uvek dovoljno. Brisanje skladišta uklanja i obeleživače, otvorene kartice i sačuvane lozinke pregledača na tom uređaju, osim ako su sinhronizovani.

Prozor prikazuje i otisak sertifikata. Ako želiš da budeš siguran da je uređaj preuzeo pravu datoteku, uporedi ga sa otiskom koji uređaj prikazuje za sertifikat.

### Adrese

Prozor navodi svaku adresu na kojoj Troškovnik odgovara, najbolju prvo:

- `https://troskovnik.local:3382`, ime koje Troškovnik sam sebi daje u tvojoj mreži. Ako drugi računar u mreži već pokreće Troškovnik, ovaj postaje `troskovnik-2.local` i zadržava to ime.
- `https://<computer name>.local:3382`, ime tvog računara.
- `https://<IP address>:3382`, koja radi čak i tamo gde `.local` imena ne rade (neki stariji Android telefoni i neke mreže). Ako ruter računaru dodeli novu IP adresu, stara prestaje da radi; imena nastavljaju da rade.

Port je 3382 osim ako ga neki drugi program već koristi.

### Dobro je znati

- Uređaj može da dođe do Troškovnika samo dok je ovaj računar uključen i Troškovnik radi. **Pokreni Troškovnik kada se prijavim** pomaže.
- Svaka osoba se prijavljuje sopstvenim Troškovnik nalogom, kao na serveru. Windows nalog i podaci ostaju na ovom računaru.
- Ako ovaj računar ikada bude kompromitovan, ili više ne veruješ uređaju koji ima sertifikat, klikni **Zameni sertifikat...** u prozoru **Podesi drugi uređaj**. Svaki uređaj tada mora da instalira novi sertifikat.

---

## Gde se nalaze tvoji podaci

Sve što Troškovnik čuva nalazi se u jednoj fascikli za tvoj Windows nalog, `%LOCALAPPDATA%\Troškovnik` (nalepi to u adresnu traku File Explorer-a da je otvoriš):

| Fascikla ili datoteka | Sadrži |
|----------------------|--------|
| `pgdata` | PostgreSQL bazu podataka: svaki račun, transakciju i podešavanje svakog korisnika. |
| `attachments` | Račune, uputstva i druge datoteke priložene uz transakcije i garancije. |
| `backups` | Automatske rezervne kopije (vidi [Rezervna kopija i vraćanje](backup-and-restore.md#automatic-backups)). |
| `logs` | Datoteke evidencije. |
| `config.json` | Portove koje Troškovnik koristi i njegove lozinke i ključeve, šifrovane tako da ih može otključati samo tvoj Windows nalog. |
| `shell` | Sopstveni profil pregledača prozora: tvoju sačuvanu prijavu, [adresu e-pošte koju stranica za prijavu popunjava](settings-and-security.md#keep-me-signed-in), keševe. |

Deinstalacija zadržava ovu fasciklu osim ako označiš **Ukloni moje podatke** u programu za deinstalaciju.

### Premeštanje podataka

**Premesti fasciklu sa podacima...** u meniju sistemske trake premešta sve u drugu fasciklu, na primer na drugi disk sa više prostora. Troškovnik se zaustavlja, kopira podatke, proverava svaku datoteku kopije, prelazi na nju i ponovo se pokreće; posle toga se ponovo prijavljuješ. Stara fascikla se čuva dok ne odlučiš da je obrišeš. Koristi disk koji je uvek povezan: Troškovnik se ne pokreće dok mu fascikla sa podacima nedostaje. To ne može biti fascikla koju iCloud Drive, OneDrive, Dropbox ili sličan program drži sinhronizovanom: sinhronizovanje datoteka baze dok se menjaju može da ih ošteti.

---

## Ključ za oporavak

Troškovnik šifruje osetljive vrednosti u svojoj bazi podataka (tajne za prijavu u dva koraka, ključeve AI provajdera, akreditive poštanskog sandučeta i skladišta) ključem koji pravi pri prvom pokretanju. Na Windowsu je to serverov `ENCRYPTION_KEY`, koji Docker instalacija postavlja u svojoj konfiguraciji. Windows drži ključ zaključan za tvoj nalog, pa je bezbedan na računaru, ali se gubi sa računarom.

**Prikaži ključ za oporavak...** i **Izvezi ključ za oporavak...** u meniju sistemske trake daju ti kopiju. Čuvaj je u menadžeru lozinki ili na USB disku na bezbednom mestu, nikada na istom računaru, i nikada je ne deli: svako ko ima ključ i kopiju tvoje baze podataka može da pročita šifrovane vrednosti.

---

## Ažuriranja

Troškovnik proverava da li postoji nova verzija neposredno posle pokretanja, i kad god izabereš **Proveri ažuriranja**. Nova verzija se preuzima u pozadini; meni sistemske trake tada prikazuje **Ponovo pokreni da ažuriraš na**, a zatim broj nove verzije, i obaveštenje kaže da je spremna. Ništa se ne instalira dok ne klikneš **Ponovo pokreni sada**: Troškovnik tada uredno zaustavlja svoju bazu podataka, instalira ažuriranje i ponovo se otvara, a nova verzija ažurira tvoju bazu pri prvom pokretanju. **Kasnije** zadržava preuzimanje do sledećeg ponovnog pokretanja.

---

## Šta Windows aplikacija ne može

Troškovnik za Windows pokreće istu aplikaciju kao instalacija na serveru, ali na jednom računaru, za jedan Windows nalog, bez podešavanja servera koja bi mogla da se menjaju. Ove razlike iz toga proizlaze:

| Ne možeš | Zašto | Šta umesto toga |
|----------|-------|-----------------|
| Da koristiš Troškovnik van kuće, ili sa interneta | Drugi uređaji mogu da se povežu samo iz tvoje kućne mreže, i tek pošto to [uključiš](#using-troskovnik-on-other-devices). Sama baza podataka i server nikada nisu izloženi mreži. | Pokreni [Docker ili Kubernetes instalaciju](getting-started.md#installation) na serveru i [vrati svoje podatke](backup-and-restore.md#restoring-from-a-backup) u nju. |
| Da dozvoliš drugim Windows nalozima na ovom računaru da koriste iste podatke | Fascikla sa podacima pripada jednom Windows nalogu. Svaki Windows nalog koji instalira Troškovnik dobija sopstveni, zaseban Troškovnik. | Napravi Troškovnik nalog za svaku osobu, ili deli putem [Zajedničkog pristupa](shared-access.md); prijavljuju se na ovom računaru, pod Windows nalogom koji pokreće Troškovnik. |
| Da šalješ e-poštu: resetovanje lozinke e-poštom, pozivnice e-poštom, obaveštenja e-poštom, kopije rezervnih kopija e-poštom | E-pošta zahteva podešavanja SMTP servera, a Windows aplikacija nema nijedno koje bi se podesilo. | Koristi obaveštenja u aplikaciji i Windowsu. Administrator direktno postavlja lozinke drugih korisnika. |
| Da koristiš [Pristup u hitnim slučajevima](emergency-access.md) | Podsetnici i veze za preuzimanje šalju se e-poštom, a kontakt bi takođe morao da dođe do Troškovnika. | Zapiši gde se čuvaju tvoje rezervne kopije i ključ za oporavak i kako da se vrate, i ostavi to nekome kome veruješ. |
| Da se prijaviš jedinstvenom prijavom (OIDC) | OIDC se podešava podešavanjima servera. | Koristi lozinku sa dvostepenom potvrdom identiteta. |
| Da povežeš poštansko sanduče sa [Potvrde iz e-pošte](email-receipts.md) pomoću **Poveži preko Googlea** ili **Poveži preko Microsofta** | Oba zahtevaju OAuth klijenta koji administrator servera registruje u svojim podešavanjima. | Poveži Gmail [pomoću lozinke aplikacije](email-receipts.md#gmail-with-an-app-password), ili bilo koji [drugi IMAP server](email-receipts.md#any-other-imap-server). |
| Da povežeš Claude Desktop ili drugi AI klijent pomoću **Add Connector** (OAuth) | Taj tok zahteva da Troškovnik bude na javnoj HTTPS adresi. | Koristi [lični pristupni token i lokalni most](ai.md#option-2-personal-access-token--local-bridge) iz AI klijenta na ovom računaru, sa adresom koju prikazuje **Otvori u pregledaču**. |
| Da sinhronizuješ banku preko Enable Banking sa produkcionom aplikacijom | Enable Banking za produkciju prihvata samo `https` adresu preusmeravanja, a adresa Windows aplikacije je `http://127.0.0.1`. | Koristi [SimpleFIN](settings-and-security.md#simplefin) ili [uvoz iz datoteka](importing-transactions.md). |
| Da čuvaš rezervne kopije ili priloge u S3 skladištu koje bira server, ili da postaviš podrazumevane vrednosti za ceo server (registracija uključena ili isključena, obavezna dvostepena potvrda, podrazumevani AI provajder, Google Places ključ za ceo server) | Ovo su podešavanja okruženja servera. | Svaki korisnik i dalje može da doda sopstveni S3 bucket za [rezervne kopije van lokacije](backup-and-restore.md#off-site-copies), sopstvenog AI provajdera i sopstveni Google Places ključ. |
| Da pokreneš visoko dostupnu ili klasterisanu instalaciju | Jedan računar, jedna baza podataka. | Koristi Kubernetes instalaciju. |
| Da instaliraš na Linux, Windows na ARM-u ili 32-bitni Windows | Gradi se samo 64-bitni Windows instalacioni program. | Pokreni Docker instalaciju na bilo kom od njih. Za Mac postoji [Troškovnik za macOS](macos.md). |

Sve ostalo radi isto kao na serveru: računi, transakcije, investicije, budžeti, izveštaji, uvozi (uključujući datoteke [Microsoft Money](importing-from-microsoft-money.md)), pravila, AI asistent sa tvojim sopstvenim provajderom, dvostepena potvrda identiteta, prilozi, garancije, i rezervna kopija i vraćanje.

---

## Rezervne kopije i oporavak posle katastrofe

Tvoji podaci su na jednom računaru, pa neispravan disk, izgubljen ili ukraden laptop ili ponovna instalacija Windowsa gube podatke osim ako negde drugde postoji kopija. Troškovnik ti daje tri vrste kopije. Prve dve koristi uvek, a treću dodaj ako želiš da možeš da vratiš računar tačno onakav kakav je bio.

| Kopija | Šta sadrži | Vraća se na | Kako |
|--------|------------|-------------|------|
| **Rezervna kopija u aplikaciji** (ručna ili automatska) | Podatke jednog korisnika: račune, transakcije, podešavanja i priloge. | Bilo koji Troškovnik: ovaj računar, novi računar, Docker server, bilo koji Windows nalog. | [Rezervna kopija i vraćanje](backup-and-restore.md) |
| **Ključ za oporavak** | Ključ koji dešifruje šifrovane vrednosti u bazi podataka. | Nije rezervna kopija sama po sebi. To je ono što je tehničkoj osobi potrebno da pročita šifrovane vrednosti u potpunoj rezervnoj kopiji van ovog Windows naloga (vidi [Napredno](#advanced-using-the-database-directly)). | Meni sistemske trake, **Izvezi ključ za oporavak...** |
| **Potpuna rezervna kopija** | Celu instancu: bazu podataka sa svakim korisnikom, priloge, automatske rezervne kopije i šifrovanu konfiguraciju. | **Samo ovaj Windows nalog**, na ovom računaru ili posle zamene njegovog diska. | [Skripta za potpunu rezervnu kopiju](#full-backup-script) |

> [!WARNING]
> Potpuna rezervna kopija se **ne** vraća na novi računar niti pod drugim Windows nalogom. Lozinke kojima Troškovnik otvara sopstvenu bazu podataka čuvaju se šifrovane od strane Windowsa za tvoj nalog (Windows DPAPI), a drugi nalog ili ponovo instaliran Windows ne može da ih otključa. Za novi računar koristi rezervne kopije u aplikaciji.

### Kopije u fascikli koju izabereš

Troškovnik sam pravi rezervnu kopiju svakog naloga, u fasciklu `backups` na ovom računaru. Može i da kopira svaku rezervnu kopiju u fasciklu koju izabereš: drugi disk, ili fasciklu koju OneDrive, Dropbox ili Google Drive održava, tako da kopija preživi ako se ovaj računar izgubi ili pokvari.

Troškovnik traži fasciklu kada se otvori, dok jednu ne izabereš. **Podseti me kasnije** zatvara prozor do sledećeg pokretanja, a **Ne pitaj ponovo** zaustavlja pitanje. Da sam otvoriš prozor, izaberi **Rezervne kopije...** sa Troškovnik ikone.

![Prozor Rezervne kopije](images/windows-backups.png)

- **Gde:** **Izaberi fasciklu...** bira fasciklu. Troškovnik stavlja kopije u fasciklu pod nazivom `Troškovnik backups` unutar nje, sa jednom fasciklom za svaku osobu koja ima nalog. Troškovnikova sopstvena fascikla sa podacima se odbija.
- **Kada:** na svakih 6 ili 12 sati, svakog dana ili svake nedelje, u sat koji izabereš. Ako Troškovnik tada ne radi, rezervna kopija se pravi ubrzo posle njegovog sledećeg pokretanja. Ovo je isti raspored kao pod **Administracija > Rezervne kopije**.
- **Takođe napravi rezervnu kopiju kada zatvorim Troškovnik:** ako se nešto promenilo od poslednje rezervne kopije, Troškovnik pravi jednu pre nego što se zatvori. **Preskoči i zatvori** zatvara bez čekanja. Rezervna kopija se ne pravi kada se Windows isključuje ili ponovo pokreće dok je Troškovnik još otvoren; sledeća zakazana to pokriva.
- **Napravi kopiju sada** pravi rezervnu kopiju svakog naloga i kopira je, a **Otvori fasciklu** prikazuje kopije.

Kopije se šifruju sopstvenom Troškovnik lozinkom svake osobe, onom koju je imala kada je rezervna kopija napravljena, i niko ne može da ih otvori bez nje. Osobe koje se prijavljuju preko druge usluge umesto toga postavljaju lozinku za rezervnu kopiju. Rezervna kopija koja još nije šifrovana nikada se ne kopira; prozor to kaže, i šta da uradiš. Takođe se ne kopira rezervna kopija kojoj je morao da se izostavi neki prilog.

Troškovnik čuva onoliko kopija koliko čuva rezervnih kopija (vidi [Automatske rezervne kopije](backup-and-restore.md#automatic-backups)) i uklanja starije. Nikada ne uklanja najnoviju i nikada ne dira druge datoteke u fascikli. Da vratiš kopiju, koristi [Vraćanje iz rezervne kopije](backup-and-restore.md#restoring-from-a-backup).

### Oporavak na novom računaru

1. Instaliraj Troškovnik na novi računar i registruj se. Prvi nalog postaje administrator.
2. Idi na **Podešavanja > Rezervna kopija i vraćanje** i vrati svoju najskoriju rezervnu kopiju iz aplikacije, na primer iz fascikle `Troškovnik backups` u tvojoj fascikli u oblaku (vidi [Vraćanje iz rezervne kopije](backup-and-restore.md#restoring-from-a-backup)). Ako je šifrovana, treba ti lozinka koju si za nju postavio.
3. Svaki drugi korisnik stare instance ponovo se registruje i vraća sopstvenu rezervnu kopiju.
4. Ponovo podesi dvostepenu potvrdu identiteta: tajne za prijavu nisu deo rezervne kopije.
5. Sačuvaj ključ za oporavak nove instalacije.

Drži bar jednu skoriju rezervnu kopiju iz aplikacije negde osim na ovom računaru: [izaberi fasciklu](#copies-in-a-folder-you-choose) na drugom disku ili u oblaku, ili dodaj [kopiju van lokacije na S3](backup-and-restore.md#off-site-copies).

### Skripta za potpunu rezervnu kopiju

`Backup-Troskovnik.ps1` je PowerShell skripta koja pravi potpunu rezervnu kopiju fascikle sa podacima i vraća je. Zatvara Troškovnik, proverava da li se baza podataka uredno ugasila (kopiranje pokrenute PostgreSQL baze daje rezervnu kopiju koja možda neće da se pokrene), kopira celu fasciklu sa podacima, proverava da li je svaka datoteka stigla iste veličine i ponovo pokreće Troškovnik ako je radio.

[Preuzmi Backup-Troskovnik.ps1](https://raw.githubusercontent.com/Agro1967/troskovnik/main/desktop/scripts/Backup-Troskovnik.ps1) (desni klik, **Save link as**), i sačuvaj je u sopstvenu fasciklu, na primer `Documents\Troškovnik`.

Pokreni je iz PowerShell prozora. Windows podrazumevano blokira skripte preuzete sa interneta, pa je pokreni sa `-ExecutionPolicy Bypass`:

```powershell
cd $HOME\Documents\Troškovnik

# A full backup into a new, dated folder on drive E:
powershell -ExecutionPolicy Bypass -File .\Backup-Troskovnik.ps1 -Destination E:\TroskovnikBackups

# The same, as one .zip file
powershell -ExecutionPolicy Bypass -File .\Backup-Troskovnik.ps1 -Destination E:\TroskovnikBackups -Zip

# Put a full backup back (a backup folder or a .zip)
powershell -ExecutionPolicy Bypass -File .\Backup-Troskovnik.ps1 -Restore E:\TroskovnikBackups\Troskovnik-backup-20261114-210000.zip
```

- Svaka rezervna kopija je nova fascikla ili `.zip` pod nazivom `Troskovnik-backup-<date>-<time>`, koja sadrži `troskovnik-backup.json` u kome je zapisano kada, iz koje fascikle i kojom verzijom Troškovnika je napravljena.
- Troškovnik je zatvoren dok kopiranje traje, obično minut ili dva.
- Odredište ne može da bude unutar fascikle sa podacima. Koristi drugi disk.
- Vraćanje nikada ne briše tvoje trenutne podatke: prvo preimenuje fasciklu sa podacima u `Troškovnik.before-restore-<date>-<time>` i kaže ti gde je. Obriši tu fasciklu kada vraćeni Troškovnik proradi.
- Vraćanje odbija rezervnu kopiju napravljenu pod drugim Windows nalogom ili na drugom računaru, jer Troškovnik tamo ne bi mogao da je otključa.
- Posle vraćanja, prijavi se ponovo.
- Rezervna kopija napravljena starijom verzijom se vraća i pri sledećem pokretanju ažurira na bazu podataka instalirane verzije. Vraćanje rezervne kopije iz novije verzije na stariji Troškovnik možda neće da se pokrene; prvo ažuriraj.
- Sama pronalazi premeštenu fasciklu sa podacima. `-DataDir` navodi fasciklu sa podacima, a `-TroskovnikExe` instalirani `Troskovnik.exe` kada je bilo koji od njih na neobičnom mestu, a `-NoRestart` ostavlja Troškovnik zatvoren posle toga. `Get-Help .\Backup-Troskovnik.ps1 -Full` navodi sve.

Da je pokrećeš po rasporedu, napravi zadatak u **Task Scheduler** koji pokreće `powershell.exe` sa argumentima `-ExecutionPolicy Bypass -File "C:\Users\<you>\Documents\Troškovnik\Backup-Troskovnik.ps1" -Destination E:\TroskovnikBackups -Zip`, u vreme kada obično ne koristiš Troškovnik. Stare rezervne kopije briši sam: skripta nikada ne briše nijednu.

### Napredno: direktno korišćenje baze podataka

Windows aplikacija isporučuje samo delove PostgreSQL-a 18 koje pokreće (`postgres`, `initdb`, `pg_ctl`), ne `pg_dump` ni `psql`, a lozinke njene baze podataka čuvaju se šifrovane za tvoj Windows nalog. Ne postoji podržan način da se drugi alat poveže na njenu bazu podataka, a Troškovnik još nema način da otvori potpunu rezervnu kopiju pod drugim Windows nalogom, čak ni sa ključem za oporavak.

- Za prenosivu kopiju svojih podataka koristi rezervnu kopiju u aplikaciji.
- Da premestiš celu instancu na server, vrati rezervnu kopiju u aplikaciji svakog korisnika na serveru.
- Fascikla `pgdata` potpune rezervne kopije je običan PostgreSQL 18 direktorijum sa podacima. Neko ko je upućen u PostgreSQL može da je pokrene sopstvenim PostgreSQL-om 18 (na primer zvaničnom Docker slikom), pošto promeni `pg_hba.conf` da bi mogao da se poveže bez sačuvane lozinke, i da nad njom pokrene Troškovnik server sa ključem za oporavak kao `ENCRYPTION_KEY`. Radi to na kopiji, nikada na jedinoj.

---

## Deinstalacija

Koristi **Settings > Apps > Installed apps > Troškovnik > Uninstall** u Windowsu. Program za deinstalaciju prvo zaustavlja Troškovnik. Tvoja fascikla sa podacima se čuva osim ako označiš **Ukloni moje podatke**, tako da kasnija ponovna instalacija nastavlja odakle si stao.

---

## Politika potpisivanja koda

Besplatno potpisivanje koda obezbeđuje [SignPath.io](https://about.signpath.io), sertifikat izdaje [SignPath Foundation](https://signpath.org).

- **Šta je potpisano:** `Troskovnik.exe` i instalacioni program, `Troskovnik-Setup-<version>.exe`. Grade se iz [Troškovnik repozitorijuma](https://github.com/Agro1967/troskovnik) njegovim GitHub Actions tokom rada i tamo se potpisuju preko SignPath-a; ništa izgrađeno bilo gde drugde nije potpisano. Datoteke trećih strana u instalacionom programu, kao što su Electronove i PostgreSQL-ove, zadržavaju potpise svojih izdavača ili nemaju nijedan.
- **Dok SignPath Foundation ne izda sertifikat**, aplikacija i instalacioni program potpisani su probnim sertifikatom kome Windows ne veruje.
- **Autori izmena i recenzenti:** [kenlasko](https://github.com/kenlasko). Izmene bilo koga drugog stižu u kod samo kroz pull request koji je pregledao autor izmena.
- **Odobravaoci:** [kenlasko](https://github.com/kenlasko). Svaki zahtev za potpisivanje sertifikatom SignPath Foundation čeka odobravaoca.
- **Privatnost:** [izjava o privatnosti](https://github.com/Agro1967/troskovnik/blob/main/PRIVACY.md) navodi svaku uslugu sa kojom Troškovnik komunicira, kada, i šta šalje.

---

## Rešavanje problema

| Problem | Šta da uradiš |
|---------|---------------|
| SmartScreen blokira instalacioni program | Klikni **More info**, pa **Run anyway**. Instalacioni program je potpisan probnim sertifikatom kome Windows još ne veruje; vidi [politiku potpisivanja koda](#code-signing-policy). |
| Instalacioni program izgleda zaglavljen | Spisak se ne pomera dok se Troškovnik raspakuje. Sačekaj nekoliko minuta; antivirusni program ga dodatno usporava. |
| *"This step failed: ... not done within ..."* pri prvom pokretanju | Klikni **Pokušaj ponovo**. Prvo pokretanje posle instalacije može da bude sporo dok antivirusni program skenira nove datoteke. |
| *"Troškovnik has a new address"* | Drugi program je zauzeo port koji je Troškovnik koristio. Troškovnik se premestio na slobodan i od sada ga zadržava; ažuriraj sve obeleživače i podešavanja AI klijenta. |
| *"The database is damaged"* | Klikni **Popravi...**. Troškovnik prikazuje najnoviju rezervnu kopiju koju može da nađe i, ako se složiš, odlaže oštećenu bazu podataka i pokreće se sa praznom. Registruj se ponovo, pa [vrati rezervnu kopiju](backup-and-restore.md#restoring-from-a-backup). Sve uneto posle te rezervne kopije nedostaje. Ništa nije obrisano: oštećena baza podataka ostaje u fascikli sa podacima, u fascikli čije ime počinje sa `pgdata.damaged`. Ako su se drugi uređaji u tvojoj mreži mogli povezati, to se isključuje; ponovo to uključi pošto se registruješ. |
| *"Your Troškovnik data is in a folder that ... keeps in sync"* | Izaberi **Premesti fasciklu sa podacima...** i izaberi fasciklu koja se ne sinhronizuje. Da zadržiš rezervne kopije u sinhronizovanoj fascikli, izaberi je pod [**Rezervne kopije...**](#copies-in-a-folder-you-choose). |
| Troškovnik se ne pokreće pošto je fascikla sa podacima premeštena | Disk na kome se nalazi nije povezan. Poveži ga i ponovo pokreni Troškovnik. |
| Telefon ne može da otvori `https://troskovnik.local:3382` | Probaj IP adresu koju navodi prozor **Podesi drugi uređaj**: neki telefoni i mreže ne razrešavaju `.local` imena. Ako se nijedna adresa ne otvara, proveri da je telefon u istoj mreži kao računar (ne u gostinjskoj mreži), da Windows ima mrežu podešenu na **Private** (Settings > Network & internet) i da je Troškovnik dozvoljen kroz zaštitni zid na privatnim mrežama. |
| Telefon kaže da veza nije privatna ili nije bezbedna | Telefon još ne veruje Troškovnikovom sertifikatu: instaliraj ga kao u [Podešavanju uređaja](#setting-up-a-device). Na iPhone-u ga uključi i pod **Certificate Trust Settings**; u Firefoxu na Androidu uključi i **Use third party CA certificates**. |
| Troškovnik se otvara na telefonu, ali katanac i dalje kaže da nije bezbedno | Pregledaču je dozvoljeno da prođe upozorenje o sertifikatu pre nego što je sertifikat instaliran i on to pamti. Obriši sve podatke tog pregledača (na Androidu: **Settings > Apps >** pregledač **> Storage > Clear storage**) i ponovo otvori adresu. |
| Bilo šta drugo | **Prikaži evidencije** u meniju sistemske trake. Kada prijavljuješ problem, priloži `main.log` i `backend.log` iz fascikle sa evidencijama. |
