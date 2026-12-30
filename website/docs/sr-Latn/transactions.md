# Transakcije

Transakcije su srž tvojih finansijskih podataka u Troškovniku. Ova stranica opisuje kreiranje, pretragu, filtriranje i upravljanje transakcijama.

---

## Pregled

Stranica Transakcije (registar) prikazuje tvoje transakcije sa svih računa, ili sa računa na koje filtriraš. Od vrha ka dnu ima polje za pretragu sa filterima koje si primenio, grafikon koji sažima ono što je u prikazu i samu listu, koju možeš da čitaš i kao mesečni kalendar.

![Stranica Transakcije](images/transactions-page.png)

---

## Kreiranje transakcije

1. Idi na **Transakcije**
2. Klikni na **+ Nova transakcija**
3. Popuni obrazac **Nova transakcija**:

![Obrazac Nova transakcija](images/transaction-form.png)

Tri dugmeta na vrhu obrasca biraju šta unosiš: **Transakcija**, **Podela** na nekoliko kategorija (pogledaj [Podeljene transakcije](#split-transactions)) ili **Prenos** između računa (pogledaj [Prenosi između računa](#transfers-between-accounts)).

4. Klikni na **Kreiraj: Transakcija**. Strelica pored nudi **Kreiraj: Transakcija i novu**, što čuva i počinje sledeću, zadržavajući račun i datum.

### Unos transakcija u stilu MS Money

U [stilu korisničkog okruženja MS Money](settings-and-security.md#theme-and-colour-theme), na računaru, transakcije se unose onako kako ih je unosio Microsoft Money. Dugme **Obrazac transakcije** pored **Samo gornji red** i **Svi detalji** bira način, a tvoj pregledač pamti izbor.

**U redu** (Obrazac transakcije isključen, podrazumevano). Klik na transakciju, ili na njeno dugme Izmeni, pretvara njen red u liniju za unos u registru: **Broj**, **Datum**, **Primalac**, **Uplata** i **Depozit** pod sopstvenim kolonama (i **Račun**, u registru sa više računa), zatim **Kategorija**, **Oznake** i **Beleška**, zatim **Unesi**, **Podela**, **Otkaži** i **Više**. **+ Nova transakcija** otvara praznu liniju na mestu gde se razvrstava transakcija sa današnjim datumom: na vrhu registra sortiranog od najnovije, na dnu registra sortiranog od najstarije.

- Upiši iznos pod **Uplata** za novac koji izlazi, ili pod **Depozit** za novac koji ulazi.
- Lista **Kategorija** se završava tvojim računima, kao **Prenos : *račun***. Izbor jednog od njih pretvara liniju u prenos: sa računa linije za isplatu, na njega za uplatu. Navedeni su samo računi u istoj valuti; prenos između valuta zahteva pun obrazac.
- **Enter** u bilo kom polju čuva, kao i dugme **Unesi**; **Escape** zatvara liniju, a **Otkaži** je odbacuje. **Escape** dok je otvoren kalendar datuma ili lista zatvara samo to. Zatvaranje linije, otvaranje druge transakcije, uključivanje opcije **Obrazac transakcije** ili prelazak na drugu stranicu registra dok linija ima nesačuvane izmene pita da li da ih sačuvaš ili odbaciš.
- **Više** otvara pun obrazac za unos. Novi unos nosi sve što si upisao, uključujući redove podele i oznake.
- **Podela** nije ponuđena na zajedničkom računu, kao ni u punom obrascu.

Transakcija koju linija ne može da sadrži otvara se umesto toga u punom obrascu: prenos između računa u različitim valutama, jedan deo podeljenog prenosa ili prenosa sa tuđim računom, transakcija nastala investicionom transakcijom, podeljeni trošak, transakcija na zajedničkom računu i ona uneta u drugoj valuti.

![Transakcija otvorena kao MS Money linija za unos u registru](images/ui-style-money-entry-inline.png)

**Obrazac transakcije** (uključen). Transakcije se unose u obrascu Microsoft Money: kartice **Isplata**, **Uplata** i **Prenos**, zatim **Iznos**, **Datum**, **Isplati** (**Od** za uplatu), **Kategorija** sa dugmetom **Podela** pored, **Beleška**, **Račun**, **Referentni broj**, **Oznake**, **Status**, prilozi i garancije, i **Unesi**. Na širokom prozoru obrazac stoji pored registra i ostaje u vidu dok se krećeš, a klik na transakciju otvara je tu, pri čemu je ta transakcija označena u registru, a obrazac nosi naslov **Izmena transakcije** dok je prikazuje; **Nova transakcija** u oknu Uobičajeni zadaci, ili dugme **+**, počinje drugu. Novi unos koji nisi popunio zamenjuje se bez pitanja; onaj koji si počeo, ili transakcija čiji si iznos promenio, pita da li da je sačuvaš ili odbaciš. Na užem prozoru obrazac se otvara u dijalogu.

![Obrazac transakcije Microsoft Money pored registra](images/ui-style-money-entry-form.png)

U oba režima, **Podela** otvara redove podele u sopstvenom prozoru: **U redu** ih zadržava, **Otkaži** vraća ono što je ranije bilo. Podeljena transakcija prikazuje **Podela (*n* redova)** tamo gde bi bila njena kategorija; klikni na to da ponovo otvoriš redove. Dok traje vođena tura, oba režima koriste standardni obrazac, kroz koji tura vodi.

### Polja transakcije

| Polje | Obavezno | Opis |
|-------|----------|-------------|
| **Račun** | Da | Kom računu ova transakcija pripada. Svaki račun je označen logotipom svoje ustanove (ili ikonom svog tipa računa), omiljeni su navedeni prvi, a kod duge liste možeš da kucaš da je pretražiš |
| **Datum** | Da | Datum transakcije |
| **Primalac** | Ne | Sa kim je transakcija obavljena |
| **Kategorija** | Ne | Kategorija rashoda ili prihoda |
| **Iznos** | Da | Iznos transakcije (negativan za rashode, pozitivan za prihode). Dugme **+/-** menja znak, dugme kalkulatora izračunava iznos umesto tebe, a dugme valute pored omogućava da uneseš iznos [u drugoj valuti](#foreign-currency-transactions) |
| **Referentni broj** | Ne | Broj čeka, broj potvrde ili druga referenca. Ovde čuvaj broj porudžbine iz prodavnice: [Potvrde iz e-pošte](email-receipts.md) ga koriste da povežu e-poruke o isporuci sa kupovinom radi [praćenja isporuke](deliveries.md). **?** pored polja to kaže |
| **Opis** | Ne | Dodatne beleške; veze u njemu postaju klikabilne. Počinje u jednom redu; raste da prikaže svaki red duže beleške |
| **Oznake** | Ne | Jedna ili više [oznaka](tags.md) za fleksibilno obeležavanje; oznake koje si najskorije koristio navedene su prve. Ako koristiš oznake ključ:vrednost, [svaki ključ ima sopstveno polje](tags.md#a-field-for-each-key) iznad. **Status** je pored |
| **Status** | Ne | Neusaglašeno, Potvrđeno, Usaglašeno ili Poništeno |
| **Prilozi** | Ne | Računi, fakture i druge datoteke (pogledaj [Prilozi](#attachments)) |

Na telefonu obrazac drži **Status**, **Prilozi** i **Garancije** pod redom **Više**. Dodirni bilo gde na redu da ih prikažeš, i ponovo da ih sakriješ. Kada otvoriš sačuvanu transakciju, pod **Više** su samo delovi koje ne koristi: status Neusaglašeno, bez priloga, bez garancija ili bez povezanog [podeljenog troška](shared-expenses.md#linking-your-own-transactions). Sve što koristi ostaje u vidu iznad reda.

![Obrazac Nova transakcija na telefonu, sa zatvorenim redom Više iznad dugmadi](images/transaction-form-phone.png)

Liste Primalac i Kategorija prikazuju logotip svakog primaoca i ikonu svake kategorije, a onaj koji izabereš zadržava svoju oznaku u polju. Svaka lista računa u Troškovniku, kao i filteri po računu, primaocu i kategoriji, označeni su na isti način.

Izbor primaoca popunjava njegovu podrazumevanu kategoriju, ako je još nisi izabrao. Primalac bez podrazumevane kategorije umesto toga popunjava kategoriju svoje najnovije transakcije (prenosi, podele i poništene transakcije se preskaču); ovo važi samo za nove transakcije, a kategoriju možeš da promeniš pre čuvanja. Kada je Iznos rashod ili prihod, njegov znak sledi kategoriju koju izabereš, osim ako ta kategorija ima isključen automatski znak.

### Prečice na tastaturi za polje datuma

Polje datuma podržava prečice na tastaturi za brz unos datuma:

| Taster | Radnja |
|-----|--------|
| **T** | Skoči na danas |
| **Y** | Skoči na prvi dan godine |
| **R** | Skoči na poslednji dan godine |
| **M** | Skoči na prvi dan meseca |
| **H** | Skoči na poslednji dan meseca |
| **+** ili **=** | Sledeći dan |
| **-** | Prethodni dan |
| **Page Up** | Sledeći mesec |
| **Page Down** | Prethodni mesec |

> [!TIP]
> Na računaru zadrži pokazivač iznad ikone informacije pored oznake datuma da vidiš ove prečice.

Iskačući kalendar ima i **birač godine**, pa možeš da skočiš na udaljenu godinu u jednom koraku umesto da listaš mesec po mesec.

### Brzo pravljenje primaoca

Ako primalac ne postoji, upiši njegovo ime i izaberi da ga napraviš, direktno iz obrasca transakcije bez napuštanja stranice. Kategorija se može napraviti na isti način, uključujući potkategoriju napisanu kao `Parent: Child`.

### Brzo popunjavanje iz nedavnih transakcija

Obrazac transakcije uključuje **dugme istorije** (ikona sata) pored polja Primalac. Klik na njega otvara iskačući prozor sa listom nedavnih transakcija, a izbor jedne brzo popunjava obrazac primaocem, kategorijom, iznosom, opisom i oznakama te transakcije. Zatim možeš da prilagodiš bilo koje polje pre čuvanja.

![Iskačući prozor brzog popunjavanja sa listom nedavnih transakcija](images/transaction-quick-fill.png)

Dugme istorije pojavljuje se samo u obrascu **nove transakcije** -- skriveno je pri izmeni postojeće transakcije. Dostupno je i u [režimu podele](#split-transactions): izbor nedavnog unosa podele kopira njegovog primaoca i ponovo gradi redove podele iz izvorne transakcije.


<a id="two-modes"></a>

#### Dva režima

Iskačući prozor se ponaša različito u zavisnosti od toga da li je primalac izabran:

| Kontekst | Šta iskačući prozor prikazuje |
|---------|------------------------|
| **Primalac nije izabran** | **Nedavne transakcije**: lista bez duplikata sa jednim redom po jedinstvenoj kombinaciji primalac/kategorija. Korisno kada još nisi odlučio šta unosiš. |
| **Primalac izabran (ili upisan)** | **Nedavno za** tog primaoca: njegove najnovije transakcije, po redosledu datuma, bez uklanjanja duplikata. Korisno za tačno ponavljanje poznate kupovine. |

Za rezultate ograničene na primaoca, nazivi primalaca upisani slobodnim tekstom podudaraju se tačno. Ako nisi izabrao postojećeg primaoca iz padajuće liste, ali si upisao naziv koji odgovara ranijem unosu slobodnim tekstom, iskačući prozor se ograničava na taj naziv.


<a id="what-is-included"></a>

#### Šta je uključeno

- **Podele su uključene.** Nadređena podela pojavljuje se kao jedan red označen "Split: Category A, Category B" (skraćeno sa brojem ako ima više od dve kategorije). Izbor tog reda ponovo gradi punu raspodelu podele u obrascu.
- **Prenosi su isključeni.** Prenosima između računa upravlja se kroz sopstveni režim obrasca i ne pojavljuju se na listi brzog popunjavanja.


<a id="configuring-the-limit"></a>

#### Podešavanje ograničenja

Broj unosa prikazanih u iskačućem prozoru može se podesiti od **3** do **20** (podrazumevano **5**). Podesi ga pod **Podešavanja -> Podešavanja -> Transakcije -> Nedavne transakcije u brzom popunjavanju**. Pogledaj [Podešavanja i bezbednost](settings-and-security.md#preferences) za detalje.

> [!TIP]
> Kada praviš transakciju za primaoca koga često posećuješ, prvo upiši ili izaberi primaoca, pa otvori istoriju -- videćeš samo ranije unose tog primaoca po redosledu datuma, što je brže nego listanje globalne liste.

### Transakcije u stranoj valuti

Kada ti je naplaćeno u valuti koja nije valuta računa, klikni na dugme valute pored polja Iznos i izaberi **Valuta unosa**. Upiši iznos tačno kako se pojavljuje na tvom izvodu: Troškovnik preuzima devizni kurs za datum transakcije i prikazuje preračunati ukupan iznos u valuti računa, sa kursom koji je upotrebio. Ako je za račun podešena naknada za konverziju strane valute, naknada je uključena i imenovana. Gde kurs nije pronađen, sam unesi preračunati iznos. Možeš i da promeniš preračunati ukupan iznos da odgovara onome što ti je banka naplatila; mora imati isti znak kao originalni iznos, pa je kupovina negativna u obe valute.

Registar može da prikaže takvu transakciju u valuti računa ili u originalnoj.

### Prilozi

Svaka transakcija može da nosi datoteke -- račune, fakture, izvode. U odeljku **Prilozi** obrasca:

- **Dodaj prilog** bira datoteku: sliku ili PDF, do 10 MB, i do 10 datoteka po transakciji
- **Skeniraj dokument** pravi fotografiju kamerom telefona (ili bira jednu na računaru), pronalazi stranicu na njoj i omogućava ti da je ispraviš, prevučeš njene uglove i izabereš završnu obradu u boji, nijansama sive ili crno-belu pre prilaganja. Originalna fotografija se čuva pored čiste kopije
- Na novoj transakciji datoteke se otpremaju kada je sačuvaš

Klikni na prilog da ga pregledaš unutar Troškovnika, u prozoru visokom koliko tvoj ekran. **Prilagodi ekranu** prikazuje celu stranicu ili sliku, **Prilagodi širini** popunjava širinu prozora i klizi nadole, što odgovara dugačkom kasa računu, a **Stvarna veličina** prikazuje PDF u njegovoj štampanoj veličini, a sliku u njenoj sopstvenoj veličini u pikselima.

Za sitna slova koristi **+** i **-** ili izaberi nivo od 50% do 400%. Možeš i da držiš Ctrl (Cmd na Mac-u) i okrećeš točkić miša da zumiraš tamo gde je pokazivač. Posle klika na stranicu, tasteri **+** i **-** zumiraju, a **0** vraća na **Prilagodi ekranu**. **Preuzmi** je pri dnu.

![Hotelski račun plaćen u evrima, sa priloženom fakturom](images/transaction-attachments.png)

Registar ima kolonu **Prilozi** sa brojem. Kada je prozor preuzak za tu kolonu, umesto nje se pored primaoca pojavljuje spajalica u boji tvoje teme, sa brojem kada ima više od jedne datoteke. Klikni na spajalicu na bilo kom od ta dva mesta da pogledaš datoteke bez otvaranja transakcije: jedna datoteka se otvara odmah, a više njih je navedeno da izabereš. Na računu koji neko drugi deli sa tobom, ili dok postupaš u ime druge osobe, spajalica samo označava red. Filter **Prilozi** (**Bilo koji**, **Da**, **Ne**) pronalazi transakcije kojima još nedostaje račun. Pored priloga, **Dodaj garanciju** beleži [garanciju](warranties.md) za kupovinu.

---

## Brzi unos

Brzi unos je jednoredni način da evidentiraš transakciju. Upišeš rečenicu kao što je `84.37 loblaws groceries`, Troškovnik je pročita u polja transakcije, a ti je sačuvaš kako je prikazana ili prvo promeniš bilo koji njen deo. Ništa ne napušta tvoj Troškovnik server dok se red čita.

Kratka vođena tura, pokrenuta iz **Podešavanja > Vođene ture**, daje ti da isprobaš Brzi unos na sopstvenom redu i pokazuje gde da izabereš šta otvara dugme **+** na telefonu.

### Otvaranje Brzog unosa

- Na širokom ekranu klikni na **Brzi unos** pored **+ Nova transakcija** na stranici Transakcije.
- Na telefonu dodirni dugme **+** dok je prikazana stranica Transakcije. Pogledaj [Mobilna navigacija](settings-and-security.md#mobile-navigation) da bi **+** umesto toga otvaralo obrazac Nova transakcija.
- Sa bilo koje stranice otvori paletu komandi i upiši red koji sadrži iznos. Pojavljuje se red **Brzo dodavanje**, na primer "Brzo dodavanje: $84.37 Loblaws". Izaberi ga i Troškovnik odlazi na stranicu Transakcije sa otvorenim Brzim unosom na tvom redu.

Brzi unos pogađa račun po primaocu: ako je većina tvojih nedavnih transakcija sa tim primaocem bila na jednom računu (recimo, `43.55 lcbo` kada LCBO obično plaćaš svojom Visa karticom), Brzi unos predlaže taj račun čak i kada gledaš stranicu Transakcije filtriranu na drugi. Filtrirani račun je tada naveden prvi kada klikneš na čip, a za njim ostali nedavni računi primaoca. Primalac koga još nisi koristio, ili red bez primaoca, počinje sa filtriranim računom, ili sa računom u koji si poslednji put uneo transakciju kada stranica nije filtrirana na jedan.

### Šta da upišeš

Upiši iznos i onoliko ostalog koliko želiš, bilo kojim redosledom koji se prirodno čita:

| Upisuješ | Brzi unos očitava |
|----------|-----------------|
| `84.37 loblaws groceries` | Isplata od 84.37 primaocu Loblaws, u kategoriji Groceries |
| `500 chequing to savings` | Prenos od 500 sa računa Chequing na račun Savings |
| `refund 20 amazon` | Uplata od 20 od primaoca Amazon |
| `12.50 bakery yesterday` | Isplata od 12.50 sa datumom juče |
| `45 shell friday` | Isplata od 45 sa datumom poslednjeg petka |

Datum može biti reč kao što je **juče** ili **danas**, dan u nedelji (najskoriji, računajući i danas) ili dan i mesec kao `3 nov`. Sve što upišeš a nije iznos, datum, račun ili primalac čuva se kao opis.

Brzi unos radi na jeziku koji si izabrao za Troškovnik, a engleske reči se uvek razumeju takođe. Na telefonu možeš da dodirneš mikrofon na tastaturi i izdiktiraš red; Brzi unos čita sve što tastatura ukuca.

### Čitanje čipova

Pod **Očitano kao**, svaki deo unosa je prikazan kao čip: vrsta (**Isplata**, **Uplata** ili **Prenos**), iznos, datum, račun (i odredišni račun za prenos), primalac, kategorija i opis kada ga ima. Izgled čipa govori koliko je Troškovnik siguran:

| Čip | Izgled | Značenje |
|------|------|---------|
| **Upisano** | Pun | Ti si ga upisao, ili si ga sam postavio. |
| **Pogođeno** | Sa obrisom, sa ćilibarskom tačkom | Troškovnik ga je izveo iz tvoje istorije, kao što su kategorija ili račun iz nedavnih transakcija primaoca. |
| **Pretpostavljeno** | Isprekidana siva ivica | Nisi ga upisao, pa je Troškovnik upotrebio podrazumevanu vrednost, kao što je današnji datum ili račun koji si poslednji koristio. |
| **Treba tebe** | Ćilibarska ivica sa značkom: **Nedostaje**, **2 poklapanja** (ili koliko god) ili **Novo** | Troškovnik ne može da izabere umesto tebe. Izaberi jedno pre čuvanja. |

Klikni na bilo koji čip da ga promeniš. Kontrola koja se otvara je ona koju obrazac Nova transakcija koristi za to polje, a ostala poklapanja su navedena prva. Čip koji promeniš postaje **Upisano** i **promena ostaje**: Troškovnik je zadržava dok nastavljaš da kucaš i ne pogađa je ponovo.

Red ispod čipova prikazuje stanje računa sada i kakvo će biti posle čuvanja. Kada je unos datiran u budućnost, kaže da se stanje menja tog datuma.

### Tastatura

| Taster | Radnja |
|-----|--------|
| **Enter** | Čuva, kada je unos potpun |
| **Shift+Enter** | Čuva i briše red za sledeći unos (isto kao **Sačuvaj i novi**) |
| **Tab** | Kretanje kroz čipove |
| **Esc** | Zatvara Brzi unos |

### Šta Brzi unos ne može da sačuva

Brzi unos obrađuje isplate, uplate i prenose. Kaže ti zašto ne može da sačuva unos, a **Pun obrazac** otvara obrazac Nova transakcija sa već popunjenim svim što je očitao, pa završavaš umesto da počinješ ispočetka. To obuhvata:

- podelu na nekoliko kategorija,
- iznos u valuti koja nije valuta računa,
- prenos između računa koji drže različite valute,
- prenos na račun drugog vlasnika,
- naziv računa koji odgovara više od jednom računu (račun se ostavlja tebi da ga izabereš),
- unos bez iznosa, ili sa iznosom nula.

Ako je unos samo delimično očitan, **Pun obrazac** prenosi i tvoj upisani red kao opis, pa se tvoje reči ne gube.

### Primaoci i učenje iz tvoje istorije

Ako upišeš primaoca koga Troškovnik nije video, njegov čip je označen sa **Novo**, a primalac se pravi kada sačuvaš, isto kao u [Brzom pravljenju primaoca](#quick-payee-creation). Brzi unos uči iz onoga što si već uneo: kategorija i račun potiču iz nedavnih transakcija tog primaoca, pa je `84.37 loblaws` dovoljno kada si već platio Loblaws. Radi i [skraćenica](categories-and-payees.md#payee-abbreviations) primaoca: sa `hd` postavljenim na Home Depot, dovoljno je `84.37 hd`.

Radi i u obrnutom smeru. Ako upišeš kategoriju a ne primaoca, kao `44.55 groceries`, Brzi unos predlaže primaoca koga si najskorije koristio za tu kategoriju, označenog kao pogodak. Ako to nije taj, klikni na čip primaoca: primaoci koje si nedavno koristio za Groceries navedeni su prvi.

## Lista transakcija

![Lista transakcija](images/transactions-list.png)

Lista transakcija prikazuje tvoje transakcije u tabeli sa sledećim kolonama:

| Kolona | Opis |
|--------|-------------|
| **Datum** | Datum transakcije. Dugme **Sakrij godinu** u njenom zaglavlju izostavlja godinu da bi stalo više imena primaoca |
| **Račun** | Naziv računa (ne prikazuje se kada gledaš jedan račun) |
| **Primalac** | Sa kim je transakcija obavljena, sa logotipom primaoca |
| **Kategorija** | Dodeljena kategorija, drugi račun prenosa (`→ Savings` za novac koji ide na njega, `Savings →` za novac koji dolazi sa njega; u stilu Pebble na svemu širem od telefona, `Transfer To: Savings` i `Transfer From: Savings`) ili kategorije podele |
| **Opis** | Beleške o transakciji |
| **Br. ref.** | Referentni broj ili broj čeka |
| **Oznake** | [Oznake](tags.md) transakcije |
| **Prilozi** | Koliko je datoteka priloženo; klikni na spajalicu da ih [pregledaš](#attachments). Na užem prozoru spajalica je pored primaoca |
| **Iznos** | Iznos transakcije (crven za rashode, zelen za prihode) |
| **Stanje** | Tekuće stanje, prikazano dok je lista sortirana po datumu i sužena na jedan račun ili filterom |
| **Status** | Status usaglašavanja; klikni da ga promeniš |
| **Radnje** | Ikone za **Izmeni** (olovka), **Kopiraj** (dve stranice) i **Obriši** (korpa); pokaži na jednu za njen naziv |

Klikni na red da ga otvoriš u obrascu za izmenu. Klikni na primaoca, kategoriju, račun, datum ili oznaku u redu da filtriraš listu po njemu. Na telefonu je svaka transakcija kartica, a dugi pritisak otvara njene radnje; na računaru klikni desnim tasterom miša na red za iste radnje.

![Lista transakcija na telefonu, jedna kartica za svaku transakciju](images/transactions-phone-list.png)

Transakcija koju si povezao sa [podeljenim troškom](shared-expenses.md#linking-your-own-transactions) nosi oznaku **Zajednički** pored primaoca (ikona veze na telefonu), koja otvara unos. Odeljak **Zajednički trošak** u obrascu za izmenu povezuje ili raskida vezu, a **Podeli sa osobama** u meniju **Kopiraj** reda (na telefonu, u radnjama dugog pritiska) pravi unos iz nje.

U stilovima Folio i Pebble [korisničkog okruženja](settings-and-security.md#theme-and-colour-theme) lista je grupisana po danima. Na telefonu je iznos pored svakog dana stanje na kraju tog dana dok je prikazano tekuće stanje, a u suprotnom neto iznos dana. Kada su kasnije transakcije jednog dana na drugoj stranici, njegovo zaglavlje umesto toga navodi tu stranicu, jer je tamo prikazano stanje na kraju dana; na širem ekranu Pebble prikazuje neto iznos dana pored dana, a stanje u svakom redu.

Na širokom ekranu Pebble prikazuje izabranu transakciju u bočnom panelu: njen datum, kategoriju, račun, status, status isporuke (pogledaj [Praćenje isporuke](deliveries.md)), stanje, opis i oznake, zatim redove podeljene transakcije sa kategorijom, beleškom, oznakama i iznosom svakog reda, njene priloge (klikni na jedan da ga pregledaš) i njene garancije (klikni na jednu da je otvoriš). Na podeljenoj transakciji, oznake same transakcije imaju natpis **Oznake transakcije**, a oznake svakog reda prikazuju se ispod tog reda, tako da se oznaka koju je transakcija nosila pre podele ne pomeša sa oznakama redova. Na listi, spajalica označava transakciju sa prilozima, a štit onu sa garancijama, svaki sa brojem; sakrivanje kolone **Prilozi** sakriva oba. Klikni na spajalicu da pregledaš datoteke. Gde red ima mesta, oznake transakcije prikazuju se desno od njene kategorije; klikni na jednu da filtriraš listu po toj oznaci. Oznaka koja ne stane izostavlja se iz reda ali je i dalje navedena u bočnom panelu, a sakrivanje kolone **Oznake** sakriva ih.

### Sortiranje

Klikni na zaglavlje kolone da sortiraš po njoj, i ponovo da obrneš redosled. Tekuće stanje se prikazuje samo dok je lista sortirana po datumu. Na telefonu je sortiranje red čipova.

### Izbor kolona

Dugme **Kolone** iznad liste prikazuje ili sakriva kolone; možeš i da klikneš desnim tasterom miša na zaglavlje kolone (ili da ga dugo pritisneš na telefonu) da je sakriješ. Tvoj izbor se pamti u ovom pregledaču. Podrazumevane kolone za svaki pregledač podešavaju se pod **Podešavanja -> Podešavanja -> Podrazumevani prikazi**. Stil korisničkog okruženja MS Money crta fiksne kolone Microsoft Money, pa nema dugme **Kolone** i prikazuje svaku kolonu; kolone koje si sakrio vraćaju se sakrivene kada pređeš na drugi stil.

Na užem prozoru neke kolone se izostavljaju da bi iznos, stanje i status ostali u vidu. **Opis** se prikazuje kad god transakcije na stranici ostavljaju dovoljno mesta za koristan deo teksta i zauzima širinu koja ostalim kolonama ne treba; sakrivanje kolone koju ne koristiš, ili zbijenija gustina, daje mu više mesta.

![Meni Kolone](images/transactions-columns-menu.png)

### Gustina prikaza

Dugme gustine iznad liste (označeno trenutnom gustinom) podešava koliko staje na ekran:

- **Normalna** -- Podrazumevani razmak sa obilnim popunjavanjem
- **Zbijena** -- Smanjeno popunjavanje, na ekran staje više transakcija
- **Gusta** -- Minimalno popunjavanje za najveću gustinu podataka, sa statusima od jednog slova

Pri Normalnoj gustini podeljena transakcija navodi svoje najveće redove pod svojom oznakom **Podela**. Pri Zbijenoj i Gustoj, red ostaje u jednoj liniji, pa zadrži pokazivač iznad oznake **Podela** (ili je dodirni, ili pređi na nju tastaturom) da vidiš svaki red podele: njegovu kategoriju ili račun prenosa, njegov iznos i njegovu belešku.

### Straničenje

Transakcije se straniče po 50 po stranici. Koristi kontrole iznad i ispod liste da pređeš na prvu, prethodnu, sledeću ili poslednju stranicu, ili upiši broj stranice. Na telefonu prevuci levo ili desno da okreneš stranicu.

### Izvoz

**Izvezi** čuva transakcije koje odgovaraju tvojim filterima kao CSV datoteku.

### Predstojeće obaveze i uplate na listi

Kada lista prikazuje jedan račun, a opseg datuma ide preko današnjeg dana, predstojeća plaćanja i uplate iz [Obaveza i uplata](bills-and-deposits.md) pojavljuju se među transakcijama na svojim datumima, pa možeš da vidiš šta tek dolazi bez napuštanja računa. One još nisu transakcije i izgledaju drugačije: svaka je kurzivom na svetloljubičastoj pozadini sa značkom **Zakazano** pored primaoca. Ona koja je trebalo da dospe, a još nije proknjižena ni preskočena, nosi i značku **Kasni**.

- Kolona **Stanje** se nastavlja kroz njih: zakazano plaćanje smanjuje stanje u svom redu i u svakom redu posle njega, isto projektovano stanje koje crta grafikon [Istorija stanja](#balance-history). Transakcije datirane danas ili ranije zadržavaju svoje stvarno stanje. Plaćanje koje kasni računa se od sutra, pa njegov red ne prikazuje stanje.
- Zakazani redovi se ne mogu birati za grupne izmene i nisu uključeni u izvoz.
- Pojavljuju se samo po redosledu datuma i bez drugog filtera osim računa i datuma: filter po kategoriji, primaocu, oznaci, pretrazi, iznosu ili statusu prikazuje samo prave transakcije.

Klikni na zakazani red (ili njegovu olovku **Izmeni**) da ga promeniš bez odlaska u Obaveze i uplate. Pita te se šta da promeniš:

- **Promeni samo ovo pojavljivanje** menja samo plaćanje tog datuma, isto kao izmena jednog pojavljivanja u Obavezama i uplatama.
- **Promeni ceo raspored** otvara sam raspored. Ako su neka pojavljivanja već pojedinačno promenjena, pita te se da li da zadržiš te izmene, kao u Obavezama i uplatama.
- Na sledećem plaćanju rasporeda možeš i da **Proknjižiš sada** ili **Preskočiš ovo pojavljivanje**.

---

## Prikaz kalendara

Dugmad **Tabela** i **Kalendar** levo od trake iznad liste prebacuju registar na mesečni kalendar; u prikazu tabele broj prikazanih transakcija stoji odmah desno od njih. Svaki dan prikazuje svoje transakcije, a tvoji filteri i dalje važe. U prikazu kalendara mesec stoji u sredini trake sa alatkama, a dugmad **Slojevi** desno od njega.

![Stranica Transakcije u prikazu kalendara](images/transactions-calendar.png)

- **Prethodni mesec** i **Sledeći mesec** kreću se kroz mesece; klikni na naslov meseca da skočiš na bilo koji mesec tako što ga upišeš (na primer `Mar 1998` ili `2026-03`). Na telefonu prevuci levo i desno
- Kalendar se otvara na tekućem mesecu kada ga tekuća stranica liste obuhvata, a u suprotnom na mesecu sa te stranice koji je najbliži današnjem danu (za račun bez nedavnih transakcija, na poslednjem mesecu koji ima ijednu), a povratak na **Tabelu** posle prelaska na drugi mesec okreće listu na stranicu na kojoj je prva transakcija tog meseca, bez menjanja tvog filtera datuma, pa te prelazak napred-nazad drži na istom periodu
- Dugmad **Slojevi** prikazuju ili sakrivaju **Transakcije** svakog dana i njegova **Stanja** na kraju dana; dani posle današnjeg prikazuju projektovano stanje, označeno kao takvo
- Zakazane transakcije iz [Obaveza i uplata](bills-and-deposits.md) pojavljuju se na svojim danima dospeća, označene sa **Zakazano** (ili **Kasni**)
- Klikni na dan da vidiš sve na njemu, dodaš **Nova transakcija na ovaj dan** ili **Dodaj belešku**: beleške dana su lepljive beleške koje mogu da obuhvate jedan dan ili raspon dana

---

## Pretraga i filtriranje

Polje za pretragu i dugme **Filteri** stoje iznad grafikona. **Filteri** otvara panel pored liste (sa dna ekrana na telefonu), u kome je svaki filter jedan red koji prikazuje na šta je podešen. Klikni na red da ga promeniš; lista i grafikon se ažuriraju dok biraš. Klikni ponovo na **Filteri**, ili na **x** u panelu, da ga zatvoriš.

![Panel filtera otvoren pored transakcija, sa dva primenjena filtera](images/transaction-filters.png)

Svaki filter koji primeniš postaje čip pored dugmeta **Filteri**, a dugme prikazuje koliko ih ima. Čipovi ostaju kada je panel zatvoren:

- Klikni na čip da promeniš taj filter
- Klikni na **x** na čipu da ukloniš taj filter i zadržiš ostale
- **Obriši sve** uklanja svaki filter i pretragu; **Poništi** ih vraća
- Dugme **Nazad** tvog pregledača poništava poslednji filter koji si primenio

### Prebacivanje između omiljenih računa

Tvoji [omiljeni računi](accounts.md#favourite-accounts) su red dugmadi iznad polja za pretragu, svako sa ikonom računa, redosledom koji si podesio. Klikni na jedno da vidiš samo taj račun; popunjeno je naglaskom boje tvoje teme dok ga lista prikazuje. Klikni na drugo da pređeš na njega, ili klikni ponovo na isto da se vratiš na sve račune. Tvoji ostali filteri ostaju uključeni dok prelaziš. Na telefonu prevuci red u stranu da dođeš do ostalih.

Red prikazuje omiljene koje nudi filter **Računi**, pa ga sužava i **Prikaži račune**, ustanova ili tip računa. Investicioni račun vođen kao [par gotovinskog i brokerskog računa](accounts.md#investment-account-pairs) prikazuje se kao svoj gotovinski račun, kao što je **RRSP - Cash**. Bez ijednog omiljenog nema reda.

![Red omiljenih računa iznad polja za pretragu, sa jednim izabranim](images/transactions-favourites.png)

### Upiši filter

Počni da kucaš u polju za pretragu i Troškovnik nudi filtere koji se podudaraju: primalac, kategorija, račun, oznaka, status, period datuma, valuta ili iznos. Izaberi jedan mišem ili strelicama i **Enter**, i postaje čip. Prvi red, **Redovi koji sadrže**, zadržava ono što si upisao kao tekstualnu pretragu, što se dešava i ako samo nastaviš da kucaš.

![Kucanje u polju za pretragu, sa filterima koji se podudaraju navedenim ispod](images/transactions-type-a-filter.png)

### Dostupni filteri

| Filter | Opis |
|--------|-------------|
| **Računi** | Označi jedan ili više računa, ili [izaberi ih po onome što im je zajedničko](#accounts-by-institution-type-or-tax-treatment). Tvoji [omiljeni računi](accounts.md#favourite-accounts) navedeni su prvi pod **Omiljeni**, redosledom koji si podesio, a zatim ostali abecednim redom pod **Ostali računi** |
| **Datum** | Brzi periodi koji sami postavljaju opseg datuma (Svi datumi, Danas, Juče, Ove nedelje, Prošle nedelje, Poslednjih 30 dana, Od početka meseca, Prošli mesec, Poslednjih 365 dana, Od početka godine, Prošla godina), ili sopstveni **Početni datum** i **Krajnji datum**. Period koji si izabrao po imenu kreće se sa kalendarom: **Od početka meseca** sačuvano u junu prikazuje jul u julu |
| **Iznos** | **Najmanje** i **Najviše**, upisani bez znaka minus, i **Bilo koji**, **Novac izlazi** ili **Novac ulazi**. 40 do 50 sa **Bilo koji** pronalazi isplatu od 42.50 i povraćaj od 42.50 |
| **Kategorija** | Jedna ili više kategorija |
| **Primalac** | Jedan ili više primalaca, ili [svi primaoci osim nekoliko](#every-payee-but-a-few) |
| **Oznake** | Jedna ili više [oznaka](tags.md). Transakcija, ili red podele, koja nosi nekoliko izabranih oznaka računa se jednom u zbirovima |
| **Ključ oznake** | [Oznaka ključ:vrednost](tags.md#filtering-transactions-by-tag-key) i **Uslov**: ima vrednost, nema vrednost, vrednost sadrži ili vrednost ne sadrži |
| **Status** | Jedan ili više statusa usaglašavanja (Neusaglašeno, Potvrđeno, Usaglašeno, Poništeno) |
| **Prilozi** | **Da** ili **Ne** da pronađeš transakcije sa prilozima ili bez njih |
| **Valuta** | Transakcije unete u određenoj stranoj valuti |

Kada ništa ne odgovara, lista kaže koji filter da ukloniš da bi ponovo videla transakcije, i koliko bi ih svaki vratio.


<a id="accounts-by-institution-type-or-tax-treatment"></a>

#### Računi po ustanovi, tipu ili poreskom tretmanu

Vrh filtera **Računi** sužava listu računa: **Svi**, **Aktivni** ili **Zatvoreni**, i po **Institucija**, **Tip računa** i **Poreski tretman**. Kada je suziš, izaberi šta je uključeno:

- **Svaki koji odgovara** -- Svi računi koji odgovaraju, kao što je svaka kreditna kartica jedne banke. Račun koji kasnije otvoriš pridružuje se sam ako odgovara
- **Oni koje označim** -- Samo računi koje označiš. Izbori iznad samo skraćuju listu


<a id="every-payee-but-a-few"></a>

#### Svi primaoci osim nekoliko

Da vidiš svakog primaoca osim nekoliko, otvori **Primalac** u panelu filtera, klikni na **Izaberi sve** sa praznim poljem za pretragu, pa ukloni oznaku sa primalaca koje želiš da sakriješ. U ovom režimu lista nudi i neaktivne primaoce, pa možeš da sakriješ i njih; u suprotnom se prikazuju njihove transakcije. Filter se tada čita **Ne:** i ime primaoca, ili **Svi primaoci osim** i broj kojima si uklonio oznaku. Označi primaoca da ga ponovo prikažeš, ili ukloni čip da počneš iznova. Transakcije bez primaoca i dalje se prikazuju; ukloni oznaku sa svakog primaoca i filter se čita **Samo transakcije bez primaoca**. Grupne izmene napravljene pomoću **Izaberi sve koje odgovaraju** takođe izostavljaju sakrivene primaoce.

Sa upisanom pretragom, **Izaberi sve** i **Obriši** utiču samo na primaoce koji joj odgovaraju. Filter može da navede do 315 primalaca, označenih ili sakrivenih: za više označenih, obriši pretragu, upotrebi **Izaberi sve** i ukloni oznaku sa onih koje ne želiš.

Izbor **Prenosi** u filteru kategorije, ili pretraga `is:transfer`, navodi svaki prenos, uključujući red prenosa u podeli: podela prikazuje samo taj red i njegov iznos, kao što podela filtrirana po kategoriji prikazuje samo svoje redove koji odgovaraju. Grupna izmena kroz bilo koji od ta dva prikaza obuhvata takvu podelu, ali promena kategorije tamo ostavlja redove kategorija podele kakvi jesu; filtriraj po njihovoj kategoriji da ih promeniš.

Dok filter kategorije, prenosa ili oznake, ili pretraga, prikazuje samo neke redove podele, filter **Iznos** poredi iznose prikazanih redova, a zbirovi, izvoz i grupna izmena čitaju te redove: podela od −60 i −40 pretražena po reči u belešci reda od −60 navedena je pod opsegom od 50 do 70, a ne pod opsegom od 95 do 105.

### Sintaksa pretrage

Nekoliko reči pronalazi transakcije koje sadrže sve njih, bilo gde u primaocu, opisu, referenci, kategoriji, oznakama ili računu prenosa. Reč koja se čita kao iznos u tvom formatu brojeva takođe se podudara sa tim tačnim iznosom, a ona koja se čita kao datum u tvom formatu datuma (ISO `YYYY-MM-DD` uvek se prihvata) podudara se sa tim datumom. Red ispod polja prikazuje kako je Troškovnik pročitao tvoju pretragu, a dugme **?** navodi sintaksu; izaberi primer da ga staviš u polje.

![Pretraga sa redom koji prikazuje kako je pročitana](images/transactions-search.png)

| Upiši | Da pronađeš |
|------|---------|
| `costco gas` | Transakcije koje sadrže obe reči |
| `"costco gas"` | Tačno tu frazu |
| `-refund` | Izostavi sve što odgovara refund |
| `payee:costco` | Primalac sadrži costco |
| `payee:="Costco"` | Primalac je tačno Costco |
| `group:"fixed costs"` | Grupa kategorija sadrži fixed costs (naziv sa razmacima stavi pod navodnike) |
| `-group:*` | Kategorija bez grupe, uključujući transakcije bez kategorije |
| `group:="Home"\|"Travel"` | Grupa kategorija je tačno Home ili Travel |
| `#10` | Ček ili referentni broj tačno 10 |
| `ref:10*` | Referenca počinje sa 10 |
| `amount:>100` | Iznos preko 100 |
| `amount:50..100` | Iznos od 50 do 100 |
| `date:2026-03` | Bilo koji dan u martu 2026. |
| `is:split` | Podeljene transakcije (takođe `is:transfer`, `is:uncategorized`, `is:provisional`) |
| `has:attachment` | Ima prilog (takođe `has:warranty`, `has:ref`, `has:memo`, `has:tag`) |

`is:provisional` pronalazi prenose koje je uvoz datoteke dodao na drugi račun sa procenjenim iznosom, izračunatim po deviznom kursu na datum prenosa, dok se ne uveze datoteka tog drugog računa ili se iznos ne ispravi. `-is:provisional` pronalazi svaku drugu transakciju.

`group:` podudara transakciju kada njena kategorija, ili kategorija jednog od njenih redova podele, pripada odgovarajućoj [grupi kategorija](categories-and-payees.md#category-groups). Kategorija bez sopstvene grupe računa se kao da je u grupi svog nadređenog. Kao i druga tekstualna polja, `group:fixed` pronalazi nazive koji sadrže tekst, `group:="Fixed costs"` tačan naziv, a `group:fix*` naziv koji počinje njime; `-group:fixed` ih izostavlja.

Da se podudariš sa bilo kojom od nekoliko vrednosti, stavi svaku pod navodnike i spoj ih sa `|`, bez razmaka: `group:="Home"|"Travel"` pronalazi transakcije u bilo kojoj grupi, a `payee:"costco"|"walmart"` primaoce koji sadrže bilo koju reč. Ovo radi na tekstualnim poljima (`payee`, `memo`, `cat`, `group`, `tag`, `account`, `ref`) i računa se kao jedan uslov. `*` nije dozvoljen unutar takve liste. `|` bez navodnika je običan tekst, pa `memo:a|b` i dalje pronalazi tekst `a|b`.

Polja su `payee`, `memo` (opis), `cat`, `group`, `tag`, `account`, `ref`, `amount`, `date`, `status`, `is` i `has`.

### Informativni vidžet za primaoca i kategoriju

Kada filtriraš listu na jedan **račun**, **primaoca** ili **kategoriju**, pored grafikona se pojavljuje **informativni panel** koji ga sažima:

- **Račun** -- trenutno stanje, tip, broj računa, valuta, kreditni limit ili kamatna stopa i sledeće zakazano plaćanje; za kredite i hipoteke, trenutna uplata, procenjena otplata i preostala kamata. Strelica pored naziva prebacuje na drugi račun (svaki označen logotipom svoje ustanove, u meniju dovoljno visokom na računaru da prikaže svaki račun bez klizanja), ikona otvara [stranicu detalja](accounts.md#account-detail-pages) računa, a ikona kvačice desno od olovke otvara [usaglašavanje](accounts.md#account-reconciliation) računa (ne prikazuje se za zatvoren ili zajednički račun, niti za brokerski račun bez sopstvene gotovine)
- **Primalac** -- ukupno potrošeno, prihod, broj transakcija, prosečan iznos, poslednja transakcija, podrazumevana kategorija, sledeća obaveza, najčešće kategorije i otkriveni obrazac ponavljanja
- **Kategorija** -- ukupno, budžet za ovaj mesec, mesečni prosek, potkategorije, najčešći primaoci i sledeća zakazana transakcija

![Registar filtriran na jedan račun, sa njegovim informativnim panelom i istorijom stanja](images/transactions-account-view.png)

Svaki panel može da se izmeni pomoću ikone olovke i da se skupi da grafikon koristi punu širinu.

Skupljen panel računa postaje tanka traka iznad grafikona, sa nazivom računa, strelicom koja prebacuje račune i ustanovom levo, i njegovim trenutnim stanjem desno; strelica na njenom kraju ponovo otvara panel. Na računaru traka zadržava i ikone detalja, izmene i usaglašavanja. Panel računa ostaje na ekranu kada sakriješ grafikon: na računaru se prikazuje kao ista traka, a na telefonu ostaje otvoren dok ga ne skupiš njegovom sopstvenom strelicom.

![Panel računa skupljen u traku iznad istorije stanja](images/transactions-account-bar.png)

Na računaru, čim naziv računa izađe iz vidokruga, ista traka klizi nadole preko pune širine vrha stranice da račun i njegovo stanje ostanu na vidiku, i ponovo klizi nazad kada se vratiš nagore. Njena strelica otvara panel i vraća te do njega, a **+** na njenom desnom kraju počinje novu transakciju.

![Traka računa koja lebdi na vrhu registra dok je stranica pomerena nadole](images/transactions-floating-bar.png)

Na telefonu ili tabletu, kada pomeriš naslov stranice iz vidokruga, traka zaglavlja glasi **Transakcije – *naziv računa*** dok je lista sužena na jedan račun. Strelica pored nje otvara isti meni računa kao strelica panela, sa tvojim omiljenim prvo, a zatim ostalim računima. Ako red ne stane, zaglavlje prikazuje samo naziv računa.

![Traka zaglavlja na telefonu koja prikazuje račun, sa otvorenim menijem računa](images/transactions-phone-header.png)

### Sačuvani filteri

Dugme **Sačuvano** pored **Filteri** (samo ikona obeleživača na telefonu) čuva pod imenom skupove filtera koje često koristiš:

![Meni sačuvanih filtera, sa dva sačuvana filtera i poljem za čuvanje uključenih](images/transactions-saved-filters.png)

- Da sačuvaš, podesi filtere koje želiš, klikni na **Sačuvaj ove filtere** na dnu panela filtera, upiši naziv i izaberi **Sačuvaj**. Pretraga se čuva zajedno sa njima. Možeš i da sačuvaš iz menija **Sačuvano**, bez otvaranja panela
- Klikni na sačuvani filter da ga uključiš. On zamenjuje filtere koji su uključeni, a kvačica ga označava dok ništa nije promenjeno
- Da promeniš jedan, uključi ga, promeni filtere, pa ih ponovo sačuvaj na isti način i izaberi **Zameni**. Njegov naziv je već popunjen; upiši novi da umesto toga sačuvaš drugi filter
- Olovka pored filtera ga preimenuje ili briše

Period kao što je **Prošli mesec** čuva se po svom imenu, pa uvek znači mesec pre tekućeg. Datumi koje si sam upisao ostaju kakvi jesu.

Sačuvani izbor **Prikaži račune** (Aktivni ili Zatvoreni) važi dok je sačuvani filter uključen. Izbor koji obično koristiš se ne menja.

Sačuvani filter te nikada ne sprečava da obrišeš račun, ustanovu, primaoca, kategoriju ili oznaku koju navodi. Filter ih i dalje traži i ne nalazi ništa; ukloni njegov čip, pa **Zameni** sačuvani filter. Spajanje primaoca u drugog premešta sačuvane filtere koji ga navode na primaoca koga si zadržao.

Sačuvani filteri se čuvaju uz tvoj nalog, a ne u pregledaču, pa su isti na svim tvojim uređajima i deo su tvojih [rezervnih kopija](backup-and-restore.md). [Obaveze i uplate](bills-and-deposits.md#filtering) i svaki od dva registra na [Investicijama](investments.md#transactions) imaju sopstvene. Nijedno dugme se ne prikazuje dok postupaš u ime druge osobe.

### Trajnost filtera

Filteri koje ostaviš uključene pamte se u ovom pregledaču, pa ostaju između sesija. Kada dolaziš iz izveštaja, sa kontrolne table ili druge stranice, filteri iz veze primenjuju se putem parametara URL-a i privremeno nadjačavaju zapamćene. Kada si došao iz izveštaja, dugme **Nazad na izveštaj** pored **Brzi unos** vraća te na njega sa njegovim podešavanjima kakva si ih ostavio; pogledaj [Izveštaji](reports.md).

---

## Grafikoni transakcija

Iznad liste, grafikon sažima transakcije koje su trenutno u prikazu. Koji grafikon dobijaš zavisi od tvojih filtera, a **Sakrij grafikon** ga savija u tanku traku (možeš da počneš sa savijenim pod **Podešavanja -> Podešavanja -> Podrazumevani prikazi**).

### Stanja računa

Sa više od jednog računa u prikazu i bez filtera osim računa i datuma, trakasti grafikon prikazuje trenutno stanje svakog računa, sa prosekom i ukupnim iznosom. Dugmad **Automatski**, **Linearna** i **Logaritamska** podešavaju skalu, a klik na traku filtrira listu na taj račun. Grafikon se može preuzeti kao PNG. Računi sa nultim stanjem izostavljaju se da grafikon ostane čitljiv, osim onih koje izabereš u filteru **Računi**, označavanjem ili po ustanovi, tipu ili poreskom tretmanu: oni se uvek crtaju, pa kreditna kartica koja je u potpunosti plaćena prikazuje $0 umesto da nestane (na **Logaritamskoj** skali, gde nula nema traku, $0 je ispisano na osi).

### Mesečni zbirovi

Kada filtriraš po bilo čemu drugom, kao što su primalac, kategorija, oznaka, iznos, status ili pretraga, prikazuje se trakasti grafikon zbirova prihoda i rashoda transakcija koje odgovaraju. Sabira se u **prilagodljivu granularnost Mesec / Tromesečje / Godina** (automatski izabranu prema opsegu u prikazu, sa ručnim prebacivanjem) i **popunjava prazne periode**, pa su trake raspoređene po stvarno proteklom vremenu, a ne jedna traka iste širine po aktivnom periodu. Klikni na traku da suziš listu na taj period. Proseci se računaju po proteklim periodima.

![Registar filtriran na jednog primaoca, sa panelom primaoca i mesečnim zbirovima](images/transactions-payee-view.png)

### Istorija stanja

Sa jednim računom u prikazu, grafikon tekućeg stanja za njega. Kada nije postavljen filter početnog datuma, obuhvata **celu istoriju** računa; osa prelazi između oznaka meseca i godine kako opseg raste, a račun sa svim nulama (npr. zatvoren) umesto toga prikazuje baner. Za **račune obaveza** (kreditne kartice, krediti, hipoteke, kreditne linije) negativno stanje je uobičajeno, pa grafikon koristi neutralnu oznaku **Min. stanje** umesto da najnižu tačku označava kao upozorenje.

Kada opseg datuma ide preko današnjeg dana, linija posle razdelnika **Projektovano** je prognoza računa: primenjuje transakcije već unete sa budućim datumom i predstojeća plaćanja i uplate iz [Obaveza i uplata](bills-and-deposits.md), istu projekciju koju crta stranica detalja računa. Ako zakazano plaćanje ne može da se proceni (na primer, nedostaje devizni kurs), linija staje na današnjem danu, a napomena iznad grafikona navodi raspored i šta nedostaje. Projekcije idu najviše dve godine unapred.

Kada filtriraš po [ključu oznake](tags.md#filtering-transactions-by-tag-key), grafikon **Potrošnja po ključu** razlaže potrošnju po vrednostima ključa.

---

## Podeljene transakcije

Podeljena transakcija raspoređuje jedno plaćanje na više kategorija. Na primer, kupovina u supermarketu može biti podeljena između "Groceries" i "Household Supplies."

### Kreiranje podele

1. U obrascu transakcije klikni na **Podela**
2. Unesi **Ukupan iznos**; njegovo dugme **+/-** menja znak, kao na običnoj transakciji
3. U **Detalji podele**, svakom redu daj tip (**Kategorija**, **Prenos** na drugi račun ili **Brokerski** za investicionu transakciju), njegovu kategoriju ili račun, iznos, opcionu belešku i opcione [oznake](tags.md)
4. Klikni na **Dodaj podelu** za više redova; podela traži najmanje dva
5. Iznosi podele moraju zajedno davati iznos transakcije. Podnožje prikazuje šta je preostalo; **Rasporedi ravnomerno** i **Rasporedi srazmerno** raspoređuju ostatak umesto tebe, a dugme reda dodaje ostatak tom redu. Ako sačuvaš dok je neki iznos još nedodeljen, Troškovnik pita šta da radi sa njim: da se vratiš na redove podele (podrazumevano), promeniš iznos transakcije u zbir redova ili rasporediš nedodeljeni iznos na redove srazmerno njihovim iznosima. Podela se nikada ne čuva sa delom iznosa koji je nedodeljen. **Otkaži** ostavlja sve kako si uneo. Promena iznosa transakcije nije ponuđena dok se iznos unosi u drugoj valuti (promeni ga u toj valuti) niti dok redovi zajedno iznose nula; raspoređivanje nije ponuđeno dok je red brokerska transakcija ili prenos na račun u drugoj valuti, jer su iznosi tih redova vezani za trgovinu ili za ono što stiže. Dijalog kaže koje važi
6. Klikni na **Kreiraj: Transakcija**

![Uređivač podele](images/split-transaction.png)

Uklanjanje pretposlednjeg reda pretvara transakciju nazad u običnu. Podeljene transakcije prikazuju svoje kategorije u koloni kategorije na listi transakcija. Klikni na transakciju da vidiš punu raspodelu.

### Brokerski redovi

**Brokerski** red evidentira investicionu transakciju pored ostalih redova podele. Koristi ga kada jedno plaćanje pokriva više od jedne stvari: mesečni nalog za direktno terećenje sa tvog bankovnog računa koji kupuje nekoliko fondova, ili plata iz koje se izdvaja kupovina akcija. Ponuđen je na svakom računu koji može da se deli, kada imaš brokerski račun, osim na samom brokerskom računu i na računu kriptovaluta.

1. Postavi tip reda na **Brokerski**
2. Izaberi **Brokerski račun** u koji akcije idu. U gotovinskoj knjizi investicionog računa njegov sopstveni brokerski račun je već izabran. Redovi jedne podele mogu ići na različite brokerske račune
3. Izaberi radnju (kupovinu, prodaju, dividendu ili drugu distribuciju, reinvestiranje ili **Ostali rashod**) i hartiju od vrednosti
4. Unesi brojke sa one strane koju znaš:
   - Unesi **Iznos** reda i **Cenu**, a Troškovnik izračunava udele, posle naknada i po deviznom kursu. Promena cene tada menja udele i ostavlja iznos kakav jeste
   - Unesi **Količinu** i **Cenu**, a Troškovnik izračunava iznos

Transakcija se pojavljuje na brokerskom računu kao i svaka druga, a plaćanje ostaje jedna transakcija na računu koji ga je izvršio. Za hartiju od vrednosti sa cenom u drugoj valuti red prikazuje i devizni kurs za datum transakcije.

**Naknade i porezi** reda rade kao na investicionoj transakciji (pogledaj [Naknade i porezi](investments.md#fees-and-taxes)): jedan red po naknadi ili porezu, svaki sa opcionom kategorijom rashoda. Red dividende, kamate, kapitalne dobiti ili povraćaja kapitala traži svoj **Bruto iznos**, svi osim povraćaja kapitala nude opcionu **Kategorija prihoda**, a iznos reda je bruto umanjen za naknade i poreze: dividenda od $10.00 sa zadržanih $1.50 je red od $8.50. Red kupovine je njeni udeli po svojoj ceni plus naknade i porezi, a red **Ostali rashod** je zbir njegovih naknada i poreza. Izmena podele zadržava naknade i poreze svakog reda, sa njihovim kategorijama, kakvi su bili osim ako ih ne promeniš.

Red **Prenos** čiji je račun u drugoj valuti prikazuje dva iznosa, jedan iznad drugog: **Iznos prenosa** u valuti transakcije i **Primljeni iznos** u valuti drugog računa. Kao kod [prenosa između valuta](#cross-currency-transfers), primljeni iznos se popunjava iz deviznog kursa za datum transakcije, umanjen za naknadu računa za transakciju u stranoj valuti, a možeš ga promeniti u ono što ti je banka zaista odobrila. Kada ga jednom sam upišeš, ostavlja se na miru kada se iznos reda promeni.

![Podela sa redom prenosa na račun u drugoj valuti](images/split-transaction-cross-currency.png)

---

## Prenosi između računa

Prenosi premeštaju novac između tvojih računa (npr. sa tekućeg na štedni).

### Kreiranje prenosa

1. U obrascu transakcije klikni na **Prenos**
2. Izaberi **Sa računa** i **Na račun**
3. Unesi **Iznos prenosa** (uvek pozitivan)
4. Opciono izaberi **Primalac** i **Kategorija** (pogledaj napomenu ispod)
5. Klikni na **Kreiraj: Prenos**

![Obrazac prenosa](images/transaction-transfer-form.png)

Troškovnik pravi dve povezane transakcije -- po jednu na svakom računu. Izvorni račun prikazuje isplatu, a odredišni uplatu. Izmena ili brisanje bilo koje strane menja obe.

Uvezeni prenos može imati različit datum na svakom računu, kada je novcu trebalo nekoliko dana da stigne. Svaka strana zadržava svoj datum dok ga ne promeniš; novi datum važi za obe strane.

Postojeću transakciju možeš da pretvoriš u prenos, ili prenos nazad u transakciju, prebacivanjem njenog režima u obrascu za izmenu i klikom na **Pretvori u: Prenos** (ili **Pretvori u: Transakcija**).

> [!NOTE]
> Prenos se nikada ne računa kao prihod ili rashod. Dodela kategorije je opciona i to ne menja -- ali prenos sa kategorijom pojavljuje se u mesečnoj raspodeli po kategorijama, što je zgodno za praćenje stvari kao što su ponavljajući investicioni doprinosi.

Računi koje drugi ljudi dele sa tobom kao [zajednički računi](shared-access.md#transfers-between-two-peoples-accounts) mogu biti i odredište prenosa.

### Odlazak na drugu stranu prenosa

Klikni na naziv drugog računa u **Kategorija** prenosa (`→ Savings`, ili `Transfer To: Savings` u stilu Pebble) da odeš na povezanu transakciju. Ili klikni desnim tasterom miša na transakciju (dugo je pritisni na telefonu) i izaberi **Idi na povezanu transakciju**, što radi u svakom stilu korisničkog okruženja.

Troškovnik otvara registar drugog računa na stranici koja sadrži povezanu transakciju, pomera se do nje i ističe je na nekoliko sekundi. Radi sa obe strane, i kada dve strane imaju različite datume. Tvoji ostali filteri se brišu da nijedan od njih ne sakrije transakciju; koristi dugme **Nazad** pregledača da im se vratiš. Kod podele, meni ima po jednu stavku za svaki red prenosa, sa njegovim iznosom kada ih ima više od jednog.

Ako je druga strana na računu kome nemaš pristup, nema veze.

### Prenosi između valuta

Ako su izvorni i odredišni račun u različitim valutama, obrazac traži i **Primljeni iznos** u valuti odredišta, popunjen iz trenutnog deviznog kursa. Oba iznosa se beleže, pa je efektivni kurs onaj koji je tvoja banka zaista upotrebila. Pogledaj [Upravljanje valutama](currency-management.md) za detalje.

---

## Izmena i brisanje transakcija

### Izmena

Klikni na transakciju na listi da je otvoriš u obrascu **Izmeni transakciju**. Promeni željena polja i klikni na **Ažuriraj transakciju**.

> [!NOTE]
> Troškovnik te **upozorava pre izmene ili brisanja usaglašene transakcije**, da se usaglašeni izvod ne promeni slučajno. Možeš da nastaviš posle potvrde, osim ako je u [Podešavanja -> Željene postavke](settings-and-security.md#preferences) uključeno **Zaključaj usaglašene transakcije**.

### Storniranje

Postavi status transakcije na **Stornirano** da je poništiš, a zadržiš zapis. Stornirana transakcija zadržava iznos, ali ne menja stanje računa i prikazuje se precrtano. Storniranje jedne strane prenosa stornira obe. Za vraćanje otvori transakciju i izaberi drugi status.

### Brisanje

Klikni na ikonu **Obriši** u redu da trajno ukloniš transakciju. Stanje računa se prilagođava. Brisanje možeš odmah da opozoveš (vidi [Opozivanje i ponavljanje](#undo-and-redo)), osim kod jedne strane prenosa ili podele sa prenosom ili investicionim redom: opozivanje ne može da vrati drugu stranu, pa izmeni preostalu stranu ili ponovo unesi transakciju. Brisanje celog prenosa sa bilo koje strane takođe ne može da se opozove.

Poruka o brisanju vodi na [Obrisane transakcije](#deleted-transactions), evidenciju svih transakcija koje je Troškovnik obrisao.

> [!CAUTION]
> Brisanje transakcije koja pripada povezanom prenosu briše i povezanu transakciju na drugom računu.

---

## Grupna izmena

Grupna izmena omogućava da odjednom promeniš više transakcija, na primer njihovu kategoriju, primaoca ili status.

### Ulazak u režim grupne izmene

1. Po potrebi filtriraj stranicu Transakcije na redove koje želiš da promeniš
2. Klikni na **Grupna izmena** iznad liste
3. Pored svake transakcije pojaviće se polje za izbor

### Biranje transakcija

- Označi polje pored pojedinačne transakcije
- Polje **izaberi sve** u zaglavlju tabele bira sve transakcije na trenutnoj stranici
- Kada izabereš sve na stranici, traka nudi **Izaberi svih N odgovarajućih transakcija** sa svih stranica, što je korisno uz filtere

### Primena promena

1. Pošto izabereš transakcije, klikni na **Grupna izmena** u traci izbora
2. U dijalogu **Grupna izmena transakcija** uključi polja koja želiš da promeniš:
   - **Primalac** -- promeni primaoca svih izabranih transakcija
   - **Kategorija** -- dodeli novu kategoriju; kod podeljenih transakcija primenjuje se na njihove redove
   - **Opis** -- zameni opis (ostavi prazno da ga obrišeš)
   - **Status** -- postavi Na čekanju (neusaglašeno), Proknjiženo ili Stornirano
   - **Oznake** -- zameni oznake (ostavi prazno da ih obrišeš)
3. Menjaju se samo uključena polja; ostala ostaju ista
4. Klikni na **Ažuriraj N transakcija** da sačuvaš promene

![Dijalog za grupnu izmenu transakcija](images/transactions-bulk-update.png)

Ažurira se i povezana druga strana prenosa.

Oznake podeljene transakcije upisuju se tamo gde ih registar prikazuje. Kada filter kategorije, oznake ili prihoda i rashoda, ili pretraga, prikaže podelu zbog pojedinih redova, nove oznake zamenjuju oznake tih redova, dok sama transakcija zadržava svoje. Na primer, filtriraj Namirnice, izaberi podelu koja ima red Namirnice i postavi oznaku: dobiće je samo taj red. Bez takvog filtera, oznake se upisuju na celu podeljenu transakciju; dijalog to prikazuje kada uključiš **Oznake**.

Broj na dugmetu **Ažuriraj N transakcija** i u potvrdi grupnog brisanja pokazuje koliko će transakcija zaista biti obuhvaćeno, pa može biti manji od broja izabranih na traci. Grupna izmena ne menja transakcije koje je uneo drugi član zajedničkog računa. Kada filtriraš kategoriju **Nekategorisano** ili **Prenos**, izbor svih odgovarajućih transakcija menja samo cele transakcije; podela prikazana zbog nekategorisanog reda ili prenosa biće izostavljena. Takvu podelu izaberi ručno: promena kategorije tada obuhvata samo njene nekategorisane redove (i, ako je zadat raspon iznosa, samo redove u tom rasponu), a ne redove koji već imaju kategoriju.

### Grupne radnje iz prikaza prihoda i rashoda

Kada otvoriš stubac prihoda ili rashoda, **Izaberi sve odgovarajuće** zadržava stranu stubca i trenutne filtere registra na svim stranicama. Ukloni oznaku sa transakcije koju želiš da izostaviš.

Promena kategorije ili oznaka utiče samo na redove koji su doprineli izveštaju. Brisanje i promena statusa, primaoca ili opisa utiču na celu transakciju. Za podelu sa skrivenim redovima potvrda prikazuje njen pun iznos i redove koji su doprineli. Na primer, red prihoda od +5 i red rashoda od −8 pojavljuju se kao +5 u registru prihoda. Brisanje te podele uklanja celu transakciju od −3. Izaberi **Izostavi transakciju** da je zadržiš ili **Otkaži** da ceo izbor ostane nepromenjen.

### Izlazak iz režima grupne izmene

- Klikni na **Otkaži grupnu izmenu** iznad liste da izađeš bez promena
- Završetak grupne izmene automatski zatvara režim
- **Obriši izbor** na traci izbora takođe zatvara režim

---

## Grupno brisanje

Istim izborom kao za grupnu izmenu možeš da obrišeš više transakcija odjednom.

### Kako grupno obrisati transakcije

1. Uđi u grupni režim dugmetom **Grupna izmena** iznad liste
2. Izaberi transakcije pojedinačno, na stranici ili sve odgovarajuće
3. Klikni na **Obriši** u traci izbora
4. Potvrdi brisanje u dijalogu

### Načini brisanja

| Način | Opis |
|-------|------|
| **Po izboru** | Briše transakcije označene poljem za izbor |
| **Po filteru** | Briše sve transakcije koje odgovaraju trenutnom filteru, kada izabereš sve odgovarajuće |

### Važne napomene

- Brisanje je **trajno**
- Povezane druge strane prenosa automatski se brišu zajedno sa izabranom transakcijom
- Stanja računa se ponovo izračunavaju
- Pre brisanja dijalog prikazuje broj transakcija
- Poruka o brisanju vodi na [Obrisane transakcije](#deleted-transactions)

---

## Status transakcije

Svaka transakcija ima status usaglašavanja:

| Status | Prikaz | Opis |
|--------|--------|------|
| **Neusaglašeno** | Na čekanju (○ u zbijenom prikazu) | Nova transakcija, još nije proverena prema izvodu |
| **Proknjiženo** | Proknjiženo (C) | Potvrđeno podudaranje sa stavkom bankovnog izvoda |
| **Usaglašeno** | Usaglašeno (R) | Potvrđeno završenim usaglašavanjem |
| **Stornirano** | STORNIRANO (V) | Poništeno; zapis ostaje, ali ne menja stanje |

Uobičajen redosled je **Neusaglašeno** -> **Proknjiženo** -> **Usaglašeno**.

Klikni na status na listi da ga promeniš redom ili ga postavi u obrascu transakcije ili tokom usaglašavanja računa. Status stornirane transakcije može se promeniti samo u obrascu. Detalji su u [Usaglašavanju računa](accounts.md#account-reconciliation). Transakcija na zatvorenom računu zadržava status: ponovo otvori račun da ga promeniš.

---

## Kopiranje transakcija

Ikona **Kopiraj** (dva lista) u redu transakcije otvara meni:

### Dupliraj

Otvara kopiju sa istim računom, primaocem, iznosom, kategorijom, oznakama i opisom u obrascu **Dupliraj transakciju**, gde možeš da promeniš polja, na primer datum, pre čuvanja.

### Podeli sa drugima

Otvara stranicu za pravljenje [zajedničkog troška](shared-expenses.md#linking-your-own-transactions) iz transakcije ili povezivanje sa već zabeleženim. Dostupno je za tvoje uplate i isplate koje još nisu povezane; prenosi, stornirane i investicione transakcije ne mogu se povezati.

### Zakaži kao ponavljajuće

Pretvara transakciju u ponavljajuću zakazanu transakciju. Obrazac se otvara sa popunjenim detaljima. Zadaj učestalost, sledeći datum dospeća i druge opcije, pa klikni na **Napravi**.

Originalna transakcija se ne menja ni u jednom slučaju. Više o tome ima u [Računima i uplatama](bills-and-deposits.md).

---

## Opozivanje i ponavljanje

Troškovnik pamti nedavne radnje i omogućava njihovo opozivanje i ponavljanje prečicama:

| Prečica | Radnja |
|---------|--------|
| **Ctrl+Z** (ili **Cmd+Z** na Macu) | Opozovi poslednju radnju |
| **Ctrl+Shift+Z** (ili **Cmd+Shift+Z** na Macu) | Ponovi poslednju opozvanu radnju |
| **Ctrl+Y** (ili **Cmd+Y** na Macu) | Ponovi, alternativna prečica |

Opozivanje i ponavljanje rade na svim stranicama sa podacima: transakcijama, računima, kategorijama, primaocima, oznakama, hartijama od vrednosti, budžetima, zakazanim transakcijama i prilagođenim izveštajima. Obaveštenje potvrđuje radnju. Dugme **Istorija radnji** (sat u zaglavlju) prikazuje nedavne radnje i dugmad **Opozovi** i **Ponovi**.

Opozivanje se odbija posle izmene prenosa, promene njegovog statusa (stornirano, proknjiženo ili usaglašeno) ili brisanja. Opozivanje uvek počinje od najnovije radnje, pa ni ranije radnje tada nisu dostupne za opozivanje. Da vratiš prenos, izmeni ga ili, ako je obrisan, unesi ga ponovo.

> [!NOTE]
> Prečice ne rade dok je fokus u tekstualnom polju, da ne bi ometale uobičajeno uređivanje teksta.

---

## Obrisane transakcije

Troškovnik čuva evidenciju svake obrisane transakcije. Otvori je putem **Obrisane transakcije** na dnu panela **Istorija radnji** (sat u zaglavlju) ili preko veze u poruci koja potvrđuje brisanje. Stranica služi samo za čitanje: prikazuje šta je obrisano, ali sa nje ne možeš da vratiš transakciju. Kratak vodič kroz stranicu možeš da pokreneš u **Podešavanja > Vođene ture**.

Svaki red prikazuje datum transakcije, račun, primaoca, kategoriju i iznos (u valuti transakcije), datum brisanja, ko ju je obrisao i kako. Podeljena transakcija u koloni kategorije prikazuje **Podeljeno**. Filtriraj listu po računu, datumima brisanja ili pretraži primaoca, kategoriju i opis. Pretraga kategorije proverava kategoriju celog reda, ne kategorije redova unutar podele.

| Kolona | Značenje |
|--------|----------|
| **Obrisao** | **Ja**, **Opunomoćenik** (osoba kojoj si dao pristup), **Drugi korisnik** (npr. druga strana prenosa između dva vlasnika) ili **Nepoznato** |
| **Putem** | Izvor brisanja: aplikacija, API, MCP, AI pomoćnik, uvoz, bankarska sinhronizacija ili **Sistem** (pozadinski posao). **Nepoznato** znači da izvor nije zabeležen |
| **Status** | **Vraćeno** kada vratiš transakciju opozivanjem |

### Šta se beleži

- Brisanje jedne transakcije, prenosa (obe strane), podeljene transakcije ili više njih odjednom
- Brisanje koje je izvršio uvoz, bankarska sinhronizacija, AI pomoćnik ili opunomoćenik
- Opozivanje pravljenja transakcije

Izmena može da zameni transakciju novom. Ti redovi imaju oznaku **Zamenjeno izmenom** i podrazumevano su sakriveni. Uključi **Prikaži redove zamenjene izmenama** da ih vidiš.

### Šta se ne beleži

- Resetovanje putem **Obriši podatke** u podešavanjima: tražio si brisanje, pa se kopija ne čuva
- Vraćanje rezervne kopije: transakcije se vraćaju iz nje

> [!NOTE]
> Sa ove stranice ne možeš da vratiš obrisanu transakciju. Za nedavno brisanje upotrebi **Opozovi** u panelu Istorija radnji. Evidencija će tada prikazati **Vraćeno**.
