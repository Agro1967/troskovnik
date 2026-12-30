# Investicije

Troškovnik nudi sveobuhvatno praćenje investicionog portfolija sa automatskim ažuriranjem cena, obračunom osnovice troška, merenjem prinosa i izveštajima o učinku.

---

## Pregled

Otvori **Investicije** u gornjoj traci za navigaciju. Stranica Investicije daje potpunu sliku tvog portfolija: trenutne tržišne vrednosti, dobitke i gubitke, prinose, raspodelu imovine, vrednost tokom vremena i svaku investicionu transakciju.

![Stranica Investicije: rezime portfolija, raspodela imovine i vrednost portfolija tokom vremena](images/investments-page.png)

Na vrhu stranice nalaze se:

- **Svi investicioni računi** -- lista sa višestrukim izborom tvojih investicionih računa. Označi jedan ili više računa da prikažeš samo njih; svaka kartica na stranici tada u naslovu navodi taj izbor
- **Osveži** -- preuzima najnovije cene tvojih hartija od vrednosti (pogledaj [Ažuriranje cena](#price-updates)). Zadrži pokazivač iznad dugmeta da vidiš kada su cene poslednji put ažurirane
- **+ Nova transakcija** -- izaberi **Investiciona transakcija** (kupovina, prodaja, dividenda i slično) ili **Gotovinska transakcija** (uplata, isplata ili naknada u gotovini na računu); na telefonu ili tabletu dodirni dugme **+** u traci pri dnu ekrana za isti izbor

> **Savet:** Stranicu Investicije možeš da otvoriš već filtriranu na jedan račun klikom na brokerski račun na stranici [Računi](accounts.md) ili na omiljeni brokerski račun na [Kontrolnoj tabli](dashboard.md).

---

## Struktura investicionog računa

Investicioni računi u Troškovniku sastoje se od dva povezana računa:

| Komponenta | Namena |
|-----------|---------|
| **Brokerski račun** | Čuva tvoje hartije od vrednosti (akcije, ETF-ove, zajedničke fondove, obveznice) |
| **Gotovinski račun** | Prati stanje gotovine unutar brokerskog računa |

Kada napraviš investicioni račun, obe komponente se automatski kreiraju. Gotovinski račun je sakriven sa glavne liste računa, ali se njime upravlja preko stranice Investicije.

### Kako funkcioniše

- **Kupovina hartija od vrednosti** smanjuje stanje gotovine i povećava pozicije
- **Prodaja hartija od vrednosti** povećava stanje gotovine i smanjuje pozicije
- **Dividende** povećavaju stanje gotovine
- **Prenosi** premeštaju gotovinu na investicioni račun ili sa njega

> **Korisnici programa Microsoft Money:** U programu Microsoft Money gotovina i hartije od vrednosti spojene su u jedan investicioni račun. Troškovnik ih razdvaja radi preglednijeg praćenja transakcija, ali uvoz ovo mapiranje obavlja automatski.

---

## Prikaz portfolija

Na telefonu ili tabletu, kada skrolovanjem sakriješ naslov stranice, zaglavlje prikazuje **Investicije** iza kojih slede računi koji su u prikazu, istu oznaku koju **Rezime portfolija** prikazuje u zagradi (na primer **Investicije – RRSP, TFSA** ili **Investicije – Svi računi**). Strelica pored toga sužava stranicu na jedan račun, sa omiljenima na prvom mestu, ili te vraća na **Svi investicioni računi**. Ako red ne staje, zaglavlje prikazuje samo račune.

Na računaru, čim izbor računa izađe iz vidnog polja, traka se zakači na vrh stranice i nestaje kada skroluješ nagore. Prikazuje **Investicije** iza kojih slede računi u prikazu, istu oznaku kao zaglavlje na telefonu (na primer **Investicije – RRSP, TFSA** ili **Investicije – Svi osim TFSA**). Strelica pored toga otvara izbor računa: označi jedan ili više računa, ili ga obriši da se vratiš na **Svi investicioni računi**, bez skrolovanja nagore. Sa desne strane su dugme **Osveži**, **Ukupna vrednost portfolija** (označena kada je delimičan iznos, kao na Rezimeu portfolija) i **+** kojim počinješ investicionu ili gotovinsku transakciju.

![Traka sa računima zakačena na vrh stranice Investicije tokom skrolovanja nadole](images/investments-floating-bar.png)

### Rezime portfolija

Kartica **Rezime portfolija** prikazuje **Ukupnu vrednost portfolija** (pozicije plus gotovina), a zatim dve grupe iznosa. Zadrži pokazivač iznad bilo kog iznosa da vidiš objašnjenje kako se računa.

U [stilovima korisničkog okruženja](settings-and-security.md#theme-and-colour-theme) Folio i Pebble, blag grafikon iza **Ukupne vrednosti portfolija** prikazuje oblik vrednosti tvog portfolija tokom cele istorije, od prvog meseca u kome su računi u prikazu nešto držali do danas. To je linija koju grafikon **Vrednost portfolija tokom vremena** crta kada je izabrano **Sve vreme**, pa prikazuje tvoje hartije od vrednosti bez gotovine pored njih, i prati izbor računa te se iscrtava ponovo posle osvežavanja cena ili nove transakcije. Mesec koji nije mogao da se vrednuje, jer nedostaje cena ili devizni kurs, ostavlja se kao praznina umesto da bude prikazan kao pad. Grafikon nema sopstvenu skalu: iznose čitaj sa grafikona **Vrednost portfolija tokom vremena** niže na stranici. U stilu Pebble, obojena pločica ispod **Ukupne vrednosti portfolija** je **Dobitak/gubitak** naveden ispod, u novcu i u procentima.

![Kartica Rezime portfolija sa vrednostima i prinosima](images/investments-portfolio-summary.png)

| Grupa | Iznos | Opis |
|-------|--------|-------------|
| **Vrednosti** | **Vrednost pozicija** | Trenutna tržišna vrednost svih hartija od vrednosti koje držiš |
| | **Stanje gotovine** | Neuložena gotovina na tvojim investicionim računima |
| | **Ukupan dobitak** | Vrednost portfolija minus neto uloženo: ostvareni i neostvareni dobici, dividende i kamata |
| | **Neto uloženo** | Tvoj sopstveni novac koji si uplatio, umanjen za isplate |
| | **Osnovica troška** | Koliko su koštale tvoje trenutne pozicije, uključujući provizije pri kupovini |
| | **Dobitak/gubitak** | Neostvareni dobitak ili gubitak: tržišna vrednost minus osnovica troška |
| **Prinosi** | **Jednostavan prinos** | (Tržišna vrednost - osnovica troška) / osnovica troška |
| | **TWR (vremenski ponderisan)** | Prinos tvojih investicija, na koji ne utiče kada si uplaćivao ili isplaćivao novac |
| | **MWR (novčano ponderisan)** | Godišnja stopa koju je zaradio tvoj sopstveni novac, pri čemu se svaka kupovina, prodaja i dividenda ponderiše prema vremenu kada se dogodila |
| | **CAGR** | Tvoja anualizovana stopa rasta zasnovana na neto uloženom u odnosu na trenutnu vrednost |

Kada pozicija nema trenutnu cenu ili nedostaje devizni kurs, kartica navodi da su iznosi nepotpuni, imenuje šta nedostaje i prikazuje **Vrednost portfolija (delimična)** umesto ukupnog iznosa.

### Raspodela imovine

Kružni grafikon **Raspodela imovine** ima prekidač za grupisanje:

| Grupisanje | Kada je dostupno |
|----------|----------------|
| **Po hartiji od vrednosti** | Uvek |
| **Po oznaci** | Samo kada su tvoje pozicije označene |
| **Po ključu** | Samo kada tvoje pozicije imaju [oznake oblika `ključ:vrednost`](tags.md#keyvalue-tags) |
| **Po zemlji** | Samo kada postoje podaci o raspodeli po zemljama (gotovina na računu sama po sebi se ne računa) |
| **Po klasi imovine** | Samo kada postoje podaci o klasi imovine (akcije, hartije sa fiksnim prinosom, gotovina i slično) |

![Grafikon Raspodela imovine, grupisan po hartiji od vrednosti](images/investments-asset-allocation.png)

Svaki prikaz pokazuje 10 najvećih isečaka plus traku **Ostalo** koja grupiše preostale manje pozicije. Procenti raspodele se uvek slažu sa iscrtanim isečcima, tako da se oznake i grafikon tačno poklapaju. Svaka oznaka prikazuje naziv isečka i, u jednom redu ispod njega, njegovu vrednost i udeo u zagradi (na primer `$12,300 (24.6%)`).

U svakom [stilu korisničkog okruženja](settings-and-security.md#theme-and-colour-theme) kružni grafikon ispunjava karticu, a svaki isečak ima oznaku pored sebe sa vrednošću i udelom; zadrži pokazivač iznad isečka za potpunu raspodelu. Kada je grupisano po hartiji od vrednosti, pozicije iza deset najvećih spajaju se u jedan isečak **Ostalo** kako bi svaki isečak zadržao oznaku. Tamo gde se oznake ne mogu smestiti pored kružnog grafikona, kao na telefonu, grafikon umesto toga prikazuje legendu ispod sebe.

Kada pozicija nema cenu ili devizni kurs u tvoju valutu izveštavanja, ne može da se vrednuje i izostavlja se iz svakog grupisanja. Grafikon tada navodi da procenti obuhvataju samo poznatu vrednost i imenuje šta nedostaje (hartije od vrednosti bez cene i valutne parove bez kursa), tako da udeo od 100% nikada nije udeo celog portfolija. Dodaj cenu koja nedostaje u istoriji cena hartije od vrednosti, a kurs koji nedostaje na stranici Valute.

- **Po ključu** prikazuje raspodelu vrednosti tvog portfolija, ponderisanu vrednošću, po vrednostima izabranog [ključa oznake](tags.md#portfolio-allocation-by-key) (na primer, raspodela po ključu `country` ili `strategy`).
- **Po zemlji** vrši **geografski uvid kroz fondove**: umesto grupisanja prema berzi na kojoj je ETF kotiran, gleda *kroz* tvoje fondove do njihovih osnovnih pozicija i prikazuje stvarnu izloženost po zemljama -- 10 najvećih zemalja pojedinačno, a ostale se spajaju u traku **Ostale zemlje**. Neuložena gotovina na tvojim investicionim računima je poseban isečak **Gotovina**, pa ovaj prikaz i **Po klasi imovine** obuhvataju iste hartije od vrednosti i gotovinu.
- **Po klasi imovine** razlaže fondove (i svaku GIC ili hartiju od vrednosti tipa Ostalo koju si klasifikovao) na komponente akcija, obveznica i gotovine, a ostalo se spaja u traku **Ostale klase imovine**. Neuložena gotovina na tvojim investicionim računima računa se u klasu **Gotovina**, tako da klase zajedno obuhvataju tvoje hartije od vrednosti i tvoju gotovinu. Raspodela hartije od vrednosti po zemlji i po klasi imovine potiče od njenog provajdera cena kada je dostupna, ili iz odeljaka **Geografska raspodela** i **Raspodela imovine** u obrascu hartije od vrednosti. Promena hartije od vrednosti na tip bez odeljka **Raspodela imovine** (na primer akcija, obveznica ili kripto) uklanja raspodelu imovine sačuvanu na njoj.

### Vrednost portfolija tokom vremena

Grafikon **Vrednost portfolija tokom vremena** prikazuje vrednost tvojih investicija sa izborom opsega: **1D**, **1N**, **MTD**, **1M**, **3M**, **YTD**, **1G**, **2G**, **5G** i **Sve vreme**. Opsezi 1D i 1N koriste unutardnevne cene tamo gde ih provajder cena isporučuje. Zadrži pokazivač iznad grafikona da pročitaš vrednost za bilo koji dan.

Ispod dugmadi za opseg grafikon prikazuje za izabrani period:

- **Najveća vrednost** i **Najmanja vrednost**
- **Promena vrednosti** -- vrednost na kraju perioda umanjena za vrednost na početku
- **Rezultat investicija** i **Prinos** -- koliko su tvoje investicije zaradile tokom perioda, bez uplata, isplata i neuložene gotovine, tako da kupovina i prodaja na njih ne utiču

Veza **Prikaži izveštaj** otvara ceo [izveštaj Vrednost portfolija tokom vremena](reports.md#investment-reports) za detaljniju razradu.

![Grafikon Vrednost portfolija tokom vremena sa rezultatom za period](images/investments-value-chart.png)

### Učinak portfolija

Pored grafikona, kartica **Učinak portfolija** navodi kako su prošle tvoje investicije u standardnim periodima -- **1D**, **1N**, **1M**, **3M**, **YTD**, **1G**, **2G**, **5G**, **10G** i **Sve vreme** -- svaki sa iznosom dobitka ili gubitka i vremenski ponderisanim prinosom. Uplate, isplate i neuložena gotovina su izostavljene, tako da iznosi mere tvoje investicije, a ne tvoju štednju. Periodi duži od tvoje istorije se ne prikazuju.

![Kartica Učinak portfolija](images/investments-performance.png)

### Gotovina naspram učinka investicija

**Ukupan dobitak** na kartici **Rezime portfolija**, i **Ukupna vrednost portfolija** iz koje se izvodi, uključuju tvoju neuloženu gotovinu: novac koji stoji na gotovinskom računu kod brokera i još ništa nije kupio. **TWR**, **MWR**, kao i **Rezultat investicija** i **Prinos** na grafikonu **Vrednost portfolija tokom vremena** i na kartici **Učinak portfolija** tu gotovinu potpuno izostavljaju -- uplata na investicioni račun ne pomera nijedan od njih, kao ni isplata. Zato prenos novca na brokerski račun može da promeni Ukupnu vrednost portfolija a da TWR ili MWR uopšte ne pomeri: gotovina se računa u ono što vrediš, a ne u ono što su tvoje investicije zaradile.

### Pozicije po računima

Kartica **Pozicije po računima** navodi tvoje pozicije grupisane po računu. Red svakog računa prikazuje njegovu ukupnu tržišnu vrednost i dobitak; klikni na njega da proširiš pozicije.

![Pozicije po računima, sa jednim proširenim računom](images/portfolio-holdings.png)

Svaka pozicija prikazuje:

| Kolona | Opis |
|--------|-------------|
| **Simbol** | Simbol i naziv hartije od vrednosti. Klikni na njega da otvoriš [stranicu sa detaljima hartije od vrednosti](#security-detail-page) |
| **Udeli** | Broj udela ili jedinica koje držiš |
| **Prosečna cena** | Tvoja prosečna cena po udelu |
| **Cena** | Poslednja tržišna cena |
| **Osnovica troška** | Koliko si platio za poziciju |
| **Tržišna vr.** | Trenutna ukupna vrednost (udeli x cena) |
| **Dobitak/gubitak** | Razlika u odnosu na osnovicu troška, u novcu i u procentima |
| **% portf.** | Udeo pozicije u portfoliju |

Svaki račun ima i red **Gotovina** sa **Raspoloživim stanjem** (klikni na njega da vidiš transakcije gotovinskog računa) i **Ukupno na računu**. Dobici se prikazuju zeleno, a gubici crveno. Klikni na naslov kolone da sortiraš po njoj, a pomoću **Kolone** izaberi koje kolone da se prikažu. Pozicije u stranoj valuti prikazuju svoju vrednost u toj valuti i, preračunatu, u tvojoj matičnoj valuti.

### Prenosi evidentirani kao dva reda

Ako Troškovnik pronađe prenos udela koji je unet dvaput -- jednom kao Odlazni prenos na jednom računu i jednom kao Dolazni prenos na drugom -- kartica **Prenosi evidentirani kao dva odvojena reda** navodi svaki par sa dugmetom **Poveži**. Dok se ta dva reda ne povežu, račun koji prima ne može da nasledi osnovicu troška, pa je njegov dobitak prikazan kao nepoznat.

---

## Transakcije

Odeljak **Transakcije** pri dnu stranice je investicioni registar. Navodi svaku transakciju, stranicu po stranicu. Njime upravljaju dva prekidača:

- **Brokerski račun** / **Gotovina** -- transakcije hartijama od vrednosti, ili transakcije u gotovini investicionih računa
- **Tabela** / **Kalendar** -- lista, ili mesečni kalendar (pogledaj niže)

U tabeli ga sužavaju polje za pretragu i dugme **Filteri** iznad liste, i rade kao na stranici [Transakcije](transactions.md#searching-and-filtering): svaki filter koji postaviš postaje čip na koji možeš da klikneš da ga promeniš ili ukloniš, a kucanje u polje za pretragu nudi filtere koji odgovaraju, kao što su simbol, radnja ili period.

![Brokerski registar sa otvorenim panelom filtera i dva primenjena filtera](images/investments-filters.png)

- **Brokerski račun** filtrira po polju **Simbol**, **Radnja** i **Datum**. Simboli se navode sa svojim nazivima, a možeš da označiš više njih
- **Gotovina** filtrira po poljima **Datum**, **Kategorija** i **Primalac**

Nude se samo simboli, radnje, kategorije i primaoci koje tvoje transakcije koriste. Pretraga gotovinskog registra radi tačno kao ona na stranici [Transakcije](transactions.md#search-syntax); brokerska pretraga je opisana u odeljku [Pretraga brokerskog registra](#searching-the-brokerage-register).

Filteri oba registra pamte se u ovom pregledaču, pa se i dalje primenjuju kada se vratiš na stranicu ili je ponovo učitaš; **Obriši sve** ih uklanja. Odjava ili prelazak na tuđe finansije ih zaboravlja, a zapamćena hartija od vrednosti, primalac ili kategorija koji su u međuvremenu obrisani izbacuju se iz filtera. Da bi sačuvao skup filtera koji često koristiš, [sačuvaj ga](transactions.md#saved-filters) pomoću **Sačuvaj ove filtere** pri dnu panela i vrati ga dugmetom **Sačuvano** pored **Filteri**; svaki od dva registra čuva svoje.

Svaki red prikazuje datum, račun, radnju, simbol, udele, cenu, **Naknade/porezi** (naknade i porezi transakcije zajedno, ili crtu kada ih nema), ukupan iznos i status usaglašavanja, sa dugmadima **Izmeni**, **Dupliraj** i **Obriši** (pogledaj [Dupliranje transakcije](#duplicating-a-transaction)). **+ Nova brokerska transakcija** (ili **+ Nova gotovinska transakcija**) dodaje transakciju.

Klikni na naslov kolone da sortiraš registar po toj koloni, a ponovnim klikom obrni redosled, na isti način kao na stranici [Transakcije](transactions.md). Obe kartice mogu da se sortiraju: brokerski registar po datumu, računu, radnji, simbolu, udelima, ceni, naknadama/porezima, ukupnom iznosu ili statusu, a gotovinski registar po istim kolonama kao stranica Transakcije. Na telefonu se kolone pojavljuju kao red dugmadi iznad liste. Svaka kartica pamti sopstveno sortiranje u ovom pregledaču. Stanje gotovine pored svakog reda prikazuje se samo dok je gotovinski registar sortiran po datumu; kada je sortiran po bilo kojoj drugoj koloni, napomena iznad liste to kaže.

U [stilovima korisničkog okruženja](settings-and-security.md#theme-and-colour-theme) Folio i Pebble, brokerski registar dobija isti izgled kao gotovinski. U stilu Folio to je knjiga: transakcije svakog dana nalaze se ispod reda koji imenuje datum, umesto kolone Datum, a status se prikazuje kao slovo, **C** za potvrđeno ili **R** za usaglašeno, sa legendom ispod tabele. U stilu Pebble to je lista blokova po danima sa naslovima Danas, Juče, pa datum. Na širokom ekranu, klik na transakciju prikazuje je u bočnom panelu koji ostaje pored liste dok skroluješ, istom panelu koji koristi gotovinski registar: hartija od vrednosti, radnja, datum, račun, gotovinski račun preko kog je novac prešao, udeli i cena, svaka naknada i porez, bruto iznos distribucije i kategorija prihoda, obračunata kamata pri otkupu, status i opis, sa dugmadima za izmenu, dupliranje ili brisanje. Na užem ekranu, klik na transakciju otvara je za izmenu. Oba stila izgledaju isto na telefonu, gde dugo pritisneš transakciju za Izmeni, Dupliraj i Obriši. U gotovinskom registru, iznos pored svakog dana je stanje gotovine na kraju tog dana kada je u prikazu jedan gotovinski račun, isto stanje koje prikazuje registar [Transakcije](transactions.md), a neto iznos dana kada ih je više. Brokerski registar prikazuje samo datum, jer transakcije hartijama od vrednosti nemaju tekuće stanje.

### Pretraga brokerskog registra

Polje **Pretraga** brokerskog registra koristi istu sintaksu kao [pretraga transakcija](transactions.md#search-syntax), nad sopstvenim poljima transakcije hartijom od vrednosti. Reč pronalazi transakcije čiji simbol, naziv hartije od vrednosti, radnja ili beleška je sadrži; reč koja se čita kao broj poklapa se i sa tačnim ukupnim iznosom, brojem udela ili cenom, a ona koja se čita kao datum poklapa taj datum. Red ispod polja pokazuje kako je Troškovnik protumačio tvoju pretragu, a dugme **?** navodi sintaksu; izaberi primer da ga upišeš u polje.

| Unos | Šta pronalazi |
|------|---------------|
| `has:fees` | Transakcije sa bilo kojom naknadom (takođe `has:taxes`, `has:charges` za bilo koje od to dvoje, `has:memo`) |
| `-has:charges` | Transakcije bez naknada i poreza |
| `symbol:aapl` | Simbol ili naziv hartije od vrednosti sadrži aapl |
| `action:reinvest` | Bilo koje reinvestiranje; `action:=buy` pronalazi samo kupovine. Radnja se poklapa po svom engleskom nazivu kako ga Troškovnik čuva (`buy`, `dividend`, `capital gain`, `reinvest interest`), na bilo kom jeziku |
| `qty:>=100` | 100 udela ili više |
| `price:10..20` | Cena od 10 do 20 |
| `amount:>1000` | Ukupan iznos preko 1000 |
| `date:2026-03` | Bilo koji dan u martu 2026. |
| `memo:"year end"` | Beleška sadrži year end |

Polja su `symbol` (ili `security`), `action`, `memo`, `account`, `amount` (ukupan iznos), `quantity` (ili `qty`, `shares`), `price`, `date`, `status` i `has`. Transakcija hartijom od vrednosti nema primaoca, kategoriju, oznaku ni referentni broj, pa ta polja ovde nisu ponuđena.

### Kalendar investicija

Pređi na **Kalendar** da vidiš mesec kao kalendar. Dugmad **Slojevi** biraju šta svaki dan prikazuje:

- **Transakcije** -- investicione transakcije tog dana
- **Vrednosti** -- vrednost portfolija na kraju dana
- **Dnevna promena** -- koliko se portfolio pomerio tog dana, u procentima

Koristi strelice i **Danas** za kretanje između meseci, ili klikni na mesec da preskočiš na drugi. Beleške koje si dodao danima (iz bilo kog kalendara u Troškovniku) pojavljuju se kao baneri preko njihovih dana. Klikni na dan da mu dodaš belešku, ili da počneš novu investicionu transakciju na taj datum.

![Kalendar investicija, sa vrednošću i dnevnom promenom za svaki dan](images/investments-calendar.png)

Klikni na procenat nekog dana da otvoriš **Šta se promenilo** tog datuma: **Kretanje na tržištu** za taj dan, a zatim hartije od vrednosti koje su porasle (**Dobici**) i pale (**Gubici**), svaku sa njenim udelima i cenom pre i posle. Gotovina, distribucije i trgovine prikazuju se odvojeno, pa se uplata ne zamenjuje za dobitak.

![Šta se promenilo na određeni dan: kretanje na tržištu tog dana, razloženo po hartijama od vrednosti](images/investments-daily-movement.png)

Za najveća dnevna kretanja među tvojim pozicijama na prvi pogled, dodaj vidžet [Najveća kretanja](dashboard.md#top-movers) na svoju kontrolnu tablu.

---

## Vrste investicionih transakcija

| Radnja | Opis | Uticaj na gotovinu |
|--------|-------------|-------------|
| **Kupovina** | Kupovina hartija od vrednosti | Gotovina se smanjuje |
| **Prodaja** | Prodaja hartija od vrednosti | Gotovina se povećava |
| **Kratka prodaja** | Prodaja udela koje ne držiš. Pozicija pada ispod nule (kratka pozicija), a prihod se drži naspram nje dok je ne pokriješ; prodaja više nego što držiš prvo prodaje tvoje udele, a kratko prodaje samo ostatak | Gotovina se povećava |
| **Kupovina radi pokrića** | Otkup udela kratke pozicije. Dobitak ili gubitak (ono što je kratka prodaja donela, minus ono što je pokriće koštalo) ostvaruje se na datum pokrića; udeli kupljeni preko kratke pozicije su obična pozicija | Gotovina se smanjuje |
| **Dividenda** | Primljena gotovinska dividenda | Gotovina se povećava |
| **Kamata** | Primljen prihod od kamate | Gotovina se povećava |
| **Kapitalni dobitak** | Distribucija kapitalnog dobitka | Gotovina se povećava |
| **Kratkoročni kapitalni dobitak** / **Srednjoročni kapitalni dobitak** / **Dugoročni kapitalni dobitak** | Distribucija kapitalnog dobitka, prema periodu držanja | Gotovina se povećava |
| **Ostali prihod** | Ostali prihod koji ti je hartija od vrednosti isplatila; računa se zajedno sa tvojim dividendama | Gotovina se povećava |
| **Povraćaj kapitala** | Distribucija koja vraća deo tvog ulaganja; smanjuje tvoju osnovicu troška | Gotovina se povećava |
| **Reinvestiranje dividende** | Dividenda reinvestirana u dodatne udele | Gotovina se ne menja |
| **Reinvestiranje kamate** | Kamata reinvestirana u dodatne udele | Gotovina se ne menja |
| **Reinvestiranje kratkoročnog kap. dobitka** / **Reinvestiranje srednjoročnog kap. dobitka** / **Reinvestiranje dugoročnog kap. dobitka** | Distribucija kapitalnog dobitka reinvestirana u dodatne udele | Gotovina se ne menja |
| **Ostali rashod** | Rashod hartije od vrednosti, kao što je naknada za čuvanje. Unesi ga kao redove naknada ili poreza, svaki sa neobaveznom kategorijom rashoda; njegov ukupan iznos je njihov zbir. Hartija od vrednosti je neobavezna | Gotovina se smanjuje |
| **Podela akcija** | Množi udele koje držiš na računu (na primer 2 nova udela za svaki 1 stari). Registar prikazuje odnos umesto broja udela, kao **2:1** | Gotovina se ne menja |
| **Dodavanje udela** / **Uklanjanje udela** | Dodaje ili uklanja udele bez kupovine ili prodaje (na primer poklon ili ispravka). Dodavanje udela može da nosi neobavezan trošak po udelu kao svoju osnovicu troška; bez njega su dobici na tim udelima nepoznati | Gotovina se ne menja |
| **Usklađivanje osnovice troška** | Ispravlja koliko su tvoji udeli koštali, kada izvod tvog brokera pokazuje drugačiju osnovicu troška za iste udele; pogledaj [Usklađivanje osnovice troška](#adjusting-the-cost-basis) | Gotovina se ne menja |
| **Otkup CD/obveznice** | Obveznica ili depozitni certifikat koji isplaćuje glavnicu, sa svom obračunatom kamatom | Gotovina se povećava |
| **Prenos** | Premešta udele na drugi investicioni račun, uz zadržavanje njihove osnovice troška. Registar prikazuje dve strane kao **Odlazni prenos** i **Dolazni prenos** | Gotovina se ne menja |
| **Kupovina radi otvaranja** / **Prodaja radi zatvaranja** | Kupovina ili prodaja ugovora o berzanskoj opciji koju držiš; pogledaj [Trgovanje opcijama](#trading-options) | Gotovina se smanjuje / povećava |
| **Prodaja radi otvaranja** / **Kupovina radi zatvaranja** | Izdavanje ugovora o berzanskoj opciji i njihov otkup; pogledaj [Trgovanje opcijama](#trading-options) | Gotovina se povećava / smanjuje |
| **Istek** | Zatvara celu poziciju u berzanskoj opciji na nuli; pogledaj [Istek, izvršenje i dodela](#expiry-exercise-and-assignment) | Gotovina se ne menja |
| **Izvršenje** / **Dodeljeno** | Zatvara ugovore o berzanskoj opciji koju držiš (Izvršenje) ili koju si izdao (Dodeljeno) i upisuje povezanu kupovinu ili prodaju akcije po izvršnoj ceni, što pomera gotovinu | Kroz transakciju akcijom |
| **Dodela** / **Sticanje prava** / **Izvršenje (opcija zaposlenih)** / **Istek (opcija zaposlenih)** | Događaj na dodeli opcija zaposlenih na akcije, sa brojem opcija (i, za dodelu ili izvršenje, izvršnom cenom). Menja brojeve dodele na [panelu opcija zaposlenih](#employee-stock-options), a ne menja nijednu poziciju ni stanje. Izvršenje evidentirano sa panela upisuje i kupovinu udela | Gotovina se ne menja |

---

## Pravljenje investicionih transakcija

1. Otvori **Investicije**
2. Klikni na **+ Nova transakcija** i izaberi **Investiciona transakcija** (ili koristi **+ Nova brokerska transakcija** u registru)
3. Izaberi **Brokerski račun** i **Vrsta transakcije**
4. Popuni detalje i klikni na **Napravi transakciju**

![Obrazac Nova investiciona transakcija, popunjen za kupovinu](images/investment-transaction-form.png)

### Polja transakcije

| Polje | Opis |
|-------|-------------|
| **Brokerski račun** | Investicioni račun (za prenos, **Sa računa** i **Na račun**) |
| **Datum** | Datum transakcije |
| **Vrsta transakcije** | Kupovina, Prodaja, Dividenda i slično (pogledaj gore) |
| **Sredstva sa** / **Sredstva na** | Za kupovinu ili prodaju, račun sa kog novac dolazi ili na koji odlazi. Podrazumevano je povezani gotovinski račun |
| **Hartija od vrednosti** | Hartija od vrednosti o kojoj je reč. Kucaj da filtriraš listu; kada ono što kucaš ne odgovara nijednoj hartiji od vrednosti, **Napravi** otvara obrazac nove hartije od vrednosti sa već unetim tekstom, bez napuštanja transakcije |
| **Količina (udeli)** | Broj udela ili jedinica |
| **Cena po udelu** | Cena po udelu ili jedinici |
| **Naknade i porezi** | Svaka naknada ili porez u svom redu (pogledaj [Naknade i porezi](#fees-and-taxes)). Transakcija može da ih nema |
| **Opis (neobavezno)** | Neobavezne beleške |
| **Status** | Neusaglašeno, Potvrđeno, Usaglašeno ili Poništeno. Poništena transakcija ostaje u registru, ali ne pomera ni udele ni gotovinu |
| **Ukupan iznos** | Ukupan iznos, izračunat iz količine, cene i naknada i poreza; možeš i da upišeš ukupan iznos, a Troškovnik izračuna cenu |

Neke vrste traže drugačija polja: dividenda, kamata ili distribucija traži **Bruto iznos** (koliko je isplatila pre naknada i poreza) i, osim za povraćaj kapitala, neobaveznu **Kategoriju prihoda**; podela akcija traži **Novi udeli** i **Stari udeli**; prenos traži **Trošak po udelu**; otkup obveznice traži **Obračunata kamata**; usklađivanje osnovice troška traži osnovicu troška sa tvog izvoda, ili promenu, i ništa drugo. Kada se hartija od vrednosti trguje u drugoj valuti od računa, obrazac dodaje **Kurs** i **Konvertovani zbir**.

Obveznica povezana sa državnim programom obveznica traži i svoju **Seriju obveznice**. Serija poljske štedne obveznice proizlazi iz datuma. Američka državna hartija od vrednosti prodaje se na aukciji, pa kupovina navodi svoju aukciju: **Pronađi aukciju** navodi aukcije izdate u roku od mesec dana od datuma transakcije, pročitane sa TreasuryDirect, svaku sa rokom, CUSIP-om, datumima aukcije, izdavanja i dospeća, kamatnom stopom i cenom, a dugmad iznad liste sužavaju je na jedan rok. Izbor jedne preuzima seriju ako je Troškovnik još nema, postavlja datum na datum izdavanja (kada se kupovina na aukciji poravnava) i, kada je cena prazna, postavlja je na cenu sa aukcije; cena TIPS-a ostavlja se tebi, jer uključuje prilagođavanje za inflaciju koje cena sa aukcije ne uključuje. Aukcija koja je najavljena ali nije održana navedena je i može da se izabere kada se objave njeni rezultati.

Američka štedna obveznica (serije **I** ili **EE**, kupljena na TreasuryDirect) ne prodaje se na aukciji: njena serija je šestomesečni period za koji se prodaje njena fiksna kamatna stopa (I202611 je obveznica serije I izdata od novembra 2026. do aprila 2027), a proizlazi iz datuma. Štedna obveznica se kupuje do centa, pa je jedna jedinica 0,01 USD nominalne vrednosti: obveznica od 1.000,00 USD je količina od 100.000 po ceni od 0,01. Njena vrednost je ona koju prikazuje TreasuryDirect: kamata se dodaje prvog dana svakog meseca i kapitalizuje se svakih šest meseci od datuma izdavanja (prvi dan meseca kupovine); može da se unovči 12 meseci posle datuma izdavanja, a unovčena pre pet godina isplaćuje vrednost koju je imala tri meseca ranije. Kamatna stopa obveznice serije I kombinuje njenu fiksnu stopu sa polugodišnjom stopom inflacije koju Trezor objavljuje svakog maja i novembra; dok se stopa inflacije za neki period ne objavi, njena vrednost je nepoznata. Obveznica serije EE vredi najmanje dvostruko više od svoje cene posle 20 godina; njena stopa posle 20 godina još nije objavljena, pa je njena vrednost od tada nepoznata.

### Naknade i porezi

Kupovina, prodaja, reinvestiranje i svaka distribucija mogu da nose naknade i poreze, po jedan u svakom redu: brokerska naknada pored berzanske naknade, porez na transakciju pri kupovini, ili nekoliko poreza po odbitku na jednoj dividendi. Klikni na **Dodaj naknadu ili porez** da dodaš red, a zatim izaberi:

| Kolona | Opis |
|--------|-------------|
| **Vrsta** | **Naknada** ili **Porez**. Samo oznaka: oba se obrađuju na isti način |
| **Kategorija** | Neobavezna kategorija rashoda. Upiši naziv koji još ne postoji da ga napraviš |
| **Iznos** | U valuti hartije od vrednosti |
| **Beleška** | Neobavezno, na primer "US withholding" |

Dugme sa korpom uklanja red. Ispod redova, red sa zbirovima prikazuje **Naknade**, **Poreze** i **Ukupne troškove**. Na telefonu je svaki red zasebna kartica.

Kako se troškovi računaju:

- Naknade i porezi pri kupovini deo su onoga što su udeli koštali; oni pri prodaji oduzimaju se od onoga što je prodaja donela. Tvoja osnovica troška i ostvareni dobici uključuju ih, tačno kao što je to uvek činila jedna provizija.
- Distribucija uplaćuje svoj bruto iznos umanjen za naknade i poreze. Rezime ispod obrasca prikazuje **Bruto**, **Poreze**, **Naknade** i **Neto uplaćeno**. Možeš da upišeš bruto ili neto iznos: onaj koji si poslednji upisao ostaje nepromenjen kada se naknade i porezi promene, a drugi ga sledi. Dividenda od $10.00 sa $2.50 zadržanih uplaćuje $7.50 i prijavljuje $10.00 prihoda od dividende.
- **Kategorija prihoda** dividende, kamate, kapitalnog dobitka ili reinvestiranja uzima kategoriju prihoda; neobavezna je.

![Dividenda od $100.00 sa tri zadržana poreza, koja uplaćuje $75.00 i prijavljuje $100.00 pod Prihodi od investicija](images/investment-dividend-charges.png)

Investiciona transakcija evidentirana pre nego što su naknade i porezi dobili redove otvara se sa svojom provizijom kao jednom nekategorizovanom naknadom.

Dividenda ili druga distribucija koja je imala proviziju pre nego što su naknade i porezi počeli da se odbijaju od iznosa distribucije označena je u registru sa **Pregledaj naknadu**, a obaveštenje iznad registra ih broji; **Prikaži ih** navodi samo njih. Otvori jednu da izabereš šta se dogodilo: zadrži je (uplata je bila neto), smanji uplatu za naknadu (iznos koji si uneo bio je bruto) ili ukloni naknadu (nije plaćena nijedna). Čuvanjem se oznaka briše.

U registru pri gustini **Normalna**, i na telefonu, svaki red prikazuje oznake **Naknada** i **Porez** sa njihovim brojem i iznosom, bruto iznos distribucije i njenu kategoriju prihoda. Pri gustini **Zbijena** i **Gusta** nema mesta za njih, ali red ostavljen za pregled i dalje prikazuje **Pregledaj naknadu** pored svog simbola.

Koristi strelicu pored **Napravi transakciju** da izabereš **Napravi transakciju i nova**, što čuva i briše obrazac za sledeći unos, zadržavajući račun, datum i vrstu transakcije. Da promeniš transakciju, klikni na **Izmeni** u njenom redu (obrazac tada ima **Ažuriraj transakciju**).

### Dupliranje transakcije

Klikni na **Dupliraj** u redu brokerskog registra da počneš novu transakciju iz njega, na primer dividendu sledećeg kvartala od istog fonda. Obrazac **Dupliraj investicionu transakciju** otvara se sa već popunjenim računom reda, vrstom transakcije, hartijom od vrednosti, računom za finansiranje ili uplatu, udelima, cenom, naknadama i porezima, kategorijom prihoda i opisom. Promeni sve što se razlikuje, obično datum i iznos, a zatim klikni na **Napravi transakciju**.

![Obrazac Dupliraj investicionu transakciju, kopiran iz dividende i datiran današnjim datumom](images/investment-duplicate-form.png)

Originalni red se ne menja. Kopija je datirana današnjim datumom i počinje kao **Neusaglašeno**. Za hartiju od vrednosti sa cenom u drugoj valuti, devizni kurs se ponovo traži za novi datum umesto da se kopira iz originala. Dupliranje bilo koje strane prenosa otvara novi **Prenos** između ista dva računa.

### Brzo popunjavanje iz nedavnih transakcija

Nova investiciona transakcija ima **dugme za istoriju** (ikona sata) pored **Brokerskog računa**. Klikni na njega da navedeš svoje najnovije investicione transakcije, a zatim izaberi jednu da popuniš obrazac njenom vrstom transakcije, hartijom od vrednosti, iznosima, računom za finansiranje ili uplatu i opisom. Račun i datum ostaju kako si ih postavio, a status počinje kao **Neusaglašeno**.

![Lista istorije pored brokerskog računa, sa nedavnim transakcijama računa](images/investment-quick-fill.png)

| Stanje obrasca | Šta lista prikazuje |
|------------|---------------------|
| **Hartija od vrednosti nije izabrana** | Najnovije transakcije na izabranom računu (na svakom računu, ako još nijedan nije izabran) |
| **Hartija od vrednosti je izabrana** | Najnovije transakcije te hartije od vrednosti na izabranom računu |

Lista sadrži isto toliko unosa koliko brzo popunjavanje gotovinskog obrasca: podesi to u **Podešavanja -> Podešavanja -> Transakcije -> Nedavne transakcije u brzom popunjavanju** (pogledaj [Transakcije](transactions.md#quick-fill-from-recent-transactions)). Dugme za istoriju pojavljuje se samo na novoj transakciji, a ne kada izmeniš ili dupliraš transakciju. Ako izabereš prenos, obrazac postaje novi **Prenos** sa izabranog računa, a **Na račun** biraš sam.

### Ukupan iznos ili cena: šta ima prednost

**Količina**, **Cena po udelu** i **Ukupan iznos** opisuju istu trgovinu, pa promena jednog preračunava drugi -- ali samo u jednom smeru istovremeno, što određuje ono što si poslednje upisao:

- Izmeni **Količinu**, **Cenu po udelu** ili naknadu ili porez i **Ukupan iznos** se preračunava iz njih.
- Izmeni direktno **Ukupan iznos** i Troškovnik izračuna **Cenu po udelu** koja ga daje, zadržavajući svaki cent onoga što si upisao. Brokerski izvod koji kaže da je prodaja 141 udela donela $820.91 čuva se kao tačno $820.91, umesto da se zaokruži na cenu od $5.82 i pomnoži nazad na $820.62.
- Upiši **Količinu** i **Cenu po udelu** sam, a zatim **Ukupan iznos** koji je veći od cene udela (ili, za prodaju, manji od onoga što su doneli), i razlika koju tvoje naknade i porezi ne objašnjavaju umesto toga postaje poseban red naknade, onako kako Microsoft Money čita potvrdu brokera: 10 udela po $100.00 za ukupno $1,005.00 je naknada od $5.00, a ne cena od $100.50. Troškovnik menja veličinu tog reda dok menjaš ukupan iznos i uklanja ga kada ništa ne preostane; dugme plus na drugom redu umesto toga premešta iznos na taj red. Ukupan iznos koji ne ostavlja takvu razliku izračunava cenu kao gore.

Ono što si od to dvoje poslednje izmenio je ono što se čuva; ponovno otvaranje transakcije kasnije i izmena samo opisa ne pokreće nijedno preračunavanje.

### Uklanjanje podele sa podeljene gotovinske transakcije

Gotovinska strana investicione transakcije je jedan iznos: iznos trgovine. Troškovnik ti više ne dozvoljava da je podeliš na redove kategorija ili prenosa, ali gotovinska transakcija podeljena pre te promene, često uvozom, i dalje može da nosi redove. Dok ih nosi, Troškovnik odbija da promeni, poništi ili obriše investicionu transakciju, jer bi to ostavilo iznose redova, i transakciju svakog reda prenosa na drugom računu, neusklađene sa trgovinom.

Kada naiđeš na to odbijanje (čuvanje investicione transakcije, promena njenog statusa ili brisanje iz bilo kog registra), Troškovnik umesto toga nudi da **Ukloni podelu** gotovinske transakcije. Dijalog navodi svaki red koji će biti uklonjen, imenuje račun svakog reda prenosa, čija se transakcija na tom računu briše zajedno sa njim, i prikazuje iznos, koji ostaje tačno kakav jeste. Takođe te upozorava kada je gotovinska transakcija usaglašena i, uz navođenje računa, kada je transakcija reda prenosa na drugom računu usaglašena, jer njeno brisanje menja završeno usaglašavanje tamo. Kada investiciona transakcija ima dve podeljene gotovinske transakcije (prenos između dva investiciona računa), dijalog te vodi kroz obe, jednu za drugom. Ako se gotovinska transakcija promeni nakon što se dijalog otvori, ništa se ne uklanja: dijalog prikazuje redove kakvi su sada i traži da ponovo odobriš. Odobri, a zatim ponovo izvrši svoju izmenu investicione transakcije. Uklanjanje podele ne može da se poništi iz istorije radnji; redovi bi morali ponovo da se unesu ručno. [AI asistent](ai.md#making-changes) i MCP server mogu da izvrše istu promenu, kroz karticu za potvrdu koja navodi iste redove.

---

## Opcije na akcije

Troškovnik evidentira dve vrste opcija, onako kako to radi Microsoft Money: **opcije kojima se trguje na berzi** (kupovne i prodajne opcije koje kupuješ ili izdaješ na brokerskom računu) i **opcije zaposlenih na akcije** (dodele od poslodavca koje se stiču tokom vremena). Obe žive na običnom investicionom računu; ne postoji poseban tip računa.

### Hartije od vrednosti tipa opcija

Opcija kojom se trguje je hartija od vrednosti tipa **Opcija**. Izaberi taj tip u [obrascu hartije od vrednosti](#security-fields) i pojavljuje se odeljak **Detalji opcije**:

| Polje | Opis |
|-------|-------------|
| **Osnovna hartija od vrednosti** | Akcija na koju se opcija odnosi: jedna od tvojih hartija od vrednosti, nikad druga opcija |
| **Kupovna ili prodajna** | **Kupovna (call)** (pravo da kupiš akciju) ili **Prodajna (put)** (pravo da je prodaš) |
| **Izvršna cena** | Cena po udelu po kojoj opcija omogućava da kupiš ili prodaš |
| **Datum isteka** | Poslednji dan kada opcija može da se izvrši |
| **Veličina ugovora** | Udeli po ugovoru. Ako je prazno, opcija kojom se trguje ima **100** |

Upiši simbol opcije u OCC formatu koji prikazuje tvoj broker, kao što je `AVGO271217C00300000` (kupovna opcija na AVGO koja ističe 17. decembra 2027. po izvršnoj ceni od 300), a Troškovnik popunjava ono od osnovne hartije od vrednosti, kupovne ili prodajne opcije, izvršne cene i isteka što je još prazno. Osnovna hartija od vrednosti se popunjava samo kada već imaš hartiju od vrednosti sa tim simbolom. Svako polje ostaje izmenljivo, a simbol u bilo kom drugom formatu ne popunjava ništa.

### Trgovanje opcijama

Na hartiji od vrednosti tipa Opcija, lista **Vrsta transakcije** dodaje četiri trgovine opcijama:

| Radnja | Šta radi | Uticaj na gotovinu |
|--------|--------------|-------------|
| **Kupovina radi otvaranja** | Kupuje ugovore koje još ne držiš, otvarajući (ili uvećavajući) dugu poziciju. Ono što platiš, sa naknadama, je trošak pozicije | Gotovina se smanjuje |
| **Prodaja radi zatvaranja** | Prodaje ugovore koje držiš. Dobitak ili gubitak u odnosu na njihov prosečan trošak ostvaruje se na datum prodaje | Gotovina se povećava |
| **Prodaja radi otvaranja** | Izdaje ugovore: prodaješ opcije koje ne držiš i primaš premiju. Pozicija pada ispod nule, kao [kratka prodaja](#investment-transaction-types), a premija se drži naspram nje dok je ne zatvoriš | Gotovina se povećava |
| **Kupovina radi zatvaranja** | Otkupljuje ugovore koje si izdao. Ono što je izdavanje donelo, minus ono što je otkup koštao, ostvaruje se na njegov datum | Gotovina se smanjuje |

Za ove trgovine obrazac traži **Ugovore** umesto udela, a **Cena po udelu** je premija po udelu koju kotira tržište (nagoveštaj ispod nje glasi, na primer, "1 ugovor = 100 udela"). Troškovnik čuva količinu u udelima osnovne hartije od vrednosti, ugovori puta veličina ugovora, pa 2 ugovora od 100 po premiji od 3.50 su 200 udela koji koštaju 700.00 plus naknade. Lista pozicija prikazuje poziciju u ugovorima, a izdatu poziciju kao "(kratka)": vredi manje od ništa i tako se računa u neto vrednost, baš kao kratka prodaja.

| Primer (veličina ugovora 100) | Ugovori posle | Trošak posle | Gotovina | Ostvareno |
|------------|---------|---------|------|----------|
| Kupovina radi otvaranja 2 ugovora po 3.50, naknada 1.30 | 2 | 701.30 | -701.30 | |
| Prodaja radi zatvaranja 1 ugovora po 5.00, naknada 0.65 | 1 | 350.65 | +499.35 | 148.70 |

Četiri trgovine rade svuda gde rade kupovina ili prodaja, uključujući [obaveze i uplate](bills-and-deposits.md) i AI asistenta.

### Istek, izvršenje i dodela

Otvorena opcija se završava na jedan od tri načina, svaki je posebna vrsta transakcije na opciji.

**Istek** zatvara celu poziciju na nuli, na dan koji navedeš. Ne unosiš količinu, cenu ni gotovinu: Troškovnik uzima celu poziciju koju je račun držao neposredno pre tog datuma. Duga opcija ostvaruje svoj preostali trošak kao gubitak; izdata opcija ostvaruje premiju koju još drži kao dobitak. Istek ne pomera gotovinu.

Ništa ne zatvara opciju umesto tebe. Kada otvorena opcija prođe datum isteka, lista pozicija je označava kao **Istekla, još otvorena** i ne daje joj cenu: tržište je više ne kotira, pa je portfolio, umesto da je vrednuje po poslednjoj zaključnoj ceni, navodi među pozicijama kojima nedostaje cena. Pored oznake, **Istek** evidentira istek (nakon što ga potvrdiš), a **Umesto toga evidentiraj izvršenje ili dodelu** otvara novu transakciju na opciji, datiranu njenim istekom. Sam dan isteka i dalje ima cenu.

> [!NOTE]
> Kada se istek evidentira, promena ranijih trgovina opcije (unošenje unazad, izmena količine ili brisanje) se odbija, jer istek više ne bi zatvarao tačno ono što je bilo otvoreno. Obriši istek, napravi promenu i evidentiraj ga ponovo.

**Izvršenje** (na dugoj opciji) i **Dodeljeno** (na izdatoj) zatvaraju ugovore i upisuju trgovinu akcijom koju izazivaju, u jednom koraku. Unosiš **Ugovore**, a opciono i investicioni račun na kom ćeš **Poravnati hartiju od vrednosti** (podrazumevano ovaj račun), **Proviziju** i gotovinski račun sa kog trgovina akcijom plaća ili na koji prima. Troškovnik zatim upisuje dva povezana reda: red opcije, i kupovinu ili prodaju osnovne hartije od vrednosti po izvršnoj ceni, koja nosi gotovinu i proviziju. Ispod polja, **Šta se ovim evidentira** prikazuje trgovinu akcijom, izvršnu cenu i plaćenu ili primljenu gotovinu. Kada je gotovinski račun u drugoj valuti od akcije, obrazac traži kurs, kao kupovina ili prodaja, i prikazuje šta se knjiži na gotovinski račun.

![Obrazac Nova investiciona transakcija na kupovnoj opciji, sa izabranim Izvršenjem](images/option-exercise-form.png)

Sama opcija ne ostvaruje ništa. Njena premija umesto toga prelazi u trgovinu akcijom:

| Ti | Trgovina akcijom | Premija |
|-----|-----------------|-------------|
| Izvršavaš kupovnu opciju koju držiš | Kupuješ udele po izvršnoj ceni | Ono što si platio za kupovnu opciju dodaje se osnovici troška udela |
| Izvršavaš prodajnu opciju koju držiš | Prodaješ udele po izvršnoj ceni | Ono što si platio za prodajnu opciju oduzima se od prihoda prodaje |
| Dodeljena ti je kupovna opcija koju si izdao | Prodaješ udele po izvršnoj ceni | Ono što si primio za kupovnu opciju dodaje se prihodu prodaje |
| Dodeljena ti je prodajna opcija koju si izdao | Kupuješ udele po izvršnoj ceni | Ono što si primio za prodajnu opciju oduzima se od osnovice troška udela |

Na primer, prodajna opcija izdata po izvršnoj ceni od 50 za 2.00 po udelu, sa naknadom od 0.65, donela je 199.35. Kada joj je dodeljena, kupuješ 100 udela za 5,000.00 u gotovini, a njihova osnovica troška je 4,800.65. Ako je sopstveni trošak opcije nepoznat (na primer, kupljena je bez cene), osnovica troška ili prihod akcije takođe se prikazuje kao nepoznat, umesto samo izvršne cene. Ako kasnije promeniš ranije trgovine opcije, premija prenesena na akciju se ponovo izračunava.

Izvršenje ne može da zatvori više ugovora nego što račun drži na taj datum, a dodela više nego što je izdao. Izvršenje prodajne opcije, ili dodela na kupovnoj opciji, prodaje udele, pa račun na kom se akcija poravnava mora da ih ima: Troškovnik ne otvara kratku poziciju u akciji umesto tebe.

Dva reda su jedan unos. Red akcije otvara se samo za čitanje, sa vezom do **Izmeni izvršenje** (ili dodelu); izmena reda opcije menja oba, a brisanje bilo kog reda briše oba, zajedno sa gotovinom trgovine akcijom. Istek, Izvršenje i Dodeljeno ne mogu biti deo podeljene transakcije ni obaveze.

### Opcije zaposlenih na akcije

Dodela opcija zaposlenih na akcije je hartija od vrednosti tipa **Opcija na akcije zaposlenih**, koja se prati na investicionom računu koji koristi plan tvog poslodavca. Troškovnik broji koliko je opcija stečeno, nestečeno, izvršeno i isteklo i prikazuje koliko bi vredele kada bi se danas izvršile. **Opcije zaposlenih nikada nisu deo neto vrednosti, vrednosti portfolija ni bilo kog drugog zbira.**

**Dodavanje dodele.** Izaberi **+ Nova transakcija**, zatim **Dodela opcije zaposlenima** (ili **Dodaj dodelu** na panelu ispod). Obrazac traži:

| Polje | Opis |
|-------|-------------|
| **Račun** | Investicioni račun koji drži dodelu |
| **Naziv** | Naziv dodele, na primer "2026 option grant" |
| **Simbol** | Neobavezno. Ako je prazno, to je simbol akcije kompanije praćen sa ESO |
| **Akcije kompanije** | Akcija na koju se opcije odnose, jedna od tvojih hartija od vrednosti |
| **Datum dodele** / **Datum isteka** | Kada su opcije dodeljene i poslednji dan kada mogu da se izvrše |
| **Dodeljene opcije** | Ceo broj opcija |
| **Izvršna cena** | Cena po udelu koju plaćaš pri izvršenju |
| **Poreska vrsta** | **Nekvalifikovana (NSO)** ili **Podsticajna (ISO)**; pogledaj niže |
| **Sticanje prava** | Raspored: 25% posle 1 godine, zatim godišnje, mesečno ili kvartalno, ili **Prilagođeno** (meseci i procenat prvog sticanja, zatim procenat svakog narednog sticanja i koliko meseci razmaka među njima) |

Ispod rasporeda, pregled navodi svako sticanje koje će biti evidentirano, sa datumom i brojem opcija. Svako sticanje je procenat dodele zaokružen naniže na cele opcije, a poslednje sticanje uzima ono što je zaokruživanje ostavilo, tako da se cela dodela uvek stekne. Sticanje koje bi palo posle datuma isteka se odbija. **Dodaj dodelu** evidentira dodelu i svako sticanje, uključujući buduća; buduće sticanje se računa kada njegov dan dođe. Istek se ne evidentira: dodela se čita kao istekla posle datuma isteka.

![Obrazac Dodaj dodelu opcija zaposlenih, sa pregledom sticanja prava](images/employee-option-grant-form.png)

**Panel Opcije zaposlenih** pojavljuje se ispod **Pozicije po računima** na stranici Investicije, i na stranici samog investicionog računa, kada imaš dodelu. Prati izbor računa na vrhu stranice. Za svaku dodelu prikazuje akcije kompanije, izvršnu cenu, istek i poresku vrstu, i opcije **Dodeljeno**, **Stečeno**, **Izvršeno**, **Isteklo**, **Preostalo**, **Stečeno preostalo** i **Nestečeno**, zatim **Sledeće sticanje**, **Cenu akcije kompanije** i njen datum, i **suštinsku vrednost** stečenih i nestečenih opcija: koliko bi izvršenje po današnjoj ceni donelo iznad izvršne cene, nikad manje od nule. Ne postoji zbir za sve dodele.

![Panel Opcije zaposlenih, sa brojevima i vrednostima jedne dodele](images/employee-options-panel.png)

Brojevi se uvek prikazuju. Vrednosti zahtevaju cenu akcije kompanije: bez sačuvane cene panel imenuje akciju i traži da dodaš cenu ili simbol, a dodela bez povezane akcije kompanije kaže "Poveži akcije kompanije da vidiš njihovu vrednost". Dodela u drugoj valuti od akcije kompanije ne prikazuje ni cenu ni vrednosti, jer cena akcije nije u valuti dodele: panel imenuje obe valute, a **Izvrši** ostaje onemogućeno dok ne izmeniš hartiju od vrednosti dodele i ne postaviš njenu valutu na valutu akcije. Posle datuma isteka, svaka opcija koja je još preostala čita se kao istekla.

**Izvršenje.** Klikni na **Izvrši** na dodeli sa stečenim opcijama. Unesi **Datum**, **Opcije za izvršenje** (najviše stečeno preostalo), **Kako** izvršavaš i **Tržišnu cenu** akcije kompanije na taj dan, popunjenu iz njene zaključne cene na taj datum. Udeli idu na račun koji izabereš pod **Udeli idu na** (podrazumevano račun dodele), a gotovina se kreće preko povezanog gotovinskog računa, osim ako izabereš drugi. **Šta će biti evidentirano** prikazuje trošak po izvršnoj ceni, oporezivu korist, gotovinu i udele koje zadržavaš pre nego što sačuvaš. Kada je gotovinski račun u drugoj valuti od dodele, pojavljuje se polje **Kurs**, popunjeno tržišnim kursom na taj datum.

![Obrazac Izvrši opcije zaposlenih](images/employee-option-exercise-form.png)

| Kako | Šta Troškovnik evidentira | Gotovina |
|-----|---------------------|------|
| **Izvrši i zadrži** | **Izvršenje (opcija zaposlenih)** na dodeli i **Kupovina** udela po izvršnoj ceni, sa provizijom | Odliv: izvršna cena puta udeli, plus provizija |
| **Prodaja istog dana** | Isto izvršenje i kupovina, zatim **Prodaja** svih udela po **Prodajnoj ceni**, sa provizijom | Priliv: prodaja minus ono što su udeli koštali po izvršnoj ceni i provizija |
| **Prodaja radi pokrića** | Izvršenje i kupovina, **Prodaja** dovoljno udela (**Prodati udeli**, popunjeno za tebe) da plati izvršnu cenu, proviziju i **Zadržani porez**, i **Ostali rashod** za zadržani porez pod **Kategorijom rashoda** koju izabereš | Dve trgovine i rashod zajedno; ostatak udela zadržavaš |

Zadržani porez je rashod, a ne trošak prodaje, pa ne umanjuje prihod prodaje ni njen dobitak.

**Poreska vrsta** određuje osnovicu troška udela. Iz **nekvalifikovane (NSO)** dodele, što je i način na koji se tretiraju sve kanadske opcije zaposlenih, udeli uzimaju tržišnu cenu na dan izvršenja kao svoj trošak: razlika iznad izvršne cene dodaje se osnovici i prikazuje kao oporeziva korist. Iz **podsticajne (ISO)** dodele, trošak udela je izvršna cena.

Na primer, izvršavanje i zadržavanje 16 opcija NSO dodele sa izvršnom cenom od 350.00, na dan kada akcija zatvara na 400.00, uz proviziju od 10.00, plaća 5,610.00 u gotovini. 16 udela košta 5,610.00 plus razlika od 16 x 50.00 = 800.00, osnovica od 6,410.00, a 800.00 se prikazuje kao oporeziva korist.

Redovi jednog izvršenja pripadaju zajedno, a svaki prikazuje "Iz izvršenja opcije zaposlenih". Brisanje bilo kog od njih briše celo izvršenje, sa njegovom gotovinom; poništavanje ga vraća. Ne mogu da se menjaju pojedinačno: da promeniš izvršenje, obriši ga i evidentiraj ponovo sa panela Opcije zaposlenih.

---

## Upravljanje hartijama od vrednosti

Hartije od vrednosti predstavljaju akcije, ETF-ove, investicione fondove, obveznice i ostale instrumente koje držiš.

### Pristup hartijama od vrednosti

Otvori **Alati > Hartije od vrednosti** da upravljaš svojom listom hartija od vrednosti.

![Stranica Hartije od vrednosti, sa listom svake hartije od vrednosti, njenih pozicija, berze, valute i izvora cena](images/securities-list.png)

Stranica prikazuje **Ukupno hartija od vrednosti**, **Vrste**, **Berze** i **Valute** koje držiš, polje za pretragu (po simbolu, nazivu ili ISIN-u) i filter **Sve** / **Aktivne** / **Neaktivne**. Kolona **ISIN** pojavljuje se kada jedna od tvojih hartija od vrednosti ima ISIN. Svaki red prikazuje **Simbol**, **Naziv**, **Vrstu** hartije od vrednosti, držane **Udele** i njihovu **Vrednost**, **Berzu**, **Valutu**, **Izvor kotacija** cena, **Izvor** najnovije cene i njen **Status**. Klikni na zvezdicu da hartiju od vrednosti učiniš omiljenom, ili klikni na red da otvoriš [stranicu sa detaljima hartije od vrednosti](#security-detail-page).

### Polja hartije od vrednosti

Klikni na **+ Nova hartija od vrednosti**, ili na **Izmeni** u redu hartije od vrednosti, da otvoriš obrazac hartije od vrednosti. Upiši simbol ili naziv i klikni na **Potraži** da popuniš detalje od provajdera cena.

![Obrazac Izmena hartije od vrednosti](images/security-form.png)

| Polje | Opis |
|-------|-------------|
| **Simbol** | Berzanski simbol (npr. AAPL, VGRO.TO) |
| **ISIN** | 12-znakovna međunarodna oznaka hartije od vrednosti (ISO 6166), kao što je `US0378331005`. Neobavezno. **Potraži** je popunjava kada je provajder cena prijavi (London Stock Exchange i Deutsche Börse to rade). Poslednja cifra se proverava, pa se pogrešno ukucan kod odbija. Isti fond kotiran na dve berze ima jedan ISIN, pa više hartija od vrednosti može da ga deli |
| **Naziv** | Pun naziv (npr. Apple Inc.) |
| **Vrsta** | Akcija, ETF, Investicioni fond, Obveznica, Opcija, Opcija na akcije zaposlenih, Kriptovaluta ili Ostalo. Vrsta opcije dodaje svoje detalje opcije; pogledaj [Hartije od vrednosti tipa opcija](#option-securities) |
| **Berza** | Berza (NYSE, NASDAQ, TSX itd.), popunjena iz berzanskog simbola |
| **Valuta** | Valuta u kojoj se hartija od vrednosti kotira |
| **Izvor kotacija** | Odakle dolaze cene: Automatski, Yahoo, MSN, LSE, Deutsche Börse, Tabela sa veb stranice ili mehanizam za obveznice. Ostavi podrazumevano da koristiš podrazumevanog provajdera instance |
| **Veb stranica sa tabelom cena** | Prikazuje se ispod polja **Izvor kotacija** kada je izabrana **Tabela sa veb stranice**: adresa stranice sa tabelom dnevnih cena. **Testiraj** je čita i prikazuje kolone koje je pronašao i najnovije redove |
| **Isključi automatsko ažuriranje cena** | Prestani da preuzimaš cene za hartiju od vrednosti koju nijedan provajder ne može da proceni; cene tada unosiš sam |
| **Opis** | Beleške slobodnog teksta, popunjene iz profila provajdera tokom pretrage |
| **Veb sajt** / **Veb sajt za odnose sa investitorima** | Veze prikazane na stranici sa detaljima |
| **Oznake** | Oznake koje pokreću prikaze raspodele po oznaci i po ključu |
| **Geografska raspodela** / **Raspodela imovine** | Raspodela fonda po zemljama i klasama imovine, u procentima, tamo gde je provajder ne isporučuje. Raspodela imovine nudi se i za hartije od vrednosti tipa Ostalo (kao što je GIC), da bi mogle da se računaju kao Gotovina ili druga klasa |
| **Upozorenje o promeni cene (%)** | Obaveštava te kada cena poraste ili padne za najmanje ovaj procenat od jedne sesije do sledeće (ostavi prazno da isključiš). **Uključi grafikon u upozorenja o ceni** dodaje grafikon cene upozorenju |
| **Omiljeno** | Prikazuje hartiju od vrednosti prvu u listama |

Obveznice imaju i **Vrstu obveznice** i **Zemlju**, koje povezuju hartiju od vrednosti sa podržanim državnim programom obveznica, tako da Troškovnik može da izračuna njenu vrednost.

### Cene iz tabele na veb stranici

Za hartiju od vrednosti koju nijedan provajder ne pokriva (zlatnik, fond koji prodaje samo njegov izdavalac), izaberi **Tabelu sa veb stranice** kao **Izvor kotacija** i unesi adresu stranice koja navodi njene dnevne cene u tabeli, kao što je stranica "historical prices".

- Tabela se pronalazi po svom zaglavnom redu, kome je potrebna kolona datuma i kolona zaključne cene. Nazivi kolona prepoznaju se na svakom jeziku na koji je Troškovnik preveden: na primer **Date** / **Close**, **Datum** / **Schluss**, **Fecha** / **Cierre**, **Date** / **Clôture**, **Дата** / **Закрытие** ili **日付** / **終値**. Računa se i reč za cenu praćena oznakom koja je cena, kao **Cours de clôture** ili **Prezzo di chiusura**. Kolone **Open**, **High**, **Low** i **Volume** čitaju se kada postoje. Prilagođena zaključna cena (**Adj Close**) ne uzima se kao zaključna cena.
- Formati datuma i brojeva prepoznaju se iz ćelija, pa se `02.11.26` i `3.609,23 €` čitaju jednako dobro kao `November 02, 2026` i `95.69`. Kada se stranica može pročitati na više načina a ništa na njoj ne kaže kako, odbija se umesto da se pogađa: cena kao što je `102,345` ili `12.345` mogla bi da ima tri decimale ili nijednu, a `01/02/2026` bi moglo da bude 1. februar ili 2. januar. Ostale cene na stranici, datum sa tačkama (`02.11.2026`) ili jezik zaglavlja kolona određuju separator (španska zaglavlja ne, jer Španija i Meksiko pišu drugačije, a ni samo **Date**, koji je i engleski i francuski), a kratki datumi se postavljaju prema redosledu redova.
- Najnoviji red je trenutna cena, a svaki red se dodaje u istoriju cena; stranica se ponovo čita pri svakom ažuriranju. Stranica koja prikazuje samo skorašnje dane vremenom gradi istoriju.
- Kada ćelije navode valutu (`€`, `£` ili ISO kod kao `CHF`) koja se razlikuje od valute hartije od vrednosti, cene se odbijaju umesto da se čuvaju u pogrešnoj valuti.
- Hartija od vrednosti se nikada ne ceni sa Yahoo ili MSN kao rezervnog izvora, a adresa mora biti javni veb sajt: lokalne i adrese privatnih mreža se odbijaju.

### Dodavanje hartija od vrednosti

Hartije od vrednosti mogu da se dodaju:
- Ručno sa stranice Hartije od vrednosti
- Iz obrasca investicione transakcije (upiši je u **Hartija od vrednosti** i izaberi **Napravi**)
- Tokom uvoza (mapirane ili automatski napravljene iz tvojih podataka iz programa Microsoft Money ili QIF)

### Deaktiviranje i brisanje hartija od vrednosti

Hartija od vrednosti koju više ne držiš može da se **Deaktivira** iz svog reda: nestaje sa liste Aktivne ali zadržava svoju istoriju. Dok je deaktivirana, njene investicione transakcije ne mogu da se dodaju, izmene, obrišu ni poniše, pa broj njenih udela ostaje gde jeste; da ispraviš neku, prvo je **Aktiviraj** iz njenog reda (dugme se uvek nudi na neaktivnoj hartiji od vrednosti), napravi promenu i ponovo je deaktiviraj. Hartija od vrednosti koju ništa ne koristi može da se **Obriše**, čime se briše i njena istorija cena. Brisanje se odbija, sa brojem i vezom ka svakoj vrsti stavki, dok je hartija od vrednosti još koriste pozicija, investiciona transakcija, obaveza ili uplata (uključujući izmenjeno predstojeće ponavljanje koje je kupuje ili prodaje), GEM strategija, dokument hartije od vrednosti ili predlog AI pregleda na čekanju. Prvo ukloni ili promeni njih, ili umesto toga deaktiviraj hartiju od vrednosti.

### Prioritet berzi

Kada traži hartije od vrednosti, Troškovnik pretražuje svoje provajdere cena i rangira rezultate prema berzi. Ako pretežno ulažeš na berzama van SAD, možeš da postaviš **Preferirane berze** u **Podešavanjima** da daš prednost rezultatima sa svojih berzi. Pogledaj [Podešavanja > Preferirane berze](settings-and-security.md#preferred-exchanges) za detalje.

---

## Kriptovalute

Troškovnik prati Bitcoin, Ethereum i druge kripto novčiće na dva načina:

- **Kripto hartija od vrednosti** na investicionom računu, za novčiće koje držiš kao investiciju. Novčić ima istoriju cena, dobitke i gubitke, osnovicu troška i mesto u tvojoj raspodeli imovine, kao svaka druga pozicija. Ovaj odeljak objašnjava kako
- **Kripto račun novčanika**, za novčiće koje trošiš i prenosiš. Račun se vodi u novčiću, sa registrom, prenosima i stanjem preračunatim po kursu novčića. Pogledaj [Kriptovalutni novčanici](accounts.md#cryptocurrency-wallets)

Da pratiš novčić kao hartiju od vrednosti:

1. Koristi [investicioni račun](#investment-account-structure) u svojoj valuti, kao što je brokerski račun u EUR, USD ili CAD. Napravi jedan za svoj kripto ako ga nemaš
2. Otvori **Alati > Hartije od vrednosti**, klikni na **+ Nova hartija od vrednosti**, upiši novčić i valutu u kojoj ga kupuješ kao `<COIN>-<CURRENCY>` i klikni na **Potraži**. Na primer `BTC-EUR`, `ETH-USD` ili `BTC-CAD`
3. Proveri da je **Vrsta** **Kriptovaluta**, **Berza** je **Crypto**, a **Valuta** je druga polovina simbola (`EUR` za `BTC-EUR`), zatim sačuvaj

Zatim evidentiraj kupovine i prodaje na računu kao i za svaku drugu hartiju od vrednosti, sa količinama do osam decimala (`0.00512340` BTC).

- **Cene** se osvežavaju svakodnevno, uključujući vikende, jer kripto tržišta ne zatvaraju, i svakih 15 minuta dok je Troškovnik otvoren (pogledaj [Automatska ažuriranja](#automatic-updates)). Poslednja godina cena se preuzima kada dodaš hartiju od vrednosti; da vrednuješ raniji datum, koristi **Dodaj još godinu istorije** na kartici Istorija cena (pogledaj [Istorijske cene](#historical-prices)). Istorija Bitcoina seže najviše do 2014, a većina drugih novčića ima manje
- **Vrednost u tvojoj valuti izveštavanja** preračunava se kroz tvoje uobičajene [devizne kurseve](currency-management.md), kao svaka druga pozicija. Pozicija `BTC-EUR` na računu u EUR prikazuje se u tvojoj valuti izveštavanja, recimo CAD, po kursu EUR
- **Nema cene u tvojoj valuti?** Neki novčići nemaju par u nekim valutama: na primer, ne postoji `BTC-ZAR`. Pogledaj [Kripto novčići sa cenom u drugoj valuti](#coins-priced-in-another-currency)
- **Novčić po valuti**: ako kupuješ isti novčić u dve valute, dodaj hartiju od vrednosti za svaku (`BTC-EUR` i `BTC-USD`) i drži svaku na računu u toj valuti

> [!NOTE]
> **Šta ti odgovara?** Izaberi hartiju od vrednosti za novčić koji kupuješ i držiš: količine imaju osam decimala, a stranica Investicije prikazuje šta je novčić zaradio. Izaberi [račun novčanika](accounts.md#cryptocurrency-wallets) za novčić kojim plaćaš ili ga premeštaš između novčanika: njegov registar se čita kao registar bankovnog računa, a iznosi u novčiću zadržavaju do osam decimala. Novčanik zahteva da se novčić doda kao [kriptovaluta](currency-management.md#cryptocurrencies) na stranici Valute; hartija od vrednosti ne. Možeš da koristiš oba, na primer hartiju od vrednosti za dugoročne pozicije i novčanik za novčić koji trošiš.

### Kripto novčići sa cenom u drugoj valuti

Ako kupuješ novčić u valuti koja nema sopstveni par, Troškovnik može da preračuna njegove cene. Evidentiraj hartiju od vrednosti u valuti u kojoj trguješ i daj joj simbol koji ima cene. Da držiš Bitcoin kupljen u južnoafričkim randima:

1. Dodaj ili izmeni hartiju od vrednosti u **Alati > Hartije od vrednosti**
2. Postavi **Simbol** na par sa cenama, kao što je `BTC-USD`, a **Vrstu** na **Kriptovaluta**. Ako klikneš na **Potraži** dok dodaješ hartiju od vrednosti, ona popunjava valutu para, pa sledeći korak uradi posle toga
3. Postavi **Valutu** na onu u kojoj trguješ (`ZAR`). Obrazac tada kaže da su cene za `BTC-USD` u USD i da će biti preračunate u ZAR
4. Sačuvaj. Troškovnik preuzima cene za onoliko dugo koliko si držao novčić, i najmanje za poslednju godinu, i preračunava svaku po kursu za njen datum

Tvoje trgovine ostaju onakve kakve si ih evidentirao. Preračunate cene prikazuju se kao **Yahoo (konvertovano)** u istoriji cena.

- **Preračunata cena je procena.** Cena na tvojoj lokalnoj berzi može da se razlikuje za procenat-dva. I dalje možeš da [uneseš cenu sam](#historical-prices), i ona se nikada ne prepisuje
- **Ako kasnije promeniš valutu**, preuzete cene se zamenjuju cenama u novoj valuti. Cene koje si sam uneo ostaju onakve kakve si ih ukucao
- **Vikendi** koriste petkov kurs, jer su valutna tržišta zatvorena
- **Dnevna promena** uključuje i sopstveno kretanje kursa tog dana
- **Ako dan nema kurs**, ne dobija cenu, a Troškovnik ti kaže koji su to dani. Ažuriraj cene ponovo kasnije, ili [unesi cenu sam](#historical-prices)
- **Ako se ništa ne preuzme**, proveri da je **Isključi automatsko ažuriranje cena** isključeno za hartiju od vrednosti. Uvoz ga često uključuje. Ako provajder cena nije bio dostupan kada si sačuvao, otvori istoriju cena hartije od vrednosti i klikni na **Prinudno ažuriraj cene**

---

## Detalji hartije od vrednosti

Klikni na hartiju na stranici **Hartije od vrednosti** ili na njen simbol u spisku pozicija da otvoriš detalje. U zaglavlju vidiš poslednju cenu, dnevnu promenu (oznaka „danas“, odnosno „poslednja promena“ ako danas nije bilo trgovanja), da li je tržište otvoreno i dugmad **Omiljene**, **Izmeni** i **Osveži**. Strelica pored naziva otvara spisak drugih aktivnih hartija. Na telefonu ili tabletu, kad se pomeriš ispod naziva, traka prikazuje **Hartije od vrednosti – *naziv hartije*** sa strelicom koja otvara isti meni.

![Detalji hartije od vrednosti: cena, kartice pozicije, grafikon cena i ključne informacije](images/security-detail.png)

Ispod zaglavlja su:

- **Kartice pozicije** -- **Tržišna vrednost**, **Nabavna vrednost**, **Nerealizovani dobitak/gubitak**, **Jedinice** sa **Prosečnom cenom / jedinici** i računi na kojima se hartija drži
- **Grafikon cena** -- izaberi **Cena**, **Vrednost investicije** (koliko je pozicija vredela) ili **Prinos**, za period od mesec dana do celokupne istorije
- **Ključne informacije** -- simbol, vrsta, berza, valuta, provajder i poslednja cena
- **Raspodela** -- ponderi fonda po **Sektoru**, **Zemlji** i **Klasi imovine**

Ostali podaci nalaze se na karticama:

| Kartica | Šta prikazuje |
|-----|---------------|
| **Pregled** | **O hartiji** (opis, sektor, industrija, zemlja, veb stranica i oznake), **Performanse hartije od vrednosti** za standardne periode, **Informacije o poziciji** (prva i poslednja transakcija, ukupno uloženo i prodato, dividende, naknade, realizovani dobitak/gubitak i ukupan prinos) i **Računi** na kojima se hartija drži |
| **Transakcije** | Sve transakcije za ovu hartiju, uz opcije **+ Dodaj transakciju** i **Usklađivanje udela**. Kod deaktivirane hartije pojavljuje se poruka da je prvo aktiviraš. Broj udela možeš uskladiti samo na otvorenim računima. Ako je račun zatvoren, pojaviće se poruka da ga prvo otvoriš. Ispod transakcija je [istorija podela](#split-history) |
| **Istorija cena** | Sve sačuvane cene po godinama i mesecima, sa alatima za upravljanje cenama (opisani su niže) |
| **Dokumenti** | Veze ka dokumentima o hartiji: informativni list, KIID, prospekt, godišnji izveštaji, poreska dokumenta i istraživanja |
| **Vesti** | Najnovije vesti o hartiji koje dostavlja provajder cena |

### Istorija podela akcija

Ispod spiska transakcija na kartici **Transakcije** nalazi se **Istorija podela**. Prikazuje podele od najnovije ka najstarijoj, sa datumom, odnosom novih i starih akcija i izvorom. Oznaka **Microsoft Money** znači da je zapis uvezen iz Money datoteke. Oznaka **Uneto ručno** znači da si zapis dodao ili izmenio.

![Istorija podela na kartici Transakcije za hartiju od vrednosti](images/security-split-history.png)

- **Dodaj podelu** otvara obrazac za datum i objavljeni odnos. Za podelu 3 za 2 unesi 3 u **Nove akcije** i 2 u **Stare akcije**. Za istu hartiju možeš uneti jednu podelu po datumu.
- Dugmad **Izmeni** i **Obriši** služe za ispravku ili uklanjanje zapisa.

> [!IMPORTANT]
> Istorija podela služi kao evidencija. Broj tvojih akcija već uključuje evidentirane podele. Dodavanje, izmena ili brisanje zapisa zato ne menja poziciju, nabavnu vrednost ni stanje računa. Ako Troškovnik još prikazuje broj akcija pre podele, na odgovarajućem računu evidentiraj [transakciju](#investment-transaction-types) tipa **Podela akcija**. Ona menja broj akcija prema objavljenom odnosu.

Kod hartije vezane za državnu obveznicu nema istorije podela jer se obveznice ne dele.

### Državne obveznice

Obveznica povezana s državnim programom (poljska štedna obveznica ili državna hartija SAD, vidi polja **Vrsta obveznice** i **Zemlja** u odeljku [Polja hartije od vrednosti](#security-fields)) vrednuje se prema uslovima emisije. Stranica sa detaljima zato izgleda drugačije:

- Na vrhu kartice **Pregled** su **Tvoje serije** (svaka serija koju držiš, vrednovana na izabrani datum), **Vrsta obveznice** (uslovi najnovije serije) i **Trenutno u prodaji**.
- Umesto kartice **Istorija cena** prikazuje se **Istorija uslova**.

Podaci na obe kartice dolaze iz zvaničnog izvora emitenta. Troškovnik ih preuzima kad klikneš na **Osveži** na stranici hartije, kad evidentiraš kupovinu serije koju još nema u bazi i svakog dana za vrste obveznica kod kojih je uključeno **Automatski preuzimaj nove serije ove vrste obveznice** (na kartici **Vrsta obveznice** ili u obrascu hartije).


<a id="on-sale-now"></a>

#### Trenutno u prodaji

Odeljak **Trenutno u prodaji** prikazuje uporedo sve serije te vrste obveznice koje danas možeš da kupiš. Za svaku prikazuje period prodaje, rok, kamatnu stopu za prvi period i način njenog određivanja, kada se kamata isplaćuje, uslove prevremenog otkupa i vrednost jedne obveznice kupljene danas i držane do dospeća. **Ukupan prinos** i **Prinos na godišnjem nivou** omogućavaju poređenje različitih rokova. Godišnja stopa služi za poređenje i ne garantuje budući prinos. Kod kuponskih obveznica u vrednost na dospeću ulaze svi isplaćeni kuponi, bez reinvestiranja. Američke štedne obveznice prikazuju se na svakih 25,00 USD uloženog iznosa (12,50 USD za seriju EE, prema tabelama vrednosti američkog Ministarstva finansija). Vrednost serije EE posle 30 godina nije poznata jer stopa posle 20. godine još nije objavljena.

Ako kamatna stopa zavisi od referentnog podatka (inflacije ili stope centralne banke), stopa za buduće periode još nije poznata. Za te periode obračun koristi vrednosti iz **Pretpostavki projekcije**, unapred popunjene poslednjim objavljenim podacima. Promeni vrednost da vidiš uticaj na sve redove ili izaberi **Koristi najnovije objavljene vrednosti** da ih vratiš. Iznosi koji zavise od pretpostavki imaju oznaku **Projektovano**.

Poruka *Nijedna serija danas nije u prodaji* znači da među preuzetim serijama te vrste nema nijedne čiji period prodaje obuhvata današnji dan. Moguće je da emitent trenutno nema ponudu ili da Troškovnik još nije preuzeo aktuelnu ponudu. Klikni **Osveži** na stranici hartije da je preuzmeš.


<a id="terms-history"></a>

#### Istorija uslova

**Istorija uslova** grafički prikazuje promene uslova po mesecima prodaje, uključujući stopu za prvi period (ili godišnju stopu), maržu ili raspon i naknadu za prevremeni otkup. Serije koje držiš posebno su označene. Na grafikonu je prekid u mesecu za koji nema sačuvane serije. Meseci koji nedostaju navedeni su i u spisku. Ispod grafikona, odeljak **Sve sačuvane serije** navodi serije po godinama i posebno označava one koje držiš.

Poruka *Još nema sačuvanih serija ovog proizvoda* znači da Troškovnik nema podatke ni za jednu seriju te vrste obveznica. Svaki klik na **Osveži** na stranici hartije preuzima do osam serija koje nedostaju, počev od najnovije. Opcija **Automatski preuzimaj nove serije ove vrste obveznice** dopunjava ostale iz dana u dan, počev od najstarije.

---

## Ažuriranje cena

Troškovnik automatski ažurira cene hartija od vrednosti. Možeš ih osvežiti i ručno.

### Automatsko ažuriranje

- **Raspored:** Radnim danima (od ponedeljka do petka) u 17.00 po njujorškom vremenu, a za kriptovalute i vikendom
- **Dok je Troškovnik otvoren:** Na svakih 15 minuta, na bilo kojoj stranici, Troškovnik osvežava cenu svake hartije kojom se u tom trenutku trguje. Kriptovalutama se trguje neprekidno, a ostalim hartijama tokom sesije na njihovoj berzi, po lokalnom vremenu te berze. Za Londonsku berzu osvežavanje traje od 8.00 do 16.30 po londonskom vremenu, a za Deutsche Börse od 9.00 do 17.30 po vremenu u Frankfurtu. Kada provajder ne navodi sesiju (MSN, veb stranica ili hartija za koju cene još nisu osvežene), koristi se njujorška sesija od 9.30 do 16.00. Brojevi na ekranu se ažuriraju odmah, bez poruke i ponovnog učitavanja stranice. Osvežavanje miruje kada je kartica Troškovnika u pozadini. Ako joj se vratiš posle bar 15 minuta, cene se odmah osvežavaju
- **Izvor:** Provajder kotacija za svaku hartiju. Podrazumevani je Yahoo Finance. Ostali izvori su MSN, Londonska berza, Deutsche Börse, tabela na veb stranici ili obračun obveznica
- **Podaci:** Dnevne cene (zaključna cena, uz cenu na otvaranju, najvišu i najnižu cenu i obim trgovine kada ih provajder dostavlja)

Ako je za hartiju uključena opcija **Isključi automatsko ažuriranje cena**, njena cena se ne osvežava automatski. Isto važi za hartije povezane s programom obveznica. Njihova cena se obračunava prema uslovima emisije, a ponudu emitenta možeš da preuzmeš na zahtev.

### Ručno osvežavanje

Klikni **Osveži** na stranici **Investicije**, **Hartije od vrednosti**, na stranici sa detaljima hartije ili na kontrolnoj tabli da odmah preuzmeš najnovije cene.

### Ručni unos cena

Za svaku hartiju možeš da dodaješ, menjaš i brišeš pojedinačne cene. Ovo je korisno za:
- Hartije za koje nijedan provajder nema cenu (npr. privatni fondovi, GIC)
- Ispravljanje pogrešnih cena
- Dodavanje neto vrednosti imovine (NAV) za investicione fondove
- Otpis hartije koja je izgubila vrednost: unesi cenu **0** na dan kad je izgubila vrednost. Od tog dana pozicija vredi nula, a raniji datumi zadržavaju prethodne cene. Prodaju ne moraš da evidentiraš. Za tu hartiju uključi i **Isključi automatsko ažuriranje cena**, jer svaka novija cena zamenjuje nulu

Da urediš cene:
1. Otvori detalje hartije od vrednosti i karticu **Istorija cena**
2. Klikni **+ Dodaj cenu** i unesi **Datum** i **Zaključnu cenu**. Po potrebi unesi cenu na otvaranju, najvišu i najnižu cenu i obim trgovine
3. Pomoću **Izmeni** ili **Obriši** na odgovarajućem redu ispravi ili ukloni cenu

![Kartica Istorija cena za hartiju od vrednosti](images/security-price-history.png)

Svaka cena ima **Izvor**: provajder, ručni unos ili transakciju. Ručno uneta cena ima prednost nad cenom provajdera za isti datum. Ako obrišeš ručno unetu cenu, a tog dana postoje investicione transakcije, Troškovnik popunjava cenu iz kupovne ili prodajne cene te transakcije.

Na kartici **Istorija cena** postoji i dugme **Prinudno ažuriraj cene**, koje ponovo preuzima cene za ceo period tokom kojeg si držao hartiju, i dugme **Dodaj još godinu istorije**, koje preuzima još jednu godinu ranijih cena.

### Popunjavanje cena iz transakcija

Troškovnik može popuniti cene hartija iz istorije investicionih transakcija. Cena po kojoj si kupio ili prodao hartiju može da popuni prazninu u istoriji cena. To je posebno korisno za hartije kojima je isključeno automatsko ažuriranje ili za koje nijedan provajder nema cenu.

Cene iz transakcija automatski se dodaju pri uvozu. Za postojeće podatke administrator može da pokrene popunjavanje iz konzole pregledača (vidi [Problemi](#issues) niže).

### Istorijske cene

Kad dodaš novu hartiju, Troškovnik preuzima cene za poslednju godinu da bi vrednovanje i grafikoni za ranije periode bili tačni. Na kartici **Istorija cena** izaberi **Dodaj još godinu istorije** za starije cene.

---

## Pozicije i osnovica troška

Troškovnik prati osnovicu troška metodom **prosečnog troška**.

### Kako se računa prosečan trošak

1. Kad **kupiš** akcije, ukupan trošak sa provizijom ulazi u osnovicu troška
2. Prosečan trošak po akciji je: `ukupna osnovica troška / ukupan broj akcija koje držiš`
3. Kad **prodaš** akcije, osnovica troška za prodate akcije računa se prema prosečnom trošku
4. **Reinvestirane dividende** povećavaju i količinu i osnovicu troška
5. **Povraćaj kapitala** umanjuje osnovicu troška
6. Stavka **Usklađivanje osnovice troška** povećava ili smanjuje osnovicu da odgovara podacima brokera (vidi [Usklađivanje osnovice troška](#adjusting-the-cost-basis))

### Primer

| Transakcija | Akcije | Cena | Ukupan trošak | Ukupno akcija | Prosečan trošak |
|------------|--------|-------|------------|--------------|----------|
| Kupi 100 | 100 | $10 | $1,000 | 100 | $10.00 |
| Kupi 50 | 50 | $12 | $1,600 | 150 | $10.67 |
| Prodaj 75 | -75 | $15 | $800 | 75 | $10.67 |

### Usklađivanje osnovice troška

Za isti broj akcija izvod brokera može da prikaže drugačiju osnovicu troška od Troškovnika. Na primer, spajanje ili izdvajanje društva promenilo je raspodelu troška, fond je prijavio distribuciju koju nije isplatio u gotovini ili su akcije prenete od drugog brokera sa drugačije obračunatim troškom. Stavkom **Usklađivanje osnovice troška** ispravljaš osnovicu bez evidentiranja kupovine ili prodaje.

1. Klikni **+ Nova transakcija**, izaberi **Investiciona transakcija** i u polju **Vrsta transakcije** izaberi **Usklađivanje osnovice troška**
2. Izaberi račun, hartiju od vrednosti i datum izvoda
3. Izaberi način unosa:
    - **Osnovica troška sa izvoda**: unesi ukupan iznos za celu poziciju koji piše na izvodu. Troškovnik izračunava razliku
    - **Promena**: sam unesi razliku. Pozitivan iznos povećava osnovicu, a negativan je smanjuje
4. Proveri rezime: broj akcija na taj datum, osnovicu pre unosa, promenu i osnovicu posle unosa
5. Ako hartija i račun imaju različite valute, proveri **Kurs**. Troškovnik popunjava kurs za taj datum i koristi ga kada se dobitak prikazuje u valuti računa. Ako nema kurs za taj datum, unesi ga
6. Navedi razlog u polju **Opis** i klikni na **Napravi transakciju**

Na primer, držiš 1.000 jedinica. Troškovnik prikazuje da si ih platio 10.500 $, a na izvodu piše 10.000 $. Kad uneseš 10.000 $ kao osnovicu sa izvoda, Troškovnik beleži promenu od −500 $. Trošak po jedinici sada iznosi 10,00 $. Ako prodaš sve jedinice za 12.000 $, realizovani dobitak biće 2.000 $, umesto 1.500 $.

Unos menja osnovicu od datuma evidentiranja, u valuti hartije od vrednosti. Pri tome se ne pomeraju akcije ni gotovina, a vrednost portfolija i njegov prinos za određeni period ostaju isti. Stavka se ne računa kao prihod, uplata ili dobitak. Menja iznos dobitka na akcijama koje još držiš, kao i realizovani dobitak pri kasnijoj prodaji. U registru se prikazuje kao i druge transakcije i možeš je izmeniti, poništiti ili obrisati.

Pre unosa imaj u vidu:

- **Troškovnik čuva iznos promene.** Ako kasnije dodaš ili ispraviš raniju transakciju, evidentirani iznos promene ostaje isti. Proveri unos ponovo da se ista razlika ne bi računala dvaput.
- **Troškovnik koristi prosečan trošak.** Broker može da prodaje najstarije akcije prvo ili one koje ti izabereš, pa posle delimične prodaje osnovice mogu da se razlikuju iako su obe tačne. Ako ih uskladiš, menjaš raspodelu dobitka između prodatih akcija i onih koje još držiš.
- **Za novac koji ti fond vrati koristi Povraćaj kapitala.** Ova vrsta transakcije evidentira primljenu gotovinu i smanjuje osnovicu troška.
- **Potrebna je poznata osnovica troška.** Ako dodaš udele bez troška, osnovica ostaje nepoznata, a u obrascu piše od kog datuma. Otvori stavku **Dodavanje udela** i unesi trošak po udelu.
- **Važan je redosled unosa istog dana.** Usklađivanje se primenjuje posle transakcija koje si ranije uneo za isti datum.
- Osnovica troška ne može biti manja od nule. Kod kratke prodaje nema osnovice koju možeš uskladiti.

[AI pomoćnik](ai.md) može da zabeleži ovu transakciju ako mu navedeš račun, hartiju, datum i osnovicu sa izvoda.

### Osnovica troška u tvojoj matičnoj valuti

Za račun u drugoj valuti Troškovnik preračunava osnovicu troška i neto uloženi iznos u matičnu valutu po kursu na datum svake kupovine ili po kursu evidentiranom u transakciji. Dobitak u matičnoj valuti zato uključuje i promenu kursa od dana kupovine. Realizovani dobici, dividende i kapitalni dobici na različitim računima preračunavaju se na isti način, po kursu za datum svake transakcije. Ako pozicija nema istoriju transakcija i nema datuma kupovine, trošak se preračunava po današnjem kursu.

### Zatvorene pozicije

Kad prodaš sve akcije jedne hartije, pozicija nestaje iz portfolija. Na stranici sa detaljima piše da je zatvorena i prikazan je realizovani dobitak ili gubitak. Ako ponovo kupiš istu hartiju, osnovica troška počinje da se računa od te kupovine.

---

## Izveštaji o investicijama

Troškovnik sadrži 13 izveštaja o investicijama. Na stranici **Izveštaji** potraži kategoriju **Investicije**.

| Izveštaj | Opis |
|--------|-------------|
| **Učinak investicija** | Prinosi, dobici, gubici i raspodela imovine u portfoliju |
| **Dobici, dividende i kamate** | Realizovani i nerealizovani kapitalni dobici i prihodi od dividendi i kamata, sa pregledom po mesecima |
| **Težine sektora** | Izloženost portfolija pojedinim sektorima kroz akcije i ETF-ove |
| **Ostvareni dobici i gubici** | Podaci za poresko planiranje uz analizu prihoda od prodaje i osnovice troška |
| **Vrednost portfolija kroz vreme** | Istorijsko kretanje vrednosti portfolija i prinosi po periodima |
| **Istorija investicionih transakcija** | Potpuna evidencija transakcija sa filtriranjem po vrsti radnje |
| **Raspodela po vrsti hartija od vrednosti** | Raspodela po vrsti imovine (akcije, ETF-ovi, obveznice i drugo) |
| **Geografska raspodela / po berzama** | Izloženost po berzama i regionima |
| **Prinos i rast dividendi** | Praćenje prinosa, prinos po hartiji i analiza rasta |
| **Učinak hartije od vrednosti** | Grafikon cena i trgovanja jedne hartije ili poređenje više hartija i tržišnih indeksa na istom grafikonu |
| **Izloženost valutama** | Analiza valutnog rizika za portfolio |
| **Monte Karlo simulacija** | Projekcije buduće vrednosti portfolija kroz hiljade nasumičnih putanja prinosa, uz biblioteku sačuvanih scenarija |
| **GEM strategija** | Praćenje signala Global Equities Momentum i provera da li ga portfolio prati |

Možeš i da napraviš sopstvene izveštaje o pozicijama pomoću alata **Investicioni izveštaj**. Pojedinosti su u vodiču [Izveštaji](reports.md#investment-reports).

---

## Uvoz investicionih podataka

Uvoz investicionih podataka iz Microsoft Money zahteva posebne korake. Naći ćeš ih u vodiču [Uvoz iz Microsoft Money](importing-from-microsoft-money.md). Vodič [Uvoz iz KMyMoney](importing-from-kmymoney.md) pokriva datoteke `.kmy` i `.xml`, uključujući način na koji se investicioni i brokerski gotovinski račun iz KMyMoney uvoze kao par gotovinskog i brokerskog računa u Troškovniku.

### Važne napomene

- Preporučuje se direktan uvoz datoteke `.mny`. U jednom koraku uvoze se investicioni računi, hartije, kupovine, prodaje, dividende, reinvestiranja, prenosi udela i istorija cena. Podele akcija ulaze u [istoriju podela](#split-history) svake hartije. Na kraju se broj akcija usaglašava prema otvorenim poreskim lotovima iz datoteke Money
- Pri starijem načinu uvoza u formatu QIF, Microsoft Money izvozi dva odvojena fajla po investicionom računu: tip „Investment“ za transakcije hartijama i tip „Regular“ za gotovinske transakcije
- Prvo uvezi fajl brokerskog investicionog računa, pa fajl gotovinskog računa
- Pri uvozu iz QIF datoteke poveži hartije sa postojećim zapisima ili ih dodaj tokom uvoza
- Troškovnik automatski pravi povezane gotovinske transakcije pri uvozu investicionih QIF datoteka

Redosled uvoza QIF datoteka je opisan u odeljku [Preporučeni redosled uvoza](importing-from-microsoft-money.md#part-5-recommended-import-order).

## Problemi
### Preuzimanje istorijskih cena hartija od vrednosti se ne završava
Preuzimanje istorijskih cena ponekad ne uspe, na primer zbog ograničenja broja zahteva kod provajdera cena. Za jednu hartiju otvori **Istorija cena** i klikni **Prinudno ažuriraj cene**. Da ponovo učitaš cene svih hartija, prijavi se kao administrator Troškovnika i pritisni F12 da otvoriš alate za programere u pregledaču. U konzoli pokreni:
```
fetch('/api/v1/securities/prices/backfill', {
  method: 'POST',
  headers: { 'x-csrf-token': decodeURIComponent(document.cookie.match(/csrf_token=([^;]+)/)?.[1]) }
}).then(r => r.json()).then(console.log)
```
### Popunjavanje istorijskih cena iz transakcija
Od verzije 1.5.8 Troškovnik može da popunjava cene hartija iz istorije transakcija. Za postojeće podatke administrator može da pokrene popunjavanje iz konzole pregledača:
```
fetch('/api/v1/securities/prices/backfill-transactions', {
  method: 'POST',
  headers: { 'x-csrf-token': decodeURIComponent(document.cookie.match(/csrf_token=([^;]+)/)?.[1]) }
}).then(r => r.json()).then(console.log)
```
