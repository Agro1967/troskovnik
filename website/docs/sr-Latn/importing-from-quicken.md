# Uvoz iz programa Quicken

Ovo je potpuni vodič za prelazak sa programa Quicken na Troškovnik pomoću QIF izvoza. Obuhvata izvoz iz programa Quicken, pripremu podataka i uvoz u Troškovnik. Za uvoz iz drugih izvora pomoću CSV ili OFX/QFX datoteka vidi [Uvoz transakcija](importing-transactions.md). Za prelazak sa programa Microsoft Money vidi [Uvoz iz programa Microsoft Money](importing-from-microsoft-money.md).

---

## Pregled

Quicken za izvoz podataka koristi QIF (Quicken Interchange Format). Troškovnik sadrži sveobuhvatan čarobnjak za QIF uvoz koji obrađuje:

- Redovne bankarske transakcije (tekući račun, štedni račun, kreditne kartice)
- Investicione transakcije (kupovina, prodaja, dividende, podele, reinvestiranja)
- Podeljene transakcije (više kategorija u jednoj transakciji)
- Prenose između računa
- Pravljenje i mapiranje kategorija (uz podršku za hijerarhiju razdvojenu dvotačkom)
- Definicije oznaka iz Quicken sistema oznaka
- Pravljenje i mapiranje hartija od vrednosti
- Izvoze cele datoteke sa više računa (svi računi u jednoj QIF datoteci)

Troškovnik automatski prepoznaje da li je QIF datoteka izvoz jednog računa ili izvoz cele datoteke i u skladu s tim prilagođava čarobnjak za uvoz. Prenosne `.qmtf` datoteke programa Quicken za Mac su QIF pod drugom ekstenzijom, sa zaglavljima odeljaka velikim slovima i Mac oznakama kraja reda; Troškovnik ih čita potpuno isto kao `.qif` datoteku.

---

## Važna ograničenja

> [!WARNING]
> **Transakcije sa budućim datumom nisu podržane**
>
> Troškovnik ne podržava uvoz transakcija sa budućim datumom. QIF izvoz programa Quicken podrazumevano koristi krajnji datum u dalekoj budućnosti, koji obuhvata zakazane i buduće transakcije. **Pri izvozu uvek postavi datum "do" na današnji datum** da ih isključiš. Ako treba da očistiš datoteku koja je već izvezena sa budućim transakcijama, vidi [Uklanjanje transakcija sa budućim datumom](#removing-future-dated-transactions).

---

## Deo 1: Izvoz iz programa Quicken

Quicken nudi dva načina da svoje podatke izvezeš kao QIF datoteke.

### Izvoz jednog računa

Izvezi jedan po jedan račun:

1. U programu Quicken izaberi račun koji želiš da izvezeš
2. Idi na **File > Export > QIF File**
3. **Važno:** Promeni datum **"to"** na **današnji datum**. Quicken ga podrazumevano postavlja na datum u dalekoj budućnosti (npr. 31/12/2099), što obuhvata zakazane transakcije i transakcije sa budućim datumom koje Troškovnik ne može da uveze.
4. Izaberi transakcije koje će biti uključene
5. Sačuvaj `.qif` datoteku pod opisnim nazivom (npr. `Chequing.qif`, `Visa.qif`)
6. Ponovi za svaki račun

![Quicken dijalog za QIF izvoz — promeni istaknuti datum "to" na današnji datum](images/quicken-qif-export.png)

> **Investicioni računi:** Za razliku od programa Microsoft Money, QIF izvoz programa Quicken za investicione račune uključuje i transakcije sa hartijama od vrednosti i gotovinske transakcije u jednoj datoteci. Ne moraš da izvoziš dvaput.

### Izvoz cele datoteke (svi računi)

Izvezi celu Quicken datoteku podataka odjednom:

1. U programu Quicken idi na **File > Export > QIF File**
2. Izaberi **All Accounts** (ili izaberi više računa)
3. **Važno:** Promeni datum **"to"** na **današnji datum**. Quicken ga podrazumevano postavlja na datum u dalekoj budućnosti (npr. 31/12/2099), što obuhvata zakazane transakcije i transakcije sa budućim datumom koje Troškovnik ne može da uveze. Postavi ga na današnji datum da izvezeš samo prošle i sadašnje transakcije.
4. Proveri da su kategorije i oznake uključene u izvoz
5. Sačuvaj `.qif` datoteku

![Quicken dijalog za QIF izvoz — promeni istaknuti datum "to" na današnji datum](images/quicken-qif-export.png)

Izvoz cele datoteke daje jednu QIF datoteku koja sadrži:

- **Definicije kategorija** (odeljci `!Type:Cat`) -- tvoja puna hijerarhija kategorija sa poreskim oznakama (**Include on Tax Reports**) i TXF brojevima poreskih rasporeda (poreski obrazac i linija kategorije)
- **Definicije oznaka** (odeljci `!Type:Tag`) -- tvoje Quicken oznake
- **Blokovi računa** (odeljci `!Account`) -- transakcije svakog računa grupisane zajedno
- **Podaci o transakcijama** -- sve transakcije na svim uključenim računima

### Koji način izvoza koristiti

| Način | Najbolje za | Prednosti | Mane |
|--------|-----------|------------|---------------|
| **Jedan račun** | Selektivni prelazak, uvoz određenih računa | Potpuna kontrola nad tim šta se uvozi; može se uvoziti određenim redosledom | Povezivanje prenosa mora da se reši kroz odvojene uvoze |
| **Cela datoteka** | Potpun prelazak sa programa Quicken | Jedna datoteka, jedan uvoz; prenosi se automatski povezuju; kategorije i oznake su uključene | Sve ili ništa |

---

## Deo 2: Priprema QIF datoteka

### Uklanjanje transakcija sa budućim datumom

Najlakše rešenje je da **ponovo izvezeš iz programa Quicken** sa datumom "do" postavljenim na danas. Pojedinosti vidi u [Izvoz cele datoteke](#full-file-export-all-accounts).

Ako radije popravljaš već izvezenu datoteku, otvori je u uređivaču teksta (Notepad, VS Code itd.) i obriši sve transakcije sa budućim datumima. Svaka transakcija izgleda ovako:

```
D3/14/2026
T-45.00
PGrocery Store
LFood:Groceries
^
```

Red `D` je datum, a `^` označava kraj transakcije. Obriši ceo blok (od `D` do `^`) za svaku transakciju sa datumom posle današnjeg, pa sačuvaj datoteku.

---

## Deo 3: Uvoz QIF datoteka jednog računa

Idi na **Alati > Uvoz transakcija** da počneš.

### Preporučeni redosled uvoza

Ako uvoziš više QIF datoteka sa po jednim računom, redosled je bitan za povezivanje prenosa. Uvozi ovim redom:

```
1. Asset Accounts
      |
2. Bank, Credit Card and Line of Credit Accounts (Home Currency)
      |
3. Bank, Credit Card and Line of Credit Accounts (Foreign Currency)
      |
4. Investment Accounts
```

Troškovnik uparuje prenose na čekanju iz prethodno uvezenih datoteka, pa uvoz računa sa najviše odlaznih prenosa prvo obezbeđuje ispravno povezivanje.

> **Savet:** Izaberi sve svoje QIF datoteke odjednom za grupni uvoz. Troškovnik ih obrađuje redom i usklađuje uparivanje prenosa između datoteka.

### Korak 1: Otpremanje QIF datoteka

![Čarobnjak za uvoz: otpremi svoje datoteke](images/import-upload-step.png)

1. Klikni oblast za otpremanje ili prevuci svoje QIF datoteke na nju
2. Možeš izabrati **više datoteka** odjednom za grupni uvoz
3. Troškovnik analizira svaku datoteku i izdvaja:
   - Vrstu računa prepoznatu iz QIF zaglavlja
   - Broj transakcija
   - Period transakcija
   - Pronađene kategorije (uključujući hijerarhiju razdvojenu dvotačkom)
   - Navedene račune za prenos
   - Pronađene hartije od vrednosti (za investicione datoteke)

### Korak 2: Izbor odredišnog računa

Za svaku QIF datoteku navedi u koji Troškovnik račun treba uvesti transakcije.

![Izbor odredišnog računa](images/import-select-account.png)


<a id="file-information"></a>

#### Podaci o datoteci

Siva informativna kutija prikazuje:
- **Datoteka:** Naziv datoteke koja se uvozi
- **Transakcije:** Broj pronađenih transakcija
- **Period:** Datumi najranije i najkasnije transakcije
- **Prepoznat tip:** Vrsta računa iz QIF zaglavlja (npr. Tekući račun, Investicioni, Kreditna kartica)


<a id="selecting-an-account"></a>

#### Izbor računa

Izaberi iz padajuće liste **Uvezi na račun**:
- Za **investicione QIF datoteke** (prepoznat tip: Investicioni) prikazani su samo brokerski računi, a plava napomena to navodi
- Za **redovne QIF datoteke** prikazani su svi računi koji nisu brokerski

> **Automatsko uparivanje:** Troškovnik automatski uparuje nazive QIF datoteka sa nazivima računa, pa `Visa.qif` završava na tvom računu "Visa". Kad se više datoteka otpremi zajedno, svaka dobija sopstvenu padajuću listu; datoteke uparene po nazivu prikazane su zeleno, a pretpostavke žuto.

![Izbor odredišnih računa za više QIF datoteka](images/import-select-account-bulk.png)


<a id="creating-a-new-account"></a>

#### Pravljenje novog računa

Ako odredišni račun ne postoji:

1. Klikni **+ Napravi novi račun** (**+ Napravi novi** za datoteku u grupnom uvozu)
2. Popuni **Naziv računa** (unapred popunjen iz naziva datoteke), **Vrsta računa** i **Valuta**
3. Klikni **Napravi**

Novi račun se automatski bira kao odredište. Pravljenjem računa vrste **Investicioni** pravi se njegov povezani par gotovinskog i brokerskog računa; investiciona datoteka ide na brokersku stranu.


<a id="date-format"></a>

#### Format datuma

Troškovnik prepoznaje format datuma iz datuma u datoteci, uključujući Quicken datume dopunjene razmacima. Za datoteku jednog računa ne postoji ručna izmena, pa ako se datumi zamene (dan i mesec), ponovo izvezi iz programa Quicken sa sistemskim formatom datuma postavljenim na format koji očekuješ. Izvoz cele datoteke ima padajuću listu **Format datuma** na koraku pregleda (vidi [Deo 4](#part-4-importing-a-full-file-qif-export)).

> **Quicken posebnost datuma:** Quicken može da dopuni jednocifrene dane razmacima (npr. `2/ 4/19` umesto `2/4/19`). Troškovnik ovo obrađuje automatski.

### Korak 3: Mapiranje kategorija

Quicken koristi putanje kategorija razdvojene dvotačkom (npr. `Food:Groceries`, `Auto:Fuel`, `Fees & Charges:Bank Fee`). Troškovnik automatski analizira ovu hijerarhiju i uparuje svaku putanju sa tvojim postojećim kategorijama.

![Mapiranje kategorija za Quicken datoteku: nova kategorija ispod postojeće nadređene](images/import-quicken-map-categories.png)

Rezimirana linija broji kategorije koje traže pažnju i upareno, a prikazuju se u tri grupe:

1. **Traži pažnju** (žuti okvir) -- Kategorije koje nisu mogle automatski da se upare. Traže tvoj unos.
2. **Automatski upareno sa kreditnim računima** (prikazano raširено) -- Upareno sa nazivima kreditnih ili hipotekarnih računa (uvozi se kao uplate na kreditni račun).
3. **Automatski upareno sa kategorijama** (skupljeno) -- Uspešno upareno sa postojećim kategorijama u Troškovniku. Klikni **Prikaži automatski upareno sa kategorijama: *n*** da ih pregledaš ili izmeniš.

Za putanju sa dvotačkom koju Troškovnik ne može da upari, red dolazi već popunjen da napravi poslednji nivo ispod njegove nadređene: `Auto:Parking` predlaže novu kategoriju "Parking" ispod postojeće "Auto", ili ispod nove nadređene "Auto" ako je nemaš. Prihvati predlog ili ga promeni. Za svaku neuparenu kategoriju možeš da:
- **Mapiraj na postojeće** -- Izaberi postojeću kategoriju u Troškovniku
- **Ili napravi novo** -- Unesi naziv nove kategorije, pa izaberi **Nadređena kategorija** (ili **+ Napravi novu nadređenu...**)
- **Preskoči** -- Ostavi padajuću listu na **Preskoči (bez kategorije)**; kategorizuj kasnije
- **Ovo je otplata kredita** -- Označi da se transakcije kategorije uvezu kao uplate na postojeći kredit, ili na novi kredit koji imenuješ sa njegovom vrstom, ustanovom i početnim iznosom


<a id="automatic-category-hierarchy-creation"></a>

#### Automatsko pravljenje hijerarhije kategorija

Kad Troškovnik pravi nove kategorije iz Quicken putanja razdvojenih dvotačkom:

1. Prepoznaje odnos nadređeno-podređeno iz dvotačke kao separatora
2. Pravi nadređenu kategoriju ako ne postoji
3. Pravi podređenu kategoriju ispod ispravne nadređene
4. Uklanja duplikate nadređenih kategorija kroz više podređenih

Na primer, uvoz kategorija `Food:Groceries`, `Food:Restaurants` i `Food:Coffee` pravi jednu nadređenu "Food" sa tri podređene.

### Korak 4: Mapiranje hartija od vrednosti

Ovaj korak se pojavljuje samo za investicione QIF datoteke koje sadrže reference na hartije od vrednosti.

![Mapiranje hartija od vrednosti](images/import-map-securities.png)

Kad stigneš do ovog koraka, Troškovnik traži svaku hartiju od vrednosti koju nije mogao da upari sa nekom tvojom (dok radi, prikazuje se linija "Pretraga hartija od vrednosti...") i popunjava ono što nađe. Red ima zelen okvir kad je spreman, a žut dok traži pažnju.

Za svaku hartiju od vrednosti možeš da:
- **Mapiraj na postojeće** -- Izaberi iz padajuće liste postojećih hartija od vrednosti u Troškovniku (počinje na **Preskoči (bez hartije od vrednosti)**)
- **Ili napravi novu (simbol)** -- Unesi simbol, **Naziv hartije od vrednosti**, **Vrsta hartije od vrednosti** (Akcija, ETF, Investicioni fond, Obveznica, Opcija, GIC, Kriptovaluta, Gotovina / tržište novca ili Ostalo), **Berza** i **Valuta**. Izbor berze postavlja valutu u kojoj se ta berza trguje
- **Pretraži** -- Ponovo pretraži po nazivu ili simbolu. Kad više hartija odgovara, ispravnu biraš sa liste

Tvoje željene berze (**Podešavanja > Podešavanja**) probaju se prve.

### Korak 5: Mapiranje računa za prenos

Ovaj korak se pojavljuje kad QIF datoteka upućuje na prenose na druge račune (pomoću Quicken zapisa `[Account Name]`). Preskače se za investicione datoteke, čiji prenosi idu preko povezanog gotovinskog računa.

![Mapiranje računa za prenos](images/import-map-accounts.png)

Za svaki navedeni račun (nazivi koji odgovaraju nekom tvom računu već su popunjeni):
- **Mapiraj na postojeće** -- Izaberi iz padajuće liste postojećih računa u Troškovniku
- **Ili napravi novi** -- Unesi naziv računa, pa izaberi njegovu **Vrsta računa** i **Valuta**

> **Savet za grupni uvoz:** Ako uvoziš sve datoteke odjednom, prenosi između računa u toj grupi povezuju se automatski. Treba da mapiraš samo račune koji nisu deo trenutnog uvoza.

### Korak 6: Pregled i uvoz

Korak pregleda prikazuje rezime svega što će se desiti:

- Datoteke i brojeve transakcija
- Odredišne račune
- Kategorije, račune za prenos i hartije od vrednosti: koliko je mapirano, a koliko će biti napravljeno

![Pregled uvoza](images/import-review-step.png)

Klikni **Uvezi transakcije** da izvršiš uvoz. Svaka datoteka se uvozi unutar transakcije baze podataka -- ako uvoz ne uspe, nijedna njena izmena se ne zadržava. Pojedinačna transakcija koja ne može da se uveze računa se kao greška, a ostatak datoteke se i dalje uvozi.

### Korak 7: Uvoz završen

Posle uvoza Troškovnik prikazuje:

| Mera | Opis |
|--------|-------------|
| **Uvezeno** | Uspešno uvezene transakcije |
| **Preskočeno** | Prenosi već evidentirani sa drugog računa, navedeni red po red |
| **Greške** | Transakcije koje nisu uspele (sa pojedinostima) |
| **Napravljene kategorije** | Dodate nove kategorije |
| **Napravljeni računi** | Dodati novi računi |
| **Napravljeni primaoci** | Dodati novi primaoci |
| **Napravljene hartije od vrednosti** | Dodate nove hartije od vrednosti |

Ako je kreditni ili hipotekarni račun napravljen bez zakazanih uplata, **Podesi plaćanja** ti omogućava da ih odmah dodaš. **Prikaži transakcije** (ili **Prikaži investicije**) otvara račune u koje si upravo uvezao; **Uvezi još datoteka** počinje ispočetka.

![Uvoz završen](images/import-complete-step.png)

---

## Deo 4: Uvoz izvoza cele QIF datoteke

Kad otpremiš izvoz cele QIF datoteke, Troškovnik ga automatski prepoznaje (po prisustvu više odeljaka `!Account` ili liste kategorija `!Type:Cat`) i prilagođava čarobnjak za uvoz.

### Po čemu se razlikuje uvoz cele datoteke

| Aspekt | Uvoz jednog računa | Uvoz cele datoteke |
|--------|----------------------|------------------|
| **Izbor računa** | Izaberi jedan račun po datoteci | Nema: svaki račun u datoteci se uparuje sa tvojim računom istog naziva, ili se pravi |
| **Mapiranje kategorija** | Mapiraj svaku kategoriju | Nema: definicije `!Type:Cat` (i sve druge kategorije koje transakcije koriste) uparuju se sa tvojim kategorijama istog naziva, ili se prave sa svojom hijerarhijom |
| **Definicije oznaka** | Izdvajaju se iz podataka o transakcijama | Prave se iz odeljaka `!Type:Tag` i iz transakcija |
| **Povezivanje prenosa** | Kroz datoteke u grupnom uvozu | Automatski unutar jedne datoteke |
| **Format datuma** | Prepoznaje se | Prepoznaje se, uz padajuću listu za promenu |
| **Broj datoteka** | Jedna ili više | Jedna datoteka |

### Koraci uvoza cele datoteke

1. **Otpremanje** -- Izaberi svoj izvoz cele `.qif` datoteke (jednu samu; više datoteka se tretira kao izvoz jednog računa)
2. **Pregled** -- Korak **Uvoz QIF datoteke sa više računa** rezimira datoteku ("Ova datoteka sadrži 3 računa, 6 kategorija, 2 oznake i 6 transakcija") i navodi:
   - **Valuta za nove račune** -- valuta koju dobija svaki račun koji uvoz napravi
   - **Format datuma** -- prepoznat iz datoteke; primeri datuma ispod pokazuju kako je pročitan
   - **Računi** -- svaki račun sa svojom vrstom, brojem transakcija i periodom
   - **Kategorije** -- grupisane na Rashod i Prihod
   - **Oznake** -- oznake koje će biti napravljene
3. **Izaberi vrste računa koje nedostaju** -- ako datoteka ne navodi vrstu računa, pored njega se pojavljuje padajuća lista **Izaberi vrstu**, a uvoz ne može da počne dok svaki nema vrstu
4. **Mapiranje hartija od vrednosti** -- ako datoteka sadrži investicione račune, obaveštenje navodi koliko hartija od vrednosti treba mapirati; klikni **Sledeće: mapiranje hartija od vrednosti** i mapiraj ih kao u [Koraku 4](#step-4-map-securities), pa tamo klikni **Uvezi sve**
5. **Uvoz** -- inače klikni **Uvezi sve** na koraku pregleda
6. **Završetak** -- Pogledaj rezultate

![Uvoz QIF datoteke sa više računa: pregled izvoza cele datoteke](images/import-multi-account-review.png)

Račun iz datoteke koji ima isti naziv kao jedan tvoj račun uvozi se u njega umesto da se ponovo pravi (za investicioni račun, računa se i račun "*naziv* - Cash"). Svaki drugi račun se pravi, investicioni kao povezani par gotovinskog i brokerskog računa.

Prenos koji je napustio jedan račun i stigao na drugi nekoliko dana kasnije evidentira se jednom, a svaki račun zadržava datum u svom registru. Troškovnik uparuje dve strane kad su obe u datoteci, imaju isti iznos i valutu i razmaknute su najviše 7 dana.

Neki prenosi se i dalje evidentiraju dvaput:

- Dve strane su razmaknute više od 7 dana.
- Dva računa su u različitim valutama i datumi se razlikuju.
- Uvoziš datoteku izvezenu dok je uplata napustila jedan račun ali još nije stigla na drugi, a kasnije uvoziš noviju datoteku koja sadrži obe strane sa različitim datumima.

Da ih pronađeš, prikaži svoje prenose izborom **Prenosi** u [filteru kategorija](transactions.md#searching-and-filtering), pa obriši višak.

> **Savet:** Uvoz cele datoteke je najlakši način za prelazak sa programa Quicken. Svi prenosi između računa se automatski povezuju, a tvoja kompletna hijerarhija kategorija i oznaka se čuva.

---

## Deo 5: Koraci posle uvoza

Posle uvoza Quicken podataka preduzmi ove korake da proveriš i završiš prelazak.

### 5.1 Provera salda računa

Uporedi trenutni saldo svakog računa u Troškovniku sa programom Quicken. Ako se saldi ne poklapaju:

1. Proveri početni saldo -- treba da odgovara saldu na datum prve transakcije
2. Potraži transakcije koje nedostaju ili su duplirane
3. Proveri da su prenosi između računa ispravno upareni

### 5.2 Provera investicionih pozicija

1. Idi na **Investicije**
2. Proveri da svaka pozicija prikazuje ispravnu količinu i osnovicu troška
3. Uporedi sa rezimeom portfolija u programu Quicken
4. Ako su neke hartije od vrednosti automatski napravljene, ažuriraj njihove simbole i podatke o berzi

### 5.3 Provera ažuriranja cena hartija od vrednosti

Hartije od vrednosti napravljene tokom uvoza koriste simbol, berzu i vrstu unete na koraku mapiranja hartija od vrednosti i dobijaju ažuriranja cena kao i svaka druga hartija od vrednosti. Ako je neka napravljena sa pogođenim simbolom:

1. Idi na **Alati > Hartije od vrednosti**
2. Izmeni hartiju od vrednosti da ispraviš njen simbol, berzu i vrstu
3. Cene se od tada preuzimaju za ispravljeni simbol

### 5.4 Pregled kategorija

Idi na **Alati > Kategorije** i pregledaj hijerarhiju kategorija. Kategorije uvezene iz programa Quicken čuvaju hijerarhiju razdvojenu dvotačkom (npr. `Food:Groceries` postaje "Groceries" ispod nadređene "Food"). Proveri da hijerarhija izgleda ispravno i po potrebi je preuredi.

### 5.5 Podešavanje zakazanih transakcija

QIF izvoz programa Quicken **ne** uključuje zakazane ili ponavljajuće transakcije. Moraš ih ručno ponovo napraviti:

1. Idi na **Obaveze i uplate**
2. Napravi svaku ponavljajuću obavezu i uplatu
3. Pojedinosti vidi u [Obaveze i uplate](bills-and-deposits.md)

### 5.6 Provera transakcija bez kategorije

Pokreni izveštaj **Transakcije bez kategorije** (**Izveštaji > Transakcije bez kategorije**) da pronađeš transakcije uvezene bez kategorije.

### 5.7 Provera neto vrednosti

Idi na Kontrolnu tablu i proveri grafikon neto vrednosti. Klikni **Preračunaj** na izveštaju o neto vrednosti ako je potrebno da osvežiš snimke salda posle uvoza.

---

## Deo 6: Početak ispočetka

Ako uvoz nije prošao kako si očekivao i želiš da počneš iznova, možeš da obrišeš sve svoje finansijske podatke bez gubitka korisničkog naloga ili podešavanja.

1. Idi na **Podešavanja**
2. Pomeri se do odeljka **Opasna zona**
3. Klikni **"Obriši podatke..."**
4. Označi sva četiri opciona polja (Računi, Kategorije, Primaoci, Podešavanja valuta) za potpuno čist početak
5. Unesi lozinku da potvrdiš

Ovo uklanja sve transakcije, račune, kategorije, hartije od vrednosti, budžete i ostale finansijske podatke. Tvoj korisnički nalog, podešavanja i bezbednosne postavke (2FA, pouzdani uređaji) se čuvaju. Zatim možeš ponovo da uvezeš svoje QIF datoteke.

Za više pojedinosti vidi [Podešavanja i bezbednost > Opasna zona](settings-and-security.md#danger-zone).

---

## Deo 7: Pojedinosti o Quicken QIF formatu

Razumevanje QIF formata može pomoći pri otklanjanju problema ili ručnom uređivanju datoteka.

### Polja QIF zapisa

| Kod polja | Opis | Primer |
|------------|-------------|---------|
| `D` | Datum | `3/14/2026` |
| `T` | Iznos | `-45.00` |
| `P` | Primalac | `Grocery Store` |
| `M` | Beleška | `Weekly groceries` |
| `N` | Broj čeka (redovno) ili Radnja (investicije) | `1234` ili `Buy` |
| `C` | Status proknjiženosti (`*` ili `c` = proknjiženo, `X` ili `R` = usklađeno) | `*` |
| `L` | Kategorija (ili `[Account]` za prenose) | `Food:Groceries` ili `[Savings]` |
| `S` | Kategorija podele | `Food:Groceries` |
| `E` | Beleška podele | `Groceries portion` |
| `$` | Iznos podele | `-30.00` |
| `Y` | Naziv hartije od vrednosti (investicije) | `AAPL` |
| `I` | Cena po udelu (investicije) | `150.25` |
| `Q` | Količina (investicije) | `10` |
| `O` | Provizija (investicije) | `9.99`, uvozi se kao jedna linija naknade na transakciji. Iznos dividende (`T`) je ono što je stiglo posle nje; bez `T`, dividenda je njena cena umanjena za proviziju, a provizija veća od toga prijavljuje se kao greška za tu transakciju |
| `^` | Kraj zapisa | |

### Zaglavlja vrsta računa

| QIF zaglavlje | Vrsta računa u Troškovniku |
|------------|-------------------|
| `!Type:Bank` | Tekući račun |
| `!Type:Cash` | Gotovina |
| `!Type:CCard` | Kreditna kartica |
| `!Type:Invst` | Investicioni |
| `!Type:Oth A` | Imovina |
| `!Type:Oth L` | Kreditna linija |

### Napomene o formatu specifične za Quicken

- **Quicken za Mac:** čitaju se `.qmtf` datoteke, zaglavlja `!TYPE:` i `!ACCOUNT` velikim slovima i klasične Mac oznake kraja reda
- **Hijerarhija kategorija:** Koristi dvotačku kao separator (npr. `Food:Groceries`), za razliku od separatora `/` u programu Microsoft Money
- **Dopuna datuma:** Quicken može da dopuni jednocifrene dane razmacima (npr. `2/ 4/19`)
- **Oznake:** Dodaju se posle `/` u polju kategorije (npr. `Food:Groceries/Vacation`)
- **Naknade i isplate kod investicija:** provizija (`O`) je jedna linija naknade. Iznos zapisa dividende, kamate ili kapitalne dobiti je ono što je uplaćeno na račun, pa Troškovnik prijavljuje bruto kao taj iznos plus provizija. Kategorija (`L`) zapisa dividende, kamate, kapitalne dobiti ili reinvestiranja postaje Kategorija prihoda transakcije kad se mapira na jednu od tvojih kategorija prihoda, tako da se prihod računa u tvojim izveštajima po kategorijama. Kategorija koju ostaviš nemapiranu se izostavlja. Ona koja se mapira na kategoriju druge vrste takođe se izostavlja, a rezime uvoza navodi koliko je transakcija iz tog razloga uvezeno bez kategorije prihoda. Kategorija koju uvoz napravi umesto tebe je kategorija rashoda, osim ako je njena nadređena kategorija prihoda, pa u **Mapiranje kategorija** izaberi postojeću kategoriju prihoda (kao što je **Investment Income: Dividends**) za ove zapise. Možeš da je izabereš i naknadno; vidi [Naknade i porezi](investments.md#fees-and-taxes)
- **Opcije na akcije zaposlenih:** zapisi `Grant`, `Vest`, `Exercise` i `Expire` uvoze se kao Dodela, Sticanje prava, Izvršenje (opcija zaposlenih) i Istek (opcija zaposlenih), zapisi na hartiji od vrednosti opcije koji ne pomeraju ni novac ni udele i računaju se u [panelu Opcije zaposlenih](investments.md#employee-stock-options). Hartija od vrednosti opcije, bez vrste ili vrste Opcija, postaje Opcija na akcije zaposlenih; red na hartiji od vrednosti bilo koje druge vrste, kao što je akcija, odbija se. Ako neki od njih ima iznos u datoteci, rezime uvoza navodi koliko ih je imalo: proveri gotovinski saldo i evidentiraj kupovinu udela iz izvršenja kao Kupovinu akcije ako je datoteka već ne sadrži
- **Odeljci cele datoteke:** `!Type:Cat` za definicije kategorija, `!Type:Tag` za definicije oznaka, `!Account` za blokove računa

---

## Deo 8: Rešavanje problema

### Transakcije sa budućim datumom prave probleme

**Uzrok:** QIF datoteka sadrži transakcije sa datumima u budućnosti.

**Rešenje:** Ukloni transakcije sa budućim datumom iz QIF datoteke pre uvoza. Vidi [Uklanjanje transakcija sa budućim datumom](#removing-future-dated-transactions). Alternativno, ponovo izvezi iz programa Quicken sa periodom koji se završava na današnji datum ili ranije.

### Datumi izgledaju pogrešno

**Uzrok:** Format datuma je pogrešno prepoznat (npr. MM/DD je protumačen kao DD/MM).

**Rešenje:** Za izvoz cele datoteke promeni padajuću listu **Format datuma** na koraku pregleda. Format datoteke jednog računa prepoznaje se iz njenih datuma; ako su svi dvosmisleni (svaki dan 12 ili manje), ponovo izvezi iz programa Quicken sa nedvosmislenim periodom ili formatom. Quicken obično koristi format MM/DD/YYYY.

### Hijerarhija kategorija nije napravljena

**Uzrok:** Dvotačka kao separator u nazivima kategorija nije prepoznata.

**Rešenje:** Proveri da QIF datoteka koristi standardne kategorije razdvojene dvotačkom (npr. `LFood:Groceries`). Ako kategorije koriste drugi separator, uvešće se kao ravni nazivi. Možeš ih ručno preurediti u **Alati > Kategorije**.

### Duple transakcije posle uvoza

**Uzrok:** Dvaput uvezena ista datoteka, ili prenosi koji se pojavljuju na oba računa.

**Rešenje:**
- Troškovnik preskače drugu stranu prenosa koji je već evidentiran kad uvoziš drugi račun. U datoteci za svaki račun dve strane moraju imati isti datum; u izvozu cele datoteke mogu biti razmaknute do 7 dana
- Ako se duplikati i dalje pojavljuju, koristi izveštaj **Pronalazač duplih transakcija**
- Pri budućim uvozima uvezi sve povezane datoteke u jednoj grupnoj operaciji

### Prenos nije povezan između računa

**Uzrok:** Računi za prenos nisu ispravno mapirani, ili su datoteke uvezene u odvojenim sesijama.

**Rešenje:**
- Uvezi sve datoteke odjednom pomoću grupnog uvoza
- Kod izvoza cele datoteke prenosi se povezuju automatski
- Ručno poveži neuparene prenose izmenom transakcija

### Investicione hartije od vrednosti nisu pronađene pri pretrazi

**Uzrok:** Naziv hartije od vrednosti u programu Quicken ne odgovara tržišnim podacima.

**Rešenje:**
1. Na koraku mapiranja hartija od vrednosti klikni **Pretraži** posle unosa simbola umesto naziva
2. Ako pretraga ne uspe, ručno unesi simbol, naziv, vrstu i berzu
3. Posle uvoza proveri hartije od vrednosti u **Alati > Hartije od vrednosti**

### Početni saldo je netačan

**Uzrok:** Transakcija početnog salda u QIF datoteci ne odgovara očekivanoj početnoj tački.

**Rešenje:**
1. Idi na **Računi**
2. Izmeni račun
3. Podesi početni saldo i datum početka
4. Trenutni saldo će biti preračunat

### Uvoz ističe po vremenu

**Uzrok:** Veoma velika QIF datoteka (blizu ograničenja od 10 MB ili hiljade transakcija).

**Rešenje:** Uvoz ima vremensko ograničenje od 5 minuta. Ako je datoteka prevelika, ponovo izvezi iz programa Quicken sa manjim periodom.

---

## Deo 9: Šta ne može da se uveze

QIF format i Quicken izvoz imaju ograničenja. Sledeći podaci moraju ručno da se ponovo naprave u Troškovniku:

| Vrsta podataka | Status | Napomene |
|-----------|--------|-------|
| **Saldi računa** | Automatski prepoznato | Izdvaja se iz QIF zapisa "Opening Balance" |
| **Transakcije** | Uvozi se | Sve redovne i investicione transakcije |
| **Kategorije** | Uvozi se | Prave se sa hijerarhijom tokom mapiranja pri uvozu |
| **Oznake** | Uvozi se | Prave se iz odeljaka `!Type:Tag` (izvoz cele datoteke) ili se izdvajaju iz transakcija |
| **Status proknjiženosti** | Uvozi se | `*` ili `c` uvozi se kao proknjiženo, `X` ili `R` kao usklađeno |
| **Primaoci** | Uvozi se | Automatski se prave iz QIF podataka |
| **Hartije od vrednosti** | Uvozi se | Prave se tokom mapiranja pri uvozu |
| **Buduće transakcije** | Nije podržano | Moraju se ukloniti pre uvoza; ponovo ih napravi kao zakazane transakcije |
| **Zakazane transakcije** | Ne izvoze se | Moraju se ponovo napraviti u [Obaveze i uplate](bills-and-deposits.md) |
| **Budžeti** | Ne izvoze se | Moraju se ponovo napraviti pomoću [Budžeti](budgets.md) -- Troškovnik može automatski da ih generiše iz uvezene istorije potrošnje |
| **Izveštaji** | Nije primenljivo | Troškovnik ima sopstveni sistem izveštavanja |
| **Amortizacija kredita** | Ne izvozi se | Transakcije otplate kredita se uvoze, ali rasporedi moraju ručno da se podese |
| **Brojevi računa** | Nisu u QIF-u | QIF format ne uključuje brojeve računa |
| **Prilozi** | Nisu u QIF-u | Slike računa ili priloženi dokumenti ne mogu da se izvezu |
| **Veze sa elektronskim bankarstvom** | Nije primenljivo | Troškovnik ne koristi veze sa elektronskim bankarstvom |

---

## Kratka referentna kartica

### Izvoz iz programa Quicken

1. **File > Export > QIF File**
2. Izaberi izvoz jednog računa ili cele datoteke
3. Postavi period da se završava na današnji datum ili ranije (da izbegneš buduće transakcije)
4. Sačuvaj `.qif` datoteku

### Uvoz u Troškovnik

1. **Alati > Uvoz transakcija**
2. Otpremi svoje QIF datoteke, ili jedan izvoz cele datoteke
3. Datoteke jednog računa: mapiraj račune, kategorije, hartije od vrednosti i račune za prenos, pa pregledaj i klikni **Uvezi transakcije**
4. Izvoz cele datoteke: proveri pregled, mapiraj hartije od vrednosti i klikni **Uvezi sve**

### Spisak provera posle uvoza

```
[ ] Remove future-dated transactions from QIF files before import
[ ] Verify all account balances match Quicken
[ ] Verify investment holdings and cost basis
[ ] Update auto-created securities with correct symbols
[ ] Recreate scheduled transactions (bills and deposits)
[ ] Run "Uncategorized Transactions" report and fix gaps
[ ] Review category hierarchy and reorganize if needed
[ ] Check net worth trend on Dashboard
```
