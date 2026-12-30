# Uvoz transakcija

Ovo uputstvo obuhvata uvoz transakcija iz CSV datoteka izvezenih iz banke, OFX/QFX datoteka i Quicken QIF datoteka. Za potpuna uputstva o prelasku sa drugih programa pogledaj [Uvoz iz programa Quicken](importing-from-quicken.md), [Uvoz iz programa Microsoft Money](importing-from-microsoft-money.md) i [Uvoz iz programa KMyMoney](importing-from-kmymoney.md).

---

## Pregled

Troškovnik može da uveze transakcije iz datoteka preuzetih iz tvoje banke ili finansijske ustanove, ili izvezenih iz drugog programa za lične finansije. To je korisno za:

- Redovan uvoz novih transakcija iz banke
- Uvoz istorijskih transakcija iz preuzetog izvoda iz banke
- Objedinjavanje računa iz više ustanova
- Prenošenje istorije iz programa Quicken ili Microsoft Money

Proces uvoza koristi čarobnjak korak po korak koji te vodi kroz otpremanje datoteke, mapiranje kolona (za CSV), izbor računa, mapiranje kategorija, hartija od vrednosti i računa za prenos, i pregled pre nego što se išta upiše. Red numerisanih krugova na vrhu pokazuje gde si; prikazani su samo koraci koje tvoja datoteka zahteva.

> [!TIP]
> Želiš da transakcije iz tvoje banke stižu same? **Podešavanja > Sinhronizacija banke** povezuje bankovni račun preko Open Banking-a i uvozi njegove proknjižene transakcije svakodnevno ili na zahtev, sa istim uparivanjem primalaca i pravilima opisanim ovde.

---

## Podržani formati

| Format | Ekstenzija | Opis |
|--------|-----------|-------------|
| **CSV** | `.csv` | Vrednosti razdvojene zarezima. Fleksibilan format -- zahteva mapiranje kolona. Bankarske ili investicione (brokerske) transakcije. |
| **OFX** | `.ofx`, `.xml` | Open Financial Exchange. Standardizovan format koji koristi većina banaka. Neke banke čuvaju noviji XML oblik OFX-a sa ekstenzijom `.xml`; Troškovnik čita početak `.xml` datoteke i uvozi je kao OFX kada to jeste. |
| **QFX** | `.qfx` | Quicken Financial Exchange. Identičan OFX-u, sa omotačem specifičnim za Quicken. |
| **QIF** | `.qif` | Quicken Interchange Format. Podržava izvoze iz programa Microsoft Money i Quicken. Pogledaj [Uvoz Quicken QIF datoteka](#importing-quicken-qif-files) i [Uvoz iz programa Microsoft Money](importing-from-microsoft-money.md). |
| **QMTF** | `.qmtf` | Datoteka za prenos programa Quicken za Mac. To je QIF pod drugom ekstenzijom i uvozi se na isti način. |
| **Microsoft Money** | `.mny` | Cela Microsoft Money datoteka, uvezena direktno. Ima sopstveni čarobnjak -- pogledaj [Uvoz iz programa Microsoft Money](importing-from-microsoft-money.md). |
| **KMyMoney** | `.kmy`, `.xml` | Cela KMyMoney datoteka, uvezena direktno. Ima sopstveni čarobnjak -- pogledaj [Uvoz iz programa KMyMoney](importing-from-kmymoney.md). |

Možeš da izabereš više datoteka istog tipa odjednom za grupni uvoz. Datoteke različitih tipova ne mogu da se mešaju u jednom uvozu, a `.mny`, `.kmy` ili KMyMoney `.xml` datoteka uvek se uvozi zasebno. `.xml` datoteka se prepoznaje po sadržaju, a ne po nazivu: KMyMoney datoteka ide u KMyMoney uvoz, OFX izvod se uvozi kao `.ofx` datoteka (više njih može da se izabere zajedno), a svaka druga XML datoteka se odbija uz poruku koja to kaže.

---

## Početak rada

Idi na **Alati > Uvoz transakcija** da otvoriš čarobnjak za uvoz. Obaveštenje **Pre uvoza** na vrhu vodi do uputstava za Quicken, Microsoft Money i KMyMoney.

![Čarobnjak za uvoz: otpremi svoje datoteke](images/import-upload-step.png)

Klikni na oblast za otpremanje da izabereš datoteke, ili ih prevuci sa računara i otpusti na nju. Datoteka koju čarobnjak ne može da pročita odbija se uz njen naziv, pre nego što se išta otpremi.

Uvoz možeš da pokreneš i sa određenog računa: na stranici **Računi** otvori račun za izmenu i klikni na **Uvoz** na dnu obrasca. Stranica za uvoz tada prikazuje "Uvoz na račun: *naziv računa*" i koristi taj račun kao odredište. Za jednu QIF, OFX ili CSV datoteku korak izbora računa se potpuno preskače.

### Deljenje datoteka iz druge aplikacije

Kada je Troškovnik instaliran kao aplikacija (pogledaj [Instaliranje kao progresivne veb aplikacije](getting-started.md#installing-as-a-progressive-web-app)), možeš da mu podeliš preuzetu datoteku iz banke preko menija za deljenje na telefonu ili računaru. Izaberi **Uvezi kao izvod** na ekranu **Podeljeno sa Troškovnikom** i čarobnjak se otvara sa već učitanim datotekama, potpuno isto kao da si ih izabrao ovde. Ništa se ne uvozi dok ne klikneš na dugme za uvoz na koraku pregleda.

---

## Uvoz CSV datoteka

CSV je najfleksibilniji format za uvoz. Pošto CSV datoteke nemaju standardan raspored kolona, moraš da kažeš Troškovniku koje kolone sadrže datum, iznos, primaoca i ostala polja.

### Korak 1: Otpremanje CSV datoteka

1. Klikni na oblast za otpremanje ili prevuci CSV datoteku (ili datoteke) na nju
2. Troškovnik čita datoteku i izdvaja zaglavlja kolona i uzorke redova
3. Možeš da izabereš više CSV datoteka za grupni uvoz; sve se čitaju sa mapiranjem koje podesiš za prvu

> **Format datoteke:** Troškovnik automatski prepoznaje graničnik (zarez, tačka-zarez ili tabulator) i format datuma. Oba možeš da promeniš u sledećem koraku.

### Korak 2: Mapiranje CSV kolona

Ovaj korak postoji samo kod CSV uvoza. Ovde podešavaš kako Troškovnik tumači tvoje CSV kolone.

![Mapiranje CSV kolona: traka sa opcijama, pregled podataka i mapiranje kolona](images/import-csv-column-mapping.png)



<a id="options-bar"></a>

#### Traka sa opcijama

Na vrhu koraka mapiranja, traka sa opcijama omogućava da podesiš:

| Opcija | Opis |
|--------|-------------|
| **Prvi red je zaglavlje** | Polje za potvrdu. Kada je označeno, prvi red se tretira kao zaglavlja kolona i isključuje se iz uvoza. |
| **Graničnik** | Padajući spisak: Zarez (,), Tačka-zarez (;) ili Tabulator. Promena graničnika ponovo obrađuje datoteku. |
| **Format datuma** | Padajući spisak sa uobičajenim formatima i opcijom **Prilagođeno...**. Prepoznaje se automatski iz svakog reda datoteke. |



<a id="date-format-options"></a>

#### Opcije formata datuma

| Format | Primer | Napomene |
|--------|---------|-------|
| MM/DD/YYYY | 03/15/2026 | Američki format (podrazumevan ako je nejasno) |
| DD/MM/YYYY | 15/03/2026 | Međunarodni format |
| YYYY-MM-DD | 2026-03-15 | ISO format |
| YYYY-DD-MM | 2026-15-03 | Alternativni ISO |
| DD-MMM-YYYY | 15-Mar-2026 | Mesec kao reč, dan prvi; čita i 15 Mar 2026, 15.Mär.2026, 15 mars 2026 |
| MMM DD, YYYY | Mar 15, 2026 | Mesec kao reč, mesec prvi; čita i March 15 2026 |
| Prilagođeno... | DD.MM.YYYY | Unesi bilo koji obrazac koristeći oznake YYYY/YY, MMM (mesec kao reč), MM, DD sa bilo kojim separatorom (-, /, ., zarez, razmak) |

Troškovnik automatski prepoznaje format datuma čitajući svaki red kolone sa datumom i birajući format koji pročita najviše njih, pa se izvod sa danom na prvom mestu prepoznaje čak i kada njegovi prvi redovi padaju od 1. do 12. u mesecu. Ako datumi izgledaju pogrešno, izaberi ispravan format sa padajućeg spiska ili unesi prilagođeni obrazac.

Mesec napisan kao reč čita se na bilo kom od jezika na kojima je Troškovnik dostupan, u celosti, skraćeno ili kao njegova prva tri ili više slova (Jan, Sept, janv., Mär). Naziv koji može da znači dva različita meseca (francuski "jui", za juin ili juillet) ne pogađa se: red se prijavljuje kao datum koji se ne može pročitati.

Red čiji datum ne može da se pročita pod izabranim formatom nikada se ne uvozi sa pogođenim datumom: dan veći od 12 pod pogrešnim redosledom dana i meseca, datum koji ne postoji (30. februar) ili red bez ikakvog datuma. Korak pregleda broji ove redove i imenuje svaki po njegovom redu u datoteci, a završeni uvoz ih navodi među preskočenim redovima.



<a id="data-preview"></a>

#### Pregled podataka

Tabela prikazuje prvih 5 redova tvoje CSV datoteke sa zaglavljima kolona. Koristi je da proveriš da li su podešavanja graničnika i zaglavlja ispravna, i da utvrdiš koje kolone sadrže koje podatke.



<a id="auto-column-matching"></a>

#### Automatsko poklapanje kolona

Troškovnik automatski predlaže mapiranje kolona na osnovu zaglavlja tvoje CSV datoteke. Prepoznaje uobičajene nazive zaglavlja kao što su "Date", "Transaction Date" ili "Posting Date"; "Amount"; "Debit"/"Withdrawal" i "Credit"/"Deposit"; "Payee", "Description" ili "Merchant"; "Category" i "Subcategory"; "Memo" ili "Notes"; "Reference", "Check Number" ili "Transaction ID"; "Tags" ili "Labels"; i "Status" ili "Cleared". Predložena mapiranja možeš da pregledaš i prilagodiš pre nego što nastaviš.



<a id="column-mapping"></a>

#### Mapiranje kolona

Mapiraj svoje CSV kolone na polja transakcije pomoću padajućih spiskova. Svaki padajući spisak navodi kolone pronađene u tvojoj datoteci, ili **Nije mapirano**.

| Polje | Obavezno | Opis |
|-------|----------|-------------|
| **Datoteka sadrži** | -- | **Bankarske transakcije** ili **Investicione transakcije** (pogledaj [Uvoz investicionih CSV datoteka](#importing-investment-csv-files)) |
| **Datum** | Da | Kolona sa datumom transakcije |
| **Vrsta iznosa** | Da | **Jedna kolona sa iznosom** ili **Odvojeno zaduženje/odobrenje** |
| **Iznos** | Da (ako je jedna kolona) | Jedna kolona koja sadrži iznos transakcije |
| **Predznak** | -- | Kako se čita predznak iznosa (pogledaj ispod) |
| **Zaduženje** | Da (ako su odvojene) | Kolona sa isplatama/zaduženjima |
| **Odobrenje** | Da (ako su odvojene) | Kolona sa uplatama/odobrenjima |
| **Primalac** | Ne | Kolona sa primaocem ili opisom |
| **Kategorija** | Ne | Kolona sa kategorijom (ako je tvoja banka daje) |
| **Potkategorija** | Ne | Kolona sa potkategorijom za dvonivosku hijerarhiju kategorija |
| **Napomena** | Ne | Dodatne beleške ili opis |
| **Referentni broj** | Ne | Broj čeka ili referentna oznaka |
| **Oznake** | Ne | Jedna ili više oznaka po redu. Više oznaka u jednoj ćeliji deli se po separatoru koji datoteka koristi (`|`, `;` ili `,`); crtice i kose crte ostaju deo naziva oznake |
| **Status usaglašavanja** | Ne | Vrednosti kao što su "cleared", "reconciled", "posted", "void", `*` ili `X` mapiraju se automatski. Nepoznate vrednosti uvoze se kao neusaglašene |



<a id="amount-type-single-vs-split"></a>

#### Vrsta iznosa: jedna kolona ili odvojene

Izaberi vrstu iznosa prema tome kako tvoj CSV predstavlja iznose transakcija:

**Jedna kolona sa iznosom** -- Jedna kolona sa pozitivnim vrednostima za uplate i negativnim za isplate (ili obrnuto). Ovo je najčešći format. Opcija **Predznak** nudi:
- **Kao što jeste (pozitivno = uplata)** -- podrazumevano
- **Obrnuto (pozitivno = isplata)** -- koristi ovo za izvode kreditnih kartica gde se troškovi pojavljuju kao pozitivni brojevi
- **Koristi kolonu sa vrstom transakcije** -- pogledaj ispod

**Odvojeno zaduženje/odobrenje** -- Dve kolone: jedna za isplate (zaduženje) i jedna za uplate (odobrenje). Uobičajeno u nekim bankarskim izvozima.

**Koristi kolonu sa vrstom transakcije** -- Koristi posebnu kolonu u CSV-u da odredi smer transakcije umesto oslanjanja na predznak iznosa. Kada je izabrano:
- Izaberi koja kolona sadrži oznaku vrste; vrednosti pronađene u njoj navedene su ispod
- Unesi ključne reči razdvojene zarezima za svaku vrstu:
  - **Ključne reči za prihod:** npr. "Prihod", "Uplata" (tretiraju se kao pozitivni iznosi)
  - **Ključne reči za rashod:** npr. "Rashod", "Zaduženje" (tretiraju se kao negativni iznosi)
  - **Ključne reči za odlazni prenos:** npr. "Odlazni prenos" (novac napušta račun)
  - **Ključne reči za dolazni prenos:** npr. "Dolazni prenos" (novac ulazi na račun)
- Po želji izaberi **Kolonu sa računom prenosa** koja navodi račun na koji svaki prenos ide ili sa kojeg dolazi. Podrazumevano je kolona Kategorija.
- Poklapanje ključnih reči ne razlikuje velika i mala slova

![Podešavanja kolone sa vrstom transakcije](images/import-csv-type-column.png)

> **Čitanje iznosa:** Troškovnik obrađuje simbole valuta ($, £, €, ¥, ₹ i druge) i kodove ili skraćenice valuta ispred ili iza broja (`CHF 12.34`, `12.34 kr`, `Fr. 12.34`), separatore hiljada (uključujući razmake i apostrofe, `1'234.56`), evropske decimalne zareze (`18,36` je 18.36, a `1.234,56` je 1234.56), negativne vrednosti u zagradama (`($50.00)` je `-$50.00`), znak minus ispred ili iza broja (`-12.34`, `12.34-`, uključujući tipografski minus `−12.34`) i oznake `DR` / `CR` (`12.34 DR` je -12.34, `12.34 CR` je 12.34). Jedan separator praćen tačno tri cifre, kao `1,234`, čita se kao separator hiljada. Prazan iznos, ili onaj koji je samo crtica, čita se kao nula. Red čiji iznos ne može da se pročita ni na jedan od ovih načina (`N/A`, `12.34 pending`) ne uvozi se: korak pregleda ga navodi po redu i tekstu koji je datoteka dala, a rezultat uvoza ga broji među preskočene redove, pa se nikada ne uvozi kao 0.00.



<a id="transfer-detection-rules"></a>

#### Pravila za prepoznavanje prenosa

Pogledaj [Prepoznavanje prenosa](#transfer-detection) ispod za detalje o podešavanju pravila koja automatski prepoznaju transakcije prenosa u tvojim CSV podacima.



<a id="saved-mappings"></a>

#### Sačuvana mapiranja

Pogledaj [Sačuvana mapiranja kolona](#saved-column-mappings) ispod za detalje o čuvanju i ponovnoj upotrebi tvoje konfiguracije mapiranja kolona.

### Korak 3: Izbor odredišnog računa

Izaberi na koji Troškovnik račun treba uvesti transakcije.

![Izbor odredišnog računa](images/import-select-account.png)

- Izaberi sa padajućeg spiska **Uvezi na račun**. Troškovnik unapred bira račun čiji se naziv najbolje poklapa sa nazivom datoteke, ili inače račun vrste koju datoteka nagoveštava
- Ili klikni na **+ Napravi novi račun** da napraviš novi račun na licu mesta: unesi **Naziv računa**, **Vrstu računa** i **Valutu**, pa klikni na **Napravi**. Novi račun se odmah bira kao odredište

![Pravljenje računa tokom uvoza](images/import-create-account.png)

> **Automatsko poklapanje:** Ako si na stranicu za uvoz došao sa određenog računa, taj račun je unapred izabran i, za jednu datoteku, ovaj korak se preskače.

Kada uvoziš više datoteka odjednom, korak navodi svaku datoteku sa brojem transakcija i padajućim spiskom odredišta (sa **+ Napravi novi** ispod njega). Datoteke uparene sa računom po nazivu prikazane su zelenom bojom; datoteke za koje je Troškovnik mogao samo da pogađa prikazane su žutom, da znaš koje treba proveriti.

![Izbor odredišnih računa za grupni uvoz](images/import-select-account-bulk.png)

### Korak 4: Mapiranje kategorija

Ako tvoja CSV datoteka ima kolonu sa kategorijom, Troškovnik izdvaja jedinstvene vrednosti kategorija i traži da ih mapiraš na postojeće Troškovnik kategorije ili da napraviš nove.

![Mapiranje kategorija](images/import-map-categories.png)

Red sa rezimeom broji kategorije kojima treba pažnja, one uparene sa kategorijama i one upareni sa kreditima. Kategorije se zatim prikazuju u grupama:
1. **Potrebna je pažnja** (žuti okvir) -- Kategorije koje nisu mogle da se automatski upare
2. **Automatski upareno sa kreditnim računima** (prikazano raširenom) -- Kategorije čiji se naziv poklapa sa kreditnim računom ili računom hipoteke; njihove transakcije uvoze se kao uplate na taj račun
3. **Automatski upareno sa kategorijama** (skupljeno) -- Kategorije koje su se poklopile sa postojećim Troškovnik kategorijama. Klikni na **Prikaži automatski upareno sa kategorijama: *n*** da ih proveriš ili promeniš

Za svaku kategoriju možeš da:
- **Mapiraj na postojeće** -- Izaberi postojeću Troškovnik kategoriju
- **Ili napravi novo** -- Unesi naziv nove kategorije. Tada se pojavljuje padajući spisak **Nadređena kategorija**: ostavi ga na **Bez nadređene (najviši nivo)**, izaberi postojeću kategoriju ili izaberi **+ Napravi novu nadređenu...** i daj joj naziv
- **Preskoči** -- Ostavi padajući spisak na **Preskoči (bez kategorije)**; transakcije se uvoze bez kategorije
- **Ovo je otplata kredita** -- Označi da bi transakcije te kategorije otišle na kredit kao uplate. Izaberi kredit pod **Izaberi postojeći kredit**, ili napravi novi pod **Ili napravi novi kredit**, sa njegovom **Vrstom kredita** (Kredit ili Hipoteka), **Ustanovom** i **Početnim iznosom kredita** (prvobitna glavnica)

> **Nema kolone sa kategorijom?** Ako nisi mapirao kolonu sa kategorijom, ovaj korak se preskače. Podrazumevane kategorije primalaca i dalje se automatski primenjuju tokom uvoza (pogledaj [Uparivanje primalaca tokom uvoza](#payee-matching-during-import)).

### Korak 5: Mapiranje računa za prenos

Ako su pravila za prepoznavanje prenosa pronašla neke transakcije (pogledaj [Prepoznavanje prenosa](#transfer-detection)), mapiraš nazive računa koje su dala na Troškovnik račune. Svaki naziv koji se već poklapa sa računom je popunjen (zeleno); za svaki drugi izaberi račun pod **Mapiraj na postojeće**, ili upiši naziv pod **Ili napravi novo** i izaberi njegovu **Vrstu računa** i **Valutu**.

![Mapiranje računa za prenos](images/import-map-accounts.png)

### Korak 6: Pregled i uvoz

Korak pregleda prikazuje rezime uvoza:
- Naziv datoteke, broj transakcija i odredišni račun (za grupni uvoz, svaka datoteka sa svojim brojem i odredištem, i ukupno)
- Kategorije: ukupno, mapirano, nove za pravljenje, i one mapirane na kreditne račune ili nove kredite
- Računi za prenos i hartije od vrednosti: ukupno, mapirano i nove za pravljenje
- Za CSV datoteku, redovi čiji datum ne može da se pročita pod izabranim formatom datuma, po broju reda i tekstu datuma. Kada datoteka piše datume tako da dan ide prvi, a uvezao si je kao MM/DD/YYYY, to su redovi datirani posle 12.; vrati se na korak mapiranja kolona i izaberi ispravan format pre uvoza

![Pregled uvoza](images/import-review-step.png)

Klikni na **Uvezi transakcije** da izvršiš uvoz. Svaka datoteka se uvozi unutar transakcije baze podataka -- ako uvoz ne uspe, nijedna njena izmena se ne zadržava. Pojedinačan red koji ne može da se uveze računa se kao greška, a ostatak datoteke se i dalje uvozi.

### Mogući duplikati

Pre nego što se išta upiše, Troškovnik poredi datoteku sa transakcijama koje već postoje na odredišnom računu. Red sa potpuno istim iznosom kao postojeća transakcija, datiran do 3 dana pre ili posle nje, je **mogući duplikat** -- obično obaveza koju si uneo ručno, ili proknjižio iz njenog rasporeda, pre nego što je stigao izvod. Svaka postojeća transakcija poklapa se sa najviše jednim redom, prvo sa najbližim datumom. Primaoci se ne porede, jer se tekst banke retko poklapa sa primaocem koga si ukucao. Prenosi i otplate kredita u datoteci, kao i redovi već uvezeni iz ranijeg preuzimanja iste OFX datoteke, ne porede se: oni imaju sopstvene provere.

Kada postoje mogući duplikati, korak **Mogući duplikati** navodi ih neposredno pre uvoza. Svaki red datoteke prikazan je pored transakcije kojoj liči (datum, iznos, primalac, kategorija, status i napomena), a ti biraš šta da se uradi sa njim:

| Izbor | Šta se dešava |
|--------|--------------|
| **Zadrži moju** (podrazumevano) | Tvoja transakcija ostaje kakva jeste, a red se ne uvozi |
| **Spoji** | Tvoja transakcija zadržava svog primaoca, kategoriju, podele, oznake i napomenu, a preuzima datum reda, broj čeka i status **Proknjiženo** (i ID banke za OFX red, da ga sledeće preuzimanje prepozna). Prenos ili podela zadržavaju svoj datum, pa ih sledeće preuzimanje ne prepoznaje |
| **Obriši moju i uvezi** | Tvoja transakcija se briše, a red se uvozi umesto nje |
| **Ipak uvezi** | Obe se zadržavaju |

**Usaglašena** transakcija može samo da se zadrži ili da se red uveze pored nje, a prenos ili podela ne mogu da se obrišu odavde. Klikni na **Uvezi** da uvezeš datoteku sa svojim izborima, ili na **Nazad** da se vratiš na pregled. Ako se račun u međuvremenu promenio (na primer, neko je uneo bliže poklapanje), ništa se ne uvozi i traži se da ponovo proveriš.

Kada nijedan red ne liči na postojeću transakciju, uvoz se pokreće odmah. Investicione datoteke i uvozi QIF datoteka sa više računa, Microsoft Money i KMyMoney ne porede se.

### Korak 7: Uvoz završen

Nakon uspešnog uvoza vidiš:

| Pokazatelj | Opis |
|--------|-------------|
| **Uvezeno** | Uspešno uvezene transakcije |
| **Preskočeno** | Redovi koji nisu uvezeni: OFX red uvezen ranije ("već uvezeno"), druga strana prenosa koji je već evidentiran ("prenos je već evidentiran"), mogući duplikat za koji si zadržao svoju transakciju ("zadržana je tvoja postojeća transakcija", pogledaj [Mogući duplikati](#possible-duplicates)), CSV red, QIF zapis ili OFX transakcija čiji datum nije mogao da se pročita ("datum nije mogao da se pročita", ili "nema datuma"; Troškovnik nikada ne izmišlja datum), ili red investicionog CSV-a kome nedostaje ono što njegova radnja traži ("nedostaje hartija od vrednosti", "nedostaje količina", "nedostaje iznos", "prodaja bez cene ili prihoda", "podela bez odnosa"). Preskočeni redovi navedeni su sa datumom (za CSV red i njegovim brojem reda; za datum koji se ne može pročitati, umesto toga tekstom datuma), iznosom i primaocem |
| **Greške** | Transakcije koje nisu uspele (sa detaljima greške) |
| **Napravljene kategorije** | Dodate nove kategorije |
| **Napravljeni računi** | Dodati novi računi |
| **Napravljeni primaoci** | Dodati novi primaoci |
| **Napravljene hartije od vrednosti** | Dodate nove hartije od vrednosti |

Za grupni uvoz, **Ukupan rezime** praćen je odeljkom **Rezultati po datoteci**: svaka datoteka zelenom bojom, ili crvenom sa svoje prve tri poruke o grešci.

Ako je uvoz napravio kreditni račun ili račun hipoteke bez zakazanih uplata, okvir **Podesi periodična plaćanja** navodi ga sa dugmetom **Podesi plaćanja**, da bi napredak kredita mogao da se prati od tada.

Klikni na **Prikaži transakcije** (ili **Prikaži investicije** posle uvoza investicija) da vidiš račune na koje si upravo uvezao, ili na **Uvezi još datoteka** da počneš ispočetka.

![Uvoz završen](images/import-complete-step.png)

---

## Uvoz investicionih CSV datoteka

Izvoz aktivnosti brokera može da se uveze kao investicione transakcije. Kada zaglavlja datoteke sadrže kolonu sa radnjom, hartijom od vrednosti i količinom, korak mapiranja sam prebacuje **Datoteka sadrži** na **Investicione transakcije**; možeš da to promeniš u oba smera.

![Mapiranje CSV kolona za izvoz iz brokerske kuće](images/import-csv-investment-mapping.png)

U investicionom režimu mapiranje kolona traži:

| Polje | Obavezno | Opis |
|-------|----------|-------------|
| **Radnja** | Da | Šta je svaki red: kupovina, prodaja, dividenda i tako dalje |
| **Hartija od vrednosti (simbol ili naziv)** | Da | Oznaka na berzi ili naziv hartije od vrednosti |
| **Količina** | Ne | Broj udela |
| **Cena** | Ne | Cena po udelu |
| **Provizija** | Ne | Provizija i naknade: jedna stavka naknade na transakciji |
| **Porezi** | Ne | Porezi na red, kao što je porez po odbitku na dividendu: jedna stavka poreza na transakciji |
| **Iznos** | Ne | Ukupan iznos reda. Kod dividende, kamate ili kapitalnog dobitka to je ono što je uplaćeno na račun, pa je iznos pre naknada i poreza jednak iznosu plus oba |

Redovi se razvrstavaju tačnim poklapanjem (bez razlike između velikih i malih slova) kolone sa radnjom sa spiskovima ključnih reči za **Kupovina**, **Prodaja**, **Dividenda**, **Kamata**, **Kapitalni dobitak**, **Reinvestiranje**, **Podela akcija**, **Preneto akcija (ulaz)**, **Preneto akcija (izlaz)**, **Dodavanje akcija**, **Uklanjanje akcija**, **Uplata gotovine** i **Isplata gotovine**. Korak navodi vrednosti radnji pronađene u datoteci i sve koje ne prepoznaje; klikni na **Prilagodi ključne reči radnji** da dodaš reči svog brokera na spisak. Vrednost koja ne odgovara ničemu uvozi se kao uplata ili isplata gotovine na povezanom gotovinskom računu računa, prema predznaku njenog iznosa.

Izaberi investicioni račun kao odredište; čarobnjak zatim nastavlja sa [Mapiranjem hartija od vrednosti](importing-from-quicken.md#step-4-map-securities). Korak pregleda dodaje okvir **Investicione transakcije** koji broji svaku radnju i upozorava na redove koji će se uvesti kao gotovina, kupovine bez cene i redove koji uopšte ne mogu da se uvezu (na primer prodaja bez cene ili prihoda), pa možeš da se vratiš i prilagodiš mapiranje. Ako ipak uvezeš, završeni uvoz navodi svaki od tih redova među preskočenim redovima, po broju reda, datumu i onome što mu je nedostajalo. Pravila za prepoznavanje prenosa ne važe u investicionom režimu.

---

## Uvoz OFX/QFX datoteka

### Šta je OFX/QFX?

OFX (Open Financial Exchange) i QFX (Quicken Financial Exchange) su standardizovani formati datoteka koje banke koriste za preuzimanje transakcija. Za razliku od CSV-a, ovi formati imaju definisanu strukturu -- mapiranje kolona nije potrebno.

Većina banaka nudi OFX ili QFX preuzimanja iz svojih portala za internet bankarstvo, obično pod opcijom "Preuzmi transakcije" ili "Izvezi".

### Kako se OFX/QFX uvoz razlikuje od CSV-a

| Aspekt | CSV | OFX/QFX |
|--------|-----|---------|
| Mapiranje kolona | Obavezno | Nije potrebno (fiksan format) |
| Format datuma | Bira korisnik ili se prepoznaje automatski | Automatski (ugrađen u datoteku) |
| Primalac | Iz mapirane kolone | Iz polja NAME u datoteci |
| Napomena | Iz mapirane kolone | Iz polja MEMO (ako se razlikuje od NAME) |
| Kategorija | Iz mapirane kolone (neobavezno) | Nije data -- mapira se tokom uvoza ili preko podrazumevanih vrednosti primaoca |
| Status proknjiženo | Iz mapirane kolone (neobavezno) | Sve transakcije označene kao proknjižene |
| Prepoznavanje prenosa | Preko pravila koja definiše korisnik | Automatski za vrste transakcija XFER |
| Rukovanje iznosima | Korisnik podešava predznak i kolonu | Automatski (iznosi sa predznakom u datoteci) |
| Referentni broj | Iz mapirane kolone (neobavezno) | Iz polja CHECKNUM |
| Ponovni uvoz istih redova | Uvoze se ponovo | Preskaču se (pogledaj ispod) |

### Koraci OFX uvoza

OFX/QFX uvoz prati isti čarobnjak, ali preskače korak mapiranja kolona:

1. **Otpremanje** -- Izaberi svoje `.ofx` ili `.qfx` datoteke
2. **Izbor računa** -- Izaberi odredišni račun
3. **Mapiranje kategorija** -- Mapiraj sve pronađene kategorije (OFX datoteke retko sadrže kategorije)
4. **Mapiranje računa za prenos** -- Mapiraj račune za transakcije prenosa
5. **Pregled i uvoz** -- Potvrdi i izvrši
6. **Završetak** -- Pogledaj rezultate

### Ponovni uvoz preklapajućih preuzimanja

Svaki OFX red nosi sopstveni ID transakcije banke. Troškovnik ga pamti, pa kada uvezeš preuzimanje koje se preklapa sa ranije uvezenim, redovi koji su već na računu se preskaču i navode pod **Preskočeni redovi** kao "već uvezeno". Zato svaki put možeš da preuzmeš širok opseg datuma bez pravljenja duplikata. Red koji si u međuvremenu izmenio na drugi datum ili iznos više se ne prepoznaje i uvozi se ponovo.



<a id="supported-ofx-statement-types"></a>

#### Podržane vrste OFX izvoda

| Vrsta izvoda | Opis |
|----------------|-------------|
| BANKMSGSRSV1 | Tekući i štedni računi |
| CREDITCARDMSGSRSV1 | Računi kreditnih kartica |

> **Napomena:** Investicioni izvodi (INVSTMTMSGSRSV1) nisu podržani u OFX formatu. Za uvoz investicionih računa koristi QIF ili izvoz brokerske kuće u CSV-u.



<a id="ofx-transaction-types"></a>

#### Vrste OFX transakcija

Troškovnik prepoznaje sledeće vrste OFX transakcija:

| OFX vrsta | Postupanje |
|----------|----------|
| DEBIT | Standardna isplata |
| CREDIT | Standardna uplata |
| CHECK | Transakcija čekom |
| DEP | Uplata |
| ATM | Isplata/uplata na bankomatu |
| POS | Transakcija na prodajnom mestu |
| XFER | Prenos (pogledaj [OFX prepoznavanje prenosa](#ofx-transfer-detection)) |
| INT | Kamata |
| DIV | Dividenda |
| FEE | Naknada |
| SRVCHG | Naknada za uslugu |
| PAYMENT | Plaćanje |
| OTHER | Druga transakcija |

---

## Uvoz Quicken QIF datoteka

Troškovnik podržava QIF datoteke izvezene iz programa Quicken, uključujući izvoze pojedinačnih računa i Quicken izvoz cele datoteke (koji sadrži sve račune, kategorije i oznake u jednoj QIF datoteci), kao i `.qmtf` datoteke programa Quicken za Mac. Oba rasporeda se prepoznaju automatski.

> [!IMPORTANT]
> **Transakcije sa budućim datumom**
>
> Troškovnik trenutno ne podržava uvoz transakcija sa budućim datumom. Ako tvoja Quicken QIF datoteka sadrži zakazane ili buduće transakcije, moraš ih ukloniti iz QIF datoteke pre uvoza. Pogledaj celo uputstvo za detalje.

Ključne podržane Quicken QIF funkcije:
- **Hijerarhija kategorija razdvojena dvotačkom** (npr. `Food:Groceries`) -- nadređene/podređene kategorije prave se automatski
- **Izvoz cele datoteke** -- svi računi, definicije kategorija (`!Type:Cat`) i definicije oznaka (`!Type:Tag`) u jednoj datoteci
- **Izvoz jednog računa** -- jedna datoteka po računu, uz podršku za grupni uvoz
- **Dopuna datuma** -- Quicken datumi dopunjeni razmacima (npr. `2/ 4/19`) obrađuju se automatski
- **Oznake** -- izdvajaju se iz separatora `/` u poljima kategorije
- **Poreska podešavanja na kategorijama** -- u izvozu cele datoteke, linija `T` (poreski relevantno) kategorije označava **Uključi u poreske izveštaje**, a njena linija `R`, broj TXF poreskog obrasca, postavlja poreski obrazac i liniju obrasca kategorije (na primer `R461` je linija W-2 za saveznim porezom na dohodak zadržanim na izvoru). Troškovnik razrešava `R` prema američkim TXF brojevima (256-685) koje pišu i Quicken i Microsoft Money i prema kanadskim brojevima poreskih linija programa Microsoft Money (701-795); ova dva opsega se ne preklapaju, pa broju ne treba lokalizacija. Broj koji ne poznaje, ili vrednost koja nije broj, nikada se ne pogađa: kategorija ide na neutralnu liniju ("Linija *n*") obrasca pod nazivom "Microsoft Money tax lines", a rezime uvoza kaže na koliko kategorija se to desilo. Kasnije preimenuj liniju pod [Porezi](taxes.md). Tretman se postavlja prema vrsti kategorije (oporezivi prihod za Prihod, odbitak za Rashod, plaćeni porez za linije zadržanog poreza obrazaca W-2, 1099-G i 1099-R). Kategorija koja već ima ova podešavanja zadržava ih: uvoz popunjava samo ono što je prazno i postavlja obrazac i njegovu liniju zajedno
- **Status proknjiženo** -- Quicken oznake `*`/`c` (proknjiženo) i `X`/`R` (usaglašeno)




<a id="amounts-troskovnik-cannot-read"></a>

#### Iznosi koje Troškovnik ne može da pročita

Troškovnik nikada ne uvozi iznos koji ne može da pročita kao 0.00 i nikada ne pogađa. Ovo važi za iznos `T` i `U` QIF zapisa, za njegove iznose podela, cenu, proviziju i količinu, i za `TRNAMT` OFX transakcije. U CSV datoteci isto važi za kolonu sa iznosom i, u investicionom uvozu, za količinu, cenu i proviziju koje radnja zahteva: tekst kao što je "N/A", "1,2.3" ili "1.2.3" se prijavljuje, a prazna provizija i dalje znači 0. Necitljiva cena se ne prijavljuje kada iznos reda daje cenu. Korak pregleda imenuje kolonu svake takve ćelije (iznos, količina, cena ili provizija). Prazna ćelija čita se kao nepoznata, nikada kao necitljiva, a necitljiva količina ili cena na redu dividende, kamate ili kapitalnog dobitka takođe se čita kao nepoznata, pa se taj red i dalje uvozi. Zapis sa takvim iznosom ne uvozi se. Korak pregleda ga navodi, a rezultat uvoza ga broji među preskočene redove. QIF zapis se imenuje po liniji na kojoj počinje. OFX transakcija se imenuje po svom mestu u datoteci.

QIF ili OFX iznos ima manje dozvoljenih oblika od CSV iznosa. Može imati predznak ispred broja, simbol valute (`$`, `₹`, `₽`) ili kratku reč valute do četiri slova (`zł`, `kr`, `Kč`, `CAD`) ispred ili iza broja, i separatore hiljada ili decimala (`1,234.56`, `1.234,56`, `-1 000,00 zł`). Ne sme imati znak minus iza broja, zagrade ni oznaku DR/CR (`12.34-`, `(12.34)`, `12.34 DR`). Troškovnik prijavljuje takav iznos, kao što prijavljuje `abc`, `12abc34` ili `1,2,3.4.5`.

Prazno `T` na investicionom zapisu, kao što je podela akcija, čita se kao 0.00. Na zapisu banke, gotovine ili kreditne kartice, prazno `T` se prijavljuje. Ako zapis ima i `T` i `U`, Troškovnik ga prijavljuje samo kada nijedno od njih ne može da se pročita.

Za potpuno uputstvo korak po korak, uključujući izvoz iz programa Quicken, redosled uvoza i rešavanje problema, pogledaj **[Uvoz iz programa Quicken](importing-from-quicken.md)**.

---

## Poređenje CSV i OFX/QFX

| Osobina | CSV | OFX/QFX |
|---------|-----|---------|
| **Jednostavnost podešavanja** | Zahteva mapiranje kolona | Mapiranje nije potrebno |
| **Fleksibilnost** | Radi sa bilo kojim CSV rasporedom | Fiksan format |
| **Format datuma** | Mora da se navede | Automatski |
| **Predznak iznosa** | Podesiv (normalan, obrnut ili kolona sa vrstom) | Automatski |
| **Kategorije** | Mogu da se mapiraju iz kolone u datoteci | Nisu u datoteci -- koristi podrazumevane vrednosti primaoca ili pravila |
| **Prepoznavanje prenosa** | Zasnovano na pravilima (korisnik podešava) | Automatski za vrstu XFER |
| **Investicione transakcije** | Da, sa kolonom radnje | Ne |
| **Sačuvana podešavanja** | Da (sačuvana mapiranja kolona) | Nije potrebno |
| **Status proknjiženo** | Neobavezna kolona sa statusom | Uvek proknjiženo |
| **Preklapajuća preuzimanja** | Uvoze se ponovo | Već uvezeni redovi se preskaču |
| **Najbolje za** | Banke sa nestandardnim izvozima, brokerske kuće, prilagođene podatke | Standardna preuzimanja iz banke |

---

## Prepoznavanje prenosa

### CSV pravila za prenose

Pošto CSV datoteke nemaju standardan način da označe prenose, Troškovnik ti omogućava da definišeš pravila koja prepoznaju transakcije prenosa na osnovu obrazaca u poljima primaoca ili kategorije. Klikni na **Dodaj pravilo** pod **Pravila za prepoznavanje prenosa** na koraku mapiranja kolona da dodaš jedno.

![CSV pravila za prepoznavanje prenosa](images/import-csv-transfer-rules.png)

Svako pravilo glasi "*Polje* sadrži *Obrazac* kao prenos sa/na *Račun*":

| Deo | Opis |
|------|-------------|
| **Polje** | Koja kolona se poklapa: Primalac ili Kategorija |
| **Obrazac** | Tekst koji se traži (bez razlike između velikih i malih slova, poklapanje "sadrži") |
| **Račun** | Troškovnik račun na koji prenos ide ili sa kojeg dolazi |

Klikni na **Ukloni** da obrišeš pravilo.



<a id="example-rules"></a>

#### Primeri pravila

| Polje | Obrazac | Odredišni račun | Poklapa se sa |
|-------|---------|----------------|---------|
| Primalac | Transfer to Savings | Štednja | "Transfer to Savings - Jan" |
| Primalac | INTERAC e-Transfer | Tekući račun | "INTERAC e-Transfer JOHN DOE" |
| Kategorija | Transfer | Štednja | Svaka transakcija čija kategorija sadrži "Transfer" |

Kada se pravilo poklopi, transakcija se:
1. Označava kao prenos
2. Povezuje sa odredišnim računom
3. Kategorija se briše (prenosi nemaju kategorije)

Pravila se procenjuju po redu. Pobeđuje prvo pravilo koje se poklopi.

> **Savet:** Pravila za prenose čuvaju se zajedno sa tvojim sačuvanim mapiranjem kolona, pa ih je dovoljno podesiti jednom po formatu banke.

### OFX prepoznavanje prenosa

OFX datoteke sadrže polje sa vrstom transakcije. Transakcije vrste `XFER` automatski se tretiraju kao prenosi. Naziv primaoca (polje NAME) koristi se kao naziv računa za prenos, koji mapiraš u čarobnjaku za uvoz.

---

## Sačuvana mapiranja kolona

Ako redovno uvoziš CSV datoteke iz iste banke, možeš da sačuvaš konfiguraciju mapiranja kolona kao imenovano podešavanje da ne bi mapirao iznova svaki put.

![Sačuvana mapiranja](images/import-csv-saved-mappings.png)



<a id="saving-a-mapping"></a>

#### Čuvanje mapiranja

1. Podesi mapiranje kolona, format datuma, graničnik i pravila za prenose
2. Klikni na **Sačuvaj trenutno** u odeljku Sačuvana mapiranja
3. Unesi opisan naziv (npr. "Tekući račun CSV", "Izvod Visa kartice")
4. Klikni na **Sačuvaj** (ili pritisni Enter)

Ako mapiranje sa istim nazivom već postoji, ono se prepisuje (pojavljuje se upozorenje "Prepisaće postojeće").



<a id="loading-a-mapping"></a>

#### Učitavanje mapiranja

1. Izaberi sačuvano mapiranje sa padajućeg spiska **Učitaj sačuvano mapiranje...**
2. Sva podešavanja se vraćaju: dodela kolona, graničnik, format datuma, prekidač zaglavlja i pravila za prenose



<a id="deleting-a-mapping"></a>

#### Brisanje mapiranja

Klikni na dugme **x** pored naziva bilo kog sačuvanog mapiranja da ga obrišeš.

> **Sačuvana mapiranja uključuju pravila za prenose.** Kada sačuvaš podešavanje mapiranja kolona, pravila za prepoznavanje prenosa čuvaju se uz njega.

---

## Uparivanje primalaca tokom uvoza

Tokom uvoza, Troškovnik automatski razrešava nazive primalaca sledećim postupkom:

1. **Tačno poklapanje** -- Ako primalac sa istim nazivom već postoji, transakcija mu se dodeljuje
2. **Poklapanje alijasa** -- Ako se obrazac alijasa primaoca poklapa sa uvezenim nazivom (pogledaj [Alijasi primalaca](categories-and-payees.md#payee-aliases)), transakcija se dodeljuje kanonskom primaocu
3. **Pravljenje novog** -- Ako nema poklapanja, pravi se novi primalac

Kada se primalac upari (po nazivu ili alijasu), njegova **podrazumevana kategorija** primenjuje se na transakciju -- osim ako transakcija već ima kategoriju iz datoteke za uvoz.

> **Sređivanje naziva primalaca:** U CSV uvozu, nazivi primalaca napisani velikim slovima pretvaraju se u oblik sa velikim početnim slovom (npr. "STARBUCKS" postaje "Starbucks"). OFX i QIF primaoci se zadržavaju onako kako ih datoteka piše.

Ovaj postupak uparivanja je identičan za CSV, OFX/QFX i QIF uvoze. Da bi iz njega izvukao najviše, podesi alijase primalaca pre prvog uvoza (pogledaj [Alijasi primalaca](categories-and-payees.md#payee-aliases)).

### Pravila

Nakon što se transakcija uveze, na nju se primenjuju tvoja pravila podešena da se izvršavaju pri uvozu (**Alati > Pravila**): ona mogu da postave njenu kategoriju, primaoca ili opis, dodaju ili uklone oznake, ili je pošalju u red za AI pregled. Pravilo nikada ne menja iznos. Pravilo vidi tekst primaoca onakav kakav je bio u datoteci, pre uparivanja alijasa. Prenosi koje je napravio uvoz ne prolaze kroz pravila. Pogledaj [Pravila](rules.md) za pisanje i testiranje.

---

## Saveti i najbolje prakse

### Pre prvog uvoza

1. **Prvo napravi svoje račune** u Troškovniku, da budu dostupni kao odredišta uvoza (ili ih napravi na licu mesta tokom uvoza)
2. **Podesi alijase primalaca** za uobičajene primaoce koji se u datotekama banke pojavljuju pod različitim nazivima (npr. "STARBUCKS #1234" naspram "STARBUCKS #5678")
3. **Postavi podrazumevane kategorije** na primaocima, ili napiši pravila, da automatizuješ kategorizaciju tokom uvoza

### Za redovne CSV uvoze

1. **Sačuvaj mapiranje kolona** prvi put kada uvoziš iz banke -- štedi vreme pri budućim uvozima
2. **Podesi pravila za prenose** ako tvoja banka u CSV uključuje prenose između računa
3. **Koristi predznak "Obrnuto (pozitivno = isplata)"** za izvode kreditnih kartica gde su troškovi pozitivni brojevi
4. **Daj prednost OFX/QFX ako ga tvoja banka nudi** -- preklapajuća preuzimanja se tada uklanjaju umesto tebe

### Opšti saveti

- Uvezi sve datoteke za isti period odjednom radi boljeg uparivanja prenosa
- Nakon uvoza, pregledaj transakcije bez kategorije (**Izveštaji > Transakcije bez kategorije**)
- Koristi dugme **Preračunaj** na izveštaju Neto vrednost posle velikih uvoza da ažuriraš snimke stanja

---

## Rešavanje problema

### Datumi izgledaju pogrešno

**Uzrok:** Format datuma je pogrešno prepoznat automatski.

**Rešenje:** Za CSV, promeni **Format datuma** na traci sa opcijama, ili unesi prilagođeni obrazac. Troškovnik podrazumeva MM/DD/YYYY kada je svaki datum u datoteci dvosmislen (oba dela su 12 ili manje). Kada datoteka meša redosled, bira se format koji čita najviše redova, a korak pregleda navodi ostale kao necitljive, što je znak da bi se neki redovi uvezli sa zamenjenim datumima. OFX datumi su nedvosmisleni. QIF zapis ili OFX transakcija čiji datum nije stvaran dan (kao 02/30/2026) ili je prazan ne uvozi se; korak pregleda i preskočeni redovi navode ga po liniji (QIF) ili položaju (OFX), pa ispravi datum u datoteci i uvezi je ponovo. Za QIF izvoz cele datoteke, promeni **Format datuma** na koraku pregleda; format datuma QIF datoteke jednog računa prepoznaje se iz same datoteke.

### Iznosi imaju pogrešan predznak

**Uzrok:** Tvoja banka izvozi isplate kao pozitivne brojeve (uobičajeno za izvode kreditnih kartica).

**Rešenje:** Na koraku mapiranja CSV kolona, promeni opciju Predznak na "Obrnuto (pozitivno = isplata)".

### Kolone nisu ispravno obrađene

**Uzrok:** Graničnik je pogrešno prepoznat automatski (npr. datoteka sa tačkom-zarezom prepoznata kao da koristi zarez).

**Rešenje:** Promeni graničnik na traci sa opcijama i datoteka će se ponovo obraditi.

### Duple transakcije posle uvoza

**Uzrok:** Dvaput uvezena ista datoteka, ili preklapajući opsezi datuma između uvoza.

**Rešenje:** OFX/QFX uvozi preskaču redove koje su već uvezli, a svaki CSV, QIF i OFX uvoz navodi redove koji liče na transakcije već prisutne na računu pre nego što išta upiše (pogledaj [Mogući duplikati](#possible-duplicates)). Duplikat koji se razlikuje za više od 3 dana ili za bilo koji iznos ne otkriva se: koristi izveštaj **Pronalazač duplih transakcija** da ih pronađeš i ukloniš.

### Prenos nije napravljen

**Uzrok (CSV):** Nijedno pravilo za prenos se nije poklopilo sa transakcijom, ili se obrazac pravila nije poklopio.

**Rešenje:** Proveri svoja pravila za prenose. Poklapanje "sadrži" ne razlikuje velika i mala slova -- obrazac mora da se pojavi negde u tekstu primaoca ili kategorije.

**Uzrok (OFX):** Vrsta transakcije nije bila XFER.

**Rešenje:** Ručno izmeni transakciju i pretvori je u prenos.

### OFX datoteka nije prepoznata

**Uzrok:** Datoteka možda koristi nepodržanu vrstu OFX izvoda (npr. investicione izvode).

**Rešenje:** Pokušaj umesto toga da izvezeš CSV iz svoje banke, ili koristi QIF format za investicione račune.

### "Sve datoteke moraju biti istog tipa"

**Uzrok:** Grupni uvoz je mešao QIF, OFX i CSV datoteke.

**Rešenje:** Uvezi svaki tip zasebno.

### Uvoz ističe po vremenu

**Uzrok:** Veoma velike datoteke (blizu ograničenja od 10 MB) ili datoteke sa hiljadama transakcija.

**Rešenje:** Uvoz ima vremensko ograničenje od 5 minuta. Ako je datoteka prevelika, pokušaj da je podeliš na manje opsege datuma.
