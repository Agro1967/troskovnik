# Uvoz iz programa Microsoft Money

Ovo je kompletan vodič za prelazak sa programa Microsoft Money na Troškovnik i prenos tvojih finansijskih podataka.

Postoje dva načina:

1. **Direktan uvoz `.mny` datoteke** -- Troškovnik sam čita datoteku programa Microsoft Money. Ovo je preporučeni način i treba da ga koristiš osim ako ti nešto to ne dozvoljava.
2. **Izvoz QIF datoteka iz programa Microsoft Money i njihov uvoz** -- stariji, ručni način. Koristi ga samo ako direktan uvoz odbije tvoju datoteku.

Za uvoz iz drugih izvora pomoću CSV ili OFX/QFX datoteka pogledaj [Uvoz transakcija](importing-transactions.md).

---

## Pregled

Troškovnik direktno čita Microsoft Money `.mny` datoteke -- ne QIF izvoz, već samu datoteku, sa netaknutim računima, transakcijama, prenosima, podelama, hartijama od vrednosti, istorijom cena, deviznim kursevima i zakazanim obavezama. Ne mora ništa da se instalira, program Microsoft Money ne mora da bude na računaru, a datoteka nikad ne napušta tvoj Troškovnik server.

Stariji put je da iz programa Microsoft Money izvezeš po jednu QIF datoteku za svaki račun i da ih uvezeš. Troškovnik ga i dalje u potpunosti podržava, ali traži znatno više od tebe i prenosi manje informacija.

### Koji metod da koristiš

| | Direktan uvoz `.mny` datoteke | QIF izvoz |
|---|---|---|
| **Trud** | Jedna datoteka, jedno otpremanje | Jedan izvoz po računu (dva po investicionom računu), pa mapiranje svake datoteke |
| **Prenosi** | Povezuju se prema evidenciji samog programa Money o tome koja su dva reda dve strane prenosa | Povezuju se po nazivu i iznosu; redosled uvoza je bitan |
| **Podele** | Uvoze se | Uvoze se (zahteva „Loose QIF“) |
| **Poreska podešavanja kategorije** | Uključi u poreske izveštaje, poreski obrazac, red i kopiju (SAD i Kanada) | Samo oznaka `T` i američki TXF poreski raspored (`R`); nepoznat broj postaje neutralan red |
| **Zatvoreni računi** | Uvoze se i ostaju zatvoreni | Moraju da se ponovo otvore u programu Money pre nego što mogu da se izvezu |
| **Istorija cena** | Uvozi se | Nije dostupna |
| **Devizni kursevi** | Uvoze se | Nisu u QIF-u -- prenosi između valuta moraju ručno da se isprave |
| **Zakazane obaveze** | Uvoze se (ti biraš koje) | Ne izvoze se -- moraju ručno da se ponovo naprave |
| **Otplate zajmova** | Glavnica je povezana sa računom zajma; račun za finansiranje, iznos rate i kategorija kamate popunjavaju se gde je nedvosmisleno | Prepoznaju se po nazivima kategorija, uz potvrdu |
| **Provera** | Stanje svakog računa usklađuje se sa stanjem izračunatim iz Money datoteke | Ručno poređenje sa programom Money |
| **Spajanje sa postojećim podacima** | Nije podržano u v1 -- uvezi u prazan profil. Ista datoteka se odbija drugi put | Moguće, ali duplikati su tvoj problem |

**Koristi direktan uvoz `.mny` datoteke.** Čita svaku verziju programa Money od Money 97 do Money Plus Sunset ([koje verzije su testirane](#tested-money-versions)). Na QIF pređi samo ako direktan uvoz ne može da pročita tvoju datoteku -- na primer oštećenu datoteku koju sam program Money ipak može da otvori i izveze.

---

## Deo 1: Direktan uvoz .mny datoteke (preporučeno)

### Testirane verzije programa Money

Za ove verzije programa Money uvezene su datoteke i provereno je poklapanje sa onim što pokazuje sam Money: stanje svakog računa, transakcije i zakazane obaveze.

| Verzija programa Money | Status | Testirano sa |
|---|---|---|
| Money 99 | Testirano | Probne datoteke napravljene od stvarnih podataka programa Money 99 (špansko izdanje): bankovni računi i računi kreditnih kartica, podele, prenosi, zajam sa svojim otplatama, zakazane obaveze i investicije, uključujući obveznicu, CD i podele akcija |
| Money 2000 | U toku | Probne datoteke iz nemačkog (austrijskog) izdanja: računi, transakcije, prenosi, zakazane obaveze i račun za praćenje uvoze se sa stanjima koja pokazuje sam Money, a datoteka sa po jednom od svake investicione aktivnosti programa Money uvozi se sa stanjima i pozicijama koje pokazuje sam Money. Podele se još proveravaju |
| Money 2001 | Testirano | Probne datoteke, uključujući jednu sa postavljenom lozinkom |
| Money 2002 | Testirano | Probna datoteka |
| Money Plus Sunset | Testirano | Probne datoteke, uključujući jednu zaštićenu lozinkom, i stvaran 30-godišnji profil sa 56 računa i oko 37.000 transakcija, sa hartijama od vrednosti i istorijom cena |

**Verzija koja nije u tabeli nije nepodržana.** Uvoz čita svaki format Money datoteke od Money 97 do Money Plus Sunset, ali verzija koju niko još nije testirao može da zahteva dodatni rad pre nego što se njene datoteke pravilno uvezu. Ako je tvoja jedna od njih, uvezi je u prazan profil, uporedi izveštaj o proveri sa stanjima računa u samom programu Money i prijavi sve što se razlikuje preko **Podešavanja > Pomoć i podrška > Otvori problem**.

### Pre nego što počneš

**Uvezi u prazan profil.** Verzija 1 ne spaja podatke. Pravi ono što datoteka opisuje, a ako račun istog naziva već postoji, dodaje mu transakcije umesto da utvrđuje koje već imaš. Na profilu koji već ima podatke dobićeš duplikate.

Ako si isprobavao Troškovnik i želiš da počneš iznova iz programa Money, korak pregleda nudi **Počni iznova**, koji pokreće istu operaciju Obriši moje podatke kao **Podešavanja > Opasna zona**, pre nego što uvoz počne. Traži da ukucaš reč za potvrdu i ponovo uneseš lozinku, i ne može da se poništi. Takođe poništava filtere i izbore koje je ovaj pregledač zapamtio za tvoje stranice, a podešavanja prikaza ostaju.

**Radi sa kopijom.** Troškovnik nikad ne piše u datoteku, ali rezervna kopija tri decenije finansija ne košta ništa.

**Datoteke programa Money 97, 98 i 99 uvoze se direktno**, bez koraka konverzije, uključujući ponavljajuće obaveze. Nekoliko stvari u njima ne može tačno da se prenese:

- Zakazano plaćanje koje je Money zabeležio bez računa sa kog se plaća (Money 99 može tako da ostavi zakazanu otplatu zajma) ne može da postane obaveza i navodi se kao preskočeno.
- CD, koji Money 99 kupuje po iznosu, stiže kao udeli vredni po 1.
- Money 99 čuva samo poslednji devizni kurs za svaku valutu, pa se trgovanje hartijom od vrednosti koja je kotirana u drugoj valuti, izvršeno pre datuma tog kursa, preračunava po tržišnom deviznom kursu za svoj datum, i navodi se da bi mogao da proveriš.

**Datoteke programa Money 2000 i 2001 takođe uvoze svoje ponavljajuće obaveze.** One čuvaju svaki raspored kao Money 99, sa sledećim ponavljanjem koje čeka pored tvojih transakcija; to ponavljanje postaje sledeći datum dospeća obaveze, a ne transakcija na računu.

**`.mbf` arhive rezervnih kopija nisu podržane.** Prvo vrati rezervnu kopiju u programu Money, pa uvezi dobijenu `.mny` datoteku.

**Ako sam hostuješ, proveri ograničenje veličine datoteke.** Podrazumevano ograničenje je 300 MB, a postavlja se promenljivom `MNY_IMPORT_LIMIT_MB`. Ako otpremanje velike datoteke ne uspe, pogledaj [Rešavanje problema pri uvozu .mny datoteke](#troubleshooting-the-mny-import).

**Pročitaj Money datoteku samo jednom.** Troškovnik odbija da uveze datoteku čije je tačne bajtove već uvezao u tvoj nalog, pa drugi klik ne može da udvostruči tvoje podatke. Da bi istu datoteku uvezao ponovo, koristi **Počni iznova**.

### Korak po korak

Idi na **Alati > Uvoz transakcija** da počneš.

**Korak 1: Otpremi datoteku**

Izaberi ili prevuci svoju `.mny` datoteku na oblast za otpremanje. Microsoft Money datoteke uvozi **jednu po jednu** -- `.mny` datoteka sadrži ceo profil, tako da nema šta da se bira grupno. Troškovnik čita datoteku na serveru i prikazuje pregled. Ništa još nije upisano.

![Čarobnjak za uvoz: otpremi svoje datoteke](images/import-upload-step.png)

Ako datoteka ne može da se otvori, razlog se prikazuje crvenom bojom na koraku otpremanja (pogledaj [Rešavanje problema pri uvozu .mny datoteke](#troubleshooting-the-mny-import)).

**Korak 2: Unesi lozinku, ako se traži**

Svaka Money datoteka je šifrovana, ali većina je šifrovana praznom lozinkom i otvara se bez pitanja. Upit -- *„Ova Money datoteka zahteva lozinku“* -- pojavljuje se samo kad je postavljena prava lozinka. Unesi je u polje **Lozinka Money datoteke** i klikni **Otvori datoteku**. Lozinka se koristi jednom za čitanje datoteke i nikad se ne čuva. Pogrešna lozinka to posebno kaže, pa možeš da razlikuješ „ovo zahteva lozinku“ od „ta lozinka nije tačna“. Money lozinke razlikuju velika i mala slova.

![Upit za lozinku Money datoteke](images/import-mny-password.png)

**Korak 3: Pregledaj šta će biti uvezeno**

Ovaj korak vredi minut koji traži.

![Pregled tvoje Microsoft Money datoteke: sažetak datoteke i brojevi](images/import-mny-review.png)

- Sažetak datoteke navodi prepoznati Money format (Money 97-99, Money 2000/2001, Money 2002 ili Money Plus / Sunset) i osnovnu valutu. Ako datoteci nedostaje tabela koju Troškovnik čita, napomena kaže šta se zbog toga preskače.
- **Brojevi** transakcija (sa brojem povezanih prenosa), primalaca, kategorija, oznaka iz klasifikacija, računa, hartija od vrednosti, investicionih transakcija (sa prenosima udela), istorije cena, deviznih kurseva i zakazanih obaveza prikazuju se naspram ukupnog broja u datoteci, pa se „40 od 500 primalaca“ vidi pre, a ne posle uvoza.
- **Svaki račun** je naveden sa vrstom, valutom, brojem transakcija, početnim stanjem i **završnim stanjem izračunatim iz same Money datoteke**. Uporedi nekoliko njih sa programom Money -- upravo taj broj je ono sa čim se izveštaj o proveri kasnije usklađuje. Money investicioni račun pojavljuje se kao svoje dve Troškovnik polovine, „ - Cash“ i „ - Brokerage“. Račun koji je Troškovnik morao da preimenuje (dva računa sa istim nazivom) prikazuje svoj naziv iz programa Money ispod, a zatvoreni, omiljeni i računi isključeni iz neto imovine su označeni.
- **Isključi svaki račun koji ne želiš**, ili koristi **Izaberi sve** / **Ne izaberi nijedan**. Zatvoreni računi su podrazumevano uključeni i ostaju zatvoreni; i dalje sadrže istoriju vrednu čuvanja. Ako račun koji isključiš plaćao trgovanja ili primao njihove prihode, taj novac umesto toga ide u gotovinu samog investicionog računa, pa će se njegovo stanje razlikovati od stanja u programu Money; napomene u izveštaju o proveri posle uvoza kažu koliko trgovanja to pogađa.
- **Zameni valutu računa** njegovim padajućim menijem ako je Money imao pogrešnu.

![Računi u Money datoteci, sa stanjem izračunatim iz nje](images/import-mny-accounts.png)

- **Zakazane obaveze** prikazuju se kao lista sa poljima za potvrdu, sa računom, učestalošću, sledećim datumom dospeća i iznosom svake obaveze, i oznakom da li je prenos ili investicija. Money čuva jedan red po ponavljanju, pa duga istorija sadrži hiljade redova za šaku stvarnih obaveza; Troškovnik otkriva aktivne serije i unapred ih označava. Neoznačena obaveza jednostavno se ne pravi. Učestalost koju Troškovnik ne može tačno da izrazi označena je kao najbliža, a serije obaveza kojima nedostaje šablon ili upotrebljiv datum prijavljuju se kao preskočene.

![Zakazane obaveze pronađene u Money datoteci](images/import-mny-bills.png)

- **Napomene o ovoj datoteci** prikupljaju sve što je dvosmisleno -- hartije od vrednosti sa istom oznakom, šifru radnje koju Money nije dokumentovao, interval ponavljanja bez tačnog ekvivalenta. Kad se napomena odnosi na određene transakcije, **Prikaži *n* transakcija** ih navodi sa datumom, računom, primaocem i iznosom, da bi mogao da ih pronađeš u programu Money. Vredi pročitati; ništa od toga ne zaustavlja uvoz.

![Napomene o ovoj datoteci](images/import-mny-notes.png)

**Korak 4: Počni uvoz**

Izaberi [opcije uvoza](#import-options) ispod računa, pa klikni **Počni uvoz**. Izvršava se na serveru, pa možeš da napustiš stranicu i vratiš se: u istoj kartici pregledača stranica za uvoz ponovo se otvara na uvozu koji je u toku, čak i posle ponovnog učitavanja. Velika datoteka traje nekoliko minuta. Lista napretka pokazuje koja faza se izvršava, sa brojačem redova: priprema; računi, kategorije i primaoci; transakcije; investicije; zakazane obaveze; cene i devizni kursevi; ponovno izračunavanje stanja; provera.

![Uvoz tvoje Money datoteke: napredak svake faze](images/import-mny-progress.png)

Za tvoj nalog može da se izvršava samo jedan uvoz istovremeno. Ako se server ponovo pokrene usred uvoza, ništa ne ostaje napola upisano: **Pokušaj ponovo** ga izvršava ponovo iz datoteke koju si već otpremio, a **Počni iznova** vraća na korak otpremanja. Uvoz koji nije uspeo i prikazuje se ponovo posle ponovnog učitavanja stranice nudi samo **Počni iznova**, jer su izbori koje si napravio na koraku pregleda otišli sa stranicom: otpremi datoteku ponovo.

**Korak 5: Proveri izveštaj o proveri**

Kad se uvoz završi, tabela **Provera stanja** navodi svaki račun sa stanjem izračunatim iz tvoje Money datoteke, stanjem koje je dobio u Troškovniku i razlikom. Vrednost iz datoteke je stanje sopstvenog registra računa u programu Money, sabrano odvojeno od redova koje je Troškovnik uvezao, pa se transakcija koju je uvoz propustio vidi kao razlika. Tamo gde uvezeni redovi daju zbir koji se razlikuje, red kaže šta je to. **Provera poseda** za svaki investicioni račun poredi udele koje Troškovnik sada drži sa sopstvenim otvorenim poreskim lotovima programa Money -- Money se sam usklađuje sa tim lotovima, pa je to broj kome treba verovati. Hartija od vrednosti za koju Money ne čuva lotove, kao što su CD ili fond tržišta novca, poredi se umesto toga sa trgovanjima u datoteci, a njen broj glasi **Nepoznato** ako Troškovnik nije mogao da pročita neko od njih. Brojevi iznad tabela kažu šta je napravljeno.

Zeleni rezultat znači da je svaki račun usklađen i da ništa iz datoteke nije izostavljeno. Sve što se ne usklađuje navedeno je sa razlikom da bi moglo direktno da se pogleda, a transakcije koje nisu mogle da se uvezu prebrojane su na vrhu i imenovane u napomenama. **Napomene o ovom uvozu** ponavljaju sve o čemu je uvoz morao da odluči. Izveštaj se preuzima kao JSON preko **Preuzmi izveštaj** ako želiš da ga sačuvaš; **Gotovo** vraća na korak otpremanja.

![Uvoz je završen: izveštaj o proveri stanja](images/import-mny-verification.png)

### Opcije uvoza

Postavljaju se na koraku pregleda, pre početka uvoza.

| Opcija | Podrazumevano | Šta radi |
|---|---|---|
| **Uvezi samo primaoce koji se koriste** | Uključeno | Money čuva primaoce dugo posle njihove poslednje transakcije. Ako ostane uključeno, neiskorišćeni se preskaču |
| **Uvezi samo kategorije koje se koriste** | Uključeno | Money pravi celo stablo kategorija bez obzira na to da li ga koristiš |
| **Uvezi zatvorene račune** | Uključeno | Zatvoreni računi zadržavaju svoju istoriju i prave se kao zatvoreni |
| **Uvezi istoriju cena** | Uključeno | Evidencija samog programa Money o tome koliko je svaka hartija od vrednosti vredela, dan po dan. Isključi je ako više voliš da počneš od aktuelnih kotacija |
| **Uvezi kurseve** | Uključeno | Istorijski kursevi između valuta u tvojoj datoteci, koriste se samo za datume za koje Troškovnik nema kurs. Već sačuvani kursevi se nikad ne zamenjuju |
| **Počni iznova: prvo ukloni moje postojeće Troškovnik podatke** | Isključeno | Uklanja tvoje postojeće Troškovnik podatke pre uvoza. Potrebni su ukucana potvrda i lozinka |

![Opcije uvoza](images/import-mny-options.png)

Kad je označeno **Počni iznova**, **Počni uvoz** prvo otvara **Uklanjanje postojećih podataka**. Tu je navedeno šta se uklanja -- svaka transakcija i podela; svaka zakazana transakcija; svaka hartija od vrednosti, cena, pozicija i investiciona transakcija; svaki račun, kategorija i primalac; svaki budžet, prilagođeni izveštaj, oznaka i mapiranje uvoza; evidencija obrisanih transakcija -- uz upozorenje da ovo ne može da se poništi, čak ni ako uvoz posle toga ne uspe. Ukucaj `DELETE` i svoju **Lozinku** (nalog koji se prijavljuje preko jedinstvene prijave potvrđuje se kod svog provajdera identiteta), pa klikni **Obriši moje podatke i uvezi**.

![Uklanjanje postojećih podataka: potvrda pre opcije Počni iznova](images/import-mny-start-fresh.png)

### Šta se uvozi

- **Računi** svih vrsta, sa početnim stanjima, valutama i oznakama zatvoren i omiljen. Money investicioni račun postaje Troškovnik povezani par gotovinskog i brokerskog računa, što odgovara načinu na koji ih Money sam čuva. Money računi za praćenje („Investments to Watch“, „Anlagefavoriten“ u nemačkoj Money 2000 datoteci) prave se isključeni iz neto imovine, jer prate kotacije, a ne novac koji držiš. Račun koji ne sadrži ništa, ni u jednoj polovini svog para, na koraku pregleda počinje neoznačen; označi ga ako ga ipak želiš. Dve polovine investicionog para označavaju se i poništavaju zajedno.
- **Transakcije**, uključujući podele, referentne brojeve, beleške i status usklađenosti svake. Poništene transakcije uvoze se kao poništene, a ne izostavljaju.
- **Prenosi**, na osnovu evidencije samog programa Money o tome koja su dva reda dve strane. Ništa se ne povezuje nagađanjem.
- **Otplate zajmova i hipoteka**, sa glavnicom povezanom sa računom zajma kao stavka podele tipa prenos. Gde otplate to čine nedvosmislenim, popunjavaju se i račun za finansiranje zajma, iznos rate i kategorija kamate. Money-jev **Pmt Num** stiže u kolonu referentnog broja registra zajma.
- **Hartije od vrednosti i investicione transakcije**: kupovine, prodaje, dividende, reinvestiranja, prenosi udela između računa i svaka druga investiciona aktivnost koju Money ima kao sopstvenu vrstu transakcije: kratke prodaje i kupovine radi pokrivanja (uključujući kratku poziciju prenetu između računa), srednjoročni kapitalni dobici, ostali prihodi i ostali rashodi, trgovane opcije i opcije za zaposlene (obe opisane ispod). Svako trgovanje stavlja tačno jedan red u jedan gotovinski registar, gde god ga je Money stavio: u gotovinsku stranu samog računa za trgovanje plaćeno iz njega, a u račun koji plaća za ono finansirano sa strane. Trgovanje koje Money nije povezao ni sa kakvom gotovinom ne pomera gotovinu ni u Troškovniku, tačno kao u programu Money, bez obzira na vrstu. Provizija postaje jedna stavka naknade, a kategorija koju Money daje dividendi ili drugoj raspodeli postaje Kategorija prihoda transakcije, a ne kategorija na njenom gotovinskom redu. Ostali rashod postaje jedna stavka naknade u celom iznosu, koja zadržava svoju kategoriju rashoda. Obveznica ili sertifikat o depozitu koji plaća obračunatu kamatu pri otkupu zadržava kategoriju kamate koju joj je Money dao, tako da se računa u tvojim izveštajima o kategorijama i budžetima. Money svaku prodaju, kratko pokrivanje i zatvaranje opcije sam stavlja pod Kapitalni dobici; Troškovnik umesto toga izračunava dobitak iz troška, pa uvozni rezime te redove broji u sopstvenom redu, bez ičega za ispravljanje. Svaka druga kategorija koja ne može da se zadrži (ona koju si izabrao za trgovanje ili kategorija rashoda na raspodeli) izostavlja se i prebrojava u uvoznom rezimeu; iznosi se uvoze nepromenjeni. Dividenda ili druga raspodela koju je Money zabeležio bez iznosa i provizija veća od svojih udela pomnoženih cenom položile bi manje od ništa, pa se preskaču i prebrojavaju u uvoznom rezimeu; ispravi ih u programu Money i uvezi ponovo.
- **Podele akcija**, kao [istorija podela](investments.md#split-history) na stranici svake hartije od vrednosti: datum i odnos. Brojevi udela u programu Money već uključuju njegove podele, pa uvoz zbog njih ne menja nijedan broj udela i ne dodaje transakciju. Datoteka koju si uvezao pre nego što je Troškovnik počeo da čuva istoriju podela nije ostavila nijednu: dodaj njene podele ručno na stranici hartije od vrednosti. Ponovni uvoz datoteke takođe bi popunio istoriju, ali to uradi samo uz označeno **Počni iznova**, koje prvo uklanja tvoje postojeće podatke; bez toga svaka transakcija stiže drugi put.
- **Trgovane opcije** (Money Plus): Buy to Open, Sell to Close, Sell to Open, Buy to Close i Expire, za držanu ili napisanu opciju, stižu kao iste [trgovine opcijama](investments.md#trading-options). Svaka opcija postaje hartija od vrednosti vrste Opcija sa svojom osnovnom akcijom, kupovnom ili prodajnom opcijom, izvršnom cenom, istekom i veličinom ugovora od 100. Opcija koju već imaš pod istom oznakom koristi se ponovo: ona bez vrste postaje Opcija i dobija samo uslove koje joj nedostaju, dok ona druge vrste zadržava svoju vrstu, a transakcije opcije se preskaču i navode u uvoznom rezimeu; akcija kupljena ili prodata pri izvršenju opcije zadržava se onako kako je Money zabeležio, a isto važi i za gotovinu koju je Money pomerio za preskočeno trgovanje, kao običnu uplatu ili isplatu (ili običan red podele koja ga je platila), pa se stanja računa i dalje poklapaju sa programom Money. Istek zatvara celu poziciju preostalu na tom računu, bez obzira na broj ugovora koji je Money upisao, i ne uzima proviziju: ona koju je Money sačuvao izostavlja se i navodi. Money nema vrstu transakcije za izvršenje opcije; pogledaj „Izvršenja opcija se ponovo grade“ u odeljku [Poznata ograničenja](#known-limitations).
- **Opcije za zaposlene**: svaka dodela postaje hartija od vrednosti vrste Opcija za zaposlene, sa akcijom svoje kompanije, datumom dodele, izvršnom cenom i istekom pročitanim iz tvoje datoteke, a njeni redovi dodele, sticanja prava i isteka hrane [panel Opcije zaposlenih](investments.md#employee-stock-options). Uvezena dodela označena je kao nekvalifikovana (NSO). Ako je tvoja podsticajna (ISO) dodela, promeni je na hartiji od vrednosti pre nego što zabeležiš bilo kakvo izvršenje iz panela; za uvezeni Exercise & Sell obriši to izvršenje, promeni poresku vrstu i ponovo zabeleži izvršenje iz panela Opcije zaposlenih. Dodela koju već imaš pod istom oznakom koristi se ponovo pod istim uslovima kao opcija: bez vrste ili Opcija, postaje Opcija za zaposlene; druge vrste, njeni redovi se preskaču i navode, zajedno sa kupovinom i prodajom uvezenog Exercise & Sell, čija gotovina koju je Money pomerio i dalje stiže kao jedna obična uplata ili isplata. Hartija od vrednosti koja takođe drži udele, ili koju je Money označio kao akciju ili fond, nikad se ne pretvara u opciju za zaposlene: njeni redovi opcija se preskaču i navode u uvoznom rezimeu. Money zaokružuje svako sticanje prava naniže, pa dodela od 50 može da stekne 48 u programu Money: preostala 2 ostaju nestečena do isteka, pa se tada vode kao istekla, kao i u programu Money. Money Plus-ov **Exercise & Sell** stiže kao [prodaja istog dana](investments.md#employee-stock-options): izvršenje, kupovina udela po izvršnoj ceni i njihova prodaja po ceni programa Money, čija gotovina zajedno iznosi tačno koliko je Money pomerio. Dodela čija izvršna cena ili akcija kompanije nedostaje u datoteci, ili čija je akcija u drugoj valuti, zadržava izvršenje kao zapis koji ne pomera ni udele ni gotovinu, kao i izvršenje iz programa Money 2000. Svaka gotovina koju je Money zabeležio za takvo izvršenje stiže kao obična uplata na račun na koji ju je Money stavio.
- **Istorija cena i devizni kursevi**, oba aditivno -- uvoz povrh cena koje je provajder kotacija već preuzeo konvergira umesto da se duplira. Devizni kursevi su zajednički za sve na tvom Troškovnik serveru, pa kurs iz tvoje datoteke samo popunjava datum za koji Troškovnik nema kurs; nikad ne zamenjuje već sačuvan.
- **Zakazane obaveze** koje si označio, prave se aktivne i podešene da se **ne** knjiže automatski, pa ništa ne dospeva na tvoje račune bez tebe.
- **Klasifikacije**, kao oznake. Dve Money klasifikacije sa korisničkim nazivom („Classification 1“ i „2“, koje si možda nazvao *Properties* ili *Projects*) postaju oznake sa nazivom `Classification:Item`, na primer `Properties:20 Spring Apartment`. Svaka transakcija, podela i zakazana obaveza koja je nosila stavku u programu Money nosi oznaku u Troškovniku. Prave se samo stavke koje transakcija zaista koristi.

### Šta se ne uvozi

| Vrsta podataka | Napomene |
|---|---|
| **Budžeti** | Money-jeve tabele budžeta nemaju čist ekvivalent u Troškovniku. Ponovo ih napravi pomoću [Budžeta](budgets.md) -- Troškovnik može automatski da generiše budžete iz tvoje uvezene istorije potrošnje |
| **Ciljevi štednje** | Nema ekvivalentnog entiteta |
| **Prilozi** | Datoteke ugrađene u Money datoteku |
| **Kategorije dublje od dva nivoa** | Spljoštene u nazive oblika `Parent:Child`; stablo kategorija u Troškovniku ima dubinu od dva nivoa |
| **Podešavanje računa sa odloženim porezom** | Money-jeva datoteka ima kolonu za to, ali nije potvrđeno iz stvarne datoteke koja je to, pa svaki račun stiže neoznačen. Uključi **Poreski povlašćeno** na svom RRSP, IRA ili sličnom računu posle uvoza, inače [Poreski rezime](reports.md#tax-summary) izostavlja uplate na njega |

### Poznata ograničenja

**Bez spajanja i bez uklanjanja duplikata.** Verzija 1 cilja svež profil. Troškovnik odbija da uveze datoteku čije je tačne bajtove već uvezao u tvoj nalog i imenuje raniji uvoz; da bi je uvezao ponovo, koristi **Počni iznova**. Drugo snimanje iste Money datoteke (čiji se bajtovi razlikuju) ne prepoznaje se kao ista datoteka, a njen uvoz drugi put pravi transakcije.

**Neuspeh posle čuvanja podataka to kaže.** Ako uvoz ne uspe pošto su njegovi zapisi upisani (na primer završna provera), čarobnjak ti kaže da su zapisi u tvom nalogu i ne nudi ponovni pokušaj: ponovni uvoz iste datoteke duplirao bi ih. Proveri svoje račune pre nego što uvezeš bilo šta drugo.

**Hartije od vrednosti kotirane u drugoj valuti od svog računa.** Money beleži trgovanje u valuti računa. Troškovnik čuva cenu i ukupan iznos trgovanja u sopstvenoj valuti hartije od vrednosti, a kretanje gotovine u valuti računa. Kad je hartija od vrednosti kotirana u osnovnoj valuti tvoje datoteke i Money je zabeležio devizni kurs na samom trgovanju, koristi se taj kurs, pa se cena, provizija i ukupan iznos poklapaju sa onim što prikazuje Money. U suprotnom se trgovanje preračunava deviznim kursom koji tvoja datoteka ima za taj datum, iz Money liste kurseva ili iz drugog trgovanja na istom računu. Ako tvoja datoteka nema kurs za taj par u 45 dana pre trgovanja, koristi se tržišni kurs za taj datum, a ako ga nema, trgovanje se uvozi nepreračunato; u oba slučaja izveštaj ga navodi, pa možeš da proveriš cenu.

**Osnovica troška u stranoj valuti.** Money čuva osnovicu troška strane pozicije preračunatu u tvoju osnovnu valutu po istorijskom kursu, a ne u sopstvenoj valuti hartije od vrednosti. Troškovnik uvozi ono što datoteka kaže, pa pozicija kupljena u valuti koja nije tvoja osnovna može da pokaže osnovicu troška koja se razlikuje od onoga što si platio u originalnoj valuti. Izveštaj o proveri ih označava, a sami brojevi udela nisu pogođeni.

**Neke Money šifre su i dalje nepotvrđene.** Money-jeve `act` 5 i 14 (varijanta reinvestiranja i korporativna radnja sa gotovinom) nikad se nisu pojavile ni u jednoj datoteci dostupnoj ovom projektu, a `act` 6, 7, 10, 24, 26 i 30 (Other Income, Other Expense, Reinvest Interest, raspodele kratkoročnih i dugoročnih kapitalnih dobitaka isplaćene u gotovini i Redeem CD/Bond) poznate su samo po imenu, pa se njihovo rukovanje zaključuje. `act` 12, Money-jevo Add Shares, uvozi se kao Dodavanje udela sa vrednošću koju si uneo kao osnovicom troška, i ne beleži ni prihod ni gotovinu; nulta vrednost uvozi se sa nepoznatim troškom. Datoteke uvezene pre ove izmene zadržavaju reinvestiranje koje su dobile. Svaka transakcija mapirana preko jedne od ovih šifara nosi napomenu u izveštaju umesto da bude tiho prihvaćena. Money Plus-ov `act` 40, šifra opcije između trgovanja i isteka, nikad se nije pojavio u datoteci, pa se red koji je nosi preskače i imenuje u izveštaju.

**Izvršenja opcija se ponovo grade.** Money beleži izvršenje ili dodelu trgovane opcije kao dva obična reda istog dana na istom računu: zatvaranje opcije i kupovinu ili prodaju istog broja udela njene akcije po izvršnoj ceni plus ili minus cena opcije, od kojih nijedan nije povezan sa gotovinom. Troškovnik prepoznaje svaki takav par po tim brojevima (ne po njegovoj belešci, koja zavisi od jezika programa Money) i uvozi ga kao jedan unos [Izvršeno ili Dodeljeno](investments.md#expiry-exercise-and-assignment), sa trgovanjem akcijom po izvršnoj ceni i premijom opcije prenetom u osnovicu troška ili prihode od akcije. Kao ni redovi koje je napisao Money, par ne pomera gotovinu. Uvozni rezime navodi svaki ponovo izgrađen par, a svaki red prikazuje prvo Money-jevu vrednost, pa Troškovnikovu, jer se mogu razlikovati: Money dodaje premiju primljenu za napisanu prodajnu opciju trošku akcije, dok je Troškovnik oduzima. Par čije se vrednosti ne poklapaju do Money-jevog zaokruživanja zadržava se kao dva reda koja je napisao Money.

**Hartije od vrednosti sa istom oznakom.** Money dozvoljava dva fonda sa istom oznakom. Troškovnik oznake su jedinstvene po korisniku, pa druga dobija sufiks (`VOO-2`) i napomenu u izveštaju -- nikad se ne spaja sa prvom. Hartija od vrednosti bez oznake dobija generisanu zamensku oznaku i isključena je iz automatskog ažuriranja cena.

### Posle uvoza

Izveštaj o proveri obavlja većinu provere umesto tebe, pa je posao posle uvoza kratak:

1. **Pročitaj izveštaj.** Svaki račun ili pozicija koja se ne usklađuje imenovana je sa razlikom.
2. **Pregledaj automatski napravljene hartije od vrednosti** u **Alati > Hartije od vrednosti**. Hartija od vrednosti koja nije imala oznaku u programu Money dobija generisanu zamensku oznaku i isključena je iz ažuriranja cena dok joj ne daš pravu oznaku i berzu.
3. **Ponovo napravi budžete i ciljeve štednje** -- pogledaj [Budžeti](budgets.md).
4. **Proveri svoje zakazane obaveze** u [Obaveze i uplate](bills-and-deposits.md). Uvezene obaveze su aktivne, ali podešene da se ne knjiže automatski; uključi automatsko knjiženje za one za koje ga želiš.
5. **Proveri neto imovinu** na početnoj tabli u odnosu na Money izveštaj o neto imovini.

Ako rezultat nije ono što si želeo, pogledaj [Počinjanje iznova](#part-8-starting-over) -- ili jednostavno ponovo pokreni uvoz sa označenim **Počni iznova**.

### Rešavanje problema pri uvozu .mny datoteke

Ništa se ne upisuje osim ako ceo uvoz ne uspe, pa neuspeh ostavlja tvoje podatke kakvi su bili, a otpremljena datoteka se čuva za još jedan pokušaj.

| Šta vidiš | Šta to znači |
|---|---|
| „Ta datoteka je napisana verzijom programa Microsoft Money koju Troškovnik ne može da pročita“ | Otvori je jednom u besplatnom izdanju Money Plus Sunset, sačuvaj je i uvezi rezultat |
| „Ta datoteka nije Microsoft Money (.mny) datoteka“ | Pogrešna datoteka ili je otpremanje oštećeno |
| „Ta Money datoteka izgleda nepotpuno“ | Otpremanje je prekinuto -- pokušaj ponovo |
| „Ta Money datoteka je dešifrovana, ali njen sadržaj nije mogao da se pročita“ | Datoteka je dešifrovana, ali je njena unutrašnjost oštećena. Otvori je u programu Money i sačuvaj svežu kopiju |
| „Ta Money datoteka je zaštićena lozinkom“ | Unesi lozinku datoteke kad se zatraži |
| „Ova datoteka je već uvezena u tvoj nalog“ | Ponovni uvoz bi duplirao njene zapise. Da ih zameniš, počni iznova sa označenim **Počni iznova** |
| „Uvoz je sačuvao tvoje podatke, ali korak posle toga nije uspeo“ ili „...je prestao da odgovara pošto je već sačuvao tvoje podatke“ | Zapisi su u tvom nalogu. Proveri svoje račune pre nego što uvezeš bilo šta drugo; ponovni uvoz iste datoteke duplirao bi ih |
| „Ta lozinka ne otvara Money datoteku“ | Money lozinke razlikuju velika i mala slova -- proveri i pokušaj ponovo |
| „Uvoz je prestao da odgovara“ | Server se ponovo pokrenuo usred uvoza. Tvoja datoteka je i dalje tu: pritisni **Pokušaj ponovo**. Posle ponovnog učitavanja stranice pritisni **Počni iznova** i ponovo otpremi datoteku |
| „Otpremljena Money datoteka više nije dostupna“ | Otpremljene datoteke se čuvaju 24 sata. Otpremi je ponovo |
| „Uvoz je već u toku“ | Sačekaj da se završi -- možda u drugoj kartici |


<a id="self-hosting-failures"></a>

#### Problemi pri samostalnom hostovanju

Dva neuspeha izgledaju kao da je aplikacija pokvarena, a zapravo su konfiguracija:

- **Otpremanje se odbija kao preveliko.** Frontend prosleđuje Money datoteku backend-u preko sopstvene rute za otpremanje, koja odbija sve preko `MNY_IMPORT_LIMIT_MB` (podrazumevano 300). Promenljiva mora da bude postavljena i na **frontend-u** i na backend-u.
- **Server se gasi usred svakog pokušaja.** Ponestaje mu memorije. Money datoteka se drži u memoriji dok se čita, pa backend treba da ima na raspolaganju otprilike dvostruku veličinu datoteke. Pravila za dimenzionisanje pogledaj u `helm/README.md`.

---

## Deo 2: QIF metod (alternativa)

Sve od ovde pa nadalje opisuje stariji QIF put: izvoz jedne datoteke po računu iz programa Microsoft Money i njihov uvoz. I dalje je u potpunosti podržan, a QIF čarobnjak za uvoz obrađuje:

- Redovne bankarske transakcije (tekući računi, štednja, kreditne kartice)
- Investicione transakcije (kupovina, prodaja, dividende, podele, reinvestiranja)
- Transakcije sa podelom (više kategorija u jednoj transakciji)
- Prenose između računa
- Pravljenje i mapiranje kategorija
- Pravljenje i mapiranje hartija od vrednosti
- Račune u više valuta

Proces je osmišljen za grupne operacije -- možeš da uvezeš više QIF datoteka odjednom, a sistem koordiniše između datoteka da poveže prenose, ponovo koristi kategorije i obradi unakrsne reference.

> **Radije koristi direktan uvoz `.mny` datoteke.** QIF ne nosi istoriju cena, devizne kurseve ni zakazane obaveze, ne može da izveze zatvorene račune bez njihovog prethodnog ponovnog otvaranja i povezuje prenose zaključivanjem, a ne iz evidencije samog programa Money. Koristi QIF samo kad direktan uvoz ne može da pročita tvoju datoteku.

---

## Deo 3: Priprema programa Microsoft Money za izvoz

Pre izvoza preduzmi ove pripremne korake u programu Microsoft Money da bi prelazak bio čist.

### 3.1 Zabeleži podatke o računima

Napravi tabelu ili listu sa sledećim podacima za svaki račun:

| Podatak | Primer |
|--------|---------|
| Naziv računa | „Glavni tekući račun“ |
| Vrsta računa | Tekući, štednja, kreditna kartica, investicioni itd. |
| Valuta | USD, CAD, GBP itd. |
| Početno stanje | $1,234.56 |
| Datum početnog stanja | 1. januar 2005. |

> **Zašto je ovo važno:** Početno stanje i datum su ključni. Da bi uvezeni računi pokazivali tačno trenutno stanje, početno stanje mora da bude postavljeno na stanje na dan prve transakcije u QIF datoteci. Microsoft Money često uključuje transakciju „Opening Balance“ u QIF izvoz, koju Troškovnik automatski prepoznaje. Ipak, ako imaš ove podatke zapisane, imaš rezervu ako se automatsko prepoznavanje ne poklopi.

### 3.2 Otvori zatvorene račune (ako je potrebno)

Ako u programu Microsoft Money imaš zatvorene račune koje želiš da uvezeš, možda ćeš morati privremeno da ih ponovo otvoriš -- Microsoft Money ne dozvoljava izvoz zatvorenih računa. Najlakše je da odeš na **Tools - Settings - Account settings (global) - Close or Reopen Accounts**

> Direktan uvoz `.mny` datoteke nema to ograničenje: zatvoreni računi stižu sa svojom istorijom i ostaju zatvoreni.

### 3.3 Napravi spisak svih računa

Microsoft Money izvozi jedan po jedan račun, pa napravi kontrolnu listu:

```
[ ] Main Chequing (Regular)
[ ] Savings (Regular)
[ ] Visa Credit Card (Regular)
[ ] Emergency Fund (Regular)
[ ] RRSP Brokerage (Investment)
[ ] RRSP Brokerage (Regular - for cash transactions)
[ ] TFSA Brokerage (Investment)
[ ] TFSA Brokerage (Regular - for cash transactions)
[ ] Home (Asset)
```

> **Važno za investicione račune:** Svaki investicioni račun zahteva DVA izvoza -- jedan kao vrsta „Investment“ (za transakcije sa hartijama od vrednosti) i jedan kao vrsta „Regular“ (za gotovinske transakcije). Označi oba na kontrolnoj listi.

### 3.4 Napravi fascikle za izvoz

Troškovnik podržava grupno otpremanje .QIF datoteka. Predlažemo da napraviš sledeće fascikle za čuvanje izvezenih QIF datoteka:
- 1-Assets
- 2-NativeAccounts
- 3-ForeignAccounts
- 4-Investments-Cash
- 5-Investments-Brokerage

Tako je lako izabrati sve datoteke određene vrste za grupni uvoz.

---

## Deo 4: Izvoz iz programa Microsoft Money

### Izvoz redovnih računa

Prati ove korake za svaki tekući račun, štednju, kreditnu karticu, gotovinu, kreditnu liniju i račun imovine:

**Korak 1:** Otvori Microsoft Money i učitaj svoju `.mny` datoteku

**Korak 2:** Idi na **File > Export**

![Microsoft Money: File > Export](images/ms-money-file-export.png)

**Korak 3:** U dijalogu za izvoz izaberi format **Loose QIF**

![Microsoft Money: izaberi Loose QIF](images/ms-money-export-format.png)

> **Uvek izaberi „Loose QIF“** -- nosi više informacija od „Strict QIF“, uključujući detalje podeljenih transakcija i reference prenosa.

**Korak 4:** Izaberi mesto za čuvanje (radna površina je najlakša) i nazovi datoteku po računu

**Korak 5:** Izaberi **Regular** kao vrstu računa

![Microsoft Money: izvoz kao redovan račun](images/ms-money-account-type-regular.png)

**Korak 6:** Izaberi konkretan račun za izvoz sa liste računa

**Korak 7:** Klikni **Continue** da izvezeš

**Korak 8:** Označi račun na svom spisku i ponovi za sledeći račun

### Izvoz investicionih računa

Investicioni računi u programu Microsoft Money sadrže dve vrste podataka:
- **Investicione transakcije** (kupovina, prodaja, dividenda itd.)
- **Gotovinske transakcije** (uplate, isplate, naknade)

Svaki investicioni račun moraš da izvezeš **dvaput**.


<a id="export-1-investment-transactions"></a>

#### Izvoz 1: Investicione transakcije

1. Idi na **File > Export**
2. Izaberi **Loose QIF**
3. Nazovi datoteku nazivom računa i sufiksom „-Investment“ (npr. `RRSP-Investment.qif`)
4. Izaberi **Investment** kao vrstu računa
5. Izaberi konkretan investicioni račun
6. Klikni **Continue**

![Microsoft Money: izvoz kao investicioni račun](images/ms-money-export-investment.png)


<a id="export-2-cash-transactions"></a>

#### Izvoz 2: Gotovinske transakcije

1. Ponovo idi na **File > Export**
2. Izaberi **Loose QIF**
3. Nazovi datoteku nazivom računa i sufiksom „-Regular“ (npr. `RRSP-Regular.qif`)
4. Izaberi **Regular** kao vrstu računa
5. Izaberi isti investicioni račun
6. Klikni **Continue**

### Konvencija imenovanja datoteka

Preporučujemo da datotekama daš isti naziv kao izvornom računu. Troškovnik pokušava da automatski upari QIF datoteke sa računima po nazivu datoteke, pa bliži nazivi znače manje ručnog mapiranja tokom uvoza.

---

## Deo 5: Preporučeni redosled uvoza

Redosled kojim uvoziš QIF datoteke je bitan. Troškovnik obrađuje prenose između računa uparivanjem transakcija na čekanju iz ranije uvezenih datoteka. Uvoz pravim redosledom obezbeđuje da se prenosi pravilno povežu i smanjuje ručno čišćenje.

> Ovaj redosled važi samo za QIF metod. Direktan uvoz `.mny` datoteke prenosi svaki račun u jednom prolazu i povezuje prenose iz evidencije samog programa Money, pa nema redosleda koji treba pogoditi.

### Preporučeni redosled

Uvezi svoje račune ovim redosledom:

```
1. Asset Accounts
      |
2. Bank, Credit Card and Line of Credit Accounts (Home Currency)
      |
3. Bank, Credit Card and Line of Credit Accounts (Foreign Currency)
      |
4. Investment Cash Accounts (-Regular exports)
      |
5. Investment Brokerage Accounts (-Investment exports)
```

Računi zajmova ne mogu da se izvezu iz programa Microsoft Money, ali će se transakcije napraviti iz uplata izvršenih sa izvornih računa. Proces uvoza će to prepoznati i zatražiti potvrdu.

### Zašto ovaj redosled?

| Redosled | Vrsta računa | Razlog |
|-------|-------------|--------|
| **1** | **Računi imovine** | Imovina retko ima prenose na druge račune. Uvezi ih prvo da bi se uspostavile sve kategorije vezane za imovinu. |
| **2** | **Bankovni računi (matična valuta)** | Ovo su tvoji primarni računi i obično izvor ili odredište većine prenosa. Njihov raniji uvoz znači da naredni uvozi mogu da povežu prenose sa ovim računima. |
| **3** | **Bankovni računi (strana valuta)** | Računi u stranoj valuti mogu imati prenose na račune u matičnoj valuti ili sa njih. Uvoz posle računa u matičnoj valuti obezbeđuje da druga strana prenosa između valuta već postoji. |
| **4** | **Investicioni gotovinski računi** | Zatim uvezi „-Regular“ (gotovinske) QIF datoteke za investicione račune. One sadrže uplate i isplate na gotovinsko stanje investicionog računa, često prenete sa bankovnih računa (već uvezenih). |
| **5** | **Investicioni brokerski računi** | „-Investment“ QIF datoteke uvezi poslednje od investicionog para. One sadrže transakcije kupovine, prodaje i dividendi. Troškovnik automatski pravi odgovarajuće transakcije na gotovinskoj strani u povezanom gotovinskom računu. |

### Grupni uvoz

Troškovnik podržava uvoz više QIF datoteka u jednoj grupnoj operaciji. Kad izabereš više datoteka:

1. Datoteke se obrađuju redom kojim su navedene
2. Kategorije, primaoci i računi napravljeni u datoteci 1 dostupni su datoteci 2, i tako dalje
3. Uparivanje prenosa odvija se preko svih datoteka u grupi

**Najbolji pristup je da izabereš SVE svoje QIF datoteke odjednom** i pustiš Troškovnik da ih obradi redom.

---

## Deo 6: Uvoz QIF datoteka u Troškovnik korak po korak

Idi na **Alati > Uvoz transakcija** da počneš proces uvoza.

### Korak 1: Otpremi QIF datoteke

Korak otpremanja prikazuje oblast za prevlačenje gde možeš da izabereš svoje QIF datoteke.

![Čarobnjak za uvoz: otpremi svoje datoteke](images/import-upload-step.png)

1. Klikni oblast za otpremanje ili prevuci QIF datoteke na nju
2. Možeš da izabereš **više datoteka** odjednom za grupni uvoz
3. Troškovnik obrađuje svaku datoteku i izdvaja metapodatke:
   - Vrstu računa prepoznatu iz QIF zaglavlja
   - Broj transakcija
   - Period transakcija
   - Pronađene kategorije
   - Navedene račune za prenos
   - Pronađene hartije od vrednosti (za investicione datoteke)

Posle obrade prelaziš na izbor računa.

> **Unapred izabran račun:** Ako uvoz pokreneš sa određenog računa (**Računi**, izmeni račun, **Uvoz**), taj račun je unapred izabran. Plavi baner prikazuje „Uvoz na račun: [Naziv računa]“, a za jednu datoteku korak izbora računa se preskače.

### Korak 2: Izaberi odredišni račun

Za svaku QIF datoteku moraš da odrediš u koji Troškovnik račun treba uvesti transakcije.

![Izaberi odredišni račun](images/import-select-account.png)


<a id="file-information"></a>

#### Informacije o datoteci

Siva informaciona kutija prikazuje:
- **Datoteka:** Naziv datoteke koja se uvozi
- **Transakcije:** Broj pronađenih transakcija
- **Period:** Datumi najranije do najkasnije transakcije
- **Prepoznat tip:** Vrsta računa prepoznata iz QIF zaglavlja (npr. tekući, investicioni, kreditna kartica)


<a id="selecting-an-account"></a>

#### Biranje računa

Izaberi iz padajućeg menija **„Uvezi na račun“**. Meni prikazuje sve kompatibilne račune:
- Za **investicione QIF datoteke** (prepoznat tip: Investment) prikazuju se samo brokerski računi
- Za **redovne QIF datoteke** prikazuju se svi računi koji nisu brokerski

> **Automatsko uparivanje:** Troškovnik pokušava da automatski upari nazive QIF datoteka sa nazivima računa. Ako se pronađe poklapanje, ono je unapred izabrano u padajućem meniju. Kad odjednom otpremiš više datoteka, svaka datoteka dobija sopstveni padajući meni; datoteke uparene po nazivu prikazuju se zeleno, a datoteke za koje je Troškovnik mogao samo da pogađa (po vrsti računa) žuto.

![Izaberi odredišne račune za grupni uvoz](images/import-select-account-bulk.png)


<a id="creating-a-new-account"></a>

#### Pravljenje novog računa

Ako odredišni račun još ne postoji:

1. Klikni **+ Napravi novi račun** (**+ Napravi novi** ispod datoteke u grupnom uvozu)
2. Popuni:
   - **Naziv računa** (npr. „Moj tekući račun“)
   - **Vrsta računa** (tekući, štednja, kreditna kartica itd.)
   - **Valuta** (USD, CAD itd.)
3. Klikni **Napravi**

![Pravljenje računa tokom uvoza](images/import-create-account.png)

Novi račun se pravi odmah i automatski se bira kao odredište.

> **Investicioni računi:** Kad tokom uvoza napraviš račun vrste Investicioni, automatski se prave i brokerski i povezani gotovinski račun.


<a id="date-format"></a>

#### Format datuma

Troškovnik prepoznaje format datuma (MM/DD/YYYY, DD/MM/YYYY, YYYY-MM-DD ili YYYY-DD-MM) iz datuma u svakoj datoteci; period u informacionoj kutiji pokazuje kako su pročitani. Na ovom koraku nema ručnog podešavanja, pa ako datumi izgledaju zamenjeni, proveri regionalno podešavanje datuma u sistemu Windows i ponovo izvezi.

### Korak 3: Mapiraj kategorije

Ako QIF datoteka sadrži reference na kategorije, moraš da ih mapiraš na Troškovnik kategorije.

> **Investicione aktivnosti plaćene preko drugog računa:** Money izvozi dividendu, isplatu kamate, prodaju ili drugu investicionu aktivnost čija je gotovina otišla na drugi račun kao `Investment Income:Dividends|[ICICI Bank]`: kategorija aktivnosti, pa račun. Troškovnik ovde navodi tu kategoriju samo za dividendu, kamatu, kapitalni dobitak ili drugu raspodelu, gde kategorija prihoda na koju je mapiraš postaje Kategorija prihoda transakcije (mapiraj je na postojeću kategoriju prihoda: ona koju uvoz napravi je kategorija rashoda osim ako joj nadređena nije kategorija prihoda, a tada se izostavlja i prebrojava u uvoznom rezimeu), i za aktivnost „Other income“ ili „Other expenses“: ona koja imenuje hartiju od vrednosti je transakcija Other Income ili Other Expense te hartije, koja je preuzima kao svoju Kategoriju prihoda ili na svoju stavku naknade, a ona koja ne imenuje nijednu je običan gotovinski red, koji je preuzima; kategorija prodaje ili prenosa se ne navodi. Troškovnik knjiži gotovinu aktivnosti na sopstveni gotovinski račun investicionog računa, a ne na ICICI Bank. Uvezi i QIF datoteku računa ICICI Bank: njen odgovarajući red prenosa pomera novac iz gotovine investicionog računa na ICICI Bank. Bez toga gotovinsko stanje investicije zadržava prihode, a ICICI Bank ih nikad ne prima. Samo aktivnost prenosa (Transfer In, Transfer Out) pomera novac direktno na navedeni račun.

![Mapiraj kategorije](images/import-map-categories.png)


<a id="understanding-the-display"></a>

#### Razumevanje prikaza

Kategorije se prikazuju u tri grupe:

1. **Zahteva pažnju** (žuti okvir) -- Kategorije koje nisu mogle automatski da se upare. One zahtevaju tvoj unos.
2. **Automatski upareno sa kreditnim računima** (prikazano prošireno) -- Kategorije koje se poklapaju sa nazivima računa kredita ili hipoteka, što ukazuje na otplate kredita.
3. **Automatski upareno sa kategorijama** (podrazumevano skupljeno) -- Kategorije koje je Troškovnik uparo sa postojećim kategorijama. Klikni **Prikaži automatski upareno sa kategorijama: *n*** da proširiš i proveriš.


<a id="summary-line"></a>

#### Linija sa rezimeom

Na vrhu liste linija sažima stanje mapiranja:
- **„Zahteva pažnju: [X]“** (žuto) -- kategorije koje zahtevaju ručno mapiranje
- **„Upareno sa kategorijama: [X]“** (zeleno) -- uspešno automatski upareno
- **„Upareno sa kreditima: [X]“** (plavo) -- upareno sa računima kredita


<a id="mapping-a-category"></a>

#### Mapiranje kategorije

Za svaku neuparenu kategoriju možeš da:

**Opcija A: Mapiraš na postojeću kategoriju**
- Izaberi iz padajućeg menija postojećih Troškovnik kategorija

**Opcija B: Napraviš novu kategoriju**
- Unesi naziv nove kategorije pod **Ili napravi novo**
- Izaberi **Nadređena kategorija**, ili **+ Napravi novu nadređenu...** da nazoveš novu
- Kategorija se pravi tokom uvoza

**Opcija C: Preskočiš kategoriju**
- Ostavi padajući meni na **Preskoči (bez kategorije)** da uvezeš transakcije bez kategorije
- Kasnije možeš da ih kategorizuješ na stranici Transakcije


<a id="loan-category-detection"></a>

#### Prepoznavanje kategorije kredita

Ako se naziv QIF kategorije poklapa sa nazivom postojećeg računa kredita ili hipoteke, Troškovnik je prepoznaje kao otplatu kredita. Te transakcije se uvoze kao prenosi na račun kredita, a ne kao obične kategorizovane transakcije.

Možeš i sam da označiš **Ovo je otplata kredita** na bilo kojoj kategoriji. Zatim izaberi kredit pod **Izaberi postojeći kredit**, ili ga napravi pod **Ili napravi novi kredit**: njegov naziv, **Vrsta kredita** (Kredit ili Hipoteka), **Ustanova** i **Početni iznos kredita** (prvobitna glavnica).

### Korak 4: Mapiraj hartije od vrednosti

Ovaj korak se pojavljuje samo pri uvozu investicionih QIF datoteka koje sadrže reference na hartije od vrednosti.

![Mapiraj hartije od vrednosti](images/import-map-securities.png)


<a id="security-lookup"></a>

#### Pretraga hartija od vrednosti

Troškovnik može automatski da pretražuje hartije od vrednosti:
- Pretraga se automatski izvršava za svaku neuparenu hartiju od vrednosti kad prvi put stigneš na ovaj korak („Pretraga hartija od vrednosti...“)
- Klikni **Pretraži** pored bilo koje hartije od vrednosti da ponovo tražiš po onome što je u njenom polju za simbol ili naziv; kad više hartija odgovara, biraš jednu sa liste
- Rezultati pretrage popunjavaju naziv hartije od vrednosti, simbol, vrstu, berzu i valutu, pri čemu se prvo probaju tvoje omiljene berze (**Podešavanja > Podešavanja**)


<a id="mapping-a-security"></a>

#### Mapiranje hartije od vrednosti

Za svaku hartiju od vrednosti možeš da:

**Opcija A: Mapiraš na postojeću hartiju od vrednosti**
- Izaberi iz padajućeg menija „Mapiraj na postojeće“

**Opcija B: Napraviš novu hartiju od vrednosti**
- Unesi simbol pod **Ili napravi novu (simbol)** (npr. „AAPL“)
- Unesi **Naziv hartije od vrednosti** (npr. „Apple Inc.“)
- Izaberi **Vrsta hartije od vrednosti** (akcija, ETF, uzajamni fond, obveznica, opcija, GIC, kriptovaluta, gotovina/tržište novca, ostalo)
- Izaberi **Berza** (npr. „NYSE“, „TSX“) i **Valuta**; izbor berze postavlja valutu u kojoj se trguje


<a id="row-status-indicators"></a>

#### Pokazatelji statusa reda

Svaki red hartije od vrednosti obojen je prema statusu:
- **Zeleni okvir** -- Spremno za uvoz (mapirano na postojeću ili popunjeni podaci nove hartije od vrednosti)
- **Žuti okvir** -- Zahteva pažnju (nije izabrano mapiranje)

### Korak 5: Mapiraj račune za prenos

Ovaj korak se pojavljuje kad QIF datoteka upućuje na prenose na druge račune (npr. oznaka `[Savings Account]` u QIF-u).

> **Napomena:** Ovaj korak se preskače za investicione QIF datoteke. Investicioni prenosi obrađuju se automatski preko povezanog gotovinskog računa.

![Mapiraj račune za prenos](images/import-map-accounts.png)


<a id="mapping-a-transfer-account"></a>

#### Mapiranje računa za prenos

Za svaki navedeni račun za prenos:

**Opcija A: Mapiraj na postojeći račun**
- Izaberi iz padajućeg menija „Mapiraj na postojeće“

**Opcija B: Napravi novi račun**
- Unesi naziv računa pod **Ili napravi novi**
- Izaberi **Vrsta računa**
- Izaberi **Valuta**

> **Savet:** Ako uvoziš sve datoteke grupno, prenosi između uvezenih računa povezuju se automatski. Treba da mapiraš samo račune koji nisu deo trenutne grupe za uvoz.

### Korak 6: Pregledaj i uvezi

Korak pregleda prikazuje rezime svega što će se desiti tokom uvoza.

![Pregled uvoza](images/import-review-step.png)


<a id="single-file-import-summary"></a>

#### Rezime uvoza jedne datoteke

- **Datoteka:** filename.qif
- **Transakcije za uvoz:** [broj]
- **Odredišni račun:** [naziv računa]


<a id="bulk-import-summary"></a>

#### Rezime grupnog uvoza

- **Datoteke za uvoz:** Lista svake datoteke sa brojem transakcija i odredišnim računom
- **Ukupno:** [X] datoteka, [Y] transakcija


<a id="entity-creation-summary"></a>

#### Rezime pravljenja entiteta

- **Kategorije:** Ukupno, mapirano, nove za pravljenje, mapirano na kredite, novi krediti za pravljenje
- **Računi za prenos:** Ukupno, mapirano, novo za pravljenje
- **Hartije od vrednosti:** Ukupno, mapirano, novo za pravljenje


<a id="executing-the-import"></a>

#### Izvršavanje uvoza

Klikni **Uvezi transakcije** da počneš. Dugme prikazuje indikator učitavanja dok se obrađuje.

Kod grupnog uvoza datoteke se obrađuju redom. Entiteti napravljeni u ranijim datotekama (kategorije, računi, primaoci, hartije od vrednosti) dostupni su narednim datotekama.

> **Važno:** Svaka datoteka se uvozi unutar transakcije baze podataka. Ako uvoz neke datoteke ne uspe, nijedna njena izmena se ne zadržava. Jedna transakcija koja ne može da se uveze broji se kao greška, a ostatak datoteke se i dalje uvozi.

### Korak 7: Uvoz je završen

Posle uspešnog uvoza korak završetka prikazuje detaljne rezultate.

![Uvoz je završen](images/import-complete-step.png)


<a id="results-displayed"></a>

#### Prikazani rezultati

| Metrika | Opis |
|--------|-------------|
| **Uvezeno** | Broj uspešno uvezenih transakcija |
| **Preskočeno** | Broj prenosa preskočenih zato što ih je uvoz drugog računa već zabeležio; preskočeni redovi su navedeni |
| **Greške** | Broj transakcija čiji uvoz nije uspeo |
| **Napravljene kategorije** | Dodate nove kategorije |
| **Napravljeni računi** | Dodati novi računi |
| **Napravljeni primaoci** | Dodati novi primaoci |
| **Napravljene hartije od vrednosti** | Dodate nove hartije od vrednosti |


<a id="per-file-results-bulk-import"></a>

#### Rezultati po datoteci (grupni uvoz)

Kod grupnog uvoza svaka datoteka prikazuje sopstvene rezultate sa pokazateljima uspeha/greške:
- Zelena pozadina za datoteke bez grešaka
- Crvena pozadina za datoteke sa greškama, uključujući prve 3 poruke o grešci

Ako je uvoz napravio račun kredita ili hipoteke bez zakazanih plaćanja, okvir **Podesi periodična plaćanja** nudi **Podesi plaćanja** za njega.


<a id="next-steps"></a>

#### Sledeći koraci

Posle uvoza imaš dve opcije:
- **„Prikaži investicije“** / **„Prikaži transakcije“** -- Idi direktno da vidiš uvezene podatke. One te vode na račun(e) koje si *upravo uvezao* -- jedan, grupno ili QIF sa više računa -- a ne na račun koji si poslednji slučajno pogledao; uvozi na zatvorene račune takođe ostaju vidljivi.
- **„Uvezi još datoteka“** -- Vrati se na korak otpremanja za dodatne uvoze

---

## Deo 7: Koraci posle uvoza

Ovi koraci važe za QIF metod. Posle direktnog uvoza `.mny` datoteke umesto toga pogledaj [Posle uvoza](#after-the-import) -- izveštaj o proveri pokriva većinu ovoga umesto tebe.

### 7.1 Proveri stanja računa

Uporedi trenutno stanje svakog računa u Troškovniku sa svojom evidencijom iz programa Microsoft Money. Ako se stanja ne poklapaju:

1. Proveri početno stanje -- treba da odgovara stanju na dan prve transakcije
2. Potraži transakcije koje nedostaju ili su duplirane
3. Proveri da li su prenosi između računa pravilno upareni (da nisu udvostručeni)

### 7.2 Pregledaj prenose između valuta

Prenosi između valuta iz programa Microsoft Money mogu da zahtevaju ručno podešavanje jer QIF format ne sadrži informacije o deviznom kursu. Troškovnik procenjuje stranu primaoca po istorijskom deviznom kursu i označava je značkom **Procenjeni iznos**. Pretraži transakcije za `is:provisional` da navedeš te redove. Uvoz datoteke računa primaoca zamenjuje procenu njegovim sopstvenim iznosom; u suprotnom izmeni iznos na onaj koji je zaista stigao, ili izaberi **Potvrdi iznos** na redu čija je procena tačna.

### 7.3 Proveri investicione pozicije

1. Idi na **Investicije**
2. Proveri da svaka pozicija prikazuje tačnu količinu i osnovicu troška
3. Uporedi sa rezimeom portfolija iz programa Microsoft Money
4. Proveri da hartije od vrednosti napravljene tokom uvoza imaju prave simbole i nazive

### 7.4 Proveri ažuriranje cena hartija od vrednosti

Hartije od vrednosti napravljene tokom uvoza koriste simbol, berzu i vrstu uneti na koraku Mapiraj hartije od vrednosti i dobijaju ažuriranja cena kao i svaka druga. Ako je neka napravljena sa pogođenim simbolom:

1. Idi na **Alati > Hartije od vrednosti**
2. Izmeni hartiju od vrednosti da ispraviš njen simbol, berzu i vrstu
3. Cene se od tada preuzimaju za ispravljeni simbol

### 7.5 Pregledaj kategorije

Idi na **Alati > Kategorije** i pregledaj hijerarhiju kategorija. Kategorije uvezene iz programa Microsoft Money koriste QIF konvenciju imenovanja (sa `/` koja razdvaja nadređenu i podređenu). Možda ćeš želeti da ih reorganizuješ ili preimenuješ.

### 7.6 Podesi zakazane transakcije

QIF izvoz iz programa Microsoft Money **ne** uključuje zakazane/ponavljajuće transakcije. Moraš ih ručno ponovo napraviti:

1. Idi na **Obaveze i uplate**
2. Napravi svaku ponavljajuću obavezu i uplatu
3. Detalje pogledaj u [Obaveze i uplate](bills-and-deposits.md)

> Direktan uvoz `.mny` datoteke prenosi zakazane obaveze, pa tamo ovaj korak nije potreban.

### 7.7 Proveri transakcije bez kategorije

Pokreni izveštaj **Transakcije bez kategorije** (**Izveštaji > Transakcije bez kategorije**) da pronađeš transakcije uvezene bez kategorije. Dodeli kategorije prema potrebi.

### 7.8 Proveri neto imovinu

Idi na početnu tablu i proveri grafikon neto vrednosti. Troškovnik posle uvoza automatski izračunava mesečne snimke neto imovine. Uporedi trend sa Money izveštajem o neto imovini.

---

## Deo 8: Počinjanje iznova

Ako uvoz nije prošao kako si očekivao i želiš da počneš iznova, možeš da obrišeš sve svoje finansijske podatke bez gubitka korisničkog naloga ili podešavanja.

1. Idi na **Podešavanja**
2. Pomeri se do odeljka **Opasna zona**
3. Klikni **„Obriši podatke...“**
4. Označi sva četiri opciona polja (računi, kategorije, primaoci, podešavanja valuta) za potpuno čist početak
5. Unesi lozinku radi potvrde

Ovo uklanja sve transakcije, račune, kategorije, hartije od vrednosti, budžete i druge finansijske podatke. Tvoj korisnički nalog, podešavanja i bezbednosna podešavanja (2FA, pouzdani uređaji) ostaju sačuvani. Zatim možeš ponovo da uvezeš svoje datoteke.

> Ako ponovo pokrećeš direktan uvoz `.mny` datoteke, ne moraš prvo ovo da radiš -- označi **Počni iznova** na koraku pregleda i ista operacija se izvršava kao deo uvoza.

Više detalja pogledaj u [Podešavanja i bezbednost > Opasna zona](settings-and-security.md#danger-zone).

---

## Deo 9: Rešavanje problema pri QIF uvozu

Za probleme sa uvozom `.mny` datoteke pogledaj [Rešavanje problema pri uvozu .mny datoteke](#troubleshooting-the-mny-import).

### Uobičajeni problemi


<a id="account-type-mismatch-error"></a>

#### Greška „Account type mismatch“ (neusklađena vrsta računa)

**Uzrok:** Pokušaj uvoza investicione QIF datoteke na račun koji nije brokerski, ili redovne QIF datoteke na brokerski račun.

**Rešenje:** Obavezno izaberi ispravnu vrstu računa:
- Investicione QIF datoteke (-Investment) idu na brokerske račune
- Redovne QIF datoteke (-Regular ili standardne bankarske) idu na račune koji nisu brokerski


<a id="dates-appear-wrong"></a>

#### Datumi izgledaju pogrešno

**Uzrok:** Format datuma je pogrešno prepoznat (npr. MM/DD je protumačen kao DD/MM).

**Rešenje:** Format datuma QIF datoteke prepoznaje se iz njenih datuma, a u čarobnjaku nema ručnog podešavanja. Proveri format kratkog datuma u regionalnim podešavanjima sistema Windows, ponovo izvezi datoteku iz programa Microsoft Money i uvezi novu datoteku. Ili koristi direktan uvoz `.mny` datoteke, koji uopšte ne zavisi od formata datuma.


<a id="duplicate-transactions-after-import"></a>

#### Duplirane transakcije posle uvoza

**Uzrok:** Dvaput uvezena ista datoteka, ili transakcije prenosa koje se pojavljuju na oba računa.

**Rešenje:**
- Troškovnik preskače drugu stranu prenosa koji je već zabeležen pri uvozu drugog računa
- Ako se duplikati i dalje pojavljuju, koristi izveštaj **Pronalazač duplih transakcija** da ih identifikuješ i ukloniš
- Za buduće uvoze uvek uvezi sve povezane datoteke u jednoj grupnoj operaciji


<a id="transfer-not-linked-between-accounts"></a>

#### Prenos nije povezan između računa

**Uzrok:** Računi za prenos nisu pravilno mapirani, ili su datoteke uvezene u odvojenim sesijama.

**Rešenje:**
- Kad je moguće, uvezi sve datoteke odjednom pomoću grupnog uvoza
- Proveri da se nazivi računa u QIF-u poklapaju sa nazivima Troškovnik računa
- Ručno poveži nepovezane prenose izmenom transakcija


<a id="investment-securities-not-found"></a>

#### Investicione hartije od vrednosti nisu pronađene

**Uzrok:** Microsoft Money ne uključuje glavnu listu hartija od vrednosti u QIF izvoze.

**Rešenje:**
1. Tokom koraka Mapiraj hartije od vrednosti koristi dugme **Pretraži** da potražiš svaku hartiju od vrednosti
2. Ako pretraga ne uspe, ručno unesi simbol, naziv, vrstu, berzu i valutu
3. Posle uvoza proveri hartije od vrednosti napravljene u **Alati > Hartije od vrednosti**


<a id="opening-balance-incorrect"></a>

#### Netačno početno stanje

**Uzrok:** Transakcija početnog stanja iz programa Microsoft Money možda se ne poklapa sa očekivanom početnom tačkom.

**Rešenje:**
1. Idi na **Računi**
2. Izmeni račun
3. Podesi početno stanje i datum početka da odgovaraju tvojoj evidenciji
4. Trenutno stanje će se ponovo izračunati


<a id="cross-currency-transfer-amounts-wrong"></a>

#### Pogrešni iznosi prenosa između valuta

**Uzrok:** QIF datoteke ne sadrže informacije o deviznom kursu.

**Rešenje:**
1. Pretraži transakcije za `is:provisional`
2. Izmeni svaku označenu transakciju
3. Podesi iznos na odredišnom računu da odgovara stvarnom iznosu prenosa, čime se on i potvrđuje i uklanja značku (ili izaberi **Potvrdi iznos** ako je procena tačna)
4. Time se ispravno postavlja efektivni devizni kurs


<a id="import-times-out"></a>

#### Istek vremena pri uvozu

**Uzrok:** Veoma velike QIF datoteke (blizu ograničenja od 10 MB ili datoteke sa hiljadama transakcija).

**Rešenje:**
- Uvoz ima ograničenje vremena od 5 minuta
- Ako je jedna datoteka prevelika, pokušaj da je podeliš na manje vremenske periode u programu Microsoft Money

---

## Deo 10: Šta ne može da se uveze preko QIF-a

QIF format i izvoz iz programa Microsoft Money imaju ograničenja. Sledeći podaci moraju ručno da se ponovo naprave u Troškovniku. Nekoliko ovih ograničenja ne važi za direktan uvoz `.mny` datoteke -- desna kolona kaže koja.

| Vrsta podataka | Status (QIF) | Napomene |
|-----------|--------|-------|
| **Stanja računa** | Automatski prepoznato | Izdvaja se iz QIF zapisa „Opening Balance“. Uvoz `.mny` datoteke izračunava i proverava svako stanje iz datoteke |
| **Transakcije** | Uvozi se | Sve redovne i investicione transakcije |
| **Poništene transakcije** | Uvozi se (kao poništene) | Money ih izvozi kao redove od $0.00 sa prefiksom `VOID ` kod primaoca i izostavljenim iznosom. Troškovnik uklanja prefiks (pa se ne prave posebni primaoci „VOID ...“), označava transakciju kao **poništenu** i dodaje belešku da je prvobitni iznos izgubljen u izvozu. Uvoz `.mny` datoteke zadržava prvobitni iznos |
| **Kategorije** | Uvozi se | Prave se tokom mapiranja pri uvozu |
| **Primaoci** | Uvozi se | Prave se automatski iz QIF podataka |
| **Hartije od vrednosti** | Uvozi se | Prave se tokom mapiranja pri uvozu |
| **Istorija cena** | Ne izvozi se | Uvozi je uvoz `.mny` datoteke |
| **Devizni kursevi** | Ne izvoze se | Uvozi ih uvoz `.mny` datoteke |
| **Zakazane transakcije** | Ne izvoze se | Moraju ponovo da se naprave u Obaveze i uplate. Uvozi ih uvoz `.mny` datoteke |
| **Budžeti** | Ne izvoze se | Moraju ponovo da se naprave pomoću [Budžeta](budgets.md) -- Troškovnik može automatski da generiše budžete iz tvoje uvezene istorije potrošnje. Ni uvoz `.mny` datoteke ih ne uvozi |
| **Ciljevi štednje** | Ne izvoze se | Nema ekvivalentnog entiteta u Troškovniku. Ni uvoz `.mny` datoteke ih ne uvozi |
| **Izveštaji** | Nije primenjivo | Troškovnik ima sopstveni sistem izveštavanja |
| **Amortizacija kredita** | Ne izvozi se | Transakcije otplate kredita se uvoze, ali planovi otplate moraju ručno da se podese |
| **Brojevi računa** | Nisu u QIF-u | QIF format ne uključuje brojeve računa |
| **Slike čekova** | Nisu u QIF-u | Fizičke slike čekova ne mogu da se izvezu. Prilozi se ne uvoze ni iz `.mny` datoteke |
| **Veze sa onlajn bankarstvom** | Nije primenjivo | Troškovnik ne koristi veze sa onlajn bankarstvom |
| **Podaci planera/prognoze** | Ne izvoze se | Finansijski planovi moraju ponovo da se naprave |
| **Fakture/kupci** | Ne izvoze se | Poslovni podaci nisu podržani |

---

## Kratka referentna kartica

### Preporučeno: direktan uvoz .mny datoteke

1. Radi sa kopijom `.mny` datoteke, u prazan Troškovnik profil
2. **Alati > Uvoz transakcija**, izaberi `.mny` datoteku (jednu po jednu)
3. Unesi lozinku datoteke ako se traži
4. Pregledaj račune, stanja, opcije i zakazane obaveze -- poništi izbor onoga što ne želiš
5. **Počni uvoz**, pa pročitaj izveštaj o proveri

### Alternativa: izvoz iz programa Microsoft Money kao QIF

1. **File > Export > Loose QIF**
2. Jedna datoteka po računu
3. Investicioni računi zahtevaju dva izvoza (Investment + Regular)
4. Nazovi svaku datoteku po njenom računu

### Uvoz QIF-a u Troškovnik

1. **Alati > Uvoz transakcija**
2. Izaberi sve datoteke odjednom za grupni uvoz
3. Mapiraj račune, kategorije, hartije od vrednosti i račune za prenos
4. Pregledaj i klikni „Uvezi transakcije“

### Preporučeni redosled QIF uvoza

```
1. Asset accounts
2. Home currency bank accounts
3. Foreign currency bank accounts
4. Credit card accounts
5. Investment cash accounts (-Regular files)
6. Investment brokerage accounts (-Investment files)
7. Line of credit / loan accounts
```

### Kontrolna lista posle uvoza .mny datoteke

```
[ ] Read the verification report -- every account should reconcile
[ ] Give auto-created securities a real symbol and exchange
[ ] Recreate budgets and savings goals
[ ] Check imported scheduled bills in Bills & Deposits
[ ] Check net worth trend on Dashboard
```

### Kontrolna lista posle QIF uvoza

```
[ ] Verify all account balances match Microsoft Money
[ ] Fix cross-currency transfer amounts (search is:provisional)
[ ] Verify investment holdings and cost basis
[ ] Update auto-created securities with correct symbols
[ ] Recreate scheduled transactions (bills and deposits)
[ ] Run "Uncategorized Transactions" report and fix gaps
[ ] Review category hierarchy and reorganize if needed
[ ] Check net worth trend on Dashboard
```
