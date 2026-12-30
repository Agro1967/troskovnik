# Budžeti

Troškovnik sadrži potpun planer budžeta koji analizira istoriju tvoje potrošnje i predlaže realne budžete, prati potrošnju u realnom vremenu uz projekcije brzine potrošnje, podržava prenos viška po kategoriji, grupiše kategorije u fleksibilne fondove za potrošnju i upozorava te pre nego što preteraš.

---

## Pregled

Otvori **Budžeti** u gornjoj navigacionoj traci. Stranica Budžeti prikazuje svaki budžet koji si napravio, sa njegovim poljima **Naziv**, **Strategija**, **Vrsta**, brojem **Kategorije**, datumom kada je **Počeo** i **Status** (Aktivan ili Neaktivan). Klikni na red da otvoriš kontrolnu tablu tog budžeta ili klikni na **+ Novi budžet** da pokreneš čarobnjak za budžet. Ako još nemaš nijedan budžet, stranica umesto toga nudi **Kreiraj prvi budžet**.

![Stranica Budžeti sa spiskom budžeta, njihovom strategijom, vrstom i statusom](images/budgets-page.png)

Sistem budžeta je povezan sa tvojim transakcijama, zakazanim obavezama i kategorijama, pa dobijaš potpunu sliku svog finansijskog plana.

---

## Kreiranje budžeta

Troškovnik sadrži **čarobnjak za budžet** koji analizira tvoju istoriju potrošnje i predlaže realne ciljeve -- bez ručnog unosa podataka. Ako radije sam unosiš svaki iznos, na primer prepisivanjem iznosa budžeta koji već vodiš, analizu možeš da preskočiš (pogledaj [Početak bez analize](#starting-without-the-analysis)). Čarobnjak te vodi kroz četiri koraka, prikazana na vrhu kao **Analiza**, **Kategorije**, **Podešavanje** i **Pregled**. Koristi **Nazad** u bilo kom koraku da se vratiš na prethodni.

### Korak 1: Analiza potrošnje

![Korak 1 čarobnjaka za budžet: izbor strategije, perioda analize i profila budžeta](images/budget-wizard-step1.png)

1. **Izaberi strategiju budžeta** -- Izaberi jednu od pet strategija (pogledaj [Strategije budžeta](#budget-strategies) u nastavku). Izborom kartice otvara se panel sa detaljima koji prikazuje njene **Prednosti**, **Mane** i za koga je **Najbolje**.
2. **Period analize** -- Izaberi **3 meseca**, **6 meseci** (podrazumevano) ili **12 meseci** istorije transakcija za analizu. Duži periodi izglađuju odstupanja; kraći periodi odražavaju skorije navike.
3. **Profil budžeta** -- Izaberi koliko strogi treba da budu tvoji ciljevi:

| Profil | Opis |
|---------|-------------|
| **Udobno** | Zasnovano na 75. percentilu tvoje potrošnje -- ostavlja prostor za rezervu |
| **Prema planu** (podrazumevano) | Zasnovano na medijani tvoje potrošnje -- realni ciljevi |
| **Agresivno** | Zasnovano na 25. percentilu -- ambiciozan cilj za veću uštedu |

4. Klikni na **Analiziraj moju potrošnju** da dobiješ predloge.

Analiza posmatra kako je potrošnja svake kategorije raspoređena iz meseca u mesec, prepoznaje fiksne rashode (kirija, pretplate) za razliku od promenljive potrošnje (restorani, namirnice) i procenjuje tvoj mesečni prihod.


<a id="starting-without-the-analysis"></a>

#### Početak bez analize

Umesto toga klikni na **Preskoči analizu** (pored **Analiziraj moju potrošnju**) da odmah pređeš na korak 2 bez ijednog predloga. Izbori **Period analize** i **Profil budžeta** se ne koriste. Korak 2 tada prikazuje svaku tvoju kategoriju i svaki otvoreni račun (kreditna kartica, kredit, hipoteka ili kreditna linija samo pod **Prenosi / štednja**, nikada pod **Prenosi na račun (prihod)**), nijedna nije označena i nema kolone **Trend / medijana** ni dugmadi profila: označi svaku stavku koju želiš u budžetu i upiši njen iznos. Koraci 3 i 4 rade kao i obično, osim što **Osnovni mesečni prihod** počinje prazan umesto procenjenog.

### Korak 2: Pregled kategorija

![Korak 2 čarobnjaka za budžet: kategorije prihoda, rashoda i prenosa pronađene u istoriji, sa trendovima i predloženim iznosima](images/budget-wizard-step2.png)

Svaki iznos u čarobnjaku je mesečni, bez obzira da li si analizirao potrošnju ili preskočio analizu. Da bi planirao godišnji budžet, ovde unesi iznos za jedan mesec (250 za 3.000 godišnje) i u koraku 3 izaberi vrstu **Godišnji**.

Ovaj korak navodi svaku kategoriju pronađenu u tvojoj istoriji, u tri tabele:

- **Prihod** -- tvoje kategorije prihoda
- **Rashodi** -- tvoje kategorije potrošnje, najveće prvo. Kategorije sa redovnim, nepromenljivim iznosom nose oznaku **Fiksni**
- **Prenosi na račun (prihod)** -- računi sa kojih je novac prenet, sa mesečnim neto iznosom (ono što je stiglo umanjeno za sve što je vraćeno). Nijedan nije označen: označi račun, na primer štednu rezervu iz koje svakog meseca uzimaš, da bi se ono što s njega stiže računalo kao prihod (pogledaj [Prenosi kao prihod](#transfers-as-income))
- **Prenosi / štednja** -- redovni prenosi na štedne račune i otplate kredita ili kartica

Svaki red ima:

| Kolona | Opis |
|--------|-------------|
| *(polje za potvrdu)* | Uključi ili izostavi kategoriju. Kategorije rashoda bez predloženog iznosa počinju neoznačene |
| **Kategorija** | Naziv kategorije (ili računa za prenos) |
| **Trend / medijana** | Mali grafikon poslednjih meseci, sa tvojim medijalnim mesečnim iznosom |
| **Mesečni iznos** | Predloženi iznos po mesecu -- izmeni ga prema svojim željama |

Izaberi naslov kolone da sortiraš tabelu po njoj; izaberi ga ponovo da obrneš redosled. Sortiranje po nazivu kategorije drži svaku potkategoriju neposredno ispod njene nadređene kategorije (svaka potkategorija **Taxes:** stoji zajedno pod **Taxes**), a sortiranje po **Mesečni iznos** stavlja neoznačene redove na kraj.

Račun može biti označen pod **Prenosi na račun (prihod)** ili pod **Prenosi / štednja**, ali ne pod oba: označavanjem jednog poništava se oznaka drugog.

Koristi dugmad profila (**Udobno**, **Prema planu**, **Agresivno**) pri vrhu da odjednom promeniš predložene iznose za sve kategorije. **Mesečni zbirovi** pri dnu prikazuju **Ukupno finansiranje budžeta**, **Ukupni rashodi**, **Prenosi** i **Preostalo**, svaki sa godišnjim ekvivalentom (dvanaest meseci tog iznosa) ispod.

Za budžete **50/30/20**, svaki red rashoda ima i izbor Potreba / Želja / Štednja, a okvir **Raspodela 50/30/20** upoređuje ono što si dodelio svakoj grupi sa njenim ciljem. Red počinje u grupi koju navodi **Označi kao** kategorije (Neophodno, Po izboru ili Štednja), prikazano na izboru; kategorija bez oznake počinje kao Potreba (kao Štednja za kategoriju Prenos). Ako sam izabereš grupu, taj red se postavlja izričito, pa ga kasnija promena oznake kategorije više ne pomera.

Za budžete sa **korpama**, panel **Korpe** iznad tabela kategorija sadrži tvoje korpe (pogledaj [Korpe](#buckets)), koji se prvi put unapred popunjava šablonom **Tri korpe**, a svaki označeni red rashoda ili prenosa ima izbor **Korpa** u kom biraš korpu kojoj pripada, ili **Nije dodeljeno**. Zbir prikazuje koliko iznose kategorije svake korpe.

Posle analize, da bi budžetirao nadređenu kategoriju kao jedan iznos za sve njene potkategorije, uključi **Uklj. potkategorije** u redu nadređene kategorije ili izaberi **Spoji u** *nadređena* na jednoj od njenih potkategorija kada nadređena nema sopstveni red. Redovi potkategorija se spajaju u red nadređene, čiji trend i predloženi iznos postaju zbirovi njihovih; isključi to da ih ponovo prikažeš odvojeno (pogledaj [Budžetiranje nadređene kategorije](#budgeting-a-parent-category)).

Posle analize ovde se navode samo kategorije pronađene u tvojoj istoriji. Da bi planirao kategoriju koju nikada nisi koristio, prvo napravi budžet i dodaj je pomoću **Dodaj kategoriju**, ili preskoči analizu da se navedu sve kategorije. Klikni na **Dalje: Podešavanje** da nastaviš.

### Korak 3: Podešavanje opcija

![Korak 3 čarobnjaka za budžet: detalji budžeta, prihod, prenos viška, pragovi upozorenja, fleksibilne grupe i isključeni računi](images/budget-wizard-step3.png)

Podesi postavke budžeta, grupisane u odeljke:

| Odeljak | Podešavanja |
|---------|----------|
| **Detalji budžeta** | **Naziv budžeta** (podrazumevano „*Mesec Godina* Budžet”), **Vrsta budžeta** (Mesečni, Godišnji ili Platni period) i **Datum početka**. Iznosi u čarobnjaku su mesečni; Godišnji budžet čuva dvanaest meseci svakog, pa predlog od 250 postaje godišnjih 3.000. Izaberi **Godišnji** i okvir ispod vrste prikazuje zbirove budžeta po mesecu i po godini. Strategija koju si izabrao u koraku 1 prikazana je ovde radi pregleda |
| **Prihod** | **Veži budžet za prihod** -- iznosi kategorija postaju procenti tvog osnovnog prihoda (pogledaj [Budžeti vezani za prihod](#income-linked-budgets)) -- i **Osnovni mesečni prihod**, unapred popunjen prihodom koji je procenila analiza |
| **Pravila prenosa** | **Podrazumevana vrsta prenosa** za svaku kategoriju: Bez prenosa, Mesečni, Tromesečni ili Godišnji. Podrazumevano je Mesečni za strategiju sa prenosom, a inače Bez prenosa. Pojedinačne kategorije možeš da menjaš posle kreiranja budžeta |
| **Rezerva** | **Dodaj rezervu** -- jedan iznos za sve što ne budžetiraš po kategorijama (pogledaj [Rezerva](#the-float)) -- sa njenim iznosom i vrstom prenosa, podrazumevano Mesečni. Iznos počinje od predloga prikazanog ispod njega: tvoja prosečna mesečna potrošnja tokom analize u kategorijama rashoda koje si ostavio neizabrane, plus potrošnja bez kategorije. **Koristi predlog** vraća ga posle promene iznosa ili kategorija |
| **Pragovi upozorenja** | **Upozorenje na (%)** (podrazumevano 80) i **Kritično na (%)** (podrazumevano 95) |
| **Fleksibilne grupe** | Klikni na **Podešavanje** da kategorijama rashoda daš naziv fleksibilne grupe (na primer „Džeparac”) -- pogledaj [Fleksibilne grupe](#flex-groups) |
| **Isključeni računi** | Računi čije transakcije ne treba da se računaju u budžet (na primer investicioni ili poslovni račun), i **Računaj prenose sa isključenih računa kao prihod** (pogledaj [Prenosi kao prihod](#transfers-as-income)) |

Klikni na **Dalje: Pregled** da nastaviš.

### Korak 4: Pregled i kreiranje

![Korak 4 čarobnjaka za budžet: sažetak budžeta pre kreiranja](images/budget-wizard-step4.png)

Korak pregleda prikazuje potpun sažetak budžeta pre nego što se kreira:

- **Mesečni zbirovi** -- **Proc. prihod**, **Ukupni rashodi**, **Prenosi** i **Preostalo** po mesecu, svaki sa godišnjim ekvivalentom ispod
- **Detalji budžeta** -- **Naziv**, **Vrsta**, **Strategija**, **Datum početka**, **Prenos**, **Upozorenja**, **Vezano za prihod**, **Isključeni računi** i **Prenosi na račun** kada se prenosi sa isključenih računa računaju kao prihod
- **Tabela kategorija** -- svaka uključena kategorija sa njenim **Mesečni iznos** i vrstom (Prihod, Prenos na račun, Rashod ili Prenos). Godišnji budžet dodaje kolonu **Godišnji iznos**: iznos sa kojim se budžet čuva
- **Korpe** (budžeti sa korpama) -- svaka korpa sa svojim ciljem, podatkom da li se prenosi i brojem kategorija koje sadrži. Upozorenje navodi koliko kategorija nije ni u jednoj korpi; budžet i dalje možeš da kreiraš, a one se na kontrolnoj tabli prikazuju kao **Nije dodeljeno**

Kod budžeta vezanog za prihod, iznosi prihoda ostaju mesečni, a iznosi rashoda i prenosa postaju procenti. Redovi prihoda prikazuju svoj iznos po mesecu i, za Godišnji budžet, godišnji iznos sa kojim se budžet čuva. Procenti, i zbirovi koji ih uključuju, nemaju period ni godišnji ekvivalent: Godišnji budžet čuva procente onakvim kakvi jesu.

Na mobilnom uređaju kolona Vrsta je skrivena da bi nazivi kategorija i iznosi imali više prostora, a godišnji iznosi se nalaze ispod mesečnih.

Klikni na **Kreiraj budžet** da završiš. Novi budžet se pojavljuje na stranici Budžeti.

---

## Kontrolna tabla budžeta

Klikni na budžet na stranici Budžeti da otvoriš njegovu kontrolnu tablu, tvoj glavni prikaz za praćenje budžeta u realnom vremenu. Veza **Nazad na budžete** vraća te na spisak, a strelica pored naziva budžeta (**Pređi na drugi budžet**) vodi pravo na drugi budžet. Ispod naziva traka opisuje strategiju budžeta. Dugmad **Izmeni** i **Obriši** nalaze se u gornjem desnom uglu.

![Kontrolna tabla budžeta: kartice sa sažetkom, ocena stanja, brzina potrošnje i spisak kategorija](images/budget-dashboard.png)

### Kartice sa sažetkom

Četiri kartice pri vrhu daju pregled na prvi pogled:

| Kartica | Opis |
|------|-------------|
| **Ukupan budžet** | Tvoja ukupna planirana potrošnja za period |
| **Potrošeno** | Ukupna dosadašnja potrošnja, sa procentom iskorišćenog budžeta |
| **Preostalo** | Preostali budžet, sa brojem dana do kraja perioda (ili **Period je završen**) |
| **Štednja** | Dosad primljeni prihod umanjen za potrošnju, označeno sa **Prema planu** ili **Preko budžeta** |

Kupovine povećavaju **Potrošeno**, a povraćaji u istoj kategoriji rashoda ga smanjuju. Za budžet od 100, kupovina od 100 i povraćaj od 150 prikazuju **Potrošeno −50** i **Preostalo 150**. Obična stavka prihoda na isti način prikazuje negativan prihod ako stornirani iznosi premašuju primljene. Otvoreni periodi koriste ove označene iznose, a zatvaranje perioda ih beleži. Ranije zatvoreni periodi zadržavaju svoje sačuvane iznose.

Ako je transakcija u valuti bez kursa prema valuti budžeta, Troškovnik ne može da izračuna vrednosti koje od nje zavise. **Potrošeno**, **Preostalo**, **Štednja**, procenat, ocena stanja, bezbedna dnevna potrošnja i redovi kategorija koji je uključuju umesto broja prikazuju oznaku nepoznato. Pređi pokazivačem preko oznake da vidiš par valuta koji nedostaje. Vidžet na kontrolnoj tabli navodi te kategorije odvojeno i ne rangira ih. Kod budžeta vezanog za prihod isto važi kada prihod nema kurs: **Ukupan budžet** i redovi sa procentima su nepoznati, jer su udeo tog prihoda. Dodaj kurs na stranici Valute da bi se vrednosti ponovo prikazale.

### Ocena stanja

Kružni merač od 0 do 100 koji sažima koliko se dobro držiš budžeta.

| Raspon ocene | Oznaka |
|-------------|-------|
| 90--100 | Odlično |
| 70--89 | Dobro |
| 50--69 | Traži pažnju |
| Ispod 50 | Van plana |

Ocena počinje od 100 i:
- gubi poene za svaku kategoriju preko budžeta, to više što je prekoračenje veće
- gubi nekoliko poena za svaku kategoriju iznad 95% svog budžeta
- dobija poen za svaku kategoriju ispod polovine svog budžeta
- gubi poene kada je ukupna potrošnja iznad celog budžeta

[Izveštaj Ocena zdravlja budžeta](#budget-reports) daje detaljniju verziju koja više težine daje bitnim (Potrebe) kategorijama.

### Brzina potrošnje

Prikazuje tempo tvoje potrošnje i da li ćeš period završiti u okviru budžeta:

- **Dnevna potrošnja** -- Kupovine podeljene proteklim danima. Povraćaji ne smanjuju tempo kupovina.
- **Bezbedno za trošenje** -- Koliko možeš da potrošiš dnevno i da ostaneš u planu
- **Projekcija za kraj meseca** -- Dosadašnja neto potrošnja plus očekivane kupovine u preostalim danima. Ako u prvih pet dana meseca od 30 dana kupiš za 50 i dobiješ povraćaj od 300, tempo kupovina je 10 dnevno. Preostalih 25 dana dodaje 250, pa je projektovana neto potrošnja nula. Upozorenja o projektovanom prekoračenju koriste isti obračun za svaku kategoriju.
- **Status tempa** -- **Tempo ispod budžeta** (zeleno), **Prema planu** (žuto) ili **Tempo preko budžeta** (crveno)
- **Ukupan budžet**, **Računi koji dolaze** i **Zaista raspoloživo** -- tvoj budžet umanjen za zakazane obaveze koje tek dolaze u ovom periodu
- Traka napretka koja prikazuje **Dan X od Y** i preostale dane

Pošto vidžet uzima u obzir predstojeće obaveze iz tvojih zakazanih transakcija, „bezbedno za trošenje” odražava tvoj zaista raspoloživi budžet za slobodnu potrošnju. Zakazani prenos između tvojih sopstvenih računa računa se kao obaveza samo tamo gde ga neka stavka budžeta obuhvata, a obaveze sa računa koje budžet isključuje izostavljaju se (pogledaj **Predstojeći računi** u nastavku).

![Merač ocene stanja i vidžet brzine potrošnje](images/budget-health-velocity.png)

### Spisak kategorija

Spisak **Budžeti po kategorijama** prikazuje svaku kategoriju rashoda u budžetu sa trakom napretka.

![Spisak Budžeti po kategorijama, sa trakama napretka, oznakama tempa i preostalim iznosima](images/budget-category-list.png)

Svaki red prikazuje:
- **Naziv kategorije** -- uključujući nadređenu kategoriju, na primer „Food: Groceries”
- **Traka napretka** -- Označena bojom prema iskorišćenom procentu (zeleno, žuto, crveno), sa oznakom koja pokazuje gde bi danas trebalo da budeš („Očekivani tempo”)
- **Potrošeni iznos** od **planiranog iznosa** i iskorišćeni procenat
- **Status tempa** -- **Sporije od plana**, **Prema planu** ili **Brže od plana** u poređenju sa tim koliko je perioda prošlo
- **Preostali iznos** ili koliko je **prekoračeno**

Ako povraćaji u periodu premašuju kupovine, neto potrošnja i iskorišćeni procenat mogu biti negativni. Za budžet od 100 i neto potrošnju od −50, traka napretka je prazna, a preostali iznos je 150. Iznad 100% traka ostaje puna, dok broj prikazuje stvarni procenat.

Naknada ili porez na investicionu transakciju koju si dodelio jednoj od kategorija budžeta računa se kao potrošnja na toj stavci, a naknada za trgovanje ili porez na kupovinu, prodaju ili reinvestiranje nalazi se i unutar osnovice troška tvoje investicije ili ostvarene dobiti (asistent i MCP server prijavljuju koliki je to deo stavke). Investiciona naknada ili porez bez kategorije ne računa se ni u jedan budžet. Pogledaj [Investicione naknade, porezi i prihodi u izveštajima po kategorijama](reports.md#investment-fees-taxes-and-income-in-category-reports).

Koristi padajući meni **Redosled:** da sortiraš po **% iskorišćeno** (podrazumevano), **Potrošeno**, **Preostalo** ili **Naziv**, a strelicu pored njega da obrneš redosled. Na mobilnom uređaju kontrole sortiranja se slažu ispod naslova.

Klikni na red kategorije da otvoriš stranicu Transakcije filtriranu na tu kategoriju i period budžeta.

### Vidžeti strategije

Tri vidžeta pojavljuju se iznad ocene stanja za određene strategije:

- **Dodela od nule** (budžeti od nule) -- koliko je tvog prihoda dodeljeno (**Dodeljeno: x / y**), označeno sa **Potpuno dodeljeno**, **Dodeljeno premalo** ili **Dodeljeno previše**
- **Raspodela 50/30/20** (budžeti 50/30/20) -- za **Potrebe**, **Želje** i **Štednju**, ciljni procenat naspram procenta i iznosa koji je zaista planiran
- **Raspodela po korpama** (budžeti sa korpama) -- jedan red po korpi sa njenim napretkom, plus nedodeljene kategorije (pogledaj [Korpe](#buckets))

### Fleksibilne grupe

Fleksibilna grupa spaja nekoliko srodnih kategorija pod jedno zajedničko ograničenje -- na primer „Džeparac” za Restorane, Filmove i Hobije. Pojedinačne kategorije unutar grupe mogu preći budžet, ali dokle god je zbir grupe u okviru njenog ograničenja, ostao si u planu.

Kategorije dodeljuješ fleksibilnim grupama u koraku 3 čarobnjaka (**Fleksibilne grupe** > **Podešavanje**), ili kasnije na stranici za izmenu budžeta (**Fleksibilna grupa (opciono)** u podešavanjima kategorije). Kada postoji bar jedna grupa, kartica **Fleksibilne grupe** na kontrolnoj tabli prikazuje zajedničku potrošnju svake grupe naspram njenog zajedničkog budžeta.

### Korpe

Korpa je imenovana posuda sa sopstvenim ciljem, na primer „Fiksni troškovi”, „Svakodnevna potrošnja” i „Štednja”. Svaka kategorija rashoda ili prenosa u budžetu sa korpama pripada jednoj korpi, pa pratiš nekoliko korpi umesto svake kategorije. Fleksibilna grupa spaja kategorije pod njihov zajednički budžet; korpa ima sopstveni cilj i može da prenese ono što ostane u sledeći period. Kategorija može biti u obe.

**Ciljevi.** Cilj svake korpe je ili **Procenat prihoda** ili **Fiksni iznos** po periodu, a jedan budžet može da meša oba.

**Čega je procenat udeo.** Kartica **Raspodela po korpama** prikazuje taj iznos kao **Prihod korpi**, sa podatkom odakle potiče:

- budžet vezan za prihod koristi prihod koji je zaista primljen u ovom periodu (**Na osnovu stvarnog prihoda u ovom periodu**)
- u suprotnom osnovni prihod budžeta (**Na osnovu osnovnog prihoda budžeta**)
- u suprotnom zbir planiranih kategorija prihoda budžeta (**Na osnovu planiranih kategorija prihoda**)

Ako nije poznato ništa od ovoga, kartica prikazuje **Nepoznato** i **Prihod nije pronađen**, a raspodela svake korpe sa procentom je nepoznata, a ne nula. Piše „Postavi osnovni prihod budžeta ili dodaj kategoriju prihoda”; veza **Izmeni budžet** vodi te na stranicu za izmenu. Korpe sa fiksnim iznosom i dalje rade.

**Ciljevi ne moraju da se zbiraju.** Ciljevi ne moraju da daju 100%. Kartica prikazuje **Ukupno raspodeljeno** i **Neraspodeljeno** (tvoj prihod umanjen za raspodele). Kada korpe zajedno premašuju tvoj prihod, upozorava da je raspodela prevelika. Ako su neke raspodele nepoznate, kartica prikazuje **Raspodeljeno dosad** kao delimičan iznos, a **Neraspodeljeno** kao nepoznato.

**Dodela kategorija.** Izaberi korpu kategorije u čarobnjaku ili u njenim podešavanjima na stranici za izmenu (**Korpa**). Kategorije prihoda i stavke prihoda od prenosa ne mogu biti u korpi. Kategorije bez korpe se ne odbacuju: kartica ih prikazuje u redu **Nije dodeljeno** sa njihovim planiranim i potrošenim iznosima i vezom **Dodeli ih**.

**Šta prikazuje svaka korpa.** Njen cilj, **Preneto iz prethodnog** (kada nije nula), **Potrošeno** i **Raspoloživo**: raspodela plus preneto, umanjeno za potrošeno. Korpa koja je prešla to prikazuje **Prekoračeno**.

**Prenos.** Uključi **Prenesi stanje** da završno stanje korpe preneseš u sledeći period. Višak se dodaje sledećoj raspodeli. Manjak je smanjuje, čak i ako korpa počinje period ispod nule. **Ograničenje prenosa (opciono)** ograničava koliki višak može da se prenese. Kada je prenos isključen, korpa svaki period počinje iznova.

Prenos korpe i [prenos viška](#rollover-rules) kategorije su nezavisni. Stanje korpe potiče samo iz njene raspodele i potrošnje njenih kategorija; sopstveni prenos kategorije u njega ne ulazi. Da bi gradio stanja na nivou korpe, ostavi prenos kategorija na **Bez prenosa**.

**Šabloni.** Uređivač korpi nudi **Počni od šablona**: **Tri korpe** (Fiksni troškovi 50%, Svakodnevna potrošnja 30%, Štednja 20%, pri čemu se Štednja prenosi), **Četiri korpe (60/10/10/20)** (Dnevni rashodi, Luksuz, Dugoročni ciljevi i Sigurnost i dugovi, pri čemu se poslednje dve prenose) ili **Počni od nule**. Šablon samo popunjava početni spisak: slobodno preimenuj, promeni cilj, dodaj ili ukloni korpe. Primena šablona na budžet koji već ima korpe traži potvrdu, jer se trenutne korpe brišu. Budžet može imati najviše 12 korpi.

**Brisanje korpe.** Njene kategorije postaju nedodeljene. Zatvoreni periodi zadržavaju zapis o korpi, pod nazivom koji je imala.

**Promena strategije.** Korpe se zadržavaju ako budžet pređeš na drugu strategiju; prikazuju se i koriste samo dok je strategija **Korpa**.

### Predstojeći računi

Povezuje se sa tvojim zakazanim transakcijama i prikazuje:
- **Računi koji dospevaju** u ovom periodu sa datumima i iznosima
- **Ukupno predstojeće** -- zbir tih obaveza
- **Zaista raspoloživo** -- preostali budžet umanjen za predstojeće obaveze

Svaki red prikazuje ceo iznos koji dospeva. Zbirovi računaju samo ono što bi knjiženje obaveze dodalo tvojoj potrošnji, po istom pravilu koje koriste ostvareni iznosi budžeta. Zakazani prenos računa se samo tamo gde ga neka stavka budžeta obuhvata: stavka prenosa za račun koji plaća, ili stavka za njegovu kategoriju kada novac napušta račune koje budžet prati. Svaki drugi prenos, na primer uplata na kreditnu karticu ili premeštanje između tvojih sopstvenih računa, izostavlja se jer nije potrošnja. Isto važi za stavku prenosa unutar podele, na primer glavnicu rate kredita. Obaveze koje napuštaju račun koji budžet isključuje takođe se izostavljaju. Stranica Obaveze i kalendar i dalje navode svaki prenos kao iznos koji dospeva.

Ovo sprečava lažni osećaj sigurnosti kada ti je ostalo budžeta, ali još imaš obaveze za plaćanje. Kada ništa ne dospeva, kartica kaže „Nema računa koji dospevaju u ovom periodu.”

### Toplotna mapa potrošnje

Kalendar za tekući mesec u kom je svaki dan osenčen prema tome koliko si potrošio, od **Manje** do **Više**. Tamniji dani su tvoji dani veće potrošnje, što pomaže da uočiš obrasce kao što je potrošnja vikendom. Pređi pokazivačem preko dana ili ga dodirni da vidiš njegov zbir.

![Toplotna mapa potrošnje za tekući mesec](images/budget-heatmap.png)

### Trend budžeta i ostvarenja

Grafikon tvog **Planirano** iznosa naspram **Ostvareno** potrošnje tokom nedavnih perioda, da vidiš da li se vremenom popravljaš. Potrebno je bar nekoliko perioda istorije.

![Grafikon Trend budžeta i ostvarenja](images/budget-trend-chart.png)

### Planer scenarija

**Planer scenarija „šta ako”** na dnu kontrolne table omogućava ti da isprobaš izmene budžeta bez njihovog čuvanja. Prevuci klizač kategorije da promeniš njen iznos, a planer odmah prikazuje **Trenutni budžet**, **Predloženi budžet**, **Projektovana štednja** i **Promena štednje**. Svaka izmenjena kategorija prikazuje svoj **Original** iznos.

Ništa se ne čuva: klikni na **Resetuj** da vratiš svaki klizač ili napusti stranicu. Da bi izmenu učinio trajnom, izmeni budžet (pogledaj [Izmena budžeta](#editing-a-budget)).

![Planer scenarija „šta ako”, sa jednom smanjenom kategorijom](images/budget-scenario-planner.png)

---

## Strategije budžeta

Troškovnik podržava pet strategija budžeta, od kojih je svaka prilagođena drugačijem finansijskom stilu:

| Strategija | Opis |
|----------|-------------|
| **Fiksni** | Postavi fiksne iznose po kategoriji. Jednostavno i predvidivo. Neiskorišćeni budžet se resetuje na kraju svakog perioda. |
| **Sa prenosom** | Kategorija rashoda može da prenese svoj višak ili manjak u sledeći period. Dobro za štednju za nepravilne rashode. |
| **Od nule** | Svaki dinar prihoda dobija namenu: prihod umanjen za sve planirane iznose treba da bude nula. Kontrolna tabla prikazuje koliko je još nedodeljeno. |
| **50/30/20** | Kategorije se grupišu kao Potrebe (50%), Želje (30%) ili Štednja (20%) tvog prihoda. Čarobnjak i kontrolna tabla upoređuju svaku grupu sa njenim ciljem. |
| **Korpa** | Prihod se deli na nekoliko imenovanih korpi, svaka sa ciljem koji je udeo prihoda ili fiksni iznos. Svaka kategorija pripada jednoj korpi, pa pratiš korpu umesto svake kategorije, a korpa može da prenese ono što ostane u sledeći period. Pogledaj [Korpe](#buckets). |

Strategiju budžeta možeš kasnije da promeniš na njegovoj stranici za izmenu.

---

## Vrste budžeta

Svaki period budžeta je kalendarski mesec. Iznos stavke odnosi se na period budžeta, a svaki mesec planira svoj deo: **Mesečni** budžet ceo iznos, **Godišnji** budžet jednu dvanaestinu (stavka od 3.000 godišnje planira 250 mesečno, a njena upozorenja se aktiviraju prema 250), a budžet sa **Platnim periodom** broj svojih platnih perioda u godini podeljen sa dvanaest (100 za dve nedelje planira oko 216,67 mesečno). Cilj korpe u iznosu (**Iznos**) radi na isti način. Kontrolna tabla, zatvaranje perioda, upozorenja i izveštaji koriste isti mesečni iznos. Kod Godišnjeg budžeta ili budžeta sa Platnim periodom, dijalozi stavke i rezerve pored iznosa kažu koji period on pokriva. Budžet napravljen čarobnjakom pre ovog pravila sadrži mesečne iznose; kod Godišnjeg budžeta ponovo unesi godišnje iznose.

## Pravila prenosa

Svaka kategorija može imati sopstveno podešavanje prenosa:

| Vrsta prenosa | Opis |
|---------------|-------------|
| **Bez prenosa** | Budžet se resetuje svaki period -- bez prenosa u naredni |
| **Mesečni** | Završno stanje se prenosi u sledeći period |
| **Tromesečni** | Završno stanje se prenosi u sledeći mesec unutar kalendarskog tromesečja, a resetuje se na kraju marta, juna, septembra i decembra |
| **Godišnji** | Završno stanje se prenosi u sledeći mesec unutar kalendarske godine, a resetuje se na kraju decembra |

Kada se kategorija rashoda prenosi, njeno završno stanje povećava ili smanjuje ono što možeš da potrošiš u sledećem periodu. Povraćaji se računaju u celosti u mesecu u kom ih primiš. Na primer, uz 100 planirano mesečno i bez ograničenja, kupovina televizora od 300 u januaru prenosi −200 u februar. Februar počinje sa −100. Potpuni povraćaj od 300 podiže stanje na 200, pa mart počinje sa 300.

Možeš da postaviš i **Ograničenje prenosa** da ograničiš koliko se viška nagomilava. Manjak se prenosi u celosti. Na primer, kategorija odeće može da se prenosi mesečno sa ograničenjem od 500 USD.

**Uobičajeni obrasci:**
- **Namirnice** -- Bez prenosa (nema smisla gomilati)
- **Odeća** -- Mesečni sa ograničenjem (štednja za sezonsku kupovinu)
- **Putovanja** -- Godišnji (fond za odmor)
- **Održavanje automobila** -- Godišnji bez ograničenja (štednja za popravke)

---

## Isključeni računi

Računi koje isključiš u koraku 3 čarobnjaka (ili kasnije, na stranici za izmenu budžeta) izostavljaju se iz sopstvenih brojeva ovog budžeta: njegovih zbirova potrošnje, prihoda, obračuna prenosa, ocene stanja i upozorenja. Transakcije isključenog računa i dalje se prikazuju svuda drugde -- na stranici Transakcije, u izveštajima, u drugim budžetima -- ovo podešavanje samo kaže *ovom* budžetu da ih ignoriše.

Isključi račun po kom ne želiš da se ovaj budžet procenjuje: investicioni ili brokerski račun čije trgovanje nije svakodnevna potrošnja, ili poslovni račun koji se vodi odvojeno od tvog ličnog budžeta. Prenos *sa* isključenog računa takođe se izostavlja iz napretka budžeta, jer to nije novac za koji je odgovoran sam isključeni račun.

---

## Prenosi kao prihod

Ako čuvaš rezervu na jednom računu i svakog meseca iz nje prenosiš određeni iznos („strategija korpi”), budžet može da računa taj novac kao prihod umesto da ga ignoriše. Postoje dva načina, a svaka vrsta i strategija budžeta nudi oba:

- **Stavka prihoda od prenosa** za jedan račun: označi je pod **Prenosi na račun (prihod)** u koraku 2 čarobnjaka, ili klikni na **Dodaj prihod od prenosa** na spisku **Prihod** na stranici za izmenu budžeta i izaberi račun i planirani iznos. Stavka se pojavljuje kao **Prenosi sa:** *račun* i računa ono što je u ovom periodu stiglo sa tog računa.
- **Računaj prenose sa isključenih računa kao prihod**, jedna opcija u koraku 3 čarobnjaka (pored **Isključeni računi**) i na stranici za izmenu budžeta. Novac prenet sa bilo kog računa koji budžet isključuje na račune budžeta računa se kao prihod. Stranica za izmenu prikazuje iznos za ovaj period kao **Prenosi sa računa van ovog budžeta**.

U oba slučaja iznos je neto promena: novac prenet na račun, umanjen za sve što je u periodu vraćeno na isti račun, i nikada ispod nule. Prenos između dva računa koja su oba u budžetu, na primer uplata na kreditnu karticu, po ovoj opciji nikada nije prihod. Račun sa sopstvenom stavkom prenosa računa se na toj stavci, nikada dvaput, a račun može imati samo jednu stavku prenosa u budžetu: stavku štednje ili stavku prihoda, ne obe. Stornirani prenosi se nikada ne računaju.

### Stavka budžeta na kategoriji prenosa

Stavka budžeta može da navede i [kategoriju prenosa](categories-and-payees.md#categories-on-transfers), kao planirani odlazni iznos (doprinos štednji ili investiciji) ili kao stavku prihoda. U koraku 2 čarobnjaka tabela **Kategorije prenosa** ih navodi; na stranici za izmenu dodaj stavku kao što bi dodao stavku kategorije. Stavka računa prenose koji imaju tu kategoriju na računima budžeta, umanjene za sve što je vraćeno, kao što stavka kategorije računa svoje redove. Prenos između dva računa budžeta daje nulu.

**Stavka kategorije ima prednost.** Prenos sa kategorijom prenosa koja ima stavku u budžetu računa se na toj stavci i izostavlja iz svake stavke prenosa po računu i iz opcije **Računaj prenose sa isključenih računa kao prihod**. Prenos čija kategorija prenosa nema stavku u budžetu računaju stavke računa potpuno isto kao prenos bez kategorije. Stavka na kategoriji prihoda ili rashoda računa ono što je računala i ranije.

**Prihod se prikazuje kroz tri iznosa.** **Stvarni prihod** je ono što su primile tvoje kategorije prihoda, **Finansiranje prenosima** je novac prenet sa tvojih sopstvenih računa (stavke prihoda od prenosa, stavke prihoda na kategoriji prenosa i opcija isključenih računa), a **Ukupno finansiranje budžeta** su ta dva zajedno. Finansiranje prenosima finansira budžet, ali nije prihod u tvojim izveštajima. Budžet bez stavke kategorije prenosa prikazuje isti zbir kao ranije; period zatvoren pre nadogradnje zadržava svoj stari iznos pod starim naslovom, jer njegova podela nije beležena.

Prihod od prenosa računa se svuda gde se računa prihod budžeta: u iznosima štednje, procentima budžeta vezanog za prihod, upozorenju **Manjak prihoda**, prihodu koji zatvoreni period beleži i izveštaju o stopi štednje.

---

## Budžetiranje nadređene kategorije

Stavka budžeta na kategoriji računa transakcije same te kategorije. Uključi **Uključi potkategorije** i ona računa i svaku kategoriju ispod nje, na bilo kojoj dubini. Na primer, stavka **Gifts and Donations** od 300 USD sa uključenim **Uključi potkategorije** prati tvoju potrošnju u **Charity**, **Birthdays**, **Holidays** i svakoj drugoj njenoj potkategoriji naspram tog jednog iznosa od 300 USD.

Transakcija se računa samo na jednoj stavci:

- potkategorija sa sopstvenom stavkom zadržava svoju potrošnju na toj stavci, a stavka nadređene računa ostatak
- potkategorija bez stavke računa se na najbližoj nadređenoj iznad nje čija stavka uključuje potkategorije

Zato zbirovi budžeta nikada ne računaju transakciju dvaput. Stavka koja uključuje svoje potkategorije nosi oznaku **Uklj. potkategorije** na budžetu i na stranici za izmenu, a panel kategorije na stranici **Transakcije** prikazuje budžet potkategorije kao **uračunat u** stavku nadređene.

Uključivanje ili isključivanje ove opcije menja tekući period i periode posle njega; zatvoreni period zadržava iznose sa kojima je zatvoren.

## Rezerva

Rezerva je jedan iznos za sve što ne budžetiraš po kategorijama. Budžetiraš kategorije koje želiš da pratiš, recimo **Groceries** i **Auto**, a svaki period počinješ rezervom od, na primer, 1.000 USD za sve ostalo. Budžet ima najviše jednu rezervu.

Rezerva računa potrošnju koju ne računa nijedna druga stavka budžeta:

- potrošnju u kategoriji rashoda koja nema sopstvenu stavku i nije obuhvaćena stavkom nadređene koja uključuje potkategorije (pogledaj [Budžetiranje nadređene kategorije](#budgeting-a-parent-category))
- potrošnju bez kategorije
- naknadu ili porez na investicionu transakciju razvrstanu pod takvu kategoriju

Nikada ne računa prenose, kategorije prihoda, stornirane transakcije, transakcije na isključenim računima ni unos **Ažuriraj vrednost** za imovinu (promena vrednosti imovine nije potrošnja i nijedna stavka budžeta je ne računa). Povraćaj u kategoriji koja nije u budžetu poravnava se sa rezervom, pa potrošnja rezerve može da se smanji. Uplata bez kategorije se izostavlja, jer može biti prihod, a ne povraćaj; kontrolna tabla kaže koliko ih je izostavljeno.

Prekoračenje budžetirane kategorije ostaje na toj kategoriji: Groceries sa 560 USD naspram 500 USD pokazuje 60 USD preko na Groceries i ne dira rezervu.

Sa uključenim prenosom, ono što ostane od rezerve prenosi se u sledeći period, a tako i prekoračenje: rezerva od 1.000 USD koja je potrošila 1.150 USD počinje sledeći mesec sa 850 USD. Ograničenje prenosa ograničava samo ono što se prenosi kada je novca ostalo (pogledaj [Pravila prenosa](#rollover-rules)).

Na kontrolnoj tabli rezerva se pojavljuje u **Budžeti po kategorijama** kao **Rezerva**, a **Gde je otišla rezerva** navodi njenu potrošnju po kategorijama, najveću prvo, sa potrošnjom bez kategorije u sopstvenom redu. Klikni na red da otvoriš tačno one transakcije koje stoje iza tog iznosa za period: samo računi budžeta, bez stornih ili isključenih transakcija, bez uplata bez kategorije, a podela prikazuje samo svoje stavke u toj kategoriji. Natpis iznad spiska imenuje red; **Obriši** pored njega ponovo prikazuje sve transakcije. Naknada na investicionu transakciju računa se na rezervi, ali nije red u spisku. Upozorenja, mesečna e-poruka sa sažetkom, ocena stanja i asistent tretiraju rezervu kao stavku budžeta.

![Gde je otišla rezerva: potrošnja rezerve u ovom periodu po kategorijama, najveća prvo](images/budget-float-breakdown.png)

Na stranici **Transakcije**, kategorija čija se potrošnja računa na rezervi prikazuje iznose rezerve: panel kategorije kaže „Budžet za ovaj mesec, uračunat u Rezerva”, a tačka pored kategorije u redu kaže kada je rezerva blizu svog iznosa ili preko njega.

Rezervu dodaj u koraku **Podešavanje** čarobnjaka, ili kasnije pomoću **Dodaj rezervu** na stranici za izmenu. U čarobnjaku iznos počinje od onoga što bi rezerva računala tokom analize: tvoje prosečne mesečne potrošnje u kategorijama rashoda koje si ostavio neizabrane, umanjene za njihove povraćaje, plus potrošnja bez kategorije.

![Rezerva u čarobnjaku: Dodaj rezervu, njen iznos koji počinje od predloga i njena vrsta prenosa](images/budget-wizard-float.png)

## Budžeti vezani za prihod

Za slobodnjake, honorarce ili svakoga sa promenljivim prihodom, u koraku 3 čarobnjaka možeš da označiš **Veži budžet za prihod**. Iznosi kategorija tada postaju procenti tvog osnovnog prihoda umesto fiksnih iznosa u novcu:

- Ako ti prihod padne, budžet se automatski stezne
- Ako ti prihod poraste, budžet proporcionalno raste

Postavi **Osnovni mesečni prihod** da odrediš osnovu. Čarobnjak ga predlaže na osnovu tvog istorijskog prihoda. Budžet vezan za prihod takođe podiže upozorenje **Manjak prihoda** kada stvarni prihod padne znatno ispod osnove (pogledaj [Upozorenja](#alerts)).

---

## Upozorenja

Troškovnik jednom dnevno proverava svaki aktivan budžet i podiže upozorenja pre nego što pretereš. Upozorenja se pojavljuju ispod zvonca za obaveštenja u zaglavlju, a ona najozbiljnija mogu ti stići i e-poštom.

### Vrste upozorenja

| Vrsta upozorenja | Okidač | Ozbiljnost |
|------------|---------|----------|
| **Upozorenje o pragu** | Potrošnja kategorije dostiže prag upozorenja (podrazumevano 80%) | Upozorenje |
| **Kritičan prag** | Potrošnja kategorije dostiže kritičan prag (podrazumevano 95%) | Upozorenje |
| **Preko budžeta** | Potrošnja kategorije premašuje 100% | Kritično |
| **Projektovano prekoračenje** | Pri trenutnom tempu, za kategoriju koja je još ispod budžeta projektuje se da će završiti više od 10% preko (proverava se od trećeg dana perioda) | Upozorenje |
| **Upozorenje fleksibilne grupe** | Zbir fleksibilne grupe dostiže 90% njenog zajedničkog budžeta | Upozorenje |
| **Manjak prihoda** | Kod budžeta vezanog za prihod, najmanje na pola perioda, stvarni prihod je ispod 80% osnovnog prihoda | Kritično |
| **Pozitivan pomak** | Najmanje na pola perioda i potrošeno manje od 60% budžeta | Dobre vesti |
| **Sezonski skok** | Tvoja istorija pokazuje da je sledeći mesec obično mnogo skuplji za kategoriju, pa možeš da planiraš unapred | Informacija |
| **Obaveza dospeva** | Zakazana obaveza koju plaćaš ručno (ne knjiži se automatski) dospeva u okviru svog perioda podsetnika | Informacija |

Svako upozorenje se podiže jednom po periodu, pa te ne podsećaju na isto prekoračenje svakog dana.

### Upozorenja u aplikaciji

Ikonica zvonca (**Obaveštenja**) u gornjoj navigacionoj traci prikazuje broj nepročitanih obaveštenja. Klikni na nju da otvoriš panel obaveštenja.

![Panel obaveštenja, otvoren sa zvonca u zaglavlju](images/budget-alert-badge.png)

Panel navodi upozorenja budžeta zajedno sa ostalim obaveštenjima Troškovnika:
- **Filteri ozbiljnosti** -- čipovi za **Kritično**, **Upozorenje**, **Dobre vesti** i **Informacija** (crvene, žute, zelene i plave oznake), plus **Finansije** i **Sistem** za sužavanje spiska
- **Naslov i poruka upozorenja** -- Šta se dogodilo i detalji
- **Pokazatelj nepročitanog** -- Tačka na nepročitanim upozorenjima
- **Označi sve kao pročitano** -- Briše sve pokazatelje nepročitanog odjednom
- **Obriši sve** -- Uklanja sva obaveštenja (ili sva koja odgovaraju trenutnom filteru), posle potvrde
- **Podseti me na ovo** -- Vraća obaveštenje kasnije, jednom ili ponavljano dok to ne zaustaviš
- **Odbaci** -- Dugme X na svakom upozorenju (pogledaj u nastavku)

Klik na upozorenje vodi te na odgovarajući budžet. Upozorenja o dospeću obaveza umesto toga otvaraju stranicu Obaveze i uplate.

### Odbacivanje upozorenja

Svako upozorenje u panelu ima dugme X koje se pojavljuje pri prelasku pokazivačem. Klik na njega:
1. Odmah uklanja upozorenje sa spiska
2. Prikazuje obaveštenje sa dugmetom **Poništi** u trajanju od 5 sekundi
3. Ako ne poništiš, upozorenje se trajno briše posle 5 sekundi
4. Ako klikneš na **Poništi**, upozorenje se vraća na spisak

### Obaveštenja e-poštom

E-poruke o budžetu podešavaju se u **Podešavanja > Obaveštenja**, pod **Obaveštenja o budžetu**. E-pošta mora biti uključena za tvoj nalog, a administrator mora da je podesi za instancu.

| Vrsta e-poruke | Opis |
|------------|-------------|
| **Trenutna upozorenja** | Kritična upozorenja budžeta (preko budžeta, manjak prihoda) šalju se čim se podignu, bez obzira na podešavanja pregleda |
| **Nedeljni pregled budžeta** | Nedeljni sažetak upozorenja i stanja tvog budžeta. Uključi ga prekidačem **Nedeljni pregled budžeta**; podešavanje **Dan pregleda** bira dan |
| **Mesečni sažetak** | Šalje se kada se period zatvori, sa ukupnim budžetom naspram stvarne potrošnje, ostvarenom štednjom i ocenom stanja |

Red **Budžeti** u tabeli „Kako da me obaveštavate” u istom odeljku određuje da li se izveštaji i upozorenja budžeta uopšte šalju e-poštom.

---

## Upravljanje periodima

Budžeti se dele na periode (mesečne za mesečni budžet). Ubrzo posle ponoći prvog u mesecu, Troškovnik automatski:

1. **Zatvara** tekući period
2. Beleži stvarnu potrošnju za svaku kategoriju
3. Izračunava iznose prenosa po kategoriji i, za budžet sa korpama, prenos svake korpe
4. Otvara sledeći period, prenoseći stanja prenosa u njega

### Pregled prethodnih perioda

Kada budžet ima više od jednog perioda, na vrhu kontrolne table pojavljuje se izbor **Period:**. Izaberi **Tekući period** ili bilo koji prošli period po mesecu. Zatvoreni period prikazuje:
- **Ukupno planirano**, **Ukupno potrošeno** i da li si završio **Ispod budžeta** ili **Preko budžeta**, plus **Prihod**
- **Pregled prenosa** sa iznosima preneto iz prethodnog i preneto u sledeći
- Za budžet sa korpama, tabelu **Korpe** koja navodi **Cilj**, **Raspodeljeno**, **Preneto iz prethodnog**, **Potrošeno** i **Preneto u sledeći** svake korpe
- **Ukupna iskorišćenost budžeta** prikazuje udeo potrošenog kada je efektivno finansiranje pozitivno. Ako je finansiranje nula ili negativno, period i kategorija i dalje prikazuju svoje novčane iznose i preostalo stanje.
- Konačan stvarni iznos za svaku kategoriju, pod **Kategorije rashoda** i **Kategorije prihoda**

Izaberi povezanu kategoriju rashoda ili prihoda da otvoriš **Transakcije** za tu kategoriju i datume zatvorenog perioda. Spisak uključuje sve potkategorije i transakcije sa zatvorenih računa i računa isključenih iz budžeta. Odražava i izmene napravljene od zatvaranja perioda. Zbog toga se zbir spiska može razlikovati od stvarnog iznosa zabeleženog pri zatvaranju perioda.

---

## Godišnji plan

Fiksni mesečni budžet koji nije vezan za prihod može da planira svaku stavku mesec po mesec: penziju koja se isplaćuje duplo u aprilu i oktobru, premiju osiguranja koja dospeva svakog januara, odmor u avgustu. Klikni na **Godišnji plan** na kontrolnoj tabli budžeta da otvoriš plan za tekuću godinu, a strelicama pored godine pređi na drugu.

Svaka stavka budžeta je red, pod **Prihod** i **Rashodi**, sa jednim iznosom po mesecu i zbirom za **Godina**. Siv iznos je mesečni iznos same stavke (njen **Iznos budžeta**); upiši preko njega da taj mesec planiraš drugačije, ili isprazni polje da se vratiš na iznos stavke. **Ukupan prihod**, **Ukupni rashodi** i **Neto novčani tok** svakog meseca i godine prate svaku izmenu.

Označi jednu ili više stavki da radiš na više meseci odjednom:

- **Postavi iznos** postavlja jedan iznos za izabrane stavke u svakom mesecu raspona **Od** / **Do**.
- **Kopiraj ostvareno** planira svaki mesec raspona prema onome što se u njemu zaista dogodilo, za izabrane stavke. **Ostvareno iz** bira **Ove godine** (da prošle mesece uskladiš sa onim što je potrošeno) ili **Istih meseci prošle godine** (polazna tačka za novu godinu). Mesec koji još nije završen (uključujući tekući) ili čiji je stvarni iznos nepoznat jer nedostaje kurs ostavlja se kakav je bio, a Troškovnik kaže koliko ih je bilo.

![Godišnji plan Fiksnog mesečnog budžeta](images/budget-annual-plan.png)

Ništa se ne upisuje dok ne klikneš na **Sačuvaj plan**; **Odbaci izmene** odbacuje svaku nesačuvanu izmenu. Postoji jedan plan po budžetu: čuvanje prepisuje mesece koje si promenio, prošle ili buduće. Kada promeniš mesec koji već ima period budžeta, planirani iznos tog perioda se menja zajedno s njim, pa se kontrolna tabla i izveštaji slažu sa planom.

Stavka koja se prenosi (pogledaj [Pravila prenosa](#rollover-rules)) zadržava jedan iznos za svaki mesec i prikazuje se kao **Prenosi se**. Da bi uključio prenos za stavku koja ima mesečne iznose, prvo obriši njene mesece u planu. Isto tako, budžet čiji plan ima mesečne iznose zadržava vrstu budžeta **Mesečni** dok se oni ne obrišu. Kod bilo koje druge strategije, ili kod budžeta vezanog za prihod, stranica objašnjava da mesečni iznosi zahtevaju Fiksni budžet.

---

## Izveštaji o budžetu

Deset izveštaja specifičnih za budžet dostupno je u kategoriji **Budžet** na stranici [Izveštaji](reports.md#budget-reports):

| Izveštaj | Opis |
|--------|-------------|
| **Budžet i ostvarenje** | Uporedi svoje planirane iznose sa stvarnom potrošnjom tokom vremena u svim kategorijama; **Po kategoriji** dodaje godišnju tabelu opisanu u nastavku |
| **Klizna godišnja prognoza** | Cela godina mesec po mesec: šta se dogodilo u završenim mesecima, budžet za tekući mesec i ostale, i po želji ostvareni investicioni dobici i gubici; opisano [u nastavku](#rolling-annual-forecast) |
| **Ocena zdravlja budžeta** | Dobij ocenu zdravlja od 0 do 100 za svoj budžet sa detaljnom analizom uticaja po kategoriji, za tekući mesec ili bilo koji period koji izabereš (budžet i potrošnja svakog meseca u njemu se sabiraju i ocenjuju kao jedna celina) |
| **Sezonski obrasci potrošnje** | Otkrij sezonske trendove i mesece velike potrošnje u kategorijama budžeta |
| **Trend budžeta** | Linijski grafikon koji prikazuje ukupno planirano naspram ukupne stvarne potrošnje tokom izabranog perioda, za praćenje napretka |
| **Učinak kategorija** | Tabela koja prikazuje učinak budžeta svake kategorije tokom više meseci. Porast sa −20% na +10% označava se sa **Raste**, a pad sa −20% na −40% sa **Opada** |
| **Stopa štednje** | Prati stopu štednje (prihod umanjen za rashode, podeljen prihodom) tokom vremena naspram cilja. Bez kategorije prihoda u budžetu, prihod je svaka uplata u mesecu, svaka stavka podele posebno, bez prenosa, investicionih trgovanja i unosa u podešenim kategorijama procene vrednosti imovine |
| **Istorija ocene zdravlja** | Linijski grafikon mesečnih ocena zdravlja budžeta koji prikazuje tvoju finansijsku putanju tokom vremena |
| **Analiza fleksibilnih grupa** | Naslagani stubičasti grafikon za svaku fleksibilnu grupu koji prikazuje sastavne kategorije sa referencom ograničenja grupe |
| **Sezonska mapa potrošnje** | Toplotna mreža koja prikazuje 12 meseci u svim kategorijama radi uočavanja sezonskih obrazaca potrošnje |

Ocena zdravlja budžeta, Trend budžeta, Učinak kategorija, Stopa štednje i Istorija ocene zdravlja dele izbor perioda koji koriste i ostali izveštaji (**MTD**, **1M**, **3M**, **YTD**, **1G**, **2G**, **5G**, **Sve vreme** i **Proizvoljno**), sa strelicama za kretanje kroz ranije periode. Budžeti rade sa celim mesecima, pa **MTD** i **1M** oba prikazuju tekući mesec, tekuća **1G** su dvanaest meseci koji se završavaju ovim, a **Sve vreme** počinje od prvog meseca budžeta. Kada se period završava pre tekućeg meseca, Stopa štednje prikazuje **Poslednja stopa u periodu**, a Istorija ocene zdravlja **Poslednja ocena u periodu** umesto tekućeg iznosa. Pogledaj [Izbor vremenskog opsega](reports.md#date-range-selection).

![Izveštaj Budžet i ostvarenje](images/report-budget-vs-actual.png)

### Godišnji budžet i ostvarenje

Izaberi **Po kategoriji** u izveštaju **Budžet i ostvarenje** da vidiš, ispod grafikona kategorija, tabelu **Godišnji budžet i ostvarenje** za izabrani budžet. Strelicama pored godine prelaziš između godina.

Svaki mesec, i **Godina**, ima tri kolone: **Budžet** (iznos meseca iz [Godišnjeg plana](#annual-plan) ili sopstveni iznos stavke; kod budžeta vezanog za prihod, procenat stavke od prihoda tog meseca; kod godišnjeg budžeta ili budžeta sa platnim periodom, udeo iznosa u mesecu), **Ostvareno** i **Odstupanje** (ostvareno umanjeno za budžet). Potrošnja preko budžeta i prihod ispod budžeta prikazuju se crvenom bojom. Prihodi i rashodi su zasebni odeljci, svaki sa svojim zbirom, a red **Neto novčani tok** ispod njih je prihod umanjen za rashode za svaki mesec i za godinu.

Kategorija sa potkategorijama u budžetu je zaseban red čiji iznosi zbrajaju njene potkategorije; klikni na strelicu pored nje da ih sakriješ ili prikažeš, ili koristi **Proširi sve** i **Skupi sve**. Uključi **Od početka godine** da dodaš kolonu **YTD** koja pokriva period od januara do tekućeg meseca. Izaberi ostvareni iznos da otvoriš transakcije iza njega u tom mesecu. Stavka prenosa nema vezu, jer registar ne može da prikaže tačno šta ona računa.

![Tabela Godišnji budžet i ostvarenje](images/report-budget-annual.png)

Mesec čije transakcije uključuju jednu bez kursa prema valuti budžeta prikazuje preračunati deo označen kao delimičan, bez odstupanja, a napomena ispod tabele navodi kurseve koji nedostaju. Kod budžeta vezanog za prihod, mesec čijem prihodu nedostaje kurs na isti način označava iznose budžeta kao delimične. **Izvoz** čuva tabelu kao CSV (svaki iznos kao broj, nepoznat ostaje prazan) ili kao PDF (po jedna tabela za Budžet, Ostvareno i Odstupanje).

### Klizna godišnja prognoza

Izveštaj **Klizna godišnja prognoza** odgovara na pitanje gde će godina verovatno završiti. Svaki mesec koji je prošao prikazuje šta se stvarno dogodilo; tekući mesec i meseci posle njega prikazuju budžet. Svaki put kada se mesec završi, njegov budžet ustupa mesto stvarnim iznosima. Zaglavlje svakog meseca kaže **Ostvareno** ili **Budžet**, a poslednja kolona je prognoza za godinu.

![Izveštaj Klizna godišnja prognoza](images/report-rolling-forecast.png)

Izveštaj se otvara na tvom aktivnom budžetu i tekućoj godini; izaberi drugi budžet ili koristi strelice pored godine. Prošla godina su sve stvarne vrednosti, a buduća godina je ceo budžet. Novac koji stiže je pozitivan, a novac koji odlazi negativan, sve u valuti budžeta. Zaglavlja meseci i kolona kategorija ostaju na mestu dok se pomeraš.

- **Prihod** i **Rashodi** navode kategorije budžeta sa njihovim potkategorijama, koje možeš da sakriješ jednu po jednu kategoriju ili pomoću **Skupi sve**. **Operativni rezultat** su ta dva zbira zajedno.
- Kategorija za koju budžet nema stavku navodi se kada ima transakcije u završenim mesecima, označena sa **Nije budžetirano**, a transakcije bez kategorije navode se kao **Bez kategorije**. Meseci koji dolaze ne računaju ništa za njih. Budžet sa [rezervom](#the-float) računa nebudžetiranu potrošnju umesto toga u stavci **Rezerva**.
- **Prenosi** u budžetu imaju sopstveni odeljak ispod rezultata i nisu deo nijednog od njih, jer samo premeštaju novac između tvojih sopstvenih računa.
- Izaberi iznos u završenom mesecu da otvoriš transakcije iza njega.

Uključi **Uključi ostvarene kapitalne dobitke i gubitke** da dodaš dobitke i gubitke na investicijama koje si prodao, do danas, na svim tvojim investicionim računima. Prodaja se računa odmah, i u tekućem mesecu. Dobici na investicijama koje još držiš nikada se ne uključuju, a budući dobici se ne procenjuju. **Ukupni rezultat prognoze** je operativni rezultat plus ovi dobici i gubici. Ostvareni dobici su već posle troškova trgovanja i poreza, pa se svaka naknada koju si dodelio kategoriji dodaje nazad u stavci **Troškovi trgovanja već u investicionim rezultatima** i računa se jednom.

Uključi **Uporedi sa godišnjim budžetom** da dodaš **Godišnji budžet** za godinu i **Razlika** (prognoza umanjena za budžet, pa negativna razlika znači da godina ide ka manje novca nego što je planirano). Budžet ne planira investicione dobitke, pa te stavke i **Ukupni rezultat prognoze** nemaju budžet sa kojim bi se poredili.

Izveštaj nikada ne menja tvoj budžet, a kasnija izmena budžeta prikazuje se ovde sledeći put kada otvoriš izveštaj. Iznos kome je potreban kurs koji nedostaje, ili prodaja čiji se dobitak ne može izračunati, označava se kao delimičan, a napomena ispod tabele navodi šta nedostaje. **Izvoz** čuva tabelu kao CSV (svaka kategorija) ili kao PDF (kategorije koje si otvorio).

Pored toga, metrika **Odstupanje od budžeta** dostupna je u [generatoru prilagođenih izveštaja](reports.md#custom-report-builder), pa možeš da napraviš sopstvene izveštaje vezane za budžet sa fleksibilnim filterima i grupisanjem.

---

## Izmena budžeta

Da izmeniš postojeći budžet:

1. Otvori kontrolnu tablu budžeta
2. Klikni na **Izmeni** u gornjem desnom uglu
3. Promeni **Podešavanja budžeta**: **Naziv budžeta**, **Opis (opciono)**, **Vrsta budžeta**, **Strategija**, **Osnovni prihod (opciono)**, **Računaj prenose sa isključenih računa kao prihod** i **Aktivan**
4. Klikni na **Sačuvaj izmene**

![Stranica za izmenu budžeta, sa podešavanjima budžeta i raspodelom po kategorijama](images/budget-edit-page.png)

Za budžet sa korpama pojavljuje se odeljak **Korpe** sa uređivačem korpi (**Dodaj korpu**, izmena, brisanje i šabloni), opisan u [Korpama](#buckets).

Ispod podešavanja, **Raspodela po kategorijama** navodi kategorije **Prihod** i **Rashodi** budžeta sa njihovim iznosima i podešavanjima prenosa. **Dodaj kategoriju** pored naslova dodaje bilo koju kategoriju koju budžet još nema, uključujući nadređenu, sa njenim **Planirani iznos** i, za kategoriju sa potkategorijama, **Uključi potkategorije**. **Dodaj rezervu** dodaje rezervu budžeta, sa njenim **Iznos rezerve** i **Vrsta prenosa** (pogledaj [Rezerva](#the-float)); nudi se samo dok budžet nema nijednu. **Dodaj prihod od prenosa** pored naslova **Prihod** dodaje stavku prihoda od prenosa za jedan od tvojih računa (pogledaj [Prenosi kao prihod](#transfers-as-income)). Klikni na kategoriju da otvoriš njena podešavanja:

| Polje | Opis |
|-------|-------------|
| **Iznos budžeta** | Iznos planiran za kategoriju svakog perioda |
| **Uključi potkategorije** | Računaj i potrošnju potkategorija ove kategorije koje nemaju sopstvenu stavku (pogledaj [Budžetiranje nadređene kategorije](#budgeting-a-parent-category)); ne prikazuje se na stavci prenosa |
| **Vrsta prenosa** | Bez prenosa, Mesečni, Tromesečni ili Godišnji (pogledaj [Pravila prenosa](#rollover-rules)) |
| **Ograničenje prenosa (opciono)** | Najviše što može da se nagomila; prikazuje se kada se kategorija prenosi |
| **Fleksibilna grupa (opciono)** | Fleksibilna grupa kojoj ova kategorija pripada |
| **Grupa kategorije (50/30/20)** | Potreba, Želja ili Štednja. Prazan izbor glasi **Nasledi (Potreba)**, **Nasledi (Želja)**, **Nasledi (Štednja)** ili **Nasledi (nijedna)**: stavka preuzima grupu koju navodi **Označi kao** njene kategorije (oznaka nadređene važi za potkategorije koje nemaju sopstvenu) i prati kategoriju ako kasnije promeniš oznaku. Oznaka prihoda ne daje grupu. Izbor grupe nadjačava kategoriju; ponovni izbor opcije Nasledi uklanja nadjačavanje. Raspodela 50/30/20 i Ocena stanja koriste istu efektivnu grupu |
| **Korpa** | Korpa kojoj kategorija pripada, ili **Nije dodeljeno**; prikazuje se kod budžeta sa korpama za kategorije rashoda (pogledaj [Korpe](#buckets)) |
| **Upozorenje na (%)** / **Kritično na (%)** | Sopstveni pragovi upozorenja ove kategorije |
| **Beleške (opciono)** | Tvoje sopstvene beleške o budžetu kategorije |

Klikni na **Sačuvaj** da zadržiš izmene, ili na **Ukloni iz budžeta** da izvadiš kategoriju iz budžeta. Uklanjanje kategorije briše i njenu istoriju u prošlim periodima budžeta (tvoje transakcije nisu pogođene), pa Troškovnik traži da potvrdiš.

![Podešavanja budžeta kategorije](images/budget-category-edit.png)

Isključivanje opcije **Aktivan** zaustavlja dnevne provere upozorenja za budžet bez njegovog brisanja.

## Brisanje budžeta

Klikni na **Obriši** na kontrolnoj tabli budžeta i potvrdi. Brisanjem budžeta uklanjaju se svi njegovi podaci, uključujući periode i upozorenja; tvoje transakcije i kategorije nisu pogođene.

**Poništi** vraća budžet sa njegovim stavkama kategorija i korpama, ali ne i sa zatvorenim periodima ili upozorenjima. **Ponovi** brisanja se odbija ako si posle vraćanja dodao period ili dodao ili promenio stavku ili korpu. **Poništi** kreiranja budžeta se odbija čim budžet ima periode, stavke ili korpe; umesto toga obriši budžet.
