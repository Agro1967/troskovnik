# Rezervna kopija i vraćanje

Troškovnik ima potpun sistem rezervnih kopija i vraćanja koji štiti tvoje finansijske podatke. Možeš da preuzmeš rezervnu kopiju kad god želiš, da vratiš podatke iz bilo koje datoteke rezervne kopije, da napraviš i vratiš automatske rezervne kopije koje server čuva za tebe i da pošalješ njihove kopije van servera. Administrator podešava raspored i period čuvanja automatskih rezervnih kopija za celu instalaciju.

**Rezervne kopije su podrazumevano šifrovane.** Ako se prijavljuješ imejlom i lozinkom, svaku rezervnu kopiju koju Troškovnik napiše šifruje tvojom lozinkom -- ne treba ništa da uključiš i ništa dodatno da pamtiš. To takođe znači da se datoteka rezervne kopije može povratiti samo onoliko koliko i lozinka sa kojom je napisana, zato pročitaj [Lozinke, ključevi i ono što ne smeš da izgubiš](#passwords-keys-and-what-you-must-not-lose) pre nego što se osloniš na ove datoteke.

Sve za tvoje rezervne kopije nalazi se u **Podešavanja > Rezervna kopija i vraćanje**: otvori **Podešavanja** (ikona zupčanika sa tvojim imenom u gornjem desnom uglu) i izaberi **Rezervna kopija i vraćanje** u meniju podešavanja.

![Odeljak Rezervna kopija i vraćanje u podešavanjima, sa stanjem šifrovanja, dugmadima Napravi rezervnu kopiju i Vrati iz rezervne kopije](images/backup-restore-section.png)

---

## Ručna rezervna kopija

Možeš da preuzmeš punu rezervnu kopiju svojih podataka u bilo kom trenutku.

1. Otvori **Podešavanja > Rezervna kopija i vraćanje**
2. Pod **Napravi rezervnu kopiju** klikni na **Preuzmi rezervnu kopiju**
3. U dijalogu **Šifrovanje rezervne kopije** unesi lozinku kojom će se datoteka šifrovati -- tvoju lozinku za prijavu (ili lozinku za rezervne kopije, ako se prijavljuješ preko SSO)
4. Klikni na **Preuzmi**
5. Pregledač preuzima datoteku pod imenom `troskovnik-backup-YYYY-MM-DD.mzbe`, sa datumom u tvojoj vremenskoj zoni

![Dijalog Šifrovanje rezervne kopije koji traži lozinku pre preuzimanja rezervne kopije](images/backup-encryption-download.png)

> [!WARNING]
> Datoteka se šifruje tačno onim što upišeš u tom dijalogu. Troškovnik to ne poredi sa tvojom lozinkom za prijavu, pa greška u kucanju daje datoteku koju otvara samo pogrešno ukucana lozinka. Kucaj pažljivo ili koristi menadžer lozinki.

Ako tvoje rezervne kopije nisu šifrovane (SSO nalog koji nije postavio lozinku za rezervne kopije), nema dijaloga, a datoteka se umesto toga zove `troskovnik-backup-YYYY-MM-DD.json.gz`.

Rezervna kopija sadrži sve tvoje finansijske podatke, uključujući datoteke priložene uz tvoje transakcije, račune i izvode, kao gzip-komprimovan JSON, upakovan u šifrovani omot kada je šifrovanje uključeno. Šalje se sa servera u toku, pa veliki skup podataka ne mora da stane u memoriju.

Ako neke priložene datoteke nisu mogle da se pročitaju netaknute, preuzimanje se ipak završava, ali te obaveštava da je rezervna kopija **nepotpuna** i koliko priloga nedostaje ili nije prošlo proveru celovitosti. Ne smatraj takvu datoteku punom rezervnom kopijom: popravi skladište priloga i izvezi ponovo.

---

## Vraćanje iz rezervne kopije

Vraćanje zamenjuje **sve** tvoje postojeće podatke sadržajem datoteke rezervne kopije. Korisno je za oporavak posle gubitka podataka, za prelazak na novi server ili za vraćanje posle neželjene promene.

> [!CAUTION]
> Vraćanje rezervne kopije trajno zamenjuje sve tvoje trenutne podatke. Ova radnja ne može da se poništi. Razmisli o tome da prvo preuzmeš rezervnu kopiju svojih trenutnih podataka.

### Kako se vraća

1. Otvori **Podešavanja > Rezervna kopija i vraćanje**
2. Pod **Vraćanje iz rezervne kopije** klikni na **Vrati iz rezervne kopije...**
3. Pročitaj upozorenje, pa koristi **Izaberi fajl rezervne kopije** da izabereš rezervnu kopiju (`.mzbe`, `.json.gz`, `.gz` ili `.json`)
4. Izaberi **Zadrži originalne UUID-ove** ako se integracije ili sačuvane veze oslanjaju na ID-ove iz ove rezervne kopije.
5. Ako je datoteka šifrovana, pojavljuje se polje **Lozinka za rezervne kopije**: unesi lozinku sa kojom je rezervna kopija napravljena. Možeš da ga ostaviš praznim da prvo probaš svoju trenutnu lozinku.
6. Unesi lozinku svog naloga radi potvrde (SSO nalozi umesto toga klikću na **Ponovo potvrdi identitet i vrati**, ponovo se prijavljuju kod svog provajdera identiteta i kada se vrate ponovo biraju datoteku. Izbor UUID-ova se prenosi.)
7. Klikni na **Potvrdi vraćanje**

![Obrazac za vraćanje sa šifrovanom rezervnom kopijom: upozorenje, polje za lozinku rezervne kopije i potvrda lozinkom naloga](images/backup-restore-form.png)

Podrazumevano, vraćanje iz aplikacije dodeljuje nove UUID-ove. **Zadrži originalne UUID-ove** zadržava UUID-ove zapisa vraćenih iz datoteke, uključujući investicije, transakcije i priloge. Vraćanje se zaustavlja ako se ti UUID-ovi sukobe sa postojećim zapisima, kao što je živa grupa zajedničkih troškova koja i dalje postoji na ovoj instalaciji. Odvojena grupa iz ranijeg vraćanja može da se zameni ako pripada tebi i nema drugih članova ni onih koji otpremaju. Zaustavlja se i ako prilog ne može da se vrati. U oba slučaja tvoji trenutni podaci ostaju na mestu. Prijavljeni korisnik i obnovljeni keševi poštuju uobičajena pravila vraćanja.

Možeš da vratiš i jednu od [automatskih rezervnih kopija koje server čuva za tebe](#automatic-backups-kept-for-you): njeno dugme **Vrati** stavlja tu datoteku u isti ovaj obrazac.

Posle uspešnog vraćanja, dijalog **Vraćanje je završeno** navodi broj vraćenih zapisa za svaku vrstu podataka i ukupan zbir. Takođe navodi sve što nije moglo da se vrati onakvo kakvo je bilo:

- Priloge čije datoteke rezervna kopija nije sadržala netaknute (izvezi novu rezervnu kopiju kada skladište priloga bude u redu)
- AI provajdere vraćene bez upotrebljivog API ključa (ponovo unesi ključ u **Podešavanja > AI podešavanja**)
- Državne obveznice koje nisu mogle da se povežu sa svojom obveznicom na ovom serveru ili čija serija nije mogla da se preuzme iz zvaničnog izvora, sa uputstvom šta uraditi za svaku
- Investicione unose uvezene starom verzijom Troškovnika čija se novčana strana nije mogla popraviti, svaki sa datumom, računom i razlogom. Troškovnik popravlja te unose tokom vraćanja; unos koji ne može da popravi ostaje onakav kakav ga rezervna kopija drži. Ako je ranije bio izmenjen, njegov novac je možda već prebrojan dvaput, a izmena ga sada može prebrojati dvaput. Obriši unos i svaku transakciju koju ostavlja na novčanom računu, pa ga ponovo unesi

![Dijalog Vraćanje je završeno, sa brojem vraćenih zapisa za svaku vrstu podataka](images/backup-restore-summary.png)

### Kako vraćanje radi

Vraćanje je ili sve ili ništa:

1. **Prvo provere.** Datoteka se dešifruje, raspakuje i proverava, proverava se tvoja lozinka i pripremaju se priložene datoteke, pre nego što se išta obriše. Datoteka koja je prevelika za ovaj server, oštećena ili napisana novijom verzijom Troškovnika od ove, kao i server čijoj bazi podataka nedostaje ažuriranje, odbijaju se u ovom trenutku, uz poruku koja kaže zašto, a tvoji podaci ostaju netaknuti.
2. **Zamena.** U jednoj transakciji baze podataka uklanjaju se svi tvoji postojeći podaci, a podaci iz rezervne kopije umeću se redosledom zavisnosti, pri čemu se veze između zapisa (nadređene kategorije, povezani računi, prenosi i tako dalje) ponovo uspostavljaju na kraju.
3. **Potvrda.** Ako bilo koji korak ne uspe, cela transakcija se poništava i nijedan podatak se ne menja.

Veliku rezervnu kopiju može trebati nekoliko minuta da se vrati. Kada se datoteka proveri i potvrdi tvoja lozinka, vraćanje se izvršava na serveru, a stranica prikazuje **Vraćanje je u toku** dok se ne završi, a zatim dijalog **Vraćanje je završeno** ili razlog zašto nije uspelo. Možeš da napustiš stranicu: vraćanje nastavlja da radi, a stranica ga ponovo prikazuje kada se vratiš. Istovremeno se izvršava samo jedno vraćanje; pokretanje drugog dok prvo traje se odbija.

Ako veza prekine dok se rezervna kopija otprema ili proverava (na primer zato što proksi ispred Troškovnika zatvara duge zahteve), Troškovnik prikazuje **Veza je izgubljena, proverava se stanje...** i pita server da li je vraćanje počelo. Ako jeste, stranica ga prati do kraja; ako nije, tvoji podaci nisu zamenjeni i možeš da pokušaš ponovo. Vraćanje prekinuto ponovnim pokretanjem servera se poništava, a Troškovnik to javlja nekoliko minuta kasnije. Novo vraćanje može da počne kada server oslobodi prekinuto, oko 15 minuta posle ponovnog pokretanja; do tada poruka kaže koliko treba čekati.

Najveća rezervna kopija koju server prihvata za vraćanje zavisi od toga koliko memorije server ima; administrator može da podesi ograničenja. Datoteka preko ograničenja odbija se pre nego što se išta promeni.

---

## Lozinke, ključevi i ono što ne smeš da izgubiš

Šifrovane rezervne kopije štite tvoje podatke od svakoga ko dođe do datoteke. Isto
svojstvo je razlog zašto se ne mogu povratiti ako izgubiš ono što ih otvara, a
**Troškovnik nema glavni ključ za zaobilaženje** -- server zaista ne može da pročita rezervnu kopiju
bez lozinke sa kojom je napisana.

Postoje dve odvojene tajne, rade različite poslove, a njihov gubitak ima
različite posledice. Vredi obe zapisati negde trajno.

### 1. Lozinka sa kojom je rezervna kopija napisana (ti)

Datoteka rezervne kopije otvara se **lozinkom koja je važila kada je ta datoteka
napisana** -- ne tvojom trenutnom.

- **Ako se prijavljuješ imejlom i lozinkom**, to je tvoja lozinka za prijavu
  na dan rezervne kopije (ili, za ručno preuzimanje, lozinka koju si ukucao
  u dijalogu **Šifrovanje rezervne kopije**). Promeni lozinku i svaka rezervna kopija napravljena
  pre promene i dalje traži **staru**. Vraćanje nedavne rezervne kopije
  obično ne traži ništa dodatno, ali datoteka stara šest meseci, napravljena pre promene
  lozinke, traži -- a otvara je samo stara lozinka.
- **Ako se prijavljuješ preko SSO**, to je lozinka za rezervne kopije koju si postavio u podešavanjima, onakva
  kakva je bila u trenutku pisanja. Njena kasnija promena ne šifruje ponovo ništa
  što je već na disku.

> [!IMPORTANT]
> **Pre nego što promeniš lozinku, zapitaj se šta bi otvorilo tvoju najstariju rezervnu kopiju.**
> Najbezbednija navika je da svaku lozinku rezervne kopije koju si ikada koristio čuvaš u
> menadžeru lozinki, sa datumom. Druga najbezbednija je da preuzmeš novu rezervnu kopiju
> odmah posle promene lozinke i da starije datoteke smatraš datotekama kojima treba
> stara lozinka.

### 2. `ENCRYPTION_KEY` (ko god pokreće server)

> [!NOTE]
> **Troškovnik za Windows i macOS:** ključ se pravi pri prvom pokretanju i čuva šifrovan za tvoj korisnički nalog, a rezervne kopije su uvek šifrovane. **Export recovery key...** u meniju ikone Troškovnika daje ti kopiju; pogledaj Ključ za oporavak ([Windows](windows.md#the-recovery-key), [macOS](macos.md#the-recovery-key)).

`ENCRYPTION_KEY` je podešavanje servera, ne nešto što kucaš. Šifruje ono što
*baza podataka* čuva: tvoje API ključeve AI provajdera, tvoj Google Places API ključ za
[pretragu primaoca](settings-and-security.md#payee-lookup), veze i poruke za pristup u hitnim slučajevima,
akreditive za poštansko sanduče, bankovnu sinhronizaciju i skladište van lokacije, par ključeva
instance za push obaveštenja u pregledaču i serverovu kopiju ključa rezervne kopije svakog korisnika -- što
omogućava da zakazane rezervne kopije rade šifrovane bez traženja lozinke svake noći.

**Ako nije postavljen, tvoje automatske rezervne kopije nisu šifrovane.** Troškovnik i dalje
startuje -- i to glasno javlja u svom zapisniku pokretanja svaki put, uključujući i to da će
buduće izdanje odbiti da startuje bez njega -- ali dok administrator
ne postavi ključ, nema gde da se čuva ključ rezervne kopije kojim bi te kopije
bile šifrovane. Ako su tvoje datoteke rezervnih kopija `.json.gz` umesto `.mzbe`, to je
obično razlog.

**Čuvaj ga na sigurnom i neka ostane isti.** Čuvaj ga sa ostalim tajnama
instalacije -- na istom mestu gde držiš `JWT_SECRET` i lozinku baze podataka.
Promena ne šifruje ništa ponovo; samo čini ono što je već sačuvano
nečitljivim.

Ako je `ENCRYPTION_KEY` izgubljen ili promenjen:

| Šta se dešava | Šta je potrebno za oporavak |
|---|---|
| Automatske rezervne kopije **staju** i prijavljuju grešku umesto da tiho pišu nešifrovane datoteke (ovo je slučaj *promene*; ključ koji nikada nije postavljen samo daje nešifrovane rezervne kopije) | Svaki korisnik se ponovo prijavi (ili potvrdi lozinku u **Podešavanja > Rezervna kopija i vraćanje**), čime se čuva nov ključ rezervne kopije |
| Sačuvani API ključevi AI provajdera postaju nečitljivi | Ponovo ih unesi u **Podešavanja > AI podešavanja** |
| Sačuvan Google Places API ključ postaje nečitljiv | Ponovo ga unesi u **Podešavanja > Pretraga primalaca** |
| Veze i poruke za pristup u hitnim slučajevima postaju nečitljive | Ponovo podesi pristup u hitnim slučajevima |
| Sačuvani akreditivi za poštansko sanduče, bankovnu sinhronizaciju i bucket van lokacije postaju nečitljivi | Poveži ih ponovo |
| Par ključeva instance za push obaveštenja u pregledaču postaje nečitljiv, pa nijedno push obaveštenje ne može da se isporuči | Administrator rotira par ključeva u **Administracija > Obaveštenja**; svaki uređaj se ponovo registruje |
| **Tvoje postojeće datoteke rezervnih kopija nisu pogođene** | Ništa -- otvaraju se lozinkom sa kojom su napisane, tačno kao pre |

Poslednji red je onaj koji ljudi pogrešno shvataju u oba smera. `ENCRYPTION_KEY`
ne otključava datoteku rezervne kopije, pa njegov gubitak ne ostavlja tvoje rezervne kopije zarobljene; a
njegovo posedovanje ne spasava rezervnu kopiju čiju si lozinku zaboravio.

> [!NOTE]
> **Nadograđuješ sa starije verzije?** Ovo podešavanje se ranije zvalo
> `AI_ENCRYPTION_KEY` i bilo je dokumentovano kao namenjeno samo AI provajderima. Stari
> naziv i dalje radi i i dalje ima prednost, pa postojeća instalacija ne traži
> izmene. Ako ga nikada nisi postavio, tvoje automatske rezervne kopije su se -- i dalje se --
> pišu **nešifrovane**: postavi `ENCRYPTION_KEY` (`openssl rand -hex 32`),
> ponovo pokreni i prijavi se jednom da Troškovnik može da napravi tvoj ključ rezervne kopije. Rezervne kopije napisane
> od tada biće `.mzbe`.

---

## Šifrovane rezervne kopije

Nešifrovana rezervna kopija je gzip-komprimovana JSON datoteka -- svako ko je dobije (presretnuta u prenosu, kopirana iz foldera sinhronizovanog sa oblakom, povraćena sa starog diska) može da pročita svaku transakciju, primaoca i naziv računa, kao i API ključeve tvojih AI provajdera. Šifrovanje pakuje rezervnu kopiju u omot zaštićen lozinkom, pa sadržaj ostaje poverljiv čak i ako datoteka procuri.

I ručna preuzimanja i zakazane [automatske rezervne kopije](#automatic-backups) šifruju se kad god Troškovnik ima upotrebljiv ključ rezervne kopije za tvoj nalog, što je za nalog sa lozinkom uvek.

### Zašto šifrovati rezervne kopije

Šifrovanje je podrazumevano, a ne opcija, jer je rezervna kopija jedina datoteka koja sadrži sve, a ujedno datoteka koja najverovatnije završi negde gde nisi planirao:

- Folderi sa rezervnim kopijama se sinhronizuju sa skladištem u oblaku (Dropbox, OneDrive, Google Drive, Backblaze)
- Rezervne kopije se šalju imejlom, kopiraju na NAS ili otpremaju na udaljeno skladište
- Serveri, volumeni i spoljni diskovi se dele, prodaju ili kradu

Cena tog podrazumevanog ponašanja je ono na šta treba obratiti pažnju: šifrovana rezervna kopija može da se povrati tačno onoliko koliko i lozinka sa kojom je napisana. Pogledaj [Lozinke, ključevi i ono što ne smeš da izgubiš](#passwords-keys-and-what-you-must-not-lose).

### Šifrovanje za korisnike sa lokalnom lozinkom

Ako se prijavljuješ imejlom i lozinkom (podrazumevano), tvoje rezervne kopije
se šifruju tom lozinkom automatski. Nema posebne lozinke koju treba
izmisliti i ničega što treba uključiti.

**Troškovnik nikada ne čuva tvoju lozinku.** U jedinim trenucima kada je vidi -- kada
se registruješ, prijaviš ili je promeniš -- pravi nasumičan ključ rezervne kopije i čuva
dve njegove kopije: jednu zaključanu tvojom lozinkom, koja ide u zaglavlje
svake automatske rezervne kopije da bi je tvoja lozinka otvorila, i jednu zaključanu
serverovim `ENCRYPTION_KEY`, da noćni posao može da šifruje bez pitanja.
Svaka promena lozinke pravi nov ključ, pa stara lozinka nikada ne otvara rezervnu kopiju
napisanu posle promene.

**Podešavanja > Rezervna kopija i vraćanje** prikazuje stanje pod **Šifrovanje rezervnih kopija**:

| Šta vidiš | Šta to znači |
|---|---|
| **Uključeno** -- "Rezervne kopije se šifruju lozinkom za prijavu." | Ne treba ništa da radiš. |
| **Nije uključeno**, sa dugmetom **Uključi mojom lozinkom za prijavu** | Troškovnik još nema ključ rezervne kopije za tebe -- obično zato što si ostao prijavljen još od pre nego što je ova funkcija postojala. Klikni na dugme i potvrdi lozinku za prijavu u dijalogu **Uključivanje šifrovanih rezervnih kopija**; rezervne kopije od tada su šifrovane. Odjava i ponovna prijava rade isto. |
| "Ovaj server nije podešen da šifruje rezervne kopije, pa se upisuju nešifrovane." | Server nema `ENCRYPTION_KEY`, pa se **tvoje automatske rezervne kopije pišu nešifrovane**. To je podešavanje instalacije koje administrator mora da ispravi -- pogledaj [ENCRYPTION_KEY](#2-encryption_key-whoever-runs-the-server). |

Za nalog sa lozinkom nema dugmeta **Isključi**: tvoj ključ rezervne kopije se
pravi iznova pri svakoj prijavi, pa bi isključivanje šifrovanja trajalo do tvoje
sledeće prijave. Kada promeniš lozinku za prijavu, nov ključ se pravi
automatski -- ali datoteke koje su već na disku i dalje traže lozinku sa kojom su
napisane.

### Postavljanje lozinke za rezervne kopije (OIDC / SSO korisnici)

Ako tvoj nalog koristi [jedinstvenu prijavu (OIDC)](settings-and-security.md#single-sign-on-oidc), nema lozinke za prijavu koju bi ponovo koristio. Umesto toga postavljaš posebnu lozinku za rezervne kopije.

1. Otvori **Podešavanja > Rezervna kopija i vraćanje**
2. U odeljku **Šifrovanje rezervnih kopija** klikni na **Postavi lozinku za rezervne kopije**
3. Unesi novu lozinku za rezervne kopije (najmanje 12 znakova, koja nije u bazi procurelih lozinki [Have I Been Pwned](https://haveibeenpwned.com/))
4. Klikni na **Potvrdi**

Lozinka za rezervne kopije je nezavisna od tvojih SSO akreditiva -- sam je biraš i upravljaš njome. Sačuvaj je na sigurnom mestu (menadžer lozinki je idealan); bez nje šifrovane rezervne kopije ne mogu da se vrate.

Da je kasnije promeniš, klikni na **Promeni lozinku za rezervne kopije** i ponovi postupak. Nova lozinka važi za rezervne kopije napisane od tog trenutka; ranije napisane rezervne kopije mogu da se dešifruju samo lozinkom koja je važila kada su napravljene.

### Preuzimanje šifrovane rezervne kopije

Pogledaj [Ručna rezervna kopija](#manual-backup): sa uključenim šifrovanjem, **Preuzmi rezervnu kopiju** prvo traži lozinku u dijalogu **Šifrovanje rezervne kopije**. Ekstenzija `.mzbe` (Troškovnik Backup Encrypted) razlikuje šifrovane rezervne kopije od nešifrovanog formata `.json.gz`. Lozinka se šalje preko HTTPS u zaglavlju zahteva i nikada se ne upisuje u zapisnike pristupa.

### Vraćanje šifrovane rezervne kopije

Obrazac za vraćanje prihvata i nešifrovane (`.json`, `.json.gz`, `.gz`) i šifrovane (`.mzbe`) datoteke i prepoznaje šifrovanu datoteku čim je izabereš: obrazac tada iznad lozinke naloga prikazuje *"Ova rezervna kopija je šifrovana. Unesi lozinku kojom je napravljena:"*.

Troškovnik redom pokušava lozinku rezervne kopije koju si uneo, lozinku tvog naloga i ključ rezervne kopije koji čuva za tebe (koji otvara tvoje automatske rezervne kopije). Ako je nijedna ne otvara -- obično zato što je napravljena kada si imao *drugu* lozinku -- traži se da u polje **Lozinka za rezervne kopije** uneseš lozinku sa kojom je napravljena i pokušaš ponovo. Time se rešavaju slučajevi kada si promenio lozinku od rezervne kopije ili vraćaš veoma staru rezervnu kopiju na novu instalaciju.

> [!WARNING]
> **Ako si izgubio lozinku,** šifrovana rezervna kopija ne može da se povrati. Troškovnik nema glavni ključ za zaobilaženje -- po dizajnu, server ne može da dešifruje datoteku bez lozinke. Uvek čuvaj kopiju lozinke za rezervne kopije u menadžeru lozinki.

### Promena ili isključivanje lozinke za rezervne kopije

- **Lokalni korisnici:** promena lozinke za prijavu automatski pravi nov ključ rezervne kopije, pa rezervne kopije napisane od tada koriste novu lozinku. Već napisane datoteke i dalje traže lozinku koja je važila kada su napravljene -- sačuvaj je. Ne postoji način da se šifrovanje isključi za nalog sa lozinkom.
- **OIDC korisnici:** klikni na **Promeni lozinku za rezervne kopije** da postaviš novu ili na **Isključi** da potpuno isključiš šifrovanje. Kao i kod lokalnih korisnika, postojeće šifrovane rezervne kopije i dalje traže lozinku koja je važila kada su napisane.

### Kako šifrovanje radi

| Detalj | Vrednost |
|--------|----------|
| **Šifra** | AES-256-GCM (autentifikovano šifrovanje) |
| **Izvođenje ključa** | scrypt (N=32768, r=8, p=1) iz lozinke, sa nasumičnom soli po datoteci |
| **Celovitost** | Svaki deo datoteke je autentifikovan, pa se pogrešna lozinka, skraćivanje, promena bitova ili zamenjeno zaglavlje otkrivaju, a vraćanje bezbedno ne uspeva |
| **Automatske rezervne kopije** | Šifruju se tvojim nasumičnim ključem rezervne kopije; ključ, zaključan tvojom lozinkom, putuje u zaglavlju datoteke |

Šifrovana rezervna kopija počinje sa četiri ASCII znaka `MZBE`, po čemu Troškovnik (i ti) može da je razlikuje od obične gzip datoteke.

---

## Automatske rezervne kopije

Troškovnik može automatski da pravi rezervne kopije podataka svakog naloga po rasporedu, upisujući jednu komprimovanu (i obično šifrovanu) datoteku rezervne kopije po nalogu u skladište rezervnih kopija servera.

Automatska rezervna kopija je stvar instalacije, pa je podešava administrator na **Administracija > Rezervne kopije**, a raspored i period čuvanja koji se tamo postave važe za **svaki aktivan nalog** na instalaciji. Svi ostali nemaju šta da podese: mogu da preuzmu ili vrate datoteke koje se čuvaju za njih (pogledaj [Automatske rezervne kopije koje se čuvaju za tebe](#automatic-backups-kept-for-you)) i da izaberu sopstvene [kopije van lokacije](#off-site-copies).

> [!NOTE]
> Automatska rezervna kopija **nije** puna rezervna kopija baze podataka. Sadrži finansijske zapise svakog naloga, u istom formatu kao ručno preuzimanje, i ništa drugo: nema šeme baze podataka, podešavanja servera ni podataka druge instalacije. Za oporavak cele instance posle katastrofe, rezervne kopije PostgreSQL baze podataka i skladišta priloga pravi sopstvenim alatima.

### Uključivanje automatske rezervne kopije

1. Otvori **Administracija > Rezervne kopije** (potrebna je uloga administratora)
2. Uključi **Uključi automatske rezervne kopije**
3. Podesi folder, učestalost, vreme i period čuvanja
4. Klikni na **Sačuvaj politiku**

![Stranica Administracija > Rezervne kopije: šta je automatska rezervna kopija, skladište, folder, raspored i politika čuvanja](images/backup-auto-settings.png)

Čuvanje primenjuje politiku na svaki nalog odjednom. Red ispod opisa kaže koliko daleko stiže: *"Zakazano na N od M aktivnih naloga na ovoj instalaciji."*

### Podešavanje skladišta i foldera

Red **Skladište rezervnih kopija** prikazuje gde rezervne kopije idu, što bira serverovo podešavanje `BACKUP_STORAGE_PROVIDER`: **Lokalni folder** (podrazumevano) ili **objektno skladište kompatibilno sa S3**. Takođe kaže koliko datoteka rezervnih kopija skladište trenutno drži za tvoj nalog. Promena skladišta ne premešta postojeće rezervne kopije.

Sa lokalnim folderom, **Folder za rezervne kopije** mora biti apsolutna putanja unutar direktorijuma koji server dozvoljava (podrazumevano `/data/backups`; pogledaj [Podešavanje Docker volumena](#docker-volume-configuration)):

- Koristi **Pregledaj...** da se krećeš kroz serverove direktorijume rezervnih kopija i klikni na **Izaberi ovaj folder**
- Klikni na **Proveri** da potvrdiš da folder postoji i da može da se upisuje u njega
- Rezervne kopije svakog naloga idu u poseban folder unutar njega, nazvan po ID-u naloga; stranica prikazuje primer putanje

![Pregledač foldera otvoren ispod polja Folder za rezervne kopije](images/backup-folder-browser.png)

Sa S3 skladištem nema foldera za izbor: bucket i prefiks ključa pripadaju instalaciji, a rezervne kopije svakog naloga idu pod sopstveni prefiks ključa.

Ako u konfigurisano skladište ne može da se upisuje, stranica kaže *"Ova instalacija nema skladište za rezervne kopije"* pre nego što postaviš raspored, a ne posle prvog neuspelog izvršavanja.

> [!NOTE]
> Folder mora biti upisiv za pozadinski proces. U Docker instalacijama moraš da mapiraš direktorijum domaćina na putanju u kontejneru pomoću montiranja volumena.

> [!NOTE]
> **Troškovnik za Windows i macOS:** rezervne kopije mogu da idu samo u folder `backups` unutar foldera sa podacima (`%LOCALAPPDATA%\Troškovnik\backups` ili `~/Library/Application Support/Troškovnik/backups`, osim ako si ga premestio), na isti disk kao i baza podataka, a serverskog S3 skladišta nema. **Backups...** u meniju ikone Troškovnika kopira svaku u drugi folder koji izabereš, uključujući folder sinhronizovan sa oblakom ([Windows](windows.md#copies-in-a-folder-you-choose), [macOS](macos.md#copies-in-a-folder-you-choose)). Radi i S3 kopija van lokacije, ispod.

### Učestalost i vreme

| Učestalost | Opis |
|------------|------|
| **Svakih 6 sati** | Pravi rezervnu kopiju 4 puta dnevno, počevši od podešenog vremena rezervne kopije |
| **Svakih 12 sati** | Pravi rezervnu kopiju dvaput dnevno, počevši od podešenog vremena rezervne kopije |
| **Dnevno** | Pravi rezervnu kopiju jednom dnevno u podešeno vreme |
| **Nedeljno** | Pravi rezervnu kopiju jednom nedeljno u podešeno vreme |

Podesi **Vreme rezervne kopije** da kontrolišeš kada se rezervne kopije izvršavaju (24-časovni format, npr. `02:00` za 2 ujutru). Oznaka prikazuje vremensku zonu u kojoj se tumači. Dok politika nije sačuvana, to je vremenska zona samog administratora. Ako se politika izvršava u vremenskoj zoni različitoj od tvoje, napomena ispod polja to kaže, sa dugmetom **Koristi moju vremensku zonu** koje je prebacuje; sačuvaj politiku da primeniš promenu. Rezervne kopije počinju na pun sat, pa se minuti ne koriste.

### Politika čuvanja

Troškovnik koristi sistem čuvanja sa tri nivoa da uravnoteži zauzeće skladišta i istoriju rezervnih kopija:

| Nivo | Podrazumevano | Opseg | Opis |
|------|---------------|-------|------|
| **Dnevne rezervne kopije** | 7 | 0--365 | Rezervne kopije poslednjih dana koje se čuvaju |
| **Nedeljne rezervne kopije** | 4 | 0--52 | Nedeljne kopije koje se čuvaju |
| **Mesečne rezervne kopije** | 6 | 0--120 | Mesečne kopije koje se čuvaju |


<a id="how-retention-works"></a>

#### Kako čuvanje radi

1. Svako izvršavanje piše **dnevnu** rezervnu kopiju za taj dan. Postoji jedna dnevna datoteka po danu: sa učestalošću od 6 ili 12 sati, kasnije izvršavanje istog dana zamenjuje raniju datoteku.
2. 7., 14., 21. i 28. u mesecu, rezervna kopija tog dana čuva se i kao **nedeljna** kopija.
3. 1. u mesecu, rezervna kopija tog dana čuva se i kao **mesečna** kopija.
4. Posle svakog izvršavanja brišu se najstarije datoteke preko broja svakog nivoa.

Rezervna kopija koja nije mogla da obuhvati svaki prilog čuva se kao posebna **delimična** datoteka umesto dnevne, pa nikada ne zauzima mesto potpune rezervne kopije. Delimične datoteke se čuvaju do istog broja kao dnevne.


<a id="file-naming"></a>

#### Imenovanje datoteka

Datoteke rezervnih kopija nose ime po nivou čuvanja i datumu (u vremenskoj zoni politike):

| Nivo | Obrazac imena datoteke |
|------|------------------------|
| Dnevna | `troskovnik-backup-daily-YYYY-MM-DD.mzbe` |
| Nedeljna | `troskovnik-backup-weekly-YYYY-MM-DD.mzbe` |
| Mesečna | `troskovnik-backup-monthly-YY-MM.mzbe` |
| Delimična | `troskovnik-backup-partial-YYYY-MM-DD.mzbe` |

Nalog čije rezervne kopije nisu [šifrovane](#encrypted-backups) dobija `.json.gz` umesto `.mzbe`. Čuvanje prepoznaje obe ekstenzije, pa se nešifrovane rezervne kopije od pre uključivanja šifrovanja i dalje ispravno održavaju. Datoteke koje ne prate ova imena -- uključujući rezervne kopije koje je starija verzija upisala direktno u osnovni folder -- čuvanje nikada ne briše; ukloni ih ručno kada ti više ne trebaju.

> [!NOTE]
> Ako server ne može da upotrebi sačuvani ključ rezervne kopije naloga -- obično zato što je `ENCRYPTION_KEY` promenjen -- zakazana rezervna kopija tog naloga **ne uspeva** umesto da tiho upiše nešifrovanu datoteku. Korisnik se ponovo prijavi (ili potvrdi lozinku u **Podešavanja > Rezervna kopija i vraćanje**) da sačuva nov ključ. Rezervna kopija koja izađe nešifrovana iz bilo kog drugog razloga beleži se kao upozorenje u zapisniku servera.

### Napravi kopiju svakog naloga sada

Klikni na **Napravi kopiju svakog naloga sada** da odmah napraviš rezervnu kopiju svakog aktivnog naloga, van redovnog rasporeda. Datoteke se upisuju u isto skladište i podležu istim pravilima čuvanja; redovni raspored se ne pomera. Kada se završi, poruka kaže koliko je naloga imalo rezervnu kopiju, a koliko je bilo delimično ili neuspešno.

### Praćenje stanja

Kada se rezervne kopije izvrše, stranica prikazuje polje **Stanje instalacije**:

![Polje Stanje instalacije, sa najnovijom rezervnom kopijom i sledećom zakazanom](images/backup-auto-status.png)

| Polje | Opis |
|-------|------|
| **Poslednja rezervna kopija** | Datum i vreme najnovije rezervne kopije bilo kog naloga, sa njenim ishodom: **Uspeh**, **Delimično** ili **Neuspešno** |
| **Greška** | Poruka o grešci, ako najnovija rezervna kopija nije uspela |
| **Sledeća zakazana rezervna kopija** | Kada je na redu sledeća automatska rezervna kopija bilo kog naloga |

Neuspešna ili delimična rezervna kopija podiže i upozorenje u zvonu za obaveštenja administratora.

---

## Automatske rezervne kopije koje se čuvaju za tebe

Kada se automatske rezervne kopije izvršavaju na tvom serveru, **Podešavanja > Rezervna kopija i vraćanje** ima sklopljenu listu **Automatske rezervne kopije** sa datotekama koje server drži za tvoj nalog. Klikni na naslov da je otvoriš.

Svaka datoteka prikazuje svoje ime, **Datum izmene** i **Veličina**, sa dva dugmeta:

- **Preuzmi** čuva kopiju na tvom uređaju
- **Vrati** stavlja tu datoteku u obrazac za vraćanje iznad, pa prolazi kroz isti zahtev za lozinku, upozorenje, potvrdu i rezime kao datoteka izabrana sa diska (pogledaj [Kako se vraća](#how-to-restore))

![Lista Automatske rezervne kopije u podešavanjima, sa datotekom rezervne kopije i njenim dugmadima Preuzmi i Vrati](images/backup-stored-list.png)

Lista ne postoji na serveru koji ne pravi automatske rezervne kopije. Ostaje dok su datoteke isključenog rasporeda još tu da se povrate, i kaže to ako ne može da se učita umesto da izgleda prazno. Administratori ovde vide i vezu ka **Administracija > Rezervne kopije**.

### Kopije van lokacije

Rezervna kopija koja postoji samo na serveru gubi se sa serverom. Pod **Odredišta van lokacije** unutar liste Automatske rezervne kopije možeš da postigneš da se šifrovana kopija svake potpune automatske rezervne kopije šalje negde drugde -- tri kopije, dve vrste skladišta, jedna van mašine:

- **S3 skladište** -- postavi **Odredište kopije** na **Isključeno**, **Bucket ovog servera** (kada ga je administrator podesio) ili **Moj sopstveni bucket**. Za sopstveni bucket unesi **Bucket**, **Region**, opcioni **Prefiks ključa**, **Krajnja tačka** za uslugu kompatibilnu sa S3 kao što su MinIO, R2 ili B2 (sa **Koristi adresiranje u stilu putanje** gde je potrebno), kao i **ID pristupnog ključa** i **Tajni pristupni ključ**. Ključevi se čuvaju šifrovani i nikada se više ne prikazuju; **Ukloni sačuvane podatke za pristup** ih zaboravlja.
- **E-pošta** (nije na [Troškovniku za Windows](windows.md#what-the-windows-app-cannot-do) ni [macOS](macos.md#what-the-mac-app-cannot-do), koji ne mogu da šalju e-poštu) -- uključi **Pošalji mi e-poštom kopiju svake završene automatske rezervne kopije** i unesi adresu u **Pošalji kopije na**. Rezervna kopija veća od ograničenja veličine e-pošte na serveru ne prilaže se; umesto toga dobijaš obaveštenje sa nazivom datoteke.

Klikni na **Sačuvaj odredišta** da zadržiš podešavanja.

![Obrazac Odredišta van lokacije, sa opcijama S3 skladište i E-pošta](images/backup-offsite-destinations.png)

Samo **šifrovana** rezervna kopija ikada napušta server: nešifrovana se preskače, a administrator se upozorava. Kopija poslata u bucket samo se dodaje, Troškovnik je nikada ne prepisuje niti briše, pa je zastarevanje starih kopija prepušteno pravilima životnog ciklusa samog bucket-a. Svaka rezervna kopija na listi prikazuje malu ikonu po odredištu sa stanjem kopije (na primer **Kopirano**, **Slanje**, **Neuspešno** ili **Preskočeno: nije šifrovano**); neuspešna kopija se automatski ponovo pokušava.

---

## Šta se uključuje u rezervnu kopiju

Rezervna kopija obuhvata sve tvoje podatke:

| Kategorija | Uključeni podaci |
|------------|------------------|
| **Podešavanja** | Korisnička podešavanja, podešavanja valuta, podešavanja obaveštenja, sačuvani filteri, podsetnici i obaveštenja |
| **Računi** | Sve vrste računa i njihova podešavanja, finansijske institucije, izvodi za usklađivanje i dokumenta računa **uključujući same datoteke** |
| **Transakcije** | Transakcije, podele, oznake i prilozi **uključujući same datoteke**, kao i evidencija obrisanih transakcija |
| **Zakazane transakcije** | Ponavljajuće obaveze/uplate, podele, izuzeci, knjiženja i pravila odbitaka od plate |
| **Kategorije i primaoci** | Hijerarhija kategorija, primaoci i aliasi primalaca |
| **Porezi** | Poreski obrasci i njihove linije, kao i penzioni planovi sa svojim računima, ograničenjima i godišnjim vrednostima |
| **Oznake** | Sve oznake i dodele oznaka |
| **Pravila** | Pravila za transakcije |
| **Kalendar** | Beleške po danima |
| **Krediti** | Istorija promena kamatne stope kredita/hipoteke i sačuvani scenariji prekomernog plaćanja |
| **Investicije** | Hartije od vrednosti, cene i dokumenta hartija od vrednosti, oznake hartija, pozicije, investicione transakcije i identitet svake serije državnih obveznica koju držiš |
| **Budžeti** | Budžeti, kategorije budžeta, periodi budžeta i upozorenja budžeta |
| **Izveštaji** | Definicije prilagođenih izveštaja, investicioni izveštaji, penzioni (Monte Karlo) scenariji i GEM strategije |
| **Garancije** | Garancije i njihovi zahtevi |
| **Potvrde iz e-pošte** | Parseri (profili) koji čitaju tvoje potvrde |
| **AI i pretraga primalaca** | Podešavanja AI provajdera sa njihovim API ključevima i podešavanja pretrage primalaca sa njenim ključem |
| **Podešavanja uvoza** | Sačuvane šeme mapiranja kolona |
| **Valute** | Definicija svake valute koju tvoji podaci koriste |
| **Istorija neto vrednosti** | Mesečni snimci stanja računa |
| **Automatska rezervna kopija** | Tvoja podešavanja automatske rezervne kopije (sama politika instalacije nije ni u čijoj rezervnoj kopiji) |

API ključevi se čuvaju šifrovani serverovim `ENCRYPTION_KEY`, koji ne može da putuje sa datotekom, pa ih rezervna kopija nosi dešifrovane, a server koji vraća ih ponovo šifruje svojim ključem. To je još jedan razlog da rezervne kopije držiš šifrovane.

**Nije uključeno:** sama tvoja prijava (lozinka, tajne za dvofaktorsku proveru, pouzdani uređaji, sesije i lični pristupni tokeni), osobe sa kojima [deliš](shared-access.md) i tvoja podešavanja [pristupa u hitnim slučajevima](emergency-access.md), povezana poštanska sandučad i imejlovi primljeni iz njih, veze bankovne sinhronizacije, zajednički tržišni kursevi (posle vraćanja Troškovnik u pozadini preuzima istoriju kurseva koju trebaju tvoji vraćeni računi; pogledaj [Upravljanje valutama](currency-management.md)), istorija poništavanja i keševi koje Troškovnik može da obnovi. Posle vraćanja na novom serveru prijavi se postojećim akreditivima i ponovo ih podesi.

---

## Rezervna kopija za podršku (bezbedno deljenje izveštaja o grešci)

Kada naiđeš na grešku koju je teško opisati, **rezervna kopija za podršku** omogućava da GitHub izveštaju priložiš podatke nalik pravim **bez deljenja tvojih stvarnih finansija**. Otvori **Podešavanja > Pomoć i podrška** i klikni na **Napravi rezervnu kopiju za podršku**.

![Dijalog Napravi rezervnu kopiju za podršku, sa odeljcima, računom, periodom, množiocem i opcijama lozinke](images/backup-support-dialog.png)

Rezervna kopija za podršku je obična datoteka rezervne kopije koja se vraća kroz uobičajeni tok u privremenu instancu -- ne treba ništa novo da se instalira da bi se otvorila -- ali je prvo **uklonjen identitet iz podataka**:

- **Nazivi se maskiraju**, uz zadržavanje prva i poslednja dva znaka (`Biedronka` postaje `Bi*****ka`), a slobodan tekst i tajne se odbacuju -- opisi, beleške, podsetnici, referentni brojevi i brojevi računa i API ključevi.
- **Tvoji iznosi se skaliraju** jednim skrivenim množiocem, dok se javne vrednosti koje bi odale množilac -- kursevi, cene hartija od vrednosti, kamatne stope -- ostavljaju netaknute. Stanja i zbirovi podela se ponovo izračunavaju da sve i dalje sabira.
- **Svaki ID se zamenjuje**, pa datoteka ne može da se poveže sa tvojim nalogom ni sa drugom rezervnom kopijom za podršku.
- **Valute koje si sam napravio** dobijaju nasumičnu oznaku i maskiran naziv.
- Uklanjanje identiteta radi po strogoj **listi dozvoljenog**, pa buduća kolona baze podataka ne može tiho da počne da curi.

Dijalog ti omogućava da oblikuješ datoteku:

| Opcija | Šta radi |
|--------|----------|
| **Odeljci za uključivanje** | Investicije, zakazane transakcije, budžeti, izveštaji i projekcije, mapiranja kolona uvoza i podešavanja automatske rezervne kopije, svaki uključen ili isključen |
| **Uključi istoriju cena i podele hartija od vrednosti** | Podrazumevano isključeno: puna serija cena ili datumi podela se poklapaju sa javnim tržišnim podacima i mogu da identifikuju maskiranu oznaku hartije. Uključi samo kada se greška tiče cena, podela ili vrednovanja |
| **Ograniči na određene račune** | Ostavi sve neoznačeno da uključiš svaki račun. Izbor nekih dovodi i račune i primaoce na koje se oni odnose. |
| **Period (opciono)** | Skraćuje istoriju van datuma; početna stanja se prilagođavaju tako da skraćena datoteka i dalje može da se uskladi |
| **Množilac iznosa** | Skriveni činilac, bilo koji ne-ceo broj veći od 1. **Generiši ponovo** bira novi. Nikada ga ne deli. |
| **Lozinka za šifrovanje** | Unapred popunjena nasumičnom lozinkom (najmanje 8 znakova). Datoteka je uvek šifrovana. Podeli ovu lozinku sa istražiteljem drugim kanalom, a ne zajedno sa datotekom. |

Klikni na **Pregled** da vidiš uzorak pre i posle onoga što uklanjanje identiteta radi tvojim redovima, pa na **Generiši**. Troškovnik traži da potvrdiš da si sačuvao lozinku (**Sačuvao sam je -- generiši**), jer se ne čuva nigde i ne može se kasnije povratiti.

![Pregled rezervne kopije za podršku, sa poređenjem uzoraka redova pre i posle uklanjanja identiteta](images/backup-support-preview.png)

> [!IMPORTANT]
> Ovo je uklanjanje identiteta, a ne anonimnost. Datumi, učestalosti i struktura opstaju **namerno** da bi se greške i dalje mogle reprodukovati -- štiti od slučajnog otkrivanja, ne od nekoga ko te već poznaje. Ne smatraj rezervnu kopiju za podršku potpuno anonimnom i ne deli množilac.

---

## Format datoteke rezervne kopije

Unutar šifrovanja (ili direktno, za nešifrovanu rezervnu kopiju), rezervna kopija je gzip-komprimovan JSON dokument sa sledećom strukturom:

```json
{
  "version": 1,
  "exportedAt": "2026-04-03T02:00:00.000Z",
  "currencies": [...],
  "user_preferences": [...],
  "accounts": [...],
  "transactions": [...],
  ...
}
```

- **version** -- Verzija formata rezervne kopije (trenutno `1`)
- **exportedAt** -- ISO 8601 vremenska oznaka kada je rezervna kopija napravljena
- Svaka tabela je predstavljena nizom objekata redova; priložene datoteke putuju kodirane u base64 sa veličinom i SHA-256 kontrolnim zbirom koji se proveravaju kada se rezervna kopija piše i ponovo kada se vraća

Rezervna kopija se vraća na istu ili noviju verziju Troškovnika. Rezervna kopija napravljena pod jednim skladištem priloga (baza podataka, lokalni disk ili S3) vraća se pod drugim.

---

## Podešavanje Docker volumena

> [!NOTE]
> **Troškovnik za Windows i macOS:** ovde nema ničega da se podesi; pogledaj Rezervne kopije i oporavak posle katastrofe ([Windows](windows.md#backups-and-disaster-recovery), [macOS](macos.md#backups-and-disaster-recovery)) za to šta treba da se čuva i kako.

Kada se Troškovnik pokreće u Dockeru, pozadinski kontejner radi sa datotečnim sistemom samo za čitanje radi bezbednosti, pa automatske rezervne kopije traže direktorijum domaćina mapiran u kontejner. Priloženi `docker-compose` fajlovi to već rade: `BACKUP_HOST_DIR` (podrazumevano `./troskovnik/backups`) mapira se na `BACKUP_CONTAINER_DIR` (podrazumevano `/data/backups`) unutar pozadinskog kontejnera:

```yaml
services:
  backend:
    # ... existing configuration ...
    volumes:
      - ${BACKUP_HOST_DIR:-./troskovnik/backups}:${BACKUP_CONTAINER_DIR:-/data/backups}
```

Zatim koristi `/data/backups` (ili folder unutar njega) kao folder za rezervne kopije na **Administracija > Rezervne kopije**. Folderi van `BACKUP_CONTAINER_DIR` se odbijaju osim ako nisu navedeni u serverovom podešavanju `BACKUP_ALLOWED_ROOTS`.

> [!TIP]
> Izaberi putanju domaćina koja je obuhvaćena sopstvenom strategijom rezervnih kopija tvog servera (npr. putanju koju pokrivaju snimci tvog NAS-a ili sinhronizacija sa oblakom) za dodatni sloj zaštite.

---

## Bezbednost

Operacije rezervne kopije i vraćanja uključuju nekoliko bezbednosnih mera:

| Mera | Opis |
|------|------|
| **Autentifikacija** | Sve operacije rezervne kopije zahtevaju važeću sesiju prijave; politika automatske rezervne kopije je samo za administratore |
| **Provera pri vraćanju** | Vraćanje zahteva ponovni unos lozinke ili svežu SSO prijavu |
| **Šifrovanje datoteka podrazumevano** | Rezervne kopije se pakuju u AES-256-GCM omot sa ključem iz tvoje lozinke kad god server drži upotrebljiv ključ rezervne kopije za tebe -- automatski za naloge sa lozinkom (pogledaj [Šifrovane rezervne kopije](#encrypted-backups)) |
| **Ključ na serveru** | Serverova kopija svakog ključa rezervne kopije, ključevi AI provajdera, Google Places ključ, veze za pristup u hitnim slučajevima, sačuvani akreditivi i par ključeva za push u pregledaču šifruju se ključem `ENCRYPTION_KEY`. Bez njega ništa ne može da se čuva šifrovano, a automatske rezervne kopije izlaze u čistom obliku; server upozorava pri svakom pokretanju, a buduće izdanje će ga zahtevati |
| **Izolacija korisnika** | Rezervne kopije sadrže samo podatke koji pripadaju autentifikovanom korisniku, a automatske rezervne kopije svakog naloga žive u sopstvenom folderu ili prefiksu ključa |
| **Provereno vraćanje** | Vraćaju se samo poznate tabele i kolone podataka, svaka vrednost prolazi kroz parametrizovane upite, a svaka referenca unutar datoteke mora da pokazuje na red iz iste datoteke |
| **Ograničenja veličine** | Otpremanja za vraćanje ograničena su na ono što memorija servera može bezbedno da obradi; veće datoteke se odbijaju pre nego što se išta promeni |
| **Ograničeni folderi** | Folderi automatske rezervne kopije moraju biti unutar direktorijuma koje server dozvoljava, a putanje se proveravaju da ne mogu da vode van njih |
| **Bezbednost transakcije** | Vraćanje se izvršava u jednoj transakciji baze podataka sa potpunim poništavanjem pri grešci |
| **Kopije van lokacije** | Van servera se šalju samo šifrovane rezervne kopije, a kopije u bucket-u Troškovnik nikada ne prepisuje niti briše |
| **Ograničenja demo režima** | Preuzimanja, vraćanja, odredišta van lokacije i politika automatske rezervne kopije su onemogućeni u demo režimu, uz napomenu na stranici koja kaže zašto |

---

## Saveti i najbolje prakse

- **Preuzmi rezervnu kopiju pre većih promena** -- Pre masovnog brisanja podataka, ponovnog uvoza ili ažuriranja Troškovnika, prvo preuzmi ručnu rezervnu kopiju
- **Testiraj svoje rezervne kopije** -- Povremeno proveri da rezervna kopija može uspešno da se vrati tako što je vratiš na probnoj instanci
- **Koristi automatsku rezervnu kopiju sa čuvanjem** -- Administratori treba da uključe automatske rezervne kopije na **Administracija > Rezervne kopije** sa podrazumevanim podešavanjima čuvanja (7 dnevnih, 4 nedeljne, 6 mesečnih) za sveobuhvatnu pokrivenost bez preteranog zauzeća skladišta
- **Pošalji kopiju van servera** -- Uključi [odredište van lokacije](#off-site-copies) da gubitak diska servera ne znači gubitak svake rezervne kopije
- **Proveri da su tvoje rezervne kopije zaista šifrovane** -- Pogledaj **Podešavanja > Rezervna kopija i vraćanje**: treba da piše **Uključeno**, a datoteke rezervnih kopija treba da se završavaju na `.mzbe`. Datoteku `.json.gz` može da pročita svako ko je ima
- **Sačuvaj svaku lozinku rezervne kopije koju si koristio, sa datumom** -- Rezervna kopija se otvara lozinkom koja je važila kada je napisana, a ne tvojom trenutnom. Izgubljena lozinka znači izgubljenu rezervnu kopiju: nema glavnog ključa za zaobilaženje. Pogledaj [Lozinke, ključevi i ono što ne smeš da izgubiš](#passwords-keys-and-what-you-must-not-lose)
- **Sačuvaj `ENCRYPTION_KEY` sa ostalim tajnama instalacije** -- Ako pokrećeš server, čuvaj ga tamo gde držiš `JWT_SECRET` i lozinku baze podataka. Njegov gubitak te ne zaključava iz tvojih *datoteka* rezervnih kopija, ali čini svaki sačuvani API ključ i akreditiv nečitljivim i zaustavlja automatske rezervne kopije dok se svaki korisnik ponovo ne prijavi
- **Mapiraj volumen rezervnih kopija na trajno skladište** -- Usmeri svoj Docker volumen na putanju koju pokriva sopstvena strategija rezervnih kopija ili sinhronizacije tvog servera
- **Čuvaj kopije van lokacije** -- Povremeno preuzmi ručnu rezervnu kopiju i čuvaj je odvojeno od servera (npr. u skladištu u oblaku ili na spoljnom disku) za oporavak posle katastrofe
- **Postavi mirno vreme rezervne kopije** -- Zakaži automatske rezervne kopije van špica (npr. u 2:00 ujutru) da se smanji svaki uticaj na performanse
