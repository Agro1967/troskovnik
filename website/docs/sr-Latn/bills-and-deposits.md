# Obaveze i uplate

Funkcija Obaveze i uplate omogućava ti da zakažeš ponavljajuće transakcije da nikada ne propustiš plaćanje i ne zaboraviš na redovan prihod.

---

## Pregled

Obaveze i uplate upravljaju tvojim ponavljajućim finansijskim obavezama i očekivanim prihodima. Prikazuju prognozu novčanog toka izgrađenu iz tvojih rasporeda, nabrajaju svaku zakazanu transakciju (ili je prikazuju na mesečnom kalendaru) i mogu da knjiže transakcije automatski na datum dospeća.

![Stranica Obaveze i uplate](images/bills-deposits-page.png)

**Kasni i uskoro dospeva**, na vrhu, navodi šta kasni, šta dospeva danas ili u toku nedelje, sa datumom, iznosom i računom sa kog se plaća. **Proknjiži** u redu beleži transakciju (vidi [Knjiženje transakcije](#posting-a-transaction)); stavka označena sa **Knjiži se automatski** ne zahteva ništa od tebe. Spisak prikazuje sve takve rasporede bez obzira na filtere ispod njega, a ne prikazuje se kada ništa ne dospeva.

Zbirni prikaz broji tvoje **Aktivne račune** i **Aktivne uplate**, **Mesečni neto** svih tvojih aktivnih rasporeda preračunat u tvoju osnovnu valutu, i koliko ih je **Dospeva sada** (kasne ili dospevaju danas).

Ako stranica ne može da učita tvoje rasporede, to kaže i nudi **Pokušaj ponovo**. Tvoji rasporedi time nisu pogođeni.

---

## Pravljenje zakazane transakcije

1. Idi na **Obaveze i uplate** iz gornje navigacione trake
2. Klikni **+ Novi raspored**
3. Dugmadima na vrhu izaberi šta zakazuješ: **Transakciju**, **Podelu** na više kategorija, **Prenos** između računa ili **Investicionu** transakciju
4. Popuni obrazac:

![Obrazac za novu zakazanu transakciju](images/scheduled-transaction-form.png)

5. Klikni **Napravi**

### Polja

| Polje | Obavezno | Opis |
|-------|----------|------|
| **Naziv** | Da | Kako se raspored zove, na primer Kirija, Netflix ili Plata |
| **Račun** | Da | Koji račun ova transakcija koristi |
| **Sledeći datum dospeća** | Da | Kada dospeva sledeće ponavljanje; kasnija ponavljanja slede iz njega |
| **Primalac** | Ne | Sa kim je transakcija |
| **Kategorija** | Ne | Kategorija rashoda ili prihoda |
| **Iznos** | Da | Iznos transakcije (negativan za račun za plaćanje, pozitivan za uplatu). Ostavi nulu kao podsetnik za račun čiji iznos varira ili uključi **Procena**. Dugme za valutu pored omogućava da uneseš iznos u valuti u kojoj ti primalac naplaćuje |
| **Procena** | Ne | Izračunaj iznos svakog ponavljanja iz istorije svojih plaćanja umesto da ga kucaš (vidi [Procenjeni iznosi](#estimated-amounts)). **Iznos** je tada zasivljen i prikazuje procenu sledećeg ponavljanja |
| **Referentni broj** | Ne | Broj čeka, broj potvrde ili neka druga referenca; svaka proknjižena transakcija je nosi osim ako je promeniš pri knjiženju |
| **Učestalost** | Da | Koliko često se transakcija ponavlja (podrazumevano Mesečno; vidi [Opcije učestalosti](#frequency-options)) |
| **Podseti dana ranije** | Ne | Koliko dana pre datuma dospeća se raspored računa kao predstojeći, za podsetnike i spisak Uskoro dospeva na kontrolnoj tabli (podrazumevano 3) |
| **Opis** | Ne | Dodatne beleške |
| **Uslov završetka** | Ne | Zaustavi raspored sa **Završi do datuma** (**Datum završetka**) ili posle **Broja ponavljanja** |
| **Aktivan** | Ne | Isključi da pauziraš raspored bez brisanja |
| **Automatski proknjiži na datum dospeća** | Ne | Da li da se transakcija napravi automatski na datum dospeća (vidi [Automatsko knjiženje](#auto-posting)) |
| **Oznake** | Ne | Jedna ili više [oznaka](tags.md) primenjenih kada se transakcija proknjiži |
| **Sajt za plaćanje** | Ne | Sajt na kome plaćaš račun, pored **Oznaka**. Upiši punu adresu ili samo domen (`billpay.example.com`); Troškovnik dodaje `https://` kada ga izostaviš. Dijalog **Proknjiži transakciju** vodi na njega |

### Procenjeni iznosi

Za račun čiji se iznos menja iz meseca u mesec, kao što su grejanje ili struja, uključi **Procena** pored **Iznosa**. Troškovnik tada izračunava iznos svakog ponavljanja iz plaćanja primaocu rasporeda (**Primalac**) u njegovoj **Kategoriji** u poslednja 24 meseca, na bilo kom od tvojih računa:

- Polazna tačka je prosek tvojih plaćanja u poslednjih 12 meseci, tako da jedno neobično veliko ili malo plaćanje ne pomera procenu. Kada tvoja plaćanja pokazuju sezonski obrazac ili stabilan trend (ispod), polazna tačka je umesto toga prosek tvoja tri najskorija plaćanja, oblikovan tim obrascem.
- Kada dve godine plaćanja pokazuju isti obrazac po mesecima, u obe godine, svaki mesec se oblikuje tim obrascem: za račun koji zimi košta više prognozira se da će zimi koštati više. Račun koji košta isto svakog meseca, ili onaj čija se cena jednostavno promenila, ne smatra se sezonskim.
- Kada je svaki mesec porastao (ili opao) za otprilike isti udeo iz jedne godine u narednu, procena prenosi taj trend unapred.
- Plaćanje u drugoj valuti preračunava se po trenutnom kursu. Povraćaji novca od primaoca se izostavljaju.
- Račun unet u valuti u kojoj ti primalac naplaćuje (dugme za valutu pored **Iznosa**) procenjuje se u toj valuti: plaćanje koje si zabeležio u njoj računa se po iznosu koji ti je naplaćen, a obrazac prikazuje koliko procena iznosi u valuti računa po trenutnom kursu. Kada proknjižiš ponavljanje, njegova procena se preračunava po kursu na datum knjiženja.

![Raspored sa uključenom procenom](images/scheduled-transaction-estimate.png)

Procena prati nova plaćanja kako ih beležiš. Ispod **Iznosa** obrazac kaže koja plaćanja određuju procenu (ona iz poslednjih 12 meseci ili tvoja tri najskorija) i kada je bilo poslednje, ili šta nedostaje kada nema dovoljno podataka za procenu: još nema plaćanja ili nema kursa za valutu nekog plaćanja ili za preračun valute obaveze u valutu računa. Procenjeni raspored zahteva **Primaoca** i **Kategoriju**, dostupan je za transakciju sa jednom kategorijom u bilo kojoj valuti (ne za podelu ni investiciju) ili za prenos (vidi [Procenjeni prenosi](#estimated-transfers)), i ne knjiži se automatski, pa je **Automatski proknjiži na datum dospeća** isključeno. Kada u **Izmeni ponavljanje** uneseš sopstveni iznos ponavljanja, možeš da uključiš automatsko knjiženje za to jedno ponavljanje (vidi [Izmena ponavljanja](#modifying-an-occurrence)).

I dalje ti odlučuješ o svakom ponavljanju: spisak obaveza označava iznos sa **Procenjeno**, **Izmeni ponavljanje** prikazuje procenu svakog predstojećeg ponavljanja i omogućava da promeniš bilo koje od njih, a dijalog **Proknjiži transakciju** otvara se na proceni da je ispraviš pre knjiženja. Ponavljanje koje promeniš zadržava tvoj iznos; ono koje ostaviš kakvo jeste i dalje prati procenu.


<a id="estimated-transfers"></a>

#### Procenjeni prenosi

Prenos, kao što je mesečna uplata kreditne kartice sa tvog tekućeg računa, takođe ima prekidač **Procena** pored svog **Iznosa prenosa**. Njegova polazna tačka je ista procena, izračunata iz prenosa iz računa rasporeda **Na račun** u poslednja 24 meseca (primalac i kategorija nisu potrebni). Kada račun na koji uplaćuješ duguje više od toga, uplata se podiže da odgovara, a nikada se ne snižava:

- Za kreditnu karticu sa **Datumom obračuna** i **Datumom dospeća** u podešavanjima računa, i mesečni raspored, uplata za izvod koji je poslednji zaključen podiže se na ono što taj izvod još duguje, a uplata posle njega na ono što je kartica od tada zadužena plus potrošnju koja se još očekuje pre zatvaranja otvorenog ciklusa: udeo procene koji odgovara danima koji su ciklusu ostali. Veliko zaduženje rano u ciklusu zato se dodaje običnom mesecu, a ne zamenjuje ga, a iznos se ustaljuje na stvarnom stanju kako ciklus ističe. Između zaključenja izvoda i njegovog datuma dospeća uplata za zaključeni izvod je još na čekanju, pa sledeća računa samo potrošnju od tada.
- Usaglašavanje kartice sa datumom izvoda jednakim njenom **Datumu obračuna** odmah zaključuje taj izvod, čak i na sam dan obračuna. Izvod je tada ono što si usaglasio: zaduženje koje uneseš posle toga računa se u sledeću uplatu, bez obzira na njegov datum.
- Za bilo koji drugi račun, ili karticu bez oba dana izvoda, sledeća uplata se podiže na ono što račun duguje danas, dok je ne proknjižiš ili ne promeniš to ponavljanje. Uplata na kredit ili hipoteku je rata, pa se nikada ne podiže na ceo saldo.

Na primer, uz izvod koji se zaključuje 5. u mesecu, dospeće uplate 26. i procenu od 2.000 USD: 2. novembra uz dug od 2.100 USD, uplata od 26. novembra je 2.100 USD. 19. novembra uz dug od 4.800 USD i još neplaćen novembarski izvod od 2.700 USD, 26. novembar je 2.700 USD, a 26. decembar 2.100 USD. Kada se 2.700 USD proknjiži, 26. decembar prati stanje kartice.

Napomena ispod **Iznosa prenosa** i opis alatke uz oznaku **Procenjeno** na spisku obaveza kažu kada je uplata podignuta da pokrije ono što račun duguje, ili ono što je zadužen u ovom ciklusu plus potrošnju koja se još očekuje.

### Podeljene zakazane transakcije

Kao i obične transakcije, zakazane transakcije podržavaju podelu na više kategorija. Izaberi **Podela** na vrhu obrasca (ili klikni **Podeli transakciju**) da dodaš više redova kategorija i iznosa; redovi moraju da daju **Ukupan iznos**. Ako sačuvaš, ili proknjižiš ponavljanje sa **Proknjiži transakciju**, dok je deo iznosa još nedodeljen, Troškovnik pita šta da uradi s njim, kao kod [podeljene transakcije](transactions.md#split-transactions): vrati se na redove (podrazumevano), promeni iznos na zbir redova ili raspodeli nedodeljeni iznos na redove srazmerno njihovim iznosima. Podela se nikada ne čuva sa nedodeljenim delom iznosa. **Otkaži podelu** vraća na jednu kategoriju.

Red **Prenos** čiji je račun u drugoj valuti preračunava se po kursu na datum knjiženja ponavljanja. Da zabeležiš ono što ti je banka zaista uplatila, unesi **Primljeni iznos** kada knjižiš ponavljanje ili u **Izmeni ponavljanje** (vidi [Knjiženje transakcije](#posting-a-transaction)); sam raspored čuva jedan iznos po redu.

Red **Brokerski** zakazuje investicionu transakciju kao deo plaćanja, kao kod [podeljene transakcije](transactions.md#brokerage-rows): trajni nalog koji svakog meseca kupuje isti iznos više fondova je jedan raspored sa jednim redom **Brokerski** po fondu. Kada knjižiš ponavljanje, ili ga menjaš u **Izmeni ponavljanje**, svaki od ovih redova zadržava svoj iznos: unesi cenu tog meseca i Troškovnik izračunava udele. Raspored koji se knjiži automatski knjiži udele i cene sačuvane u njemu, pa ga knjiži sam ili prvo promeni ponavljanje kada se cena pomeri.

### Zakazivanje prenosa

Možeš da zakažeš ponavljajuće prenose između računa (npr. mesečni prenos sa tekućeg na štedni račun). Izaberi **Prenos**, zatim **Sa računa**, **Na račun** i **Iznos prenosa**. Opciono možeš dodeliti i **Kategoriju**: prenos se i dalje ne računa kao prihod ili rashod, ali će se pojaviti u mesečnoj raspodeli po kategorijama (korisno za praćenje ponavljajućih ulaganja).

### Zakazivanje investicija

Izaberi **Investicija** da zakažeš ponavljajuću investicionu transakciju, kao što je mesečna kupovina ETF-a ili reinvestiranje dividende. Izaberi **Investicioni račun**, **Radnju** (Kupovina, Prodaja, Dividenda, Reinvestiranje dividende i tako dalje), **Hartiju od vrednosti**, i **Količinu (udeli)**, **Cenu po udelu** i **Proviziju**. **Račun za finansiranje** podrazumevano je sopstvena gotovina investicionog računa; izaberi drugi račun da modeluješ uplatu praćenu kupovinom. Kada se ponavljanje proknjiži, možeš da prilagodiš količinu, cenu ili ukupan iznos onome čime se zaista trgovalo.

**Račun za finansiranje** -- a ne brokerski račun naveden u **Investicionom računu** -- je račun u kome se gotovina ovog rasporeda zaista namiruje: onaj na kome Prognoza novčanog toka projektuje promenu stanja i onaj za koji Obaveze i uplate upozoravaju ako bi pao ispod nule. Brokerski račun drži nastale udele, ali njegovo sopstveno gotovinsko stanje se nikada ne pomera za kupovinu finansiranu sa drugog računa.

---

## Opcije učestalosti

| Učestalost | Opis |
|-----------|------|
| **Jednom** | Jedna buduća transakcija (korisno za podsetnike) |
| **Dnevno** | Svakog dana |
| **Nedeljno** | Jednom nedeljno |
| **Svake 2 nedelje** | Na svake dve nedelje |
| **Na svake 4 nedelje** | Na svake četiri nedelje (korisno za platne cikluse koji se ne poklapaju sa kalendarskim mesecima) |
| **Dvaput mesečno** | Dvaput mesečno |
| **Mesečno** | Jednom mesečno na isti datum |
| **Na svaka 2 meseca** | Na svaka dva meseca |
| **Kvartalno** | Na svaka tri meseca |
| **Na svaka 4 meseca** | Na svaka četiri meseca |
| **Dvaput godišnje** | Na svakih šest meseci |
| **Godišnje** | Jednom godišnje |
| **Na svake 2 godine** | Svake druge godine |
| **Prilagođeno** | Obrazac koji sam definišeš, kao što je svakog ponedeljka, srede i petka (vidi [Prilagođeni rasporedi](#custom-schedules)) |

Mesečni raspored na 31. pada na poslednji dan kraćih meseci.

### Prilagođeni rasporedi

Izaberi **Prilagođeno** kao **Učestalost** kada nijedna fiksna opcija ne odgovara, na primer račun koji dospeva svakog ponedeljka, srede i petka, ili 1. i 15. i poslednjeg dana svakog meseca. Pojavljuje se panel **Ponavlja se** sa tri jedinice:

| Jedinica | Šta biraš | Primer |
|----------|-----------|--------|
| **Nedeljno** | Dani u nedelji (Pon do Ned) | Svake nedelje u Pon, Sre i Pet |
| **Mesečno** | Dani u mesecu (1 do 31, ili **Poslednji dan**) | Na svaka 2 meseca 1., 15. i poslednjeg dana |
| **Godišnje** | **Datumi u godini**: izaberi **Mesec** i **Dan**, pa klikni **Dodaj datum** | Svake godine 1. marta i 15. septembra |

Koristi **Ponavljaj svake** da razmakneš obrazac: svakih 1 do 12 nedelja, meseci ili godina. Ispod panela, sažetak (na primer "Svake nedelje u Pon, Sre i Pet") prikazuje šta si podesio, a **Prvo ponavljanje** pod **Sledećim datumom dospeća** prikazuje kada prvi put dospeva.

- Dan posle kraja kratkog meseca pada na poslednji dan tog meseca, pa dan 31 pada na 30. april i 28. februar.
- Ako dva dana padnu na isti datum, transakcija se knjiži jednom.
- 29. februar pada na 28. februar u godinama koje ga nemaju.

Svako ponavljanje prilagođenog rasporeda može da se izmeni, preskoči, pomeri ili proknjiži kao bilo koja druga obaveza (vidi [Menjanje pojedinačnih ponavljanja](#overriding-individual-occurrences)). Ako promeniš obrazac i neka ponavljanja koja si menjao više ne padaju na njega, Troškovnik te upozorava pre čuvanja i briše ta izmenjena ponavljanja kada sačuvaš.

> [!NOTE]
> Prilagođeno nije dostupno za rasporede otplate kredita ili hipoteke, niti za rasporede zarada sa ograničenjima odbitaka. Za njih izaberi fiksnu učestalost.

---

## Spisak obaveza

Ispod prognoze, spisak prikazuje sve zakazane transakcije sa:

| Kolona | Opis |
|--------|------|
| **Naziv / Primalac** | Kako se raspored zove i sa kim je |
| **Račun** | Račun na koji se odnosi |
| **Kategorija** | Kategorija, odredište prenosa ili oznaka **Podela** |
| **Iznos** | Iznos sledećeg ponavljanja |
| **Raspored** | Sledeći datum dospeća sa oznakom **Zakasnelo**, **Dospeva danas** ili **Uskoro dospeva** (u roku od nedelje), učestalost i koliko je ponavljanja ostalo |
| **Poslednje plaćanje** | Dan kada je raspored poslednji put proknjižio transakciju, ili crtica ako nikada nije |
| **Automatsko knjiženje** | **Uključeno** kada se raspored knjiži sam. **Sledeće uključeno** označava obavezu koju knjižiš ručno, a čije je sledeće ponavljanje podešeno da se proknjiži samo, a **Sledeće isključeno** obavezu koja se knjiži automatski, a čije je sledeće ponavljanje prepušteno tebi da ga proknjižiš; ikonica pomoći pored bilo koje kaže o kom je datumu reč |
| **Radnje** | **Proknjiži transakciju**, **Preskoči ponavljanje**, **Izmeni ponavljanje**, **Izmeni raspored** i **Obriši** |

Na užem ekranu spisak izostavlja **Poslednje plaćanje**, zatim **Automatsko knjiženje**, **Kategoriju** i **Račun**, tako da se naziv, iznos i datum dospeća uvek uklapaju, a radnje se premeštaju iza jednog dugmeta **...** na svakom redu.

![Spisak zakazanih transakcija](images/bills-list.png)

Pređi mišem, dođi tabulatorom ili dodirni oznaku **Podela** da vidiš linije koje će sledeće ponavljanje proknjižiti, po jednu u redu, svaku sa njenom kategorijom (ili računom na koji linija prenosa ide), njenim iznosom i napomenom. Kada si promenio sledeće ponavljanje u **Izmeni ponavljanje**, ovo su sopstvene linije tog ponavljanja, a ako si ga promenio na jednu kategoriju, opis alatke to kaže. Za otplatu kredita ili hipoteke, Troškovnik izračunava glavnicu i kamatu te uplate kada prvi put otvoriš opis alatke, prikazuje ih sa uplatom koju zajedno čine i navodi šta nedostaje kada ne može (na primer kamatna stopa za taj datum). Investiciona linija u drugoj valuti kaže da se preračunava po kursu na datum knjiženja, jer se njen iznos zna tek kada se proknjiži.

Spisak se otvara sa najskorijim sledećim ponavljanjem na vrhu. Klikni na bilo koje zaglavlje kolone da sortiraš po toj koloni, i klikni ponovo da obrneš redosled; na telefonu to rade oznake **Sortiraj po** iznad spiska. **Iznos** poredi svaki raspored u tvojoj podrazumevanoj valuti, pa se obaveza u drugoj valuti sortira prema onome što tebi vredi, a raspored čiji se iznos ne može izračunati (nema kursa za njegovu valutu) sortira se poslednji. Raspored koji nikada nije plaćen sortira se poslednji pod **Poslednje plaćanje**, u kom god smeru da sortiraš. Troškovnik pamti tvoje sortiranje u ovom pregledaču, a **Izvezi** upisuje redove redosledom u kom su prikazani.

**Obriši** uklanja sa rasporedom i njegove sopstvene linije podele, izmenjena ponavljanja i pravila odbitaka zarade. Ako račun kredita koristi raspored kao svoj raspored otplate, brisanje ga razdvaja od kredita. **Poništi** (**Ctrl+Z**, ili **Istorija radnji** u zaglavlju) vraća raspored sa svim ovim, osim ako je račun, hartija od vrednosti ili valuta koju je koristio u međuvremenu obrisana.

Oznaka **izmenjeno** broji predstojeća ponavljanja koja si promenio (vidi [Menjanje pojedinačnih ponavljanja](#overriding-individual-occurrences)), a pauzirani rasporedi su označeni kao neaktivni.

### Filtriranje

Polje za pretragu i dugme **Filteri** nalaze se iznad spiska i rade kao na stranici [Transakcije](transactions.md#searching-and-filtering). **Filteri** otvara panel pored spiska (od dna ekrana na telefonu) sa četiri filtera: **Vrsta rasporeda** (sve, samo obaveze ili samo uplate, svako sa svojim brojem), **Računi**, **Kategorija** i **Primalac**. Svaki filter koji postaviš postaje oznaka pored dugmeta: klikni oznaku da je promeniš, ili njen **x** da je ukloniš. **Obriši sve** uklanja sve, a **Poništi** to vraća.

![Obaveze i uplate sa otvorenim panelom filtera i dva primenjena filtera](images/bills-filters.png)

Polje za pretragu traži ono što kucaš u nazivima rasporeda. Dok kucaš, nudi i filtere koji se poklapaju, kao što su primalac ili kategorija; izaberi jedan i on postaje oznaka.

Filteri ostaju uključeni u ovom pregledaču dok ih ne promeniš. Da sačuvaš skup koji često koristiš, [sačuvaj ga](transactions.md#saved-filters) sa **Sačuvaj ove filtere** na dnu panela i vrati ga dugmetom **Sačuvano** pored **Filteri**.

### Traka iznad spiska

Traka neposredno iznad zaglavlja kolona počinje dugmadima **Tabela** i **Kalendar** i, odmah desno od njih, koliko rasporeda filteri ostavljaju (**Prikazano 5 od 12 obaveza i uplata**, ne prikazuje se na telefonu). Na njenom desnom kraju, **Izvezi** preuzima spisak onako kako je filtriran u CSV datoteku, sa iznosom i datumom dospeća sledećeg ponavljanja svakog rasporeda i danom poslednjeg plaćanja, a dugme za gustinu određuje koliko staje na ekran.

### Prikaz kalendara

Dugmad **Tabela** i **Kalendar** prebacuju između spiska i mesečnog kalendara svakog ponavljanja; u prikazu kalendara nalaze se levo na traci sa alatima, a mesec je u sredini. Krećeš se između meseci strelicama, klikom na mesec skačeš na bilo koji mesec tako što ga ukucaš (na primer `Mar 1998` ili `2026-03`), a na tekući se vraćaš sa **Danas**. Klikni na ponavljanje da izmeniš njegov raspored.

![Obaveze i uplate u prikazu kalendara](images/bills-calendar.png)

---

## Knjiženje transakcije

Da sam zabeležiš ponavljanje, klikni **Proknjiži** pored njega pod **Kasni i uskoro dospeva**, ili **Proknjiži transakciju** na njegovom redu u spisku. Na telefonu ili u uskom prozoru, dugme **...** na rasporedu otvara njegove radnje. Dijalog **Proknjiži transakciju** omogućava da promeniš **Datum transakcije**, **Iznos**, **Kategoriju**, **Opis** i **Referentni broj** samo za ovo knjiženje, ili da je podeliš sa **Podeli ovu transakciju**. Prikazuje šta knjiženje radi sa stanjem računa i upozorava te kada bi knjiženje na taj datum odvelo neki račun ispod nule ili preko kreditnog limita. Kada raspored ima **Sajt za plaćanje**, dijalog ga prikazuje kao vezu (**Sajt za plaćanje**) koja otvara sajt u novoj kartici, tako da možeš da platiš račun pre knjiženja.

Kada red **Prenos** u podeli šalje novac na račun u drugoj valuti, red prikazuje dva iznosa, kao kod [podeljene transakcije](transactions.md#split-transactions): **Iznos prenosa** u valuti obaveze i **Primljeni iznos** u valuti drugog računa. Primljeni iznos se popunjava iz kursa na datum transakcije, umanjen za naknadu računa za strane transakcije; promeni ga na ono što ti je banka zaista uplatila i to je ono što drugi račun prima. Ostavi ga praznim i prenos se preračunava po kursu na taj datum.

![Dijalog Proknjiži transakciju](images/bills-post-transaction.png)

Klikni **Proknjiži transakciju** da napraviš transakciju i pomeriš raspored na sledeći datum dospeća. Klik na stavku u vidžetu [Predstojeći računi](dashboard.md#upcoming-bills) na kontrolnoj tabli otvara isti dijalog.

Proknjižio si pogrešno? **Poništi** (**Ctrl+Z**, ili **Istorija radnji** u zaglavlju, gde je navedeno kao **Proknjižena zakazana transakcija**). Poništavanje uklanja transakciju i vraća raspored na ponavljanje koje si proknjižio, sa svakom izmenom koju si na tom ponavljanju napravio; jednokratna obaveza se vraća na spisak. Kod rasporeda koji se knjiži automatski, ponavljanje koje je već dospelo bilo bi ponovo proknjiženo u roku od sat vremena, pa poništavanje uklanja transakciju i umesto toga ostavlja to ponavljanje preskočenim. Kada je od tada proknjiženo kasnije ponavljanje istog rasporeda, prvo poništi to; kada je sledeće ponavljanje u međuvremenu preskočeno, umesto toga obriši proknjiženu transakciju. Knjiženje ne može da se ponovi: umesto toga ponovo proknjiži ponavljanje.

---

## Automatsko knjiženje

Kada je **Automatski proknjiži na datum dospeća** uključeno za zakazanu transakciju, Troškovnik automatski pravi transakciju na njen datum dospeća bez ikakve ručne intervencije.

### Kako radi

1. Svakog sata Troškovnik proverava aktivne zakazane transakcije čije sledeće ponavljanje dospeva danas ili kasni u tvojoj vremenskoj zoni i koje su podešene da se knjiže automatski, rasporedom ili sopstvenim **Automatski proknjiži na datum dospeća** tog ponavljanja u **Izmeni ponavljanje**
2. Svako dospelo ponavljanje se pravi na određenom računu, sa svim izmenama koje si napravio na tom ponavljanju
3. Sledeći datum dospeća se izračunava na osnovu učestalosti
4. Kada se dostigne datum završetka ili broj ponavljanja, raspored se završava

Knjiženje koje ne uspe (na primer zbog nedostatka kursa) pokreće obaveštenje da ga proknjižiš ručno.

### Kada koristiti automatsko knjiženje

- **Obaveze sa fiksnim iznosom** (npr. kirija, pretplate) -- Iznos je svaki put isti
- **Redovni prenosi** (npr. mesečna uplata u štednju) -- Predvidivi, dosledni iznosi

### Kada NE koristiti automatsko knjiženje

- **Obaveze sa promenljivim iznosom** (npr. režije, uplate kreditne kartice) -- Koristi podsetnike i unesi stvarni iznos ručno, ili uključi [Procena](#estimated-amounts) da prognoza prati tvoju istoriju (procenjena obaveza se automatski knjiži samo za ponavljanje čiji si iznos uneo i podesio na automatsko knjiženje)
- **Obaveze koje uvoz iz tvoje banke već donosi** -- uvezeni red i automatski proknjiženi bili bi oba zabeleženi

---

## Menjanje pojedinačnih ponavljanja

Možeš da izmeniš ili preskočiš pojedinačna ponavljanja zakazane transakcije bez menjanja celog rasporeda.

### Izmena ponavljanja

1. Na spisku obaveza klikni **Izmeni ponavljanje** na zakazanoj transakciji
2. U **Izaberi datum ponavljanja** izaberi koje predstojeće ponavljanje menjaš (ponavljanja koja si već promenio označena su sa **Izmenjeno**)
3. U dijalogu **Izmeni ponavljanje** promeni **Datum ponavljanja**, **Iznos**, **Kategoriju** ili **Opis** samo za ovo ponavljanje
4. Da podeliš samo ovo ponavljanje na više kategorija, uključi **Podeli ovo ponavljanje** i dodaj redove kategorija i iznosa (nezavisno od toga da li je osnovni raspored podeljen)
5. Uključi **Automatski proknjiži na datum dospeća** da Troškovnik proknjiži samo ovo ponavljanje automatski na njegov datum, ili ga isključi da ga proknjižiš sam kada se raspored inače knjiži automatski. Za [procenjenu](#estimated-amounts) obavezu prekidač ostaje isključen dok ne uneseš sopstveni iznos ovog ponavljanja. Kada se izbor za sledeće ponavljanje razlikuje od izbora obaveze, kolona **Automatsko knjiženje** na spisku prikazuje **Sledeće uključeno** ili **Sledeće isključeno**, a predstojeće obaveze na kontrolnoj tabli i izveštaj Predstojeći računi označavaju to ponavljanje kao **Ručno** ili ne prema njegovom sopstvenom izboru
6. Klikni **Sačuvaj izuzetak** (ili **Ažuriraj izuzetak** za onaj koji si ranije promenio)

![Dijalog Izmeni ponavljanje](images/bills-edit-occurrence.png)

Red **Prenos** u podeli na račun u drugoj valuti i ovde prikazuje **Primljeni iznos**, popunjen iz trenutnog kursa kao smernicu. Ukucaj ga sam kada već znaš šta će to ponavljanje uplatiti: iznos koji si ukucao se čuva, koristi se kada se ponavljanje knjiži, od tebe ili automatski, i računa se u prognozi stanja računa primaoca. Iznos koji si ostavio onakav kakav je popunjen ne čuva se, pa se prenos i dalje preračunava po kursu na dan kada se knjiži. Ako kasnije premestiš obavezu ili red na račun u drugoj valuti, sačuvani iznos više ne važi i prenos se ponovo preračunava po kursu.

Izuzetak utiče samo na to jedno ponavljanje. Sva ostala buduća ponavljanja slede originalni raspored. **Vrati na podrazumevano** uklanja izuzetak.

Kada kasnije promeniš na rasporedu nešto što izmenjeno ponavljanje određuje samo za sebe, kao što je iznos, Troškovnik pita kada sačuvaš. Navodi ta ponavljanja, a ti biraš da li da ih zadržiš kako su izmenjena ili da ih vratiš na novi raspored. **Otkaži** te vraća na obrazac bez ičega sačuvanog i bez ičega izgubljenog. Ako pomeriš datum dospeća, promeniš koliko često se raspored ponavlja ili ga ranije završiš, takođe navodi svako izmenjeno ponavljanje koje više ne pada na raspored.

### Preskakanje ponavljanja

Ako se ponavljajuća obaveza ne odnosi na određeni period (npr. praznik izaziva preskakanje plaćanja):

1. Klikni **Preskoči ponavljanje** na zakazanoj transakciji
2. Potvrdi u dijalogu **Preskoči ponavljanje**
3. Raspored se pomera na sledeći datum dospeća

---

## Prognoza novčanog toka

**Prognoza novčanog toka** iznad spiska projektuje stanja tvojih računa iz današnjih stanja, transakcija koje su već datirane u budućnosti i svakog zakazanog ponavljanja.

![Grafikon Prognoza novčanog toka](images/cash-flow-forecast.png)

- Izaberi koliko unapred gledaš: **7D**, **30D**, **90D**, **6M** ili **1Y**
- **Računi za prognozu** bira račune. Kada nijedan nije izabran, jedna linija prikazuje zbir tvojih tekućih, štednih i gotovinskih računa, novca sa kog se plaćaju tvoje obaveze; kada su izabrana dva ili više, svaki račun dobija sopstvenu liniju pored linije **Zbir računa**
- Ako neki račun u periodu ode ispod nule, napomena iznad grafikona kaže koji, kada i koliko nisko pada, čak i kada ostali računi pokrivaju zbir. Klikni na naziv računa da vidiš njegovu sopstvenu prognozu. Napomena ostaje i kada je grafikon sakriven
- Pređi mišem preko grafikona da vidiš stanje na određeni dan i transakcije koje ga pomeraju; [procenjeno](#estimated-amounts) ponavljanje je označeno sa **(procenjeno)**
- Ispod grafikona: **Početno** stanje (ono što računi sada drže, pre bilo čega što dospeva danas), **Krajnje** stanje i najniža tačka perioda (**Min. stanje**, ili **Najniže** kada je ispod nule)
- **Sakrij grafikon** (strelica gore desno) svija prognozu u tanku traku; klikni na traku da je vratiš. Ovaj pregledač pamti izbor

Ponavljanje koje je dospelo i nije ni proknjiženo ni preskočeno računa se prvog dana prognoze. Ako nedostaje kurs za jednu od uključenih valuta, prognoza to kaže umesto da prikaže zbir koji je izostavlja. Isto tako, ako se iznos procenjene obaveze još ne može izračunati, prognoza imenuje obavezu i razlog, dok ne uneseš iznos tog ponavljanja ili ne zabeležiš plaćanje.

Podela koja ima liniju prenosa (na primer uplata hipoteke sa kamatom na liniji kategorije i glavnicom kao prenosom na kredit) pomera novac i na račun primaoca. Prognoza tog računa računa liniju kao novac koji stiže, a linija **Zbir računa** se pomera samo za linije kategorija. Za kredit ili hipoteku, svaka uplata posle sledeće knjiži na kredit glavnicu koju Troškovnik izračunava za tu uplatu iz stanja koje prethodne uplate ostavljaju, isti iznos koji će uplata proknjižiti, tako da prognoza kredita traje ceo period i staje kada je kredit otplaćen. Prognoza ne može unapred da navede neka knjiženja i tada to kaže umesto da nacrta liniju: prenos ili linija podele na račun u drugoj valuti (iznos koji stiže određuje se kada se uplata proknjiži, pa dodavanje kursa ne pomaže) i uplata kredita čija se glavnica ne može izračunati, što prognoza imenuje sa onim što nedostaje (na primer kamatna stopa za taj datum u istoriji stopa kredita). Ako uplate kredita nisu mogle da se učitaju, prognoza to kaže i nudi **Pokušaj ponovo**. Prognoza stanja samog računa imenuje račun kredita kada glavnica uplate nije navedena.

Ovo ti pomaže da:
- Predvidiš kada će stanja računa biti niska
- Planiraš predstojeće velike rashode
- Obezbediš dovoljno sredstava za automatska plaćanja

Ista prognoza dostupna je i kao [vidžet na kontrolnoj tabli](dashboard.md#cash-flow-forecast).

---

## Zakazivanje otplate kredita

Za račune kredita i hipoteke, zakazane transakcije prate redovne uplate.

### Podešavanje uplata kredita

Najlakše je da Troškovnik napravi raspored: popuni podatke o uplati kada [praviš kredit ili hipoteku](accounts.md#loan-and-mortgage-setup), ili koristi **Podesi ponavljajuće uplate** na postojećem. Raspored koji pravi deli svaku uplatu na prenos glavnice na račun kredita i liniju kamate knjiženu na kategoriju kamate kredita, izračunatu iz stanja i stope na snazi na svaki datum dospeća. Kalendar, vidžet Predstojeći računi i **Izmeni ponavljanje** prikazuju sopstvenu uplatu i podelu tog ponavljanja.

Da ga podesiš ručno, napravi raspored **Podela** sa svog bankovnog računa sa linijom **Prenos** na račun kredita za glavnicu i linijom **Kategorija** za kamatu.

> [!TIP]
> Ako uvoz iz tvoje banke donosi uplatu, uključi [uparivanje uplata](accounts.md#payment-matching) na kreditu umesto automatskog knjiženja: uvezeni red tada namiruje zakazanu uplatu umesto da bude zabeležen dvaput.

> [!NOTE]
> Pri uvozu iz programa Microsoft Money, kategorije uplata kredita se automatski otkrivaju i mapiraju na odgovarajuće račune kredita. Detalje vidi u [Uvoz iz programa Microsoft Money](importing-from-microsoft-money.md).

---

## Zakaži kao ponavljajuću

Možeš da napraviš zakazanu transakciju od bilo koje postojeće transakcije bez ponovnog unosa njenih podataka.

1. Na stranici [Transakcije](transactions.md) pronađi transakciju koju želiš da zakažeš
2. Klikni padajući meni **Kopiraj** na redu transakcije i izaberi **Zakaži kao ponavljajuću**
3. Obrazac zakazane transakcije otvara se unapred popunjen računom, primaocem, iznosom, kategorijom i oznakama transakcije
4. Podesi učestalost, sledeći datum dospeća i ostale opcije zakazivanja
5. Klikni **Napravi**

Originalna transakcija se ne menja -- pravi se nova zakazana transakcija na osnovu njenih podataka.

Stranica sa detaljima kreditne kartice takođe može da zakaže mesečnu uplatu sa **Izvrši uplatu**, a stranica sa detaljima bankovnog računa nudi **Napravi obavezu** za ponavljajuća zaduženja koja pronađe u tvojim transakcijama. Vidi [Stranice sa detaljima računa](accounts.md#account-detail-pages).

---

## Podsetnici e-poštom

Troškovnik te podseća na zakazane transakcije kako dospevaju, u zvonu za obaveštenja i, kada ih uključiš pod [Obaveštenja](settings-and-security.md#notifications), e-poštom ili push obaveštenjem. **Podseti dana ranije** na rasporedu određuje koliko ranije. E-poruke podsetnika su označene bojom da bi ti pomogle da na prvi pogled razlikuješ rashode i prihode.
