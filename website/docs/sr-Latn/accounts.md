# Računi

Troškovnik podržava širok izbor vrsta računa kako bi predstavio tvoju kompletnu finansijsku sliku. Ova stranica obuhvata pravljenje, upravljanje i organizovanje tvojih računa.

---

## Vrste računa

Troškovnik podržava 11 vrsta računa:

| Vrsta računa | Opis | Tipična upotreba |
|--------------|------|------------------|
| **Tekući račun** | Tekući račun u banci | Svakodnevno bankarstvo |
| **Štedni račun** | Štedni račun | Rezervni fond, kratkoročna štednja |
| **Kreditna kartica** | Račun kreditne kartice | Trošenje i uplate kreditnom karticom |
| **Investicioni račun** | Brokerski račun | Akcije, ETF-ovi, uzajamni fondovi, obveznice |
| **Kredit** | Kredit sa ratama | Lični krediti, auto krediti |
| **Kreditna linija** | Kreditna linija | Obnovljivi kreditni aranžmani |
| **Hipoteka** | Račun hipoteke | Praćenje stambene hipoteke |
| **Imovina** | Praćenje imovine | Nekretnine, vozila, kolekcionarski predmeti |
| **Gotovina** | Novčanik sa gotovinom ili sitna kasa | Praćenje fizičke gotovine |
| **Kripto novčanik** | Novčanik koji drži jednu kriptovalutu | Bitcoin, Ethereum i drugi novčići koje trošiš i prenosiš |
| **Ostalo** | Razno | Bilo koji račun koji ne odgovara drugim vrstama |

### Detalji o vrstama računa

Računi **kreditne kartice** uključuju kreditni limit i opcione datume izvoda (dan dospeća uplate i dan obračuna ciklusa naplate). Raspoloživi kredit je kreditni limit minus tekući saldo.

Računi **kredita i hipoteke** su dužnički računi sa posebnim podešavanjem uplata, pa Troškovnik može da podeli svaku uplatu na glavnicu i kamatu, prikaže plan amortizacije i projektuje otplatu. Hipoteke dodaju vrstu hipoteke, rok fiksne stope i period amortizacije. Pogledaj [Podešavanje kredita i hipoteke](#loan-and-mortgage-setup).

Računi **kreditne linije** su obnovljivi dužnički računi sa opcionim kreditnim limitom i kamatnom stopom; njihova [stranica sa detaljima](#line-of-credit) prikazuje prikaz obnovljivog salda.

Računi **investicionog** tipa se obično prave kao povezan par -- brokerska knjiga za tvoje hartije od vrednosti i knjiga gotovine za novac -- prikazan kao jedan račun. Pogledaj [Parovi investicionih računa](#investment-account-pairs) za detalje.

Računi **imovine** prate vrednost fizičke imovine, kao što su nekretnine ili vozila. Transakcije na računima imovine predstavljaju promene vrednosti, knjižene u kategoriju promene vrednosti koju izabereš.

Računi **kripto novčanika** drže jednu kriptovalutu, na primer bitcoin, kao valutu računa. Rade kao tekući račun vođen u toj kriptovaluti, a njihov saldo se preračunava u tvoju matičnu valutu po kursu te kriptovalute. Pogledaj [Kripto novčanici](#cryptocurrency-wallets).

---

## Pravljenje računa

1. Idi na **Računi** iz gornje navigacione trake
2. Klikni **+ Novi račun** (na telefonu ili tabletu dodirni dugme **+** u traci pri dnu ekrana)
3. Popuni obrazac **Novi račun**:

![Obrazac Novi račun](images/create-account-form.png)

### Obavezna polja

| Polje | Opis |
|-------|------|
| **Naziv računa** | Opisno ime računa |
| **Vrsta računa** | Izaberi neku od dostupnih vrsta |
| **Valuta** | Valuta u kojoj račun posluje. Zaključana je čim račun dobije transakcije. Kripto novčanik navodi samo kriptovalute, a svaka druga vrsta samo obične valute |

### Opciona polja

| Polje | Opis |
|-------|------|
| **Početni saldo** | Početno stanje (podrazumevano 0). Za kredite i hipoteke to je **Iznos kredita** ili **Iznos hipoteke** |
| **Broj računa** | Broj računa kod ustanove, radi tvoje evidencije |
| **Institucija** | Finansijska institucija koja vodi račun (pogledaj [Finansijske institucije](#financial-institutions)). **Obavezno** za kredite i hipoteke, gde se naziva **Kreditor / institucija** |
| **Ikona** | Pored polja **Vrsta računa**. Ikona kojom se račun označava, birana iz istog birača kao [ikona kategorije](categories-and-payees.md), ili **Bez ikone**. Kada je postavljena, zamenjuje logotip institucije svuda gde se račun pojavljuje: na listi računa, na njegovoj stranici sa detaljima, na stranici transakcija, u omiljenim računima na početnoj tabli i u svakom izboru računa |
| **Kreditni limit** | Za svaku vrstu osim imovine, kredita, hipoteka i kripto novčanika |
| **Kamatna stopa %** | Za svaku vrstu osim imovine i kripto novčanika; **obavezno** za kredite i hipoteke |
| **Naknada za konverziju strane valute** | Procenat koji banka dodaje na kupovine u drugoj valuti, kako bi Troškovnik mogao da prikaže koliko te strane transakcije stvarno koštaju |
| **Datumi izvoda** | Samo kreditne kartice: **Datum dospeća** i **Datum obračuna** (dan u mesecu) |
| **Opis** | Bilo koje dodatne beleške o računu |
| **Omiljeno** | Prikaži račun na kontrolnoj tabli (dugme sa zvezdicom) |
| **Izuzmi iz neto vrednosti** | Izostavi račun iz podataka i izveštaja o neto vrednosti. Na investicionom računu to obuhvata i njegove hartije od vrednosti i njegovu gotovinu |
| **Poreski povlašćeno** | Samo tekući, štedni, investicioni, gotovinski, kripto i ostali računi: označi poreski povlašćen račun, kao što je RRSP, IRA ili HSA. [Poreski rezime](reports.md#tax-summary) računa odbitni prenos, kao što je uplata doprinosa, samo kada prebacuje novac na takav račun, nikada kada ga uzima sa njega. Vrsta doprinosa [penzionog plana](taxes.md#retirement-accounts) sa poreskim tretmanom računa svoje doprinose bez obzira da li je račun označen. Na investicionom računu obe polovine, gotovinska i brokerska, preuzimaju to podešavanje |

4. Klikni **Napravi račun**

Kada izmeniš postojeći račun, obrazac nudi i **Upozorenja o saldu**: iznose **Obavesti ispod** i **Obavesti iznad** koji ti šalju obaveštenje kada saldo pređe preko njih. Dugmad **Uvoz** i **Izvoz** u obrascu za izmenu uvoze QIF datoteku u račun ili izvoze njegove transakcije.

> [!TIP]
> Kada uvoziš iz programa Microsoft Money, ne moraš ručno da praviš račune ako planiraš da ih napraviš tokom uvoza. Međutim, ako prvo napraviš račune, imaš više kontrole nad tačnim nazivima, vrstama i početnim saldima.

> [!NOTE]
> Kada izabereš vrstu računa **Kredit** ili **Hipoteka**, obrazac otkriva dodatna polja za uplate, a **Imovina** prikazuje **Kategoriju promene vrednosti** i **Datum sticanja** (imovina se izostavlja iz neto vrednosti pre tog datuma). Pogledaj [Podešavanje kredita i hipoteke](#loan-and-mortgage-setup) ispod.

---

## Podešavanje kredita i hipoteke

Izbor vrste računa **Kredit** ili **Hipoteka** u [obrascu računa](#creating-an-account) otkriva poseban panel za podešavanje uplata, pa Troškovnik može da prati tvoju amortizaciju, deli svaku uplatu na glavnicu i kamatu i projektuje otplatu. Njegovim čuvanjem pravi se zakazana uplata u [Obavezama i uplatama](bills-and-deposits.md).

### Podešavanje uplata kredita

Kada praviš **Kredit**, panel **Detalji uplata kredita** traži:

| Polje | Opis |
|-------|------|
| **Iznos uplate** | Redovna uplata po kreditu |
| **Učestalost uplata** | Nedeljno, na svake 2 nedelje, dvaput mesečno, mesečno, kvartalno ili godišnje |
| **Datum prve uplate** | Datum dospeća prve zakazane uplate |
| **Uplata sa računa** | Račun sa kojeg se uplata skida (npr. tvoj tekući račun) |
| **Kategorija kamate** | Kategorija rashoda u koju se knjiži deo svake uplate koji čini kamatu |

Dok popunjavaš iznos kredita, kamatnu stopu, uplatu, učestalost i datum prve uplate, pojavljuje se **Pregled uplate** koji prikazuje delove prve uplate koji su glavnica i kamata, ukupan broj uplata i procenjeni datum otplate.

### Podešavanje hipoteke

Računi **hipoteke** nude sve što nudi kredit, plus podešavanja specifična za hipoteku u panelu **Detalji hipoteke**:

| Polje | Opis |
|-------|------|
| **Vrsta hipoteke** | **Anuitet (jednake uplate)** -- ukupna uplata je ista u svakom periodu, uključujući većinu hipoteka sa promenljivom stopom; **Kanadska fiksna stopa** -- kamata se kapitalizuje dvaput godišnje; **Linearna (stalna glavnica)** -- deo glavnice je isti u svakom periodu, a ukupna uplata opada; **Samo kamata** -- plaćaš samo kamatu, a saldo se otplaćuje na kraju |
| **Rok fiksne stope** | Koliko traje kamatna stopa ili ugovorni rok, unet kao godine plus meseci; Troškovnik može da te podseti pre njegovog isteka |
| **Period amortizacije** | Puna amortizacija, uneta kao godine plus meseci |
| **Učestalost uplata** | Mesečno, dvaput mesečno (15. i kraj meseca), na svake dve nedelje, ubrzano na svake dve nedelje, nedeljno ili ubrzano nedeljno. Ubrzane učestalosti važe samo za anuitetne hipoteke |
| **Datum prve uplate**, **Uplata sa računa**, **Kategorija kamate** | Isto kao kod kredita |
| **Šta radi dodatna otplata** | Samo linearne hipoteke: da li dodatna otplata skraćuje rok ili smanjuje ratu |

![Obrazac Novi račun za hipoteku, sa njenim detaljima hipoteke](images/account-form-mortgage.png)

Nisi siguran koju vrstu imaš? Klikni **Nisi siguran/na? Unesi nekoliko rata**, kopiraj dve ili tri uzastopne rate iz izvoda i klikni **Predloži vrstu**; Troškovnik objašnjava svoj predlog, a **Koristi ovu vrstu** ga primenjuje.

**Pregled amortizacije** prikazuje izračunati iznos uplate, **efektivnu stopu**, podelu prve uplate na glavnicu i kamatu, ukupan broj uplata, ukupnu kamatu i procenjeni datum otplate. Linearna hipoteka ili hipoteka sa samo kamatom nema fiksnu uplatu, pa se svaka rata izračunava na dan dospeća iz salda i stope.

### Naknade hipoteke

Uplata hipoteke često naplaćuje više od glavnice i kamate: osiguranje hipoteke, porez na imovinu koji zadržava kreditor ili administrativnu naknadu. Pod **Naknade hipoteke**, poslednjim odeljkom detalja hipoteke (posle podešavanja kamate i dodatnih uplata), klikni **Dodaj naknadu** za svaku od njih i unesi:

| Polje | Opis |
|-------|------|
| **Naziv naknade** | Prikazuje se kao beleška stavke naknade, na primer *Porez na imovinu* |
| **Kategorija** | Kategorija u koju se naknada knjiži. Svaka naknada treba svoju kategoriju, a to ne može biti kategorija kamate. Ukucaj novi naziv i izaberi **Napravi** da je dodaš, kao u bilo kom izboru kategorije (`Parent: Child` pravi je pod nadređenom) |
| **Obračunava se kao** | **Fiksni iznos**; **Procenat tekućeg salda**, preračunava se pri svakoj uplati pa opada kako se hipoteka otplaćuje; ili **Procenat prvobitnog salda**, zasnovan na prvobitno pozajmljenom iznosu |
| **Vrednost se odnosi na** | **Po uplati**, ili **Godišnje**, što deli vrednost na uplate u jednoj godini (godišnji porez na imovinu od 3.600 plaćen mesečno iznosi 300,00 po uplati) |

![Odeljak Naknade hipoteke u obrascu Novi račun](images/account-form-mortgage-fees.png)

Svaka naknada postaje zasebna stavka zakazane uplate hipoteke, a iznos uplate je glavnica i kamata plus sve naknade. Naknade su opcione. Da ih kasnije promeniš, otvori stranicu sa detaljima hipoteke i koristi **Izmeni naknade** u panelu **Naknade hipoteke**; čuvanjem se ažuriraju stavke sledeće uplate. Naknade koje dodaš pre podešavanja uplata hipoteke dodaju se u zakazanu uplatu kada je podesiš. Hipoteka sa naknadama može da koristi i [uparivanje uplata](#payment-matching): svaka naknada se knjiži kao zasebna stavka uparenog bankovnog zaduženja.

![Panel Naknade hipoteke na stranici sa detaljima hipoteke](images/loan-fees-panel.png)

### Uparivanje uplata

Ako tvoja banka knjiži jedno nepodeljeno zaduženje za svaku ratu hipoteke ili kredita, uključi **Upari uvezene bankovne uplate sa ovim kreditom** i unesi **Obrazac primaoca** (sa džokerom `*`, na primer `*MY BANK*`) i opcioni **Obrazac opisa**. Kada se uvezeni ili sinhronizovani bankovni red poklopi, Troškovnik ga deli na glavnicu i kamatu, knjiži kao ratu i označava zakazanu uplatu kao plaćenu, umesto da na kraju dobiješ duplikat. Na hipoteci sa [naknadama](#mortgage-fees) svaka naknada postaje zasebna stavka podele u iznosu koji naplaćuje za tu ratu, a ostatak zaduženja se deli na glavnicu i kamatu. Uključivanje ovoga isključuje automatsko knjiženje na povezanoj obavezi, jer se uparuje bankin sopstveni red.

### Vođeno podešavanje uplata

Ako si već uvezao istoriju transakcija za kredit ili hipoteku koja nema zakazanu uplatu, njen obrazac za izmenu nudi **Podesi ponavljajuće uplate**. Dijalog **Podešavanje uplata kredita** (ili **Podešavanje uplata hipoteke**) analizira tvoje postojeće transakcije i otkriva:

- **Učestalost uplata** i redovni iznos uplate
- **Podelu na glavnicu / kamatu** iz tvoje najnovije uplate
- Sve ponavljajuće uplate **dodatne glavnice**
- Procenjenu kamatnu stopu, kategoriju kamate i izvorni račun

Svaka otkrivena vrednost prikazuje se sa pokazateljem pouzdanosti, da je pregledaš i prilagodiš pre klika na **Podesi uplate**. Možeš da izabereš i **Automatski knjiži transakcije kad dospeju**.

Ako nisi siguran kako uopšte da evidentiraš uplate kredita, u obrazac je ugrađeno uputstvo koje se rasklapa, **Kako evidentirati uplate kredita**: glavnica je prenos na račun kredita, a kamata je rashod.

### Prepoznavanje dodatnih uplata

Da bi se dodatne uplate glavnice ispravno ocenjivale u planu, simulatoru i analizi **Uticaj izvršenih dodatnih uplata**, podešavanja **Prepoznavanje dodatnih uplata** u obrascu hipoteke govore Troškovniku kako ih evidentiraš. Dodatna uplata se prepoznaje kao **100% glavnica** kada se poklapa sa bilo čim od sledećeg:

- **Kategorija dodatne uplate**
- **Primalac dodatne uplate**
- **Tekst beleške dodatne uplate** (poklapanje beleške uplate bez obzira na veličinu slova)

Dovoljno je bilo koje jedno poklapanje -- ne moraš da koristiš sva tri. Stranica sa detaljima kredita nudi ista podešavanja pod **Prepoznavanje uplata**.

### Način evidentiranja kamate

Banke knjiže kamatu na različite načine, a Troškovnik čita sve njih. Podešavanje **Evidentiranje kamate** govori Troškovniku kako da pronađe deo svake uplate koji čini kamatu:

| Način | Koristi kada |
|-------|--------------|
| **Automatski (preporučeno)** | Neka Troškovnik sam otkrije stil (podrazumevano) |
| **Stavka podele uplate** | Svaka uplata je transakcija sa podelom sa stavkom glavnice i stavkom kamate |
| **Poseban rashod (glavnica je prenos)** | Kamata se knjiži kao zasebna samostalna transakcija rashoda, odvojeno od prenosa glavnice |

Periodi odloženog plaćanja sa samo kamatom pojavljuju se kao zasebni redovi u planu. Kamata se računa po svojoj kategoriji kroz celu tvoju istoriju bez obzira na konfigurisani datum početka kredita, pa raniji promet migriranog kredita nije sakriven. Ako refinansiraš uzastopno, daj **svakom refinansiranju sopstvenu kategoriju kamate** kako bi periodi ostali jasno razdvojeni. Pogledaj [alate na stranici sa detaljima kredita](reports.md#loan-detail-page-tools) da vidiš kako prepoznate dodatne uplate i kamata utiču na simulator i otkrivanje stope.

---

## Finansijske institucije

Svaki račun može da evidentira **finansijsku instituciju** koja ga vodi -- banku, brokersku kuću, kreditnu uniju ili kreditora iza računa. Institucije su zasebni zapisi, vode se pod **Alati -> Ustanove**, pa više računa može da deli jednu, a svaka institucija nosi svoj logotip.

![Stranica Finansijske institucije](images/accounts-institutions.png)

### Zašto postaviti instituciju

- **Prepoznaj račune na prvi pogled** -- Logotip i naziv institucije pojavljuju se pored računa na listi računa i na kontrolnoj tabli.
- **Grupiši povezane račune** -- Stranica Ustanove broji račune u svakoj instituciji, pa vidiš koliko si izložen bilo kojoj banci ili kreditoru.
- **Obavezno za dužničke račune** -- Institucija je **obavezna** za račune kredita i hipoteka, jer označava tvog kreditora. Za sve ostale vrste računa je opciona.

### Postavljanje ili promena institucije

1. Otvori obrazac računa kada [praviš](#creating-an-account) novi račun, ili klikni **Izmeni** na postojećem računu.
2. U polju **Institucija** izaberi postojeću instituciju ili ukucaj novi naziv da je napraviš.
3. Klikni **Napravi račun** ili **Ažuriraj račun**.

Na stranici **Finansijske institucije**, **Nova institucija** dodaje jednu sa njenim **Nazivom**, **Veb-sajtom** i opcionom dvoslovnom oznakom **Zemlje**. Logotip se automatski preuzima sa veb-sajta. Radnja **Računi** svake institucije navodi račune dodeljene njoj, gde možeš da dodaš ili ukloniš račune. Brisanjem institucije njeni računi se oslobađaju dodele, ali se ne brišu.

---

## Lista računa

Stranica Računi navodi sve tvoje račune grupisane po vrsti ili po instituciji, svaka grupa sa sopstvenim međuzbirom.

Prekidač iznad tabele, pored dugmeta za gustinu redova, bira grupisanje: **Po vrsti** (podrazumevano) ili **Po instituciji**. Institucije su navedene po nazivu, a naslov svake počinje logotipom institucije, dok se računi bez institucije skupljaju pod **Bez institucije** na kraju. [Zajednički račun](shared-access.md#joint-accounts) koji se vodi u instituciji koju ne vidiš grupisan je pod nazivom te institucije, ili pod **Institucija bez naziva** kada nema šta da se prikaže. Klikni na naslov grupe da je sklopiš; svako grupisanje pamti svoje sklopljene grupe, a grupisanje koje izabereš pamti se u ovom pregledaču.

![Stranica Računi](images/accounts-list.png)

Tabela ima ove kolone:

- **Naziv računa** -- sa ikonom računa (ili, kada je nema, logotipom institucije), omiljenom zvezdicom i opisom računa
- **Vrsta**
- **Status** -- Aktivan ili Zatvoren
- **Poslednje usaglašavanje** -- datum poslednjeg usaglašavanja računa, ili Nikad
- **Neusaglašeno** -- koliko transakcija računa još nije usaglašeno (neusaglašene ili potvrđene, bez obzira na datum): transakcije koje navodi ekran [Usaglasi](#account-reconciliation). Osvežava se kada se vratiš na stranicu, pa se usaglašavanje urađeno u drugoj kartici ili na drugom uređaju vidi i ovde
- **Saldo** -- u valuti računa; investicioni račun prikazuje svoju ukupnu vrednost, sa investicijama i gotovinom svaka u svom redu ispod nje (pri normalnoj gustini)
- **Radnje** -- **Detalji**, **Izmeni**, **Usaglasi**, **Zatvori** (ili **Ponovo otvori**) i **Obriši**

Saldo uvek ostaje vidljiv. Na užem prozoru kolone levo od njega prave mesto: dugi nazivi računa se skraćuju, a **Poslednje usaglašavanje** i **Neusaglašeno** izostavljaju se prvi, zatim **Status**, pa **Vrsta**.

Klikni na račun da otvoriš njegove transakcije. Investicioni računi otvaraju svoju [stranicu sa detaljima](#account-detail-pages), a to važi i za svaki račun ako izabereš **Prikaži njegovu kontrolnu tablu** pod **Podrazumevani prikaz računa** u [Podešavanja -> Podešavanja](settings-and-security.md#preferences). **Detalji** uvek otvaraju stranicu sa detaljima.

**Zatvori** radi bez obzira na to šta račun još drži (pogledaj [Zatvaranje računa](#closing-accounts)), a **Obriši** je dostupno samo za račune bez transakcija koje nijedna obaveza ili uplata ne koristi (pogledaj [Brisanje računa](#deleting-accounts)).

### Kartica sa rezimeom

Na vrhu stranice računa, rezime prikazuje:

- **Ukupno aktivnih računa**
- **Neto vrednost** -- imovina minus obaveze
- **Ukupna imovina** -- računi sa pozitivnim saldom, plus tržišne vrednosti investicija
- **Ukupne obaveze** -- novac koji duguješ. Kreditna kartica, kredit, hipoteka ili kreditna linija u kreditu (uplaćeno preko nule) nije dugovana, pa se njen kredit umesto toga računa u **Ukupnu imovinu**

Tri novčana iznosa izostavljaju račune koje si izuzeo iz neto vrednosti.

U [stilovima interfejsa](settings-and-security.md#theme-and-colour-theme) Folio i Pebble, bled grafikon iza **Neto vrednosti** prikazuje oblik tvoje neto vrednosti kroz celu istoriju, mesec po mesec do tekućeg meseca. To je mesečna neto vrednost koju crtaju [izveštaj o neto vrednosti](reports.md#net-worth-reports) i [grafikon neto vrednosti](dashboard.md#net-worth-chart) na kontrolnoj tabli, a ponovo se crta nakon što sačuvaš izmenu. Mesec čiji se saldi nisu mogli svi preračunati u tvoju matičnu valutu, jer nedostaje kurs, ostavlja se kao praznina, a ne crta kao pad. Grafikon nema sopstvenu skalu: iznose čitaj u izveštaju **Neto vrednost**.

Klikni **Sakrij rezime** iznad kartica da ih sklopiš i ostaviš više ekrana za listu; **Prikaži rezime** ih vraća. Izbor se pamti u ovom pregledaču.

### Filtriranje

Filteri iznad liste sužavaju koji se računi prikazuju. Na telefonu svaki filter zauzima punu širinu ekrana, a panel može da se sklopi: dodirni **Sakrij** u njegovom zaglavlju da ga sklopiš u jedan red, i **Prikaži filtere** da ga ponovo otvoriš; izbor se pamti u ovom pregledaču. Dok je sklopljen, zaglavlje broji filtere koji važe, nudi **Obriši** i prikazuje svaki kao čip koji možeš da ukloniš njegovim **X**. Na širem ekranu filteri su uvek prikazani.

- **Status** -- Prebacuj između računa **Svi**, **Aktivni** i **Zatvoreni**. Lista se otvara na **Aktivni**, pa zatvoreni računi ostaju po strani dok ih ne zatražiš; status koji izabereš se pamti, a **Obriši** vraća na **Aktivni**.
- **Vrsta računa** -- Prikaži samo izabrane vrste računa (npr. samo tekuće i štedne). Navodi samo vrste koje zaista imaš; ako ostane prazno, prikazuju se sve vrste.
- **Pretraga** -- Tekstualno polje koje filtrira račune po nazivu dok kucaš. Klikni **X** u polju da obrišeš pretragu.
- **Neto vrednost** -- Prikaži račune uključene u neto vrednost ili izuzete iz nje (prikazuje se kada si izuzeo neki račun).
- **Podeljeno sa mnom** -- Prikaži samo [zajedničke račune](shared-access.md#joint-accounts) koje drugi ljudi dele sa tobom (prikazuje se kada ih imaš).

Brojač pored filtera pokazuje koliko računa odgovara, u obliku **"X od Y računa"**. Kada filteri ne poklope ništa, radnja **Obriši filtere** vraća ih sve odjednom.

> [!NOTE]
> Tvoj izbor filtera, grupisanja i gustine redova pamti se između poseta.

Kada napustiš stranicu Računi i vratiš se, preko **Nazad** ili njene kartice, lista se odmah crta iz onoga što je poslednji put prikazivala i osvežava ispod, a stranica se vraća na mesto do kog si pomerio. Isto važi za Transakcije, Obaveze i uplate, Investicije, Izveštaje i Budžete.

---

## Stranice sa detaljima računa

**Stranica sa detaljima** računa prilagođena je njegovoj vrsti, umesto obične liste transakcija. Zaglavlje ima **Prikaži transakcije** (registar računa) i **Izmeni račun**, plus **Usaglasi** na bankovnim računima i kreditnim karticama (investicioni račun ima sopstvena dugmad, ispod), kao i strelicu pored naziva računa koja prebacuje na drugi račun, sa tvojim omiljenim na prvom mestu. Svaki račun u tom meniju nosi logotip svoje institucije (ili ikonu vrste računa kada nema instituciju), a na računaru je meni dovoljno visok da prikaže dugu listu računa bez pomeranja.

### Bankovni računi (tekući / štedni / gotovina)

Kripto novčanici takođe otvaraju ovu stranicu, sa svakim iznosom u kriptovaluti (pogledaj [Kripto novčanici](#cryptocurrency-wallets)).

- Kartice rezimea: **Trenutno stanje**, **Projektovano stanje** za 90 dana, **Priliv** i **Odliv** ovog meseca i **Prosečno stanje** u poslednjih 12 meseci; uz postavljenu kamatnu stopu i **Kamatna stopa** i **Zarađena kamata** ove godine. Ako se Priliv ili Odliv nisu mogli učitati, kartica prikazuje crticu sa objašnjenjem koje to kaže, nikada nulu.
- Grafikon **Istorija stanja**, sa **prognozom stanja za 90 dana** projektovanom iz tvojih zakazanih obaveza i uplata
- Grafikon **Novčani tok** neto toka u poslednjih 12 meseci
- **Najveće kategorije** i **Najveći primaoci** ovog meseca
- **Ponavljajući troškovi** navodi zakazane obaveze na ovom računu. Zakazane investicije pojavljuju se na računu koji plaća ili prima gotovinu. Pod **Mogući ponavljajući troškovi** izaberi **Napravi obavezu** da pretvoriš ponavljajući trošak u zakazanu obavezu.

![Stranica sa detaljima tekućeg računa](images/account-banking-detail.png)

### Kreditne kartice

- Kartice rezimea: **Trenutno stanje**, **Kreditni limit**, **Raspoloživi kredit**, **Iskorišćenost** i **Kamatna stopa**
- **Tekući ciklus izvoda**: stanje na izvodu, rashodi i uplate od izvoda, datum dospeća uplate i kada se izvod zatvara (potrebni su datumi izvoda kartice)
- **Istorija stanja**
- **Potrošnja u ovom ciklusu** po kategorijama, uključujući **kasno proknjižene, neusaglašene troškove prenete iz prethodnog ciklusa**, kako bi dugovani iznos bio tačan
- **Kamata i naknade** zaračunate ove godine
- **Kalkulator otplate** koji procenjuje koliko je potrebno da se saldo izmiri uz fiksnu mesečnu uplatu
- **Izvrši uplatu**, što beleži uplatu (stanje na izvodu, puno stanje ili proizvoljan iznos) sa tekućeg, štednog ili gotovinskog računa odmah, ili je zakazuje mesečno

![Stranica sa detaljima kreditne kartice](images/account-credit-card-detail.png)

### Imovina

- **Trenutna vrednost**, **Nabavna vrednost**, **Ukupan rast vrednosti** i **Godišnja** stopa
- Grafikon **Istorija vrednosti**
- **Ažuriraj vrednost**, da zabeležiš novu procenu vrednosti na određeni datum
- Panel **Kapital** kada je imovina povezana sa kreditom kojim je finansirana (na primer, kuća povezana sa svojom hipotekom), koji prikazuje vrednost minus preostali dug i kapital tokom vremena. Koristi **Poveži kredit** da ga povežeš

![Stranica sa detaljima imovine povezane sa njenim kreditom](images/account-asset-detail.png)

### Naknade za strane valute

Računi sa transakcijama u drugoj valuti dobijaju odeljak **Naknade za transakcije u stranoj valuti**: naknade plaćene po valuti, prikazane grafikonom tokom vremena, i listu transakcija u stranoj valuti. Oboje se izvozi u CSV, a grafikon u PNG.

### Dokumenti

Stranica sa detaljima svakog računa ima karticu **Dokumenti** za datoteke koje pripadaju računu kao celini, kao što su ugovor o računu, cenovnik naknada ili pismo od institucije. Datoteke dodaj iz kartice ili iz oblasti **Dokumenti** u obrascu za izmenu računa. Na novom računu, datoteke koje izabereš u obrascu otpremaju se kada se račun sačuva; ako neka ne uspe, račun se i dalje pravi, a poruka navodi datoteke koje treba ponovo dodati iz kartice. Skeniranje papirnog dokumenta radi kao kod [transakcija](transactions.md). Račun može da drži do 50 dokumenata.

Dokumenti su vidljivi samo vlasniku računa. Delegat ili član zajedničkog računa ne vidi karticu.

### Izvodi

Kartica **Izvodi** čuva izvode koje si usaglasio, po jedan za svaki račun i datum izvoda. Njena tabela prikazuje **Period**, **Datum izvoda**, **Saldo** i **Fajlovi** za svaki. Period traje od dana posle datuma prethodnog izvoda do sopstvenog datuma; prvi izvod prikazuje **Do** svog datuma. Izvod zabeležen bez salda prikazuje **Saldo nije zabeležen**.

- **Dodaj izvod** traži **Datum izvoda** i opciono **Stanje na izvodu**. Ako izvod sa tim datumom već postoji, Troškovnik otvara njega umesto dodavanja drugog i čuva u njemu saldo koji si uneo.
- Proširi red da vidiš njegove datoteke i dodaš još. Izvod drži do 10 datoteka.
- Koristi radnje izmene i brisanja u redu da promeniš izvod ili ga ukloniš. Brisanjem izvoda trajno se brišu i njegove datoteke.

Završetak [usaglašavanja](#account-reconciliation) beleži izvod za njegov datum i saldo, pa se kartica popunjava dok usaglašavaš.

### Investicije (brokerski račun)

Stranica sa detaljima investicionog računa je prikaz [Investicija](investments.md) za samo taj račun: njegov **Rezime portfolija**, **Raspodela imovine**, **Vrednost portfolija tokom vremena**, pozicije, njegov **Prihod od investicija** ove godine (dividende i kamata, i ostvareni dobici), kao i brokerski i gotovinski registri para iza prekidača. Zaglavlje ima **Osveži** za preuzimanje najnovijih cena, **Otvori u investicijama** i **Izmeni račun**.

U [stilu interfejsa](settings-and-security.md#theme-and-colour-theme) Pebble, blok **Ukupna vrednost portfolija** je i grafikon vrednosti računa kroz celu istoriju, koji se prostire iza blokovskih iznosa i crta kao grafikon portfolija u [glavnom delu kontrolne table](dashboard.md#dashboard-hero), sa označenim najvišom i najnižom tačkom. Prikazuje tvoje hartije od vrednosti bez gotovine pored njih, u valuti računa, jednu tačku mesečno do danas, pa može da se završi ispod **Ukupne vrednosti portfolija** kada račun drži gotovinu. Mesec koji nije mogao da se proceni, jer nedostaje cena ili kurs, ostavlja se kao praznina.

![Stranica sa detaljima investicionog računa](images/account-investment-detail.png)

---

## Stranica sa detaljima kredita i hipoteke

Računi kredita, hipoteke i kreditne linije imaju **stranicu sa detaljima** sa rasporedom uplata i alatima za otplatu. Otvori je radnjom reda **Detalji** [na listi](#account-list) ili iz panela računa pored njegovog registra.

![Stranica sa detaljima auto kredita](images/loan-detail-page.png)

### Kartice rezimea

Za kredite i hipoteke, vrh stranice prikazuje niz kartica rezimea:

| Kartica | Značenje |
|---------|----------|
| **Trenutni saldo** | Iznos koji se još duguje |
| **Prvobitni iznos** | Početni saldo (ili iznos izveden iz istorije) |
| **Kamatna stopa** | Godišnja stopa; hipoteke sa kanadskom fiksnom stopom prikazuju i efektivnu stopu |
| **Uplata** | Redovan iznos uplate i njena učestalost (za linearnu hipoteku, **Sledeća rata** i njen datum dospeća) |
| **Proc. otplata** | Kada se projektuje da će kredit biti potpuno otplaćen |
| **Proc. preostala kamata** | Kamata koja tek treba da se plati kroz preostali raspored |

Ispod kartica, stranica uključuje **Raspored kredita** grupisan po mesecima sa stvarnom kamatom po redu, grafikon **Vremenska linija otplate**, interaktivni **Simulator dodatnih uplata** sa **Sačuvanim scenarijima** i grafikonom poređenja scenarija, analizu **Uticaj izvršenih dodatnih uplata** (Past Impact) i vremensku liniju **Istorija stopa** koja može da se izmeni, sa **Otkrij vrstu hipoteke**. Panel **Uparivanje uplata** prikazuje pravilo [uparivanja uplata](#payment-matching) povezano sa kreditom (ili nudi **Napravi jedno**), navodi rate koje je izmirilo i nudi **Obradi istoriju** da pokrene pravilo nad onim što si već uvezao. Na hipoteci, panel **Naknade hipoteke** navodi [naknade](#mortgage-fees) koje njena uplata naplaćuje i nudi **Izmeni naknade**. **Izvezi PDF** čuva celu stranicu kao PDF. Raspored, istorija stopa i poređenje scenarija **izvoze se u CSV**, a grafikon poređenja otplate izvozi se u **PNG**. Pogledaj [Alati stranice sa detaljima kredita](reports.md#loan-detail-page-tools) za potpun opis svakog alata.

![Simulator dodatnih uplata na hipoteci, sa poređenjem sačuvanih scenarija](images/account-mortgage-simulator.png)

### Kreditna linija

Pošto se kreditna linija obnavlja, a ne amortizuje do fiksne otplate, njena stranica sa detaljima prikazuje **prikaz obnovljivog salda** umesto plana amortizacije:

- **Trenutni saldo** -- Iznos koji je trenutno povučen
- **Kreditni limit** i **Raspoloživi kredit** -- Prikazuju se kada je postavljen kreditni limit
- **Iskorišćenost %** -- Deo limita koji je u upotrebi, obojen tako da označi visoku iskorišćenost
- **Najviši saldo** -- Najviši dostignut saldo (prikazuje se kada limit nije postavljen)
- **Istorija stanja** -- Grafikon salda tokom vremena, koji broji i povlačenja i otplate

![Stranica sa detaljima kreditne linije](images/account-line-of-credit-detail.png)

---

## Kripto novčanici

Račun **Kripto novčanik** evidentira kripto novčanik onako kako tekući račun evidentira bankovni račun: registar transakcija u kriptovaluti, prenose na i sa tvojih drugih računa, zakazane transakcije, usaglašavanje i saldo koji se računa u tvoju neto vrednost.

Svaki račun novčanika drži **jednu kriptovalutu**, valutu računa, baš kao što bankovni račun drži jednu valutu. Zato saldo može da se preračuna, sabere i prikaže u izveštajima kao saldo bilo kog drugog računa. Hardverski novčanik ili novčanik na berzi koji drži više kriptovaluta je u Troškovniku više računa, po jedan za svaku, na primer *Ledger BTC* i *Ledger ETH*.

### Pre nego što počneš

Valuta novčanika je valuta vrste **Kriptovaluta**, kao što je `BTC`. Prvo dodaj kriptovalutu na stranici Valute, sa simbolom cene sa kog se preuzima njen kurs; pogledaj [Kriptovalute](currency-management.md#cryptocurrencies).

### Pravljenje računa novčanika

1. Na stranici **Računi** klikni **+ Novi račun**
2. Unesi **Naziv računa** i izaberi **Kripto novčanik** kao **Vrstu računa**
3. Izaberi kriptovalutu pod **Valuta**. Za kripto novčanik lista prikazuje samo tvoje kriptovalute (a za svaku drugu vrstu računa samo obične valute)
4. Unesi **Početni saldo** u kriptovaluti, ako novčanik već drži nešto, i klikni **Napravi račun**

![Obrazac Novi račun za kripto novčanik koji drži bitcoin](images/create-account-form-crypto.png)

Ako još nemaš nijednu kriptovalutu, obrazac to kaže i vodi na stranicu Valute; kada tamo dodaš kriptovalutu, vrati se na obrazac i biće na listi. Novčanik nema **Kreditni limit** ni **Kamatnu stopu**. Njegova valuta je, kao i kod svakog računa, zaključana čim račun dobije transakcije.

### Šta radi račun novčanika

Novčanik otvara istu [stranicu sa detaljima](#account-detail-pages) kao tekući račun, sa svojim saldom, istorijom stanja, prilivom i odlivom i najvećim kategorijama i primaocima, sve u kriptovaluti.

![Stranica sa detaljima bitcoin novčanika](images/account-crypto-detail.png)

I svuda drugde radi kao bankovni račun:

- **Registar, prenosi i zakazane transakcije** -- beleži šta trošiš iz njega, premeštaj kriptovalutu na i sa svojih drugih računa i zakaži redovne kupovine u [Obavezama i uplatama](bills-and-deposits.md)
- **Usaglašavanje** -- usaglasi novčanik sa saldom koji prikazuje softver tvog novčanika ili berza (pogledaj [Usaglašavanje računa](#account-reconciliation))
- **Neto vrednost i izveštaji** -- saldo se preračunava u tvoju matičnu valutu po kursu kriptovalute za svaki datum, na kontrolnoj tabli, u neto vrednosti i u svakom izveštaju. Ako kriptovaluta nema kurs, njena vrednost se prikazuje kao nepoznata, a stranica navodi kurs koji nedostaje; nikada se ne računa kao nula

Novčanik nije bankovni račun na tri načina: ne može da se poveže sa [sinhronizacijom banke](settings-and-security.md#bank-sync), ne nudi se kao račun za finansiranje investicione transakcije (trgovanje se izmiruje u običnoj valuti), a kada se deli kao [zajednički račun](shared-access.md#which-account-types-can-be-written-to), druga osoba može da ga čita, ali ne i da upisuje u njega. QIF izvoz ga zapisuje kao račun imovine (`!Type:Oth A`), jer QIF nema vrstu novčanika.

### Kupovina kriptovalute

Kupovina kriptovalute novcem iz tvoje banke je [prenos](transactions.md#transfers-between-accounts) sa bankovnog računa na novčanik:

1. U obrascu transakcije klikni **Prenos**, izaberi svoj bankovni račun kao **Sa računa**, a novčanik kao **Na račun**
2. Unesi **Iznos prenosa** koji si platio, u valuti bankovnog računa (na primer `1,700.00` CAD)
3. Unesi kriptovalutu koja je stigla u **Primljeni iznos** (na primer `0.01249993` BTC). Troškovnik ga popunjava iz kursa; promeni ga u ono što je zaista stiglo u novčanik
4. Klikni **Napravi prenos**

Oba iznosa se beleže, pa se kurs koji si zaista platio čuva uz transakciju (pogledaj [Prenosi između valuta](transactions.md#cross-currency-transfers)). Prodaja kriptovalute je isti prenos u suprotnom smeru, sa novčanika na bankovni račun, sa novcem koji je stigao kao **Primljeni iznos**.

### Trošenje kriptovalute

Plaćanje nečega kriptovalutom je obična transakcija na novčaniku: izaberi primaoca i kategoriju i unesi iznos u kriptovaluti (na primer `0.00043210` BTC za kafu). U tvoje izveštaje o potrošnji stiže preračunato po kursu tog dana.

### Slanje kriptovalute sa mrežnom naknadom

Kada šalješ kriptovalutu, mrežna naknada takođe napušta novčanik, ali ne stiže na drugu stranu. Evidentiraj slanje kao [transakciju sa podelom](transactions.md#split-transactions) na novčaniku sa dve stavke:

| Stavka | Vrsta | Iznos (u kriptovaluti) |
|--------|-------|------------------------|
| Ono što drugi račun prima | **Prenos** na drugi račun | `-0.00500000` |
| Mrežna naknada | **Kategorija**, na primer *Naknade: Mrežna naknada* | `-0.00002500` |

**Ukupan iznos** je sve što je napustilo novčanik, ovde `-0.00502500`. Kada je drugi račun u drugoj valuti, na primer prodaja kriptovalute na tvoj tekući račun, stavka prenosa traži i **Primljeni iznos** u valuti tog računa (`650.00` CAD); između dva novčanika iste kriptovalute, drugi novčanik jednostavno prima iznos stavke prenosa.

![Podela na bitcoin novčaniku: prenos na tekući račun i mrežna naknada](images/crypto-transfer-fee-split.png)

> [!TIP]
> U izboru kategorije, ako ukucaš `Fees: Network fee` i izabereš **Napravi**, pravi se kategorija *Mrežna naknada* pod *Naknade*, pa se naknade svih novčanika sabiraju na jednom mestu u tvojim izveštajima.

### Preciznost

Iznosi u kriptovaluti čuvaju do **osam decimala**, pa se mrežna naknada od 2.500 satošija unosi kao `0.00002500` BTC i čuva takva kakva jeste. **Broj decimala** kriptovalute je podrazumevano osam i može da se postavi niže na [stranici Valute](currency-management.md#what-you-can-change); najmanji iznos koji novčanik drži je jedna jedinica poslednjeg mesta, satoši (`0.00000001`) za bitcoin. Iznos sa više decimala nego što kriptovaluta ima odbija se porukom koja navodi valutu i njene decimale, nikada se ne zaokružuje umesto tebe. Obične valute su nepromenjene: zadržavaju uobičajene dve decimale (ili svoj standardni broj).

> [!NOTE]
> **Račun novčanika ili kripto hartija od vrednosti?** Račun novčanika je za kriptovalutu koju trošiš i premeštaš: vodi registar u kriptovaluti i tretira je kao novac. Ako kriptovalutu držiš kao investiciju i želiš njenu istoriju cena, dobitke i gubitke, osnovicu troška i mesto u raspodeli imovine, prati je umesto toga kao [kripto hartiju od vrednosti](investments.md#cryptocurrency) na investicionom računu; količine hartije od vrednosti takođe imaju do osam decimala.

---

## Izmena i zatvaranje računa

### Izmena

Klikni **Izmeni** na bilo kom računu na listi, ili **Izmeni račun** na njegovoj stranici sa detaljima, da otvoriš obrazac **Izmena računa**. Sva polja iz pravljenja računa mogu da se ažuriraju, osim valute kada račun ima transakcije. Za kredite i hipoteke, promena **Uplata sa računa** premešta predstojeće zakazane uplate i pravilo uparivanja uplata na novi račun.

### Zatvaranje računa

Kada račun više nije aktivan (npr. zatvorio si bankovni račun), možeš da ga zatvoriš u Troškovniku:

1. Klikni **Zatvori** na računu u listi
2. Potvrdi u dijalogu **Zatvori račun**

Račun ne mora da bude na nuli da bi se zatvorio. Ako još ima saldo (nekoliko centi kamate koje nikad nisi premestio ili iznos koji se još duguje na kartici koju si otkazao), dijalog prikazuje saldo. Taj saldo ostaje u zatvorenom računu i nastavlja da se računa u tvoju neto vrednost, kartice rezimea na stranici Računi i iskorišćenost kredita. Kreditni limit zatvorene kartice se više ne računa, pa se saldo koji se na njoj još duguje prikazuje kao potpuno iskorišćen kredit i podiže tvoju ukupnu iskorišćenost. Zatvoreni račun ne može da se menja, pa ako ne želiš da se njegov saldo računa, izmeni račun i uključi **Izuzmi iz neto vrednosti** pre zatvaranja. Da kasnije promeniš saldo, ponovo otvori račun, evidentiraj transakciju i ponovo ga zatvori.

Investicioni račun može da se zatvori sa hartijama od vrednosti u njemu. One ostaju u zatvorenom računu zajedno sa gotovinom i nastavljaju da se računaju u tvoju neto vrednost i zbirove portfolija po trenutnoj tržišnoj ceni. Da ih izostaviš iz neto vrednosti, uključi **Izuzmi iz neto vrednosti** pre zatvaranja računa. Udeli ostaju kakvi jesu dok ponovo ne otvoriš račun: unos koji bi ih dodao, uklonio, podelio ili preneo se odbija.

Jedna stvar i dalje sprečava zatvaranje, jer bi promenila račun nakon što je zatvoren: **transakcija sa budućim datumom**. Prvo je obriši ili poništi.

Zatvoreni računi su sakriveni iz padajućih lista transakcija i iz podrazumevanog prikaza **Aktivni** na listi računa, a pojavljuju se pod filterom **Zatvoreni**, ali se njihovi istorijski podaci čuvaju za izveštavanje. Transakcija koja već koristi zatvoreni račun i dalje ga prikazuje kada otvoriš transakciju, uključujući račun sa kog je ili na koji je plaćena investiciona trgovina. Klikni **Ponovo otvori** da račun ponovo postane aktivan. Zatvaranje ili ponovno otvaranje investicionog računa deluje na obe njegove knjige.

### Brisanje računa

Troškovnik odbija da obriše račun koji nešto drugo još koristi. Poruka daje broj za svaku vrstu stavki, sa vezom do mesta gde možeš da ih vidiš: transakcije, investicione transakcije, pozicije, obaveze i uplate, stavke budžeta, veze sinhronizacije banke, integracije deljenih troškova, GEM strategije, povezani računi kredita, pravila, prilagođeni izveštaji, investicioni izveštaji, profili potvrda iz e-pošte, Monte Karlo scenariji i budžeti. Provera zakazanih transakcija obuhvata obavezu ili uplatu plaćenu sa računa, prenos na njega, investiciju finansiranu sa njega i stavku podele (ili stavku podele izmenjene predstojeće pojave) koja prenosi na njega. Ako račun ima transakcije, moraš ili prvo da obrišeš transakcije ili umesto toga da zatvoriš račun. Ako ga koristi obaveza ili uplata, prvo obriši taj raspored ili ga promeni na drugi račun, ili umesto toga zatvori račun. Sopstvena zakazana uplata kredita ili hipoteke je izuzetak: briše se zajedno sa računom. Brisanjem investicionog računa brišu se obe njegove knjige.

---

## Usaglašavanje računa

Usaglašavanje ti pomaže da proveriš da se tvoji zapisi u Troškovniku poklapaju sa izvodom iz banke.

![Usaglašavanje računa sa izvodom](images/account-reconciliation.png)

### Kako se usaglašava

1. Klikni **Usaglasi** na računu u listi (ili na njegovoj stranici sa detaljima)
2. U **Početak usaglašavanja** unesi **Datum izvoda** i **Završno stanje na izvodu** iz svoje banke, pa klikni **Počni usaglašavanje**. Ispod salda Troškovnik prikazuje završno stanje prethodnog izvoda (najnoviji izvod zabeležen pre ovog datuma), da ga možeš uporediti sa početnim stanjem odštampanim na novom izvodu. Prethodni izvod zabeležen bez salda to kaže
3. Navode se **Neusaglašene transakcije** do datuma izvoda. Štikliraj svaku koja se pojavljuje na tvom izvodu (pomažu **Izaberi sve** i **Ne izaberi nijedan**); transakcije koje su već potvrđene počinju štiklirane
4. Prati rezime: **Stanje na izvodu** (sa završnim stanjem prethodnog izvoda ispod), **Usaglašeno stanje**, zbir **Izabrano** i **Razlika**
5. Kada je razlika nula, klikni **Završi usaglašavanje**. Štiklirane transakcije postaju **Usaglašeno**

Dok usaglašavaš, možeš da sortiraš po bilo kojoj koloni, **Grupiši po prilivu i odlivu novca** sa međuzbirom za svaku grupu, izmeniš ili obrišeš red i **Dodaj transakciju** za onu koja nedostaje. Redovi označeni sa **Propušteno** datirani su na ili pre izvoda koji si već usaglasio; redovi označeni sa **Dospelo** čekaju duže od ciklusa jednog izvoda.

Kada izabereš račun i **Datum izvoda**, na svakom koraku se pojavljuje panel **Fajlovi sa izvoda**. Koristi **Dodaj datoteke izvoda** da u bilo kom trenutku čuvaš PDF ili skenove izvoda uz račun; dodavanjem datoteke beleži se izvod za taj datum. Završetak usaglašavanja takođe ga beleži, sa **Završnim stanjem na izvodu**. Poslednji korak ima **Prikaži izvode ovog računa**, što otvara karticu [Izvodi](#statements) računa.

Kada završiš usaglašavanje kreditne kartice ili kreditne linije, Troškovnik nudi da ažurira sledeću pojavu njene zakazane uplate na usaglašeni saldo (**Ažuriraj sledeće plaćanje**), ili da napravi novu (**Napravi zakazano plaćanje**).

Računi sa transakcijama koje predugo čekaju na usaglašavanje prikazuju značku usaglašavanja u zaglavlju, koja vodi pravo na usaglašavanje tog računa.

> [!TIP]
> Da zaštitiš usaglašene izvode od slučajnih izmena, uključi **Zaključaj usaglašene transakcije** u [Podešavanja -> Podešavanja](settings-and-security.md#preferences). Bez toga, Troškovnik upozorava pre izmene koja bi promenila datum ili iznos usaglašene transakcije.

### Status transakcije

| Status | Značenje |
|--------|----------|
| **Neusaglašeno** | Nova transakcija, još nije na izvodu |
| **Potvrđeno** | Poklapa se sa stavkom na bankovnom izvodu |
| **Usaglašeno** | Potvrđeno završenim usaglašavanjem |
| **Poništeno** | Otkazana transakcija; više ne pomera saldo |

---

## Omiljeni računi

Označi račune kao omiljene da ti ostanu na dohvat ruke na kontrolnoj tabli i na stranici Transakcije:

1. Na listi računa klikni ikonu zvezdice pored računa (ili uključi **Omiljeno** u obrascu računa)
2. Račun će se pojaviti u vidžetu [Omiljeni računi](dashboard.md#favourite-accounts) na kontrolnoj tabli, kao [dugme iznad liste Transakcije](transactions.md#switch-between-favourite-accounts) i na vrhu liste računa u filterima stranice Transakcije

---

## Parovi investicionih računa

Kada praviš **Investicioni** račun sa uključenom opcijom **Napravi kao par gotovina + brokerski (preporučeno)**, Troškovnik pravi dve povezane knjige:

1. **Brokerski** -- Drži tvoje hartije od vrednosti (akcije, ETF-ove, uzajamne fondove, obveznice itd.)
2. **Gotovina** -- Prati gotovinski saldo unutar brokerskog računa i tu stižu prenosi unutra i napolje

Par se pojavljuje kao **jedan račun** na listi računa, u izborima, izveštajima i na kontrolnoj tabli, pod imenom koje si mu dao, sa ukupnom vrednošću i investicijama i gotovinom prikazanim ispod. Kada kupuješ hartije od vrednosti, gotovinski saldo se smanjuje. Kada prodaješ ili primaš dividende, gotovinski saldo se povećava. Usaglašavanje investicionog računa usaglašava njegovu gotovinsku knjigu. Obrazac za izmenu dopire do početnog salda, broja računa i opisa gotovinske knjige u svom odeljku **Gotovinski račun**.

Klik na investicioni račun na listi otvara njegovu [stranicu sa detaljima](#investments-brokerage); njegov **Prikaži transakcije** otvara stranicu [Investicije](investments.md) filtriranu na taj račun.

> [!IMPORTANT]
> **Za korisnike programa Microsoft Money:** U programu Microsoft Money investicioni računi sadrže i hartije od vrednosti i gotovinu u jednom računu. U Troškovniku su oni podeljeni na dve povezane knjige. Pri uvozu, QIF parser to rešava automatski -- izvoz "Investment" mapira se na brokersku knjigu, a izvoz "Regular" na gotovinsku knjigu.

---

## Računi u više valuta

Svaki račun ima određenu valutu. Ako imaš račune u različitim valutama:

- Transakcije na tom računu beleže se u valuti računa (transakcija može da se unese u drugoj valuti i preračuna; pogledaj [Transakcije](transactions.md#foreign-currency-transactions))
- Kontrolna tabla i izveštaji preračunavaju salde u tvoju matičnu valutu po najnovijim kursevima
- Prenosi između valuta beleže oba iznosa i efektivni kurs

Za više detalja pogledaj [Upravljanje valutama](currency-management.md).
