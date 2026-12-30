# Podešavanja i bezbednost

Troškovnik nudi sveobuhvatne bezbednosne funkcije i podešavanja koja možeš da prilagodiš.

---

## Korisnička podešavanja

Klikni na **Podešavanja** (ikona zupčanika sa tvojim imenom, u gornjem desnom uglu) da bi podesio svoje postavke. Stranica Podešavanja koristi bočnu navigaciju na računaru (ili birač odeljaka na mobilnom uređaju) za organizovanje odeljaka, pa lako možeš da pređeš direktno na deo koji ti treba. Neke stavke u bočnoj traci otvaraju sopstvenu stranicu, a ostale se pomeraju do svog odeljka.

![Stranica Podešavanja sa bočnom trakom odeljaka na levoj strani](images/settings-overview.png)

### Odeljci podešavanja

| Odeljak | Šta obuhvata |
|---------|----------------|
| **Profil** | Tvoje ime i adresa e-pošte (pogledaj [Profil](#profile)) |
| **Podešavanja** | Jezik, izgled, datumi i brojevi, investicije, transakcije, podrazumevani prikazi, ponašanje aplikacije (pogledaj [Podešavanja](#preferences)) |
| **Obaveštenja** | E-pošta, push obaveštenja u pregledaču, isporuka i pauza po vrsti obaveštenja (pogledaj [Obaveštenja](#notifications)) |
| **Bezbednost** | Lozinka, dvofaktorska autentifikacija, rezervni kodovi, pouzdani uređaji |
| **Povezane aplikacije** | Aplikacije koje si dozvolio na OAuth ekranu za saglasnost, svaka sa dugmetom **Opozovi** (pogledaj [Povezane aplikacije](#connected-apps)) |
| **Zajednički pristup** | Delegirani korisnici (pogledaj [Zajednički pristup](shared-access.md)) |
| **Hitni pristup** | Prekidač mrtvog čoveka za pouzdane kontakte (pogledaj [Hitni pristup](emergency-access.md)) |
| **API pristup** | Lični pristupni tokeni i URL MCP servera (pogledaj [Lični pristupni tokeni](#personal-access-tokens-pats)) |
| **AI podešavanja** | AI provajderi, plutajući čet balončić, AI zanimljivosti i potrošnja (pogledaj [AI](ai.md)) |
| **Sinhronizacija banke** | Uvoz knjiženih transakcija direktno iz tvoje banke (pogledaj [Sinhronizacija banke](#bank-sync)) |
| **Računi iz e-pošte** | Poštansko sanduče za potvrde porudžbina i profili koji ih čitaju (pogledaj [Računi iz e-pošte](email-receipts.md)) |
| **Pretraga primalaca** | Odakle potiču kontakt podaci primaoca (pogledaj [Pretraga primalaca](#payee-lookup)) |
| **Dokumenti** | Svaka datoteka koju si otpremio, sa podatkom gde je sačuvana i za šta je priložena (pogledaj [Dokumenti](#documents)) |
| **Rezervna kopija i vraćanje** | Tvoj sopstveni ručni izvoz i vraćanje (pogledaj [Rezervna kopija i vraćanje](backup-and-restore.md)). Zakazane rezervne kopije podešava administrator na stranici [Admin > Rezervne kopije](#automatic-backups-admin) |
| **Pomoć i podrška** | Veze ka dokumentaciji i rezervna kopija za podršku (pogledaj [Pomoć i podrška](#help-and-support)) |
| **Vođene ture** | Svaki vodič koji Troškovnik nudi (pogledaj [Vođene ture](#guided-tours)) |
| **O aplikaciji** | Verzija, stanje ažuriranja, beleške o izdanju, licenca (pogledaj [O aplikaciji](#about)) |
| **Opasna zona** | Brisanje podataka ili brisanje naloga (pogledaj [Opasna zona](#danger-zone)) |

> **Delegati:** Dok postupaš kao delegat za nekog drugog, stranica Podešavanja prikazuje samo odeljak **Bezbednost**, koji upravlja *tvojom* lozinkom i dvofaktorskom autentifikacijom. Svaki drugi odeljak bi odražavao ili menjao podešavanja vlasnika naloga, pa je skriven. Pogledaj [Zajednički pristup](shared-access.md).

> **Demo režim:** Na demo instanci su izmena profila, promena lozinke, dvofaktorska autentifikacija i brisanje naloga onemogućeni, a odeljci za njih su skriveni. Jezik, tema, stil interfejsa i tema boja koje izabereš važe samo u tvom pregledaču; ostale promene dele svi koji koriste demo do njegovog dnevnog resetovanja.

### Profil

Odeljak **Profil** sadrži tvoje **Ime**, **Prezime** i **E-pošta**. Klikni na **Sačuvaj profil** da bi sačuvao izmenu.

![Odeljak Profil](images/settings-profile.png)

Za promenu adrese e-pošte traži se i tvoja **Trenutna lozinka**. Kada server može da šalje e-poštu, promena ne stupa na snagu odmah: Troškovnik šalje vezu za potvrdu na novu adresu (i obaveštenje na staru), a odeljak prikazuje *"Veza za potvrdu poslata je na ... Adresa e-pošte se menja kada je otvoriš."* Otvori vezu, pa se ponovo prijavi sa novom adresom. Noviji zahtev zamenjuje onaj na čekanju, pa radi samo poslednja veza. Na serveru bez e-pošte promena se primenjuje čim je sačuvaš.

### Podešavanja

Podešavanja su podeljena u sedam blokova. **Čuvaju se čim ih promeniš** -- nema dugmeta Sačuvaj; svaka promena se odmah upisuje i potvrđuje porukom na ekranu.

![Odeljak Podešavanja](images/settings-preferences.png)


<a id="language--region"></a>

#### Jezik i region

| Podešavanje | Opis |
|---------|-------------|
| **Jezik** | Jezik prikaza Troškovnik interfejsa (pogledaj [Jezik](#language)) |
| **Podrazumevana valuta** | Primarna valuta za izveštavanje i zbirove na kontrolnoj tabli |


<a id="appearance"></a>

#### Izgled

| Podešavanje | Opis |
|---------|-------------|
| **Tema** | Sistemska (prati podešavanje uređaja), Svetla ili Tamna |
| **Stil interfejsa** | Oblik interfejsa: Standardni, Folio, Pebble ili MS Money (pogledaj [Tema i tema boja](#theme-and-colour-theme)) |
| **Tema boja** | Paleta koja se koristi unutar tvog svetlog/tamnog režima (pogledaj [Tema i tema boja](#theme-and-colour-theme)) |


<a id="dates--numbers"></a>

#### Datumi i brojevi

| Podešavanje | Opis |
|---------|-------------|
| **Format datuma** | Kako se datumi prikazuju u celoj aplikaciji |
| **Format brojeva** | Decimalni i separatori hiljada: engleski (SAD), engleski (UK), nemački, francuski, ili **Koristi jezik pregledača** da bi pratio pregledač |
| **Vremenska zona** | Željena vremenska zona, koristi se za rezervne kopije i za datiranje preuzetih datoteka. **Koristi vremensku zonu pregledača** prati uređaj. |
| **Nedelja počinje danom** | Prvi dan u nedelji za kalendare i nedeljne prikaze |
| **Poreska godina počinje** | Mesec i dan kada počinje tvoja poreska godina, koristi ga izveštaj [Poreski rezime](reports.md#tax-summary). Zadrži 1. januar za kalendarsku poresku godinu; poreska godina u Velikoj Britaniji počinje 6. aprila. Lista dana nudi samo dane koje izabrani mesec ima; 29. februar se u godini bez njega računa kao 28. februar |
| **Prikaži datum kreiranja u formama transakcija** | Prikazuje datum i vreme kada je transakcija prvobitno kreirana. Ovo je odvojeno od datuma transakcije i pomaže ti da vidiš kada je unos zaista dodat u Troškovnik. |
| **Format vremena** | 24-časovni (14:30) ili 12-časovni (2:30 PM) |


<a id="investments"></a>

#### Investicije

| Podešavanje | Opis |
|---------|-------------|
| **Podrazumevani provajder kotacija akcija** | Yahoo Finance ili MSN Money, koristi se kada hartija od vrednosti nema sopstveno podešavanje provajdera. Ako izabrani provajder zakaže, Troškovnik automatski pokušava sa drugim. MSN ne pruža podatke unutar dana, pa su rasponi 1D / 1W / 1M na grafikonu Vrednost portfolija tokom vremena nedostupni za pozicije koje prati MSN, a MSN zahteva da `MSN_API_KEY` bude podešen na serveru (podešavanje te upozorava kada nedostaje). |
| **Preferirane berze** | Do 3 berze po redosledu prioriteta za pretragu hartija od vrednosti (pogledaj [ispod](#preferred-exchanges)) |


<a id="transactions"></a>

#### Transakcije

| Podešavanje | Opis |
|---------|-------------|
| **Nedavne transakcije u brzom popunjavanju** | Broj unosa prikazanih u iskačućem prozoru dugmeta istorije pored polja Primalac u formama transakcija (3, 5, 10, 15 ili 20; podrazumevano 5). Pogledaj [Brzo popunjavanje iz nedavnih transakcija](transactions.md#quick-fill-from-recent-transactions). |
| **Zaključaj usaglašene transakcije** | Dok je isključeno, Troškovnik te upozorava pre izmene koja bi promenila datum ili iznos usaglašene transakcije, a zatim je propušta. Dok je uključeno, usaglašene transakcije uopšte ne mogu da se menjaju, brišu niti da im se poništi usaglašavanje -- isključi ga ponovo da bi izvršio ispravku. |


<a id="default-views"></a>

#### Podrazumevani prikazi

Kako tabele i stranice izgledaju na početku u pregledaču koji nema sopstvena podešavanja prikaza -- novi uređaj ili privatni prozor. Promena koju napraviš na samoj stranici (recimo, gustina registra) pamti se u tom pregledaču i ima prednost nad ovim podrazumevanim vrednostima.

| Podešavanje | Opis |
|---------|-------------|
| **Gustina redova** | Normalna, Zbijena ili Gusta gustina redova u registrima |
| **Sakrij godinu u datumima registra** | Prikazuje datume bez godine u registru transakcija |
| **Počni sa skupljenim grafikonom na stranici Transakcije** | Otvara stranicu Transakcije sa presavijenim grafikonom |
| **Počni sa skupljenim informacijama o računu, primaocu i kategoriji** | Otvara filtrirani registar sa presavijenim panelom računa, primaoca ili kategorije |
| **Podrazumevani prikaz računa** | Šta se otvara klikom na račun na stranici Računi ili u omiljenim računima na kontrolnoj tabli: **Prikaži njegove transakcije** (registar) ili **Prikaži njegovu kontrolnu tablu** |
| **Prikazane kolone** | Jedno polje za potvrdu po opcionoj koloni tabela **Transakcije**, **Investicione pozicije** i **Investicione transakcije**. Isprazni polje da bi ta kolona podrazumevano bila skrivena; meni **Kolone** same tabele menja to samo u tom pregledaču. |

**Koristi ova podrazumevana podešavanja u ovom pregledaču** briše podešavanja prikaza koja je trenutni pregledač sačuvao, pa se gore navedene podrazumevane vrednosti primenjuju i tamo.


<a id="mobile-navigation"></a>

#### Mobilna navigacija

Kartice na traci pri dnu telefona ili tableta. Izaberi do tri (**Kartica 1** do **Kartica 3**, podrazumevano Početna, Transakcije i Računi); postavi jednu na **Nijedna** da bi je uklonio, a kartice posle nje se pomeraju da popune prazninu. Dugme **+** i **Više** uvek su na traci, a sve što izostaviš sa nje ostaje pod **Više**. Izbor ide uz tvoj nalog na svaki uređaj.

**Dugme + otvara** bira šta dugme **+** radi tamo gde započinje novu transakciju: **Brzi unos** (podrazumevano) ili **Formu nove transakcije**. Primenjuje se na stranici Transakcije i na svakoj stranici čije **+** nema sopstvenu radnju, gde te vodi na stranicu Transakcije i otvara tvoj izbor. Stranica na kojoj **+** radi nešto drugo, na primer dodavanje obaveze, ostaje nepromenjena. Brzi unos ima dugme **Pun obrazac** za unose koje ne može da sačuva. Pogledaj [Brzi unos](transactions.md#quick-add).


<a id="application"></a>

#### Aplikacija

| Podešavanje | Opis |
|---------|-------------|
| **Provajder mapa za adrese** | Koji se mapski servis otvara kada klikneš na adresu u pregledaču na računaru: Automatski (OpenStreetMap), Apple Maps, Bing Maps, Google Maps, OpenStreetMap ili Waze. Telefoni i tableti uvek otvaraju sopstvenu aplikaciju za mape, bez obzira na ovaj izbor. |
| **Prikaži šta je novo nakon nadogradnje** | Prikazuje rezime beleški o izdanju prvi put kada se prijaviš nakon što se Troškovnik ažurira na novu verziju. Uvek ga možeš ponovo otvoriti sa broja verzije u odeljku [O aplikaciji](#about) ili na ekranu za prijavu. |

> **E-poruke obaveštenja su premeštene.** Prekidač za uključivanje/isključivanje e-pošte, nedeljni pregled budžeta i matrica isporuke po vrsti obaveštenja sada su u sopstvenom odeljku [Obaveštenja](#notifications), a ne pod Podešavanja.

### Jezik

Troškovnik je napravljen za više jezika. Izaberi željeni jezik prikaza iz birača **Jezik** pod **Jezik i region**, i interfejs -- meniji, oznake, dugmad, poruke i obaveštenja e-poštom -- prikazuje se na tom jeziku.


<a id="how-it-works"></a>

#### Kako to radi

- **Izaberi jednom, važi svuda** -- Tvoj jezik se čuva u podešavanjima naloga, pa te prati na svim uređajima i u svim sesijama pregledača kada se prijaviš.
- **Automatsko prepoznavanje** -- Pre nego što postaviš izbor, Troškovnik prepoznaje odgovarajući jezik iz podešavanja tvog pregledača. Ako jezik tvog pregledača nije dostupan, koristi se podrazumevani jezik.
- **Formatiranje prema lokalitetu** -- Tvoj jezik određuje kako se datumi, brojevi, iznosi valuta i procenti formatiraju u celoj aplikaciji, pa se prirodno čitaju za tvoj region. (Format datuma i brojeva takođe može nezavisno da se zameni -- pogledaj **Format datuma** i **Format brojeva** iznad.)
- **Podrška za pismo sa desna na levo** -- Raspored se automatski prilagođava jezicima koji se pišu sa desna na levo.
- **Obaveštenja e-poštom** -- Sve transakcione poruke -- resetovanje lozinke, potvrda e-pošte, pozivi za delegiranje, administratorska obaveštenja i podsetnici za obaveze -- šalju se na sačuvanom jeziku primaoca.


<a id="notes"></a>

#### Napomene

- Odgovori AI asistenta, uvidi i prognoze pišu se na izabranom jeziku; vrednosti podataka (nazivi računa/kategorija/primalaca, valute, brojevi) ostaju kakve jesu.
- Skup dostupnih jezika vremenom raste. Svi instalirani jezici pojavljuju se u biraču **Jezik**; ako određeni jezik još nije naveden, interfejs se vraća na podrazumevani jezik.

### Tema i tema boja

Izgled čine tri nezavisna podešavanja.

**Tema** određuje svetlo ili tamno: **Sistemska** prati podešavanje tvog uređaja i menja se zajedno sa njim, ili možeš da zakačiš **Svetla** ili **Tamna**.

**Stil interfejsa** određuje oblik interfejsa: njegova pisma, način na koji su raspoređeni kontrolna tabla, registar transakcija i forme za unos, kao i navigaciju. Radi i u svetlom i u tamnom režimu.

| Stil | |
|-------|---|
| **Standardni** | Poznati Troškovnik izgled |
| **Folio** | Knjigovodstvena knjiga: naslovi i brojke sa serifima, kontrolna tabla postavljena kao izvod pod linijskim naslovima, registar sa kolonama Uplata i Depozit grupisan po danima i sa naizmenično šrafiranim redovima, a forma transakcije nacrtana kao linijski listić |
| **Pebble** | Obojeni blokovi: podebljani naslovi, tamni blok neto vrednosti pored kartice "sledeće na redu" za predstojeću obavezu, zaobljeni paneli i dugmad u obliku pilule, i registar koji prikazuje izabranu transakciju u bočnom panelu |
| **MS Money** | Po uzoru na Microsoft Money: Tahoma pismo, nebesko plavo zaglavlje sa dugmadima Nazad i Napred i karticama, traka ispod kartica koja navodi stranice Alata kada si na nekoj od njih, okno **Uobičajeni zadaci** sa leve strane (sopstvene "nove" radnje stranice, Evidentiraj ili plati račune na Transakcijama, Pronađi bilo šta, Usaglasi račun, Uvezi izvod, zatim **Povezani izveštaji**, ugrađeni izveštaji koji čitaju ono što stranica prikazuje, **Povezana podešavanja**, stranice i podešavanja koja je određuju (Primaoci, Kategorije, Oznake, Ustanove i Sinhronizacija banke pored Transakcija; Hartije od vrednosti, Valute i Ustanove pored Investicija), i pomoć za stranicu), paneli sa naslovnim trakama, ukošena dugmad i tabele sa mrežom. Registar je raspoređen kao u Money-ju: **Br.**, **Datum**, **Primalac**, **P** (status), **Uplata**, **Depozit** i **Stanje**, sa radnjama nad redom na kraju. Umesto dugmeta za gustinu nudi **Samo gornji red**, jedan red po transakciji samo sa primaocem, i **Svi detalji**, koji ispisuje kategoriju ispod primaoca, a ispod nje belešku, oznake i priloge. Registar sa više računa počinje kolonom **Račun**. Kolone su mu fiksne, kao u Money-ju: nema menija Kolone, a kolone koje si sakrio u drugom stilu su prikazane i ponovo skrivene kada se vratiš na taj stil. Dugme **Obrazac transakcije** pored njih bira kako se transakcija unosi: u Money-jevom redu za unos u registru ili u Money-jevom obrascu pored njega (pogledaj [Unos transakcija u MS Money stilu](transactions.md#entering-transactions-in-the-ms-money-style)). Na telefonu je registar standardni, sa uobičajenim izborom **Normalna**, **Zbijena** i **Gusta**. **Izveštaji** navodi svoje izveštaje u panelu po odeljku, a rezime izveštaja štampa se kao Money izvod. Traka i okno zadataka pojavljuju se na širokim ekranima; na užim MS Money zadržava menije koje ima svaki stil |

![Kontrolna tabla u Folio stilu, postavljena kao izvod](images/ui-style-folio.png)

![Registar transakcija u Folio stilu, grupisan po danima kao knjiga](images/ui-style-folio-register.png)

![Kontrolna tabla u Pebble stilu, sastavljena od obojenih blokova](images/ui-style-pebble.png)

![Registar transakcija u Pebble stilu, sa izabranom transakcijom u bočnom panelu](images/ui-style-pebble-register.png)

![Kontrolna tabla u MS Money stilu, sa karticama i oknom Uobičajeni zadaci](images/ui-style-money.png)

![Registar transakcija u MS Money stilu, sa mrežom u kolonama Br., Datum, Primalac, P, Uplata, Depozit i Stanje](images/ui-style-money-register.png)

Svaki stil nudi teme boja napravljene za njega. Standardni nudi sve; Folio počinje sa **Knjiga** i zadržava palete papira i štampe; Pebble počinje sa **Studio** i zadržava čiste i tamne; MS Money počinje sa **MS Money** i zadržava Greenback, Podrazumevana, Nord i Ponoć. **Visok kontrast** i **Prilagođeno daltonizmu** nude se uz svaki stil. Izbor stila prebacuje te na njegovu sopstvenu temu boja (Podrazumevana za Standardni, Knjiga za Folio, Studio za Pebble, MS Money tema za MS Money stil), osim ako koristiš Visok kontrast ili Prilagođeno daltonizmu, koji ostaju.

**Tema boja** određuje paletu koja se koristi *unutar* tog svetlog ili tamnog režima. Birač prikazuje pregled uzoraka svake palete u tvom trenutnom režimu, a ne samo njen naziv.

| Paleta | |
|---------|---|
| **Podrazumevana** | Standardna paleta Troškovnika |
| **Latte**, **Burgund**, **Šuma**, **Nord**, **Ponoć** | Tople i hladne alternative |
| **Greenback**, **Novine** | Pergament papir sa dubokim zelenim akcentom (u ranijim izdanjima zvana MS Money) i paleta nalik štampi visoke čitljivosti |
| **Solarized**, **Gruvbox**, **Dracula**, **Tokyo Night**, **Rosé Pine** | Poznate programerske palete |
| **Knjiga** | Knjigovodstveni papir sa zelenim trakama i dubokim zelenim mastilom, koji noću prelazi u zlatnu na tamnozelenoj crnoj stranici; pratilac Folio stila |
| **Studio** | Obojeni blokovi bledobele i boje mastila sa limun-zelenim akcentom; pratilac Pebble stila |
| **MS Money** | Nebesko plava ivica, bledoplavi papir i mornarsko plave veze, koje noću prelaze u duboku mornarsku sa zumbul-plavim vezama; pratilac MS Money stila |
| **Visok kontrast** | Maksimalno razdvajanje prednjeg plana i pozadine za slabovide |
| **Prilagođeno daltonizmu** | Obojena tako da crveno/zeleni parovi koje Troškovnik koristi za dobitke i gubitke ostanu razlučivi |

### Preferirane berze

Kada tražiš hartiju od vrednosti po nazivu ili simbolu, Yahoo Finance može da vrati rezultate sa više berzi širom sveta. Podešavanje **Preferirane berze** omogućava ti da navedeš do 3 berze po redosledu prioriteta, tako da se rezultati sa tvojih preferiranih berzi rangiraju prvi.

Na primer, ako uglavnom investiraš na Londonskoj berzi i Torontskoj berzi, postavljanjem preferiranih berzi na **LSE** i **TSX** obezbeđuješ da se pri pretrazi hartije od vrednosti poklapanja sa tih berzi pojave pre rezultata sa NYSE ili drugih berzi.


<a id="how-it-works-1"></a>

#### Kako to radi

- Izaberi do 3 berze pomoću padajućih lista **Prioritet 1**, **Prioritet 2** i **Prioritet 3**
- Prioritet 1 ima najveću prednost, zatim Prioritet 2 i Prioritet 3
- Rezultati sa preferiranih berzi podižu se iznad svih ostalih rezultata
- Tačno poklapanje simbola na preferiranoj berzi uvek pobeđuje
- Ako nijedna preferirana berza nije postavljena, Troškovnik koristi svoj podrazumevani rang berzi (prvo glavne američke berze)


<a id="where-it-applies"></a>

#### Gde se primenjuje

Preferirane berze se koriste kad god Troškovnik traži hartiju od vrednosti na Yahoo Finance:

- **Stranica Hartije od vrednosti** -- Pri dodavanju ili izmeni hartije od vrednosti i korišćenju dugmeta Pretraži
- **Čarobnjak za uvoz** -- Pri mapiranju hartija od vrednosti tokom QIF, OFX ili CSV uvoza (i pojedinačne pretrage i grupna operacija "Pretraži sve")
- **Kreiranje hartije od vrednosti** -- Pri kreiranju nove hartije od vrednosti sa ekrana mapiranja uvoza


<a id="example"></a>

#### Primer

Bez preferiranih berzi, pretraga za "Barclays" može da vrati `BCS` (NYSE) kao najbolji rezultat. Sa **LSE** postavljenom kao Prioritet 1, pretraga umesto toga vraća `BARC.L` (Londonska berza).

---

## Obaveštenja

Odeljak **Obaveštenja** određuje o čemu te Troškovnik obaveštava i kako ta obaveštenja stižu do tebe. Ima pet delova: e-pošta, matrica isporuke po vrsti obaveštenja, upozorenje o kretanju investicija, uređaji za push obaveštenja u pregledaču i izveštaj dijagnostike za slučaj da push ne radi.

Svako obaveštenje se uvek upisuje u zvonce u zaglavlju, bez obzira na ovde izabrano; ova podešavanja određuju koja *takođe* stižu e-poštom ili push-om.

![Odeljak Obaveštenja sa matricom isporuke](images/settings-notifications.png)

### Obaveštenja e-poštom

| Podešavanje | Opis |
|---------|-------------|
| **Obaveštenja e-poštom** | Glavni prekidač za e-poštu. Kada je isključen, ništa se ne šalje e-poštom bez obzira na matricu ispod. |
| **Nedeljni pregled budžeta** | Nedeljni rezime upozorenja i stanja budžeta |
| **Dan pregleda** | Ponedeljak ili petak |
| **Pošalji probnu poruku** | Šalje probnu poruku na adresu e-pošte tvog naloga da bi proverio da isporuka radi |

Kritična upozorenja o budžetu (prekoračenje budžeta, manjak prihoda) šalju se odmah, bez obzira na podešavanja pregleda.

> E-pošta je dostupna samo kada je administrator podesio SMTP na serveru. Bez toga odeljak glasi *"Obaveštenja e-poštom nisu dostupna. Administrator nije podesio SMTP."*

> [!NOTE]
> **Troškovnik za Windows i macOS:** e-pošta nikada nije dostupna: aplikacija nema SMTP podešavanja. Obaveštenja stižu do tebe u aplikaciji, a na Windows-u i kao Windows obaveštenja ([macOS](macos.md#notifications) ih još ne prikazuje).

### Bezbednosna obaveštenja

Troškovnik te obaveštava kada neko novi može da pristupi tvom nalogu. Dobijaš obaveštenje kada se nova aplikacija ovlasti preko OAuth stranice za saglasnost, i kada neka veza prvi put odgovori na tvoj AI čet. Svako obaveštenje stiže u zvonce, a podrazumevano i do tebe trenutnom e-poštom i push obaveštenjem u pregledaču. To možeš da promeniš u redu **Bezbednost** matrice isporuke. Obaveštenje o novoj aplikaciji na prvom mestu navodi kuda idu ovlašćenja te aplikacije, jer je njeno ime ono kako je sama sebe nazvala. Ako nije od tebe, opozovi aplikaciju u [Povezane aplikacije](#connected-apps). Ako obaveštenje nagoveštava da neko zna tvoju lozinku, promeni je: to opoziva pristup svake povezane aplikacije i svakog API tokena.

### Push obaveštenja u pregledaču

Troškovnik može da isporučuje obaveštenja na telefon ili računar čak i kada je aplikacija zatvorena, koristeći Web Push. Ne uključuje nikakav Firebase, Google Play ni Apple Developer nalog -- instanca sama generiše i čuva svoj par ključeva.


<a id="registering-a-device"></a>

#### Registrovanje uređaja

1. Idi na **Podešavanja > Obaveštenja > Push obaveštenja u pregledaču**
2. Klikni na **Uključi na ovom uređaju**. Pregledač traži dozvolu za prikazivanje obaveštenja; ništa se ne šalje dok ne dozvoliš.
3. Klikni na **Pošalji probno obaveštenje** da potvrdiš isporuku. Rezultat se prikazuje po uređaju pod **Poslednji test, po uređaju**.

Troškovnik ovo nudi i iz banera *"Uključiti obaveštenja?"* ispod zaglavlja; **Ne sada** ga sakriva na tom uređaju.

Svaki registrovani uređaj je naveden sa transportom koji ga isporučuje (Web push ili UnifiedPush), adresom sa koje se registrovao, kada je registrovan, kada je poslednji put bio aktivan, njegovim pregledačem i poslednjom isporukom. **Ukloni** odmah opoziva uređaj.

Odjava ne isključuje push za taj pregledač: uređaj se zadržava, ne prima ništa dok si odjavljen i nastavlja kada se isti nalog ponovo prijavi tamo. Lista označava takav uređaj sa *"Odjavljen na ovom uređaju."*


<a id="platform-notes"></a>

#### Napomene po platformi

| Platforma | Šta treba znati |
|----------|--------------|
| **iPhone / iPad** | Push radi tek kada je Troškovnik instaliran na početni ekran. Koristi **Deli > Dodaj na početni ekran** i otvori Troškovnik odatle. Ako se ne pojavi zahtev za dozvolu, dozvoli obaveštenja u iOS **Podešavanja > Obaveštenja > Troškovnik**. |
| **Android** | Odobrena dozvola pregledača nije uvek dovoljna -- sistem i dalje može da sakrije obaveštenja. Pritisni i drži ikonu Troškovnika na početnom ekranu, dodirni **Informacije o aplikaciji**, pa **Obaveštenja**, i proveri da su uključena. |
| **Brave** | Brave podrazumevano blokira push servis. Otvori Brave **Podešavanja > Privatnost i bezbednost**, uključi *"Koristi Google usluge za push poruke"*, ponovo pokreni pregledač i pokušaj opet. |
| **Blokirano u pregledaču** | Ako su obaveštenja blokirana za Troškovnik, dozvoli ih u podešavanjima sajta u pregledaču i ponovo učitaj stranicu. |


<a id="retired-devices"></a>

#### Povučeni uređaji

Uređaj može da postane nedostupan sam od sebe. Troškovnik kaže koji se od tri slučaja desio, a popravka je u svakom isto -- ponovo uključi push u tom pregledaču:

| Razlog | Značenje |
|--------|---------|
| **Više nije dostupan** | Push servis pregledača odbacio je pretplatu |
| **Povučen kada je ova instanca rotirala svoj par push ključeva** | Administrator je rotirao par ključeva instance (pogledaj [Podešavanja obaveštenja instance](#instance-notification-settings)) |
| **Povučen nakon ponovljenih neuspeha isporuke** | Isporuke su stalno padale, pa je registracija povučena |

> Administrator mora da uključi push obaveštenja u pregledaču za celu instancu pre nego što je bilo šta od ovoga dostupno, a server mora da ima postavljen `ENCRYPTION_KEY` da bi mogao da čuva svoj par push ključeva.

### UnifiedPush

Isti šifrovani push može da se isporuči samostalno hostovanom UnifiedPush distributeru -- **ntfy**, **NextPush** i sličnim -- umesto Google-ovoj ili Apple-ovoj infrastrukturi. Deli par push ključeva instance i njen prekidač za uključivanje/isključivanje.

> [!NOTE]
> **Troškovnik za Windows i macOS:** push u pregledaču radi u pregledaču na istom računaru, otvorenom pomoću **Otvori u pregledaču** u meniju ikone Troškovnika. Telefonu prvo treba omogućiti pristup ([Windows](windows.md#using-troskovnik-on-other-devices), [macOS](macos.md#using-troskovnik-on-other-devices)).

Da bi ga koristio, registruj krajnju tačku u aplikaciji svog UnifiedPush distributera, pa u matrici ispod uključi kolonu **UnifiedPush** za kategorije obaveštenja koje želiš. Uređaji kojima se isporučuje na ovaj način označeni su kao **UnifiedPush** na listi uređaja.

### Dijagnostika obaveštenja

Pod **Dijagnostika obaveštenja** Troškovnik prikazuje šta tvoj pregledač i uređaj javljaju o podršci za obaveštenja -- stanje dozvole, registraciju servisnog radnika, transport i posebnosti platforme. **Osveži** je ponovo čita nakon promene podešavanja, a **Kopiraj izveštaj** stavlja ceo sadržaj u beležnicu da ga nalepiš u prijavu greške.

### Kako da me obaveštavate

Matrica podešavanja bira koji kanal nosi svaku vrstu obaveštenja i koliko često sme da te prekida.

**Kategorije (redovi)**

| Kategorija | Šta obuhvata |
|----------|----------------|
| **Računi i zakazano** | Predstojeće i zakasnele obaveze, zakazane transakcije |
| **Budžeti** | Upozorenja i pregledi budžeta |
| **Sistemska upozorenja** | Problemi infrastrukture (neuspeh rezervne kopije, prekidi provajdera, SMTP). **Samo push kanali** -- njena strana e-pošte je administratorsko slanje vođeno ozbiljnošću, a ne lično podešavanje. |
| **Stanja računa** | Pragovi stanja i praćeni računi |
| **Vrednost investicija** | Kretanje portfolija (pogledaj ispod) |
| **Signali strategije** | Signali iz investicionih strategija |
| **Veze sa bankom** | [Sinhronizacija banke](#bank-sync) čija saglasnost uskoro ističe ili je istekla, dnevna sinhronizacija koja nije uspela, ili mogući duplikati koje je dnevna sinhronizacija zadržala za tebe |
| **Rezultati sinhronizacije banke** | Ishod svake dnevne sinhronizacije banke |
| **Računi iz e-pošte** | Aktivnost iz tvog sandučeta [računa iz e-pošte](email-receipts.md) |
| **Obveznice** | Događaji državnih obveznica: dospeće za 14 dana, isplaćena kamata, novi period kamate, dospela serija bez otkupa, promena kamate |
| **Predlozi AI provere** | Predlozi koji čekaju u AI sandučetu za proveru, i predlozi koji ističu za 3 dana |
| **Podsetnici o garanciji** | Garancije koje uskoro ističu (pogledaj [Garancije](warranties.md)) |

**Kanali (kolone)**

| Kanal | Ponašanje |
|---------|-----------|
| **E-pošta (izveštaj)** | Grupisana/pregledna e-poruka. Uživo i pauza je nikada ne potiskuje. |
| **E-pošta (upozorenje)** | Trenutna e-poruka, po jedna za svaki događaj |
| **Push** | Push u pregledaču na tvoje registrovane uređaje |
| **UnifiedPush** | Push na tvog sopstvenog UnifiedPush distributera |

Ćelija čiji se kanal ne odnosi na tu kategoriju prikazuje se kao *nije primenljivo*, a ne kao mrtav prekidač. Kanal koji ne može da isporuči kaže zašto: *"Uključi obaveštenja e-poštom iznad da bi se ovo slalo e-poštom"*, ili *"Nijedan uređaj nije registrovan za push, pa ovaj kanal ne može da isporuči."*

**Pauza**

Svaka kategorija ima sopstvenu pauzu: **Isključeno**, 5 minuta, 15 minuta, 30 minuta, 1 sat, 6 sati ili 24 sata. Unutar tog vremenskog okvira, drugo upozorenje ili push iz iste grupe se preskače. Ona ograničava dva kanala koji prekidaju (e-poruku upozorenja i push), a nikada e-poruku izveštaja i nikada zvonce.

Svaka ćelija i pauza čuvaju se čim ih promeniš.

### Promena vrednosti investicija

**Promena vrednosti investicija** šalje jedno obaveštenje dnevno kada se tvoji investicioni računi pomere preko praga koji postaviš. Kretanje se meri samo na osnovu promena tržišta i dividendi -- uplate i isplate su isključene, pa ubacivanje novca ne izgleda kao dobitak. Uključi ga pomoću **Uključi upozorenja o kretanju investicija**, pa postavi prag pod **Obavesti kada je dnevna promena najmanje**; čuva se čim ga promeniš.

---

## Pretraga primalaca

Troškovnik može umesto tebe da popuni **veb sajt, adresu, e-poštu i broj telefona** primaoca. Odeljak **Pretraga primalaca** određuje odakle ti podaci potiču i da li pretraga radi sama. Pretraga primaoca je opisana na stranici [Kategorije i primaoci](categories-and-payees.md#payee-lookup).

![Odeljak Pretraga primalaca](images/settings-payee-lookup.png)

Odgovoriti mogu dva izvora:

| Izvor | Šta ti daje |
|--------|-------------------|
| **Google Places** | Podaci iz direktorijuma, jeftiniji po pretrazi. Google ne poseduje adrese e-pošte. |
| **Postojeći AI provajder** | Može da nađe adresu e-pošte, a svaka pretraga košta poziv modela. Koristi provajdera koga si podesio pod [AI podešavanja](ai.md). |

Svaki izvor ima sopstveni prekidač u naslovnom redu (**Koristi Google Places za pretragu primalaca**, **Koristi AI provajdera za pretragu primalaca**), pa možeš da ostaviš provajdera podešenog za asistenta dok ga isključuješ za pretragu primalaca. Kada oba izvora mogu da odgovore, koristi strelice **Pomeri gore** i **Pomeri dole** (ili prevlačenje) da izabereš **koji izvor odgovara prvi**; ako prvi izvor ne može da odgovori -- potrošen je njegov mesečni limit ili ništa nije našao -- pokušava se sledeći. Sa više od jednog aktivnog AI provajdera možeš i da zakačiš **koji** provajder odgovara na pretragu pod **Provajder za korišćenje**, ili da ostaviš *"Bilo koji provajder, po redosledu prioriteta."*

### Automatska pretraga kontakta primaoca

Ispod izvora, **Uključi automatsku pretragu kontakta primaoca** pretražuje novog primaoca dok ga kreiraš, umesto da čeka da to zatražiš. Šalje se ime primaoca, zajedno sa svim beleškama, veb sajtom, adresom, e-poštom i telefonom koje već ima, kako bi pretraga mogla da razlikuje pravu firmu i pravu lokaciju -- "Starbucks 483 Bay St Toronto" određuje jednu poslovnicu, dok "Starbucks" sam određuje onu koja se prva rangira.

Kada su svi izvori isključeni, prekidač je prikazan isključen i onemogućen: ništa ne bi moglo da odgovori, pa ne tvrdi ponašanje koje se ne može dogoditi.

### Podešavanje Google Places

Google Places odgovara na pretragu primaoca iz Google-ovog poslovnog direktorijuma. Ti daješ API ključ iz svog Google Cloud projekta; Troškovnik šalje ime primaoca (i adresu koju već imaš) i ne čuva ništa kod Google-a.


<a id="1-create-the-key-in-google-cloud"></a>

#### 1. Napravi ključ u Google Cloud-u

1. Prijavi se u [Google Cloud konzolu](https://console.cloud.google.com/) i napravi ili izaberi projekat. Google zahteva **obračunski nalog** na projektu čak i za korišćenje besplatnog mesečnog limita.
2. Uključi **Places API (New)** za projekat. Ovo *nije* nasleđeni "Places API" -- Troškovnik poziva novu krajnju tačku `places:searchText`, a projekat sa uključenim samo nasleđenim API-jem ne vraća rezultate.
3. Idi na **APIs & Services > Credentials > Create credentials > API key** i kopiraj ključ.


<a id="2-restrict-the-key----by-ip-not-by-referrer"></a>

#### 2. Ograniči ključ -- po IP adresi, ne po referreru

Ovo je korak u kome je najlakše pogrešiti. **Troškovnik poziva Google sa servera, a ne iz tvog pregledača.**

- **Ograničenje aplikacije: IP adrese.** Navedi odlazne (egress) IP adrese tvoje instalacije. Ovo je ograničenje koje zaista sputava ključ na strani servera.
- **Ograničenje API-ja:** ograniči ključ na **Places API (New)**.

**Ograničenje po HTTP referreru ovde je pogrešan izbor.** Ograničenje po referreru štiti samo ključ koji je *javan* -- isporučen unutar JavaScript-a pregledača, gde pregledač postavlja zaglavlje `Referer`, a skripta stranice ne može da ga falsifikuje. Ovaj ključ živi šifrovan u Troškovnikovoj bazi podataka i nikada ne stiže do pregledača, pa bilo ko ko ga ima može da pošalje koji god referrer hoće; ograničenje nikoga ne filtrira.

Ako tvoja instalacija **nema stabilnu egress IP adresu** (kućni server na dinamičkoj adresi, klaster sa promenljivim egress-om), ograničenje po referreru je i dalje upotrebljivo kao slab filter: Troškovnik šalje poreklo `PUBLIC_APP_URL` kao zaglavlje `Referer`, pa dodaj tačno to poreklo među dozvoljene referrere. Imaj na umu da obrazac poput `*.example.com/*` **ne** poklapa goli `example.com`.

> Google prijavljuje nepoklapanje referrera kao `Requests from referer <empty> are blocked`. Ako dugme Testiraj vrati to, dozvoljeni referrer se ne poklapa sa poreklom koje Troškovnik šalje.


<a id="3-enter-the-key-in-troskovnik"></a>

#### 3. Unesi ključ u Troškovnik

1. Idi na **Podešavanja > Pretraga primalaca**
2. U redu **Google Places** klikni na **Podesi**
3. Nalepi ključ u **API ključ**
4. Klikni na **Testiraj**. Troškovnik pokreće pravu pretragu (za "coffee shop") kod Google-a sa tim ključem i javlja *"Google je prihvatio ključ"* ili grešku koju je Google vratio. Odbijen test ne košta ništa od tvog mesečnog limita.
5. Klikni na **Sačuvaj**, pa uključi **Koristi Google Places za pretragu primalaca**

![Dijalog Google Places, sa API ključem i mesečnim limitom](images/payee-lookup-google-places.png)

Kada se sačuva, ključ se više nikada ne prikazuje -- polje prikazuje masku, a ako ga ostaviš praznim pri izmeni, zadržava se sačuvani ključ. **Ukloni ključ** ga briše.


<a id="4-set-the-monthly-limit"></a>

#### 4. Postavi mesečni limit

**Ograniči zahteve svakog meseca** je podrazumevano uključeno sa limitom od **1.000** (**Zahteva mesečno**).

Taj broj je namerno takav. Pretraga primaoca traži od Google-a `websiteUri` i `internationalPhoneNumber`, što svaki poziv stavlja u Google-ov **Text Search Enterprise SKU**, čiji je besplatni limit **1.000 zahteva po kalendarskom mesecu**. Široko navođenih 10.000 pripada Essentials SKU, koji ne vraća ni veb sajt ni telefon i zato uopšte ne može da odgovori na ovu pretragu.

- Brojanje se resetuje po Google-ovom kalendarskom mesecu -- prvog u mesecu, u ponoć po **američkom pacifičkom** vremenu -- pa se Troškovnikov brojač i Google-ov limit obnavljaju zajedno
- Tvoja potrošnja je prikazana u redu Google Places kao *"Iskorišćeno ovog meseca: N od 1000"*
- Kada se limit potroši, pretrage se **vraćaju na tvog AI provajdera** ako ga imaš uključenog; bez rezervne opcije, pretrage su nedostupne dok ne počne novi mesec
- Limit možeš da povećaš (od 1 do 1.000.000) ili da ga potpuno isključiš, ali preko besplatnog limita Google ti naplaćuje


<a id="troubleshooting"></a>

#### Rešavanje problema

| Poruka | Šta znači |
|---------|---------------|
| *"Ovaj server ne može da pročita sačuvani API ključ."* | Ključ je sačuvan ali ne može da se dešifruje -- obično nakon vraćanja rezervne kopije na drugu instancu, ili nakon promene `ENCRYPTION_KEY`. Unesi ključ ponovo da to popraviš. |
| *"Ovaj server nema podešen ključ za šifrovanje, pa API ključ ne može da se bezbedno sačuva."* | Instalacija nema `ENCRYPTION_KEY`. Zamoli administratora da ga postavi; ključ ne može da se sačuva dok se to ne uradi. |
| Test ne uspeva sa greškom referrera ili IP adrese | Pogledaj [korak 2](#2-restrict-the-key----by-ip-not-by-referrer) -- ograničenje aplikacije ključa ne poklapa se sa načinom na koji Troškovnik poziva Google. |
| Test uspeva ali nema rezultata | Projekat verovatno ima uključen nasleđeni **Places API** umesto **Places API (New)**. |

### Ključ Google Places za ceo server

Administrator umesto toga može da dostavi jedan ključ za celu instalaciju, preko promenljivih okruženja:

```bash
GOOGLE_PLACES_API_KEY=your-google-places-key
GOOGLE_PLACES_MONTHLY_CAP=1000   # optional, default 1000
```

Kada je ovo postavljeno, Google Places je dostupan svakom korisniku na instanci, a jedini limit koji važi je limit operatera. Korisnici tada vide samo *"Podešava administrator ovog servera"* i prekidač za uključivanje/isključivanje -- ne mogu da unesu niti vide ključ, niti da menjaju limit. Pretrage svih korisnika troše limit operatera.

Ostavi `GOOGLE_PLACES_API_KEY` nepostavljen i svaki korisnik podešava sopstveni ključ i sopstveni limit, kako je gore opisano.

---

## Dokumenti

**Podešavanja > Dokumenti** navodi svaku datoteku koju si otpremio u Troškovnik, gde god da je priložena: priznanice na transakcijama, priznanicu, uputstvo i fotografije garancije, dokumente računa, datoteke izvoda računa i dokumente na zajedničkom rashodu ili zajedničkoj grupi.

![Stranica Dokumenti: kartice sa rezimeom i raspodele iznad liste datoteka](images/settings-documents.png)

### Rezime

Iznad liste, rezime obuhvata sve tvoje dokumente, a ne samo stranicu koju gledaš:

- **Ukupno stavki** i **Ukupna veličina**. Veličina uključuje originalne fotografije koje se čuvaju uz skenirane dokumente.
- **Originali skeniranja**: koliko se originalnih fotografija čuva pored svojih skenova i koliko prostora zauzimaju.
- **Najveći fajl**.
- **Po tipu** (slike, PDF, ostalo), **Po tome za šta je priloženo** (transakcija, garancija, račun i tako dalje) i **Po mestu čuvanja**, svaki kao krofna dimenzionisana prema prostoru, sa svakim isečkom označenim brojem datoteka i njihovom veličinom. Tamo gde je kartica preuska za oznake, one se pojavljuju kao lista ispod krofne.
- Gde se na ovom serveru **čuvaju nove otpremljene datoteke**.

### Lista

Svaki red prikazuje naziv datoteke, njenu veličinu, kada je otpremljena, za šta je priložena i gde je sačuvana. Filtriraj listu prema tome za šta su datoteke priložene, pretražuj po nazivu datoteke i sortiraj po nazivu, veličini ili datumu otpremanja.

Kolona **Putanja** kaže gde je svaka datoteka sačuvana. Samo administrator vidi stvarnu lokaciju datoteke; svi ostali vide vrstu skladišta (**Baza podataka**, **Lokalni folder** ili **S3 objektno skladište**) bez putanje. Administratoru kolona zavisi od toga kako server čuva priloge:

| Skladište | Šta administrator vidi |
|---------|----------------------------|
| Baza podataka (podrazumevano) | *Sačuvano u bazi podataka*. Datoteka nema sopstvenu putanju. |
| Lokalni folder | Putanja datoteke na hostu, označena kao **Putanja na hostu**, pod folderom koji navodi `ATTACHMENT_HOST_DIR` (prikazano kako je napisano, pa je relativan folder poput `./troskovnik/attachments` relativan prema folderu u kome je tvoja docker-compose datoteka). Ako ta promenljiva ne stigne do pozadinskog servisa, putanja je označena kao **Putanja u kontejneru**: putanja unutar Troškovnik kontejnera, pod `ATTACHMENT_CONTAINER_DIR`. |
| S3 objektno skladište | Adresa objekta, `s3://bucket/key`. |

Datoteke koje su pisale verzije Troškovnika koje su čuvale svaku datoteku direktno u folderu priloga i dalje se nalaze tamo, a ne u dvonivoskim podfolderima koje putanja prikazuje.

### Radnje

Radnje svakog reda nalaze se na njegovom desnom kraju. Pri veličinama reda Zbijena i Gusta to su ikone, svaka prikazana; pri Normalna to su označena dugmad, a one koje ne stanu nalaze se u meniju reda **Više radnji**. Na telefonu, pritisni i drži red (ili klikni desnim tasterom) za iste radnje.

- **Pregled** otvara datoteku u istom pregledaču koji koriste registar i stranica garancije.
- **Izmeni transakciju** otvara transakciju u prozoru za izmenu bez napuštanja stranice; **Prikaži u transakcijama** otvara registar sa istaknutom transakcijom.
- **Otvori garanciju**, **Otvori račun** i **Otvori zajedničku grupu** vode te do stavke za koju je datoteka priložena. Datoteka izvoda otvara svoj račun.
- **Obriši** uklanja datoteku sa stavke za koju je priložena, nakon što potvrdiš. Brisanje skeniranog dokumenta briše i originalnu fotografiju koja se čuva uz njega.

---

## Sinhronizacija banke

**Podešavanja > Sinhronizacija banke** uvozi knjižene transakcije tvojih bankovnih računa direktno iz banke, pa ne moraš da preuzimaš i uvoziš datoteke izvoda. Svaki bankovni račun povezan je sa jednim Troškovnik računom, a njegove transakcije tamo stižu sa primenjenim tvojim [pravilima](importing-transactions.md#rules) uvoza. Pristup je samo za čitanje: Troškovnik nikada ne može da premesti novac.

U biraču **Provajder podataka** nude se dva provajdera podataka:

| Provajder | Gde radi | Šta ti treba |
|----------|----------------|---------------|
| **Enable Banking** | Banke u Evropskom ekonomskom prostoru, preko Open Banking-a (PSD2) | Tvoja sopstvena besplatna Enable Banking aplikacija (pogledaj ispod) |
| **SimpleFIN** | Banke koje povezuješ u SimpleFIN Bridge-u | SimpleFIN Bridge nalog i jednokratni token za podešavanje |

Ništa se ne podešava na serveru ni za jedan od njih: svaka osoba donosi sopstvene pristupne podatke, koji se čuvaju šifrovani, pa serveru treba `ENCRYPTION_KEY`.

![Stranica Sinhronizacija banke, sa vođenim podešavanjem Enable Banking](images/bank-sync-settings.png)

### Podešavanje Enable Banking

Enable Banking je kompanija sa licencom u EU kao pružalac usluge informisanja o računima. Prijavljuješ se u svojoj banci; ni Troškovnik ni Enable Banking nikada ne vide tvoju bankovnu lozinku. Za ličnu upotrebu dovoljna je besplatna aplikacija u režimu *ograničene produkcije*.

Stranica te vodi kroz to pod **Prikaži pomoć za podešavanje**, sa svakom vrednošću za lepljenje u Enable Banking-ov obrazac prikazanom pored dugmeta **Kopiraj**:

1. Napravi nalog na Enable Banking, prijavi se u njegov kontrolni panel i otvori **API applications**
2. Izaberi **Production** (aplikacija **Sandbox** prikazuje samo demo podatke iz test banaka) i zadrži **Generate in the browser** za privatni ključ
3. Nalepi vrednosti koje Troškovnik prikazuje -- naziv aplikacije, **Redirect URL**, opis, tvoju e-poštu i URL-ove politike privatnosti i uslova -- i klikni na **Register**. Tvoj pregledač čuva datoteku privatnog ključa (`.pem`); čuvaj je u tajnosti.
4. Klikni na **Activate by linking accounts**, izaberi svoju zemlju, banku i vrstu korišćenja, i ovlasti račune u svojoj banci
5. Vrati se u Troškovnik, klikni na **Podesi pristupne podatke**, unesi **ID aplikacije** i učitaj privatni ključ (**Učitaj fajl ključa**, ili nalepi PEM), pa **Sačuvaj**
6. Klikni na **Testiraj vezu**. Troškovnik javlja da aplikacija radi, ili da redirect URL nije registrovan za nju.

![Dijalog pristupnih podataka za Enable Banking](images/bank-sync-credentials-dialog.png)

> [!NOTE]
> **Troškovnik za Windows i macOS:** Enable Banking produkcione aplikacije ne rade, jer je adresa aplikacije `http://127.0.0.1`. Umesto toga koristi [SimpleFIN](#simplefin).

Redirect URL ne mora da bude dostupan sa interneta -- otvara ga samo tvoj pregledač -- ali Troškovnik server mora da može da dosegne `api.enablebanking.com` preko HTTPS-a. Production aplikacija prihvata samo `https` redirect URL, pa `PUBLIC_APP_URL` mora biti https adresa.

### Povezivanje banke

1. Klikni na **Poveži banku**
2. Izaberi **Zemlja**, potraži svoju **Banka** i izaberi vrstu **Vlasnik računa** (Fizičko lice ili Pravno lice, isto kao u kontrolnom panelu). Dijalog prikazuje koliko dugo ova banka dozvoljava pristup pre nego što mora da se obnovi, a za neke banke i napomenu o tome kako se podaci te banke ponašaju.
3. Klikni na **Nastavi do banke** i ovlasti pristup samo za čitanje u svojoj banci. Vraćaš se u Troškovnik kada se to završi.
4. Svaki bankovni račun koji banka prijavi naveden je pod **Bankovni računi**. Troškovnik automatski povezuje račun kada se njegov broj računa poklapa sa jednim od tvojih; **Upari po broju računa** pokušava ponovo kasnije. U suprotnom izaberi Troškovnik račun pod **Troškovnik račun**, ili **Napravi novi račun**, što otvara formu računa već popunjenu.
5. Kada povezuješ račun, izaberi datum **Uvezi transakcije od**. Transakcije koje je banka knjižila pre tog datuma nikada se ne uvoze; datum raniji od najnovije transakcije na računu može napraviti duplikate unosa koje si već uneo.

Ako banka račun naziva karticom, a Troškovnik račun nije kreditna kartica (ili obrnuto), Troškovnik te upozorava pre povezivanja.

### Pregled i sinhronizacija

Prvi uvoz novopovezanog računa uvek se potvrđuje iz **Pregled**: svaki red koji banka prijavi, sa onim što bi Troškovnik uradio sa njim -- **Nova**, **Već uvezena**, **Odbijena** (sa razlogom, na primer nema datuma ili druga valuta), **Na čekanju**, ili **Pre početnog datuma** -- i primalac i kategorija nakon tvojih pravila. Proširi red da vidiš koja se pravila poklapaju sa njim i vrstu operacije banke. Poništi izbor reda da ga ovaj put preskočiš, ili ga dodaj u **Izuzetke** da se nikada ne uveze. Pregled takođe poredi stanje banke sa Troškovnik stanjem nakon uvoza. Ništa se ne upisuje dok ne klikneš na **Uvezi**.

Nakon toga, **Sinhronizuj sada** na računu, ili **Sinhronizuj sve** za vezu, preuzima nove redove. Svaka veza takođe može da:

- **Sinhronizuj automatski jednom dnevno**
- **Obavesti nakon dnevne sinhronizacije** -- nakon svake sinhronizacije, samo kada su transakcije uvezene, ili nikada (pogledaj kategoriju **Rezultati sinhronizacije banke** pod [Obaveštenja](#how-to-notify-me))
- **Označi transakcije vrstom operacije banke**, kao što su *Plaćanje karticom* ili *Dolazni prenos*, da bi ih pravila i izveštaji mogli koristiti

Red stiže jednom: transakcija koju obrišeš u Troškovniku ne uvozi se ponovo kasnijom sinhronizacijom.


<a id="every-bank-at-once"></a>

#### Sve banke odjednom

Kada je bankovni račun povezan, kartica **Sve banke** na vrhu stranice radi sa svim tvojim bankama zajedno:

- **Sinhronizuj sve banke** preuzima nove redove za svaki povezani račun. Sa SimpleFIN-om ovo deli jedno preuzimanje između tvojih banaka, pa troši manje dnevnih zahteva nego **Sinhronizuj sve** na svakoj kartici.
- **Vreme dnevne sinhronizacije** je kada se sinhronizuju banke sa uključenim **Sinhronizuj automatski jednom dnevno**, po satu vremenske zone koju navodi. Izaberi vreme kada je tvoj računar obično uključen.

Ako Troškovnik nije pokrenut u to vreme -- Windows ili Mac aplikacija na računaru koji je isključen ili u stanju mirovanja -- dnevna sinhronizacija se pokreće ubrzo nakon sledećeg pokretanja ili buđenja Troškovnika. Koliko god dana da je propušteno, pokreće se jednom, i preskače račune koje si u međuvremenu sam sinhronizovao.


<a id="possible-duplicates"></a>

#### Mogući duplikati

Bankovni red sa potpuno istim iznosom kao transakcija koja je već na računu, datiran do 3 dana pre ili posle nje, je **mogući duplikat**: obično obaveza koju si uneo ručno, ili knjižio po rasporedu, pre nego što ju je banka knjižila. Transakcije koje je sama sinhronizacija banke donela ne porede se. Pregled navodi ove redove pod **Mogući duplikati**, svaki pored transakcije na koju liči, i otvara se na toj kartici. Za svaki izaberi:

- **Odluči kasnije** (podrazumevano) -- ništa se ne upisuje; red se ponovo prikazuje sledeći put
- **Zadrži moju** -- tvoja transakcija ostaje kakva jeste, a bankovni red se povezuje s njom da se nikada ne vrati
- **Spoji** -- tvoja transakcija zadržava svog primaoca, kategoriju, podele, oznake i belešku, a preuzima bankin datum, referencu i status **Proknjiženo** (prenos ili podela zadržava svoj datum); bankovni red se povezuje s njom
- **Obriši moju i uvezi** -- tvoja transakcija se briše, a bankovni red se uvozi umesto nje
- **Ipak uvezi** -- zadržavaju se obe
- **Dodaj u izuzetke** -- bankovni red se nikada ne uvozi

**Usaglašena** transakcija može samo da se zadrži ili da se uveze pored nje, a prenos ili podela ne mogu da se brišu odavde.

**Sinhronizuj sada** bez pregleda, i dnevna sinhronizacija, nikada ne uvoze mogući duplikat: uvoze ostale redove, zadržavaju moguće duplikate, a račun tada ponovo treba svoj pregled (njegova kartica kaže koliko ih čeka). Dnevna sinhronizacija šalje i obaveštenje **Mogući duplikati za pregled** (u kategoriji **Veze sa bankom**).

### Saglasnost i prekid veze

Open Banking pristup ističe nakon perioda koji banka dozvoljava, što navodi dijalog za povezivanje. Veza prikazuje **Pristup važi do** i **Uskoro ističe**, a Troškovnik te obaveštava 30, 14, 7, 3, 2, 1 i 0 dana pre njegovog kraja i jednom nakon toga (kategorija obaveštenja **Veze sa bankom**). **Obnovi saglasnost** te vraća u banku; računi koje si povezao se zadržavaju.

**Prekini vezu** zaustavlja sinhronizaciju te banke i traži od nje da okonča pristup. Transakcije koje su već uvezene ostaju, a ponovno povezivanje iste banke ne uvozi ih drugi put. **Ukloni pristupne podatke** briše tvoj ID Enable Banking aplikacije i ključ iz Troškovnika.

### SimpleFIN

Izaberi **SimpleFIN** u biraču **Provajder podataka**, poveži svoje banke u SimpleFIN Bridge-u (**Otvori SimpleFIN Bridge**), zatim nalepi jednokratni **Token za podešavanje** i klikni na **Poveži SimpleFIN**. Kartica prikazuje koliko je zahteva preostalo i kada je sledeći dostupan. **Osveži račune** ponovo čita listu računa, **Zaustavi sinhronizaciju** pauzira jednu ustanovu (**Nastavi sinhronizaciju** je ponovo povezuje), a **Ukloni SimpleFIN iz Troškovnik-a** zaustavlja svu SimpleFIN sinhronizaciju uz zadržavanje tvoje istorije; opozovi token aplikacije u Bridge-u da bi okončao i udaljeni pristup.

![SimpleFIN kartica na stranici Sinhronizacija banke](images/bank-sync-simplefin.png)

**Osveži račune** nikada ne briše banku niti račun koji si uklonio u SimpleFIN Bridge-u. Imenuje ih, kaže šta da uradiš i ostavlja tvoje ostale banke da se i dalje sinhronizuju:

- **Banka više nije na listi:** klikni na **Zaustavi sinhronizaciju** na njenoj kartici. Više se ne pominje, a njene transakcije ostaju. Ako si banku ponovo povezao sa Bridge-om i pojavljuje se kao nova kartica, prvo postavi račune stare kartice na **Nije povezan**, pa poveži račune na novoj kartici.
- **Povezan račun više nije na listi:** postavi ga na **Nije povezan**, pa osveži račune.

**Sinhronizuj sve banke** se uključuje kada je bar jedan povezan račun pregledan i uvezen. Osvežavanje računa ne računa se kao pregled. Dok svi računi još čekaju, stranica ih navodi po banci.

SimpleFIN dozvoljava oko 24 zahteva dnevno i onemogućava pristup aplikacijama koje traže češće, pa Troškovnik ne preuzima iste podatke dvaput za jednu odluku. **Pregled**, i **Uvoz** koji ga potvrđuje, koriste ono što je Troškovnik preuzeo sa SimpleFIN-a u poslednja 24 sata kada pokriva datume računa; pregled kaže kada je to bilo. Pregledanje mogućih duplikata koje je sinhronizacija zadržala, ili pregledanje nekoliko novopovezanih računa jedan za drugim, zato ne troši dodatne zahteve. Kada pregled prikazuje ranije preuzimanje, **Preuzmi ponovo** traži sveže podatke od SimpleFIN-a (jedan zahtev). **Sinhronizuj sada**, **Sinhronizuj sve** i dnevna sinhronizacija uvek preuzimaju sveže podatke, uključujući i kada **Sinhronizuj sada** otvara pregled novopovezanog računa. Preuzimanja se čuvaju šifrovana na tvom serveru, nikada u rezervnoj kopiji, i brišu se nakon 24 sata ili kada ukloniš SimpleFIN.

Kada ograničenje zahteva zaustavi pregled ili sinhronizaciju, poruka kaže koje: Troškovnikovo sopstveno ograničenje od 24 SimpleFIN zahteva u bilo kojih 24 sata, ili SimpleFIN koji odbija jer je napravljeno previše zahteva. Kaže kada se može napraviti sledeći zahtev i navodi SimpleFIN-ov sopstveni tekst greške kada ga je SimpleFIN poslao.

> Sinhronizacija banke je onemogućena u demo režimu. Administrator može da postavi `BANK_SYNC_LOG_RAW=true` da bi beležio sirove podatke koje banka šalje tokom dijagnostikovanja problema; zapis tada sadrži bankovne podatke, zato ga posle isključi.

---

## Ostani prijavljen

Stranica za prijavu uključuje polje za potvrdu **Ostani prijavljen** koje produžava trajanje tvoje sesije sa podrazumevanog 1 dana na podesivi period (podrazumevano 30 dana).

Zatvaranje pregledača ili izlazak iz Windows ili macOS aplikacije ne okončava sesiju: ponovo otvori Troškovnik u tom roku i i dalje si prijavljen. **Odjava je okončava**, bez obzira da li je polje bilo označeno, a sledeća poseta ponovo traži tvoju lozinku.

### Desktop aplikacija pamti tvoju adresu e-pošte

U pregledaču, sopstveni menadžer lozinki pregledača može da popuni stranicu za prijavu. Windows i macOS aplikacije ga nemaju, pa tamo prijava sa označenim **Ostani prijavljen** takođe pamti tvoju adresu e-pošte i popunjava je sledeći put kada se prijaviš na tom računaru. Tvoja lozinka se nikada ne čuva.

Da bi aplikacija zaboravila adresu, prijavi se jednom sa ispražnjenim poljem. Troškovnik u pregledaču je nikada ne čuva, a to uključuje **Otvori u pregledaču** i tvoje druge uređaje.

### Kako to radi

| Podešavanje | Polje ispražnjeno | Polje označeno |
|---------|--------------------|--------------------|
| **Pristupni token** | 15 minuta | 15 minuta |
| **Token za osvežavanje** | 1 dan | 30 dana (podesivo) |

- Kada je polje označeno, kolačić tokena za osvežavanje postavlja se sa dužim rokom važenja
- Pristupni token i dalje ističe svakih 15 minuta i tiho se osvežava pomoću tokena za osvežavanje
- Oba tokena se rotiraju pri osvežavanju (stari tokeni se opozivaju)
- Tokeni se čuvaju kao httpOnly kolačići i nikada nisu dostupni JavaScript-u

### Podešavanje

Trajanje može da se podesi preko promenljive okruženja `REMEMBER_ME_DAYS`:

```bash
REMEMBER_ME_DAYS=14  # 14-day sessions instead of the default 30
```

Ako nije postavljena ili je postavljena na nevažeću vrednost, podrazumevano je 30 dana.

### Rad sa 2FA

Kada je uključena dvofaktorska autentifikacija, izbor „Ostani prijavljen“ važi i tokom provere 2FA. Po unosu TOTP koda, sesija se produžava kao što je podešeno.

---

## Dvofaktorska autentifikacija (2FA)

Troškovnik podržava vremenski ograničene jednokratne kodove (TOTP) kao dodatni sloj zaštite. Opcija je u odeljku **Podešavanja > Bezbednost**.

![Odeljak Bezbednost pre uključivanja dvofaktorske autentifikacije](images/settings-security.png)

> **SSO nalozi:** Dvofaktorska autentifikacija nije dostupna nalozima koji se prijavljuju preko provajdera identiteta, jer taj provajder uređuje bezbednost prijave. Pogledaj [Jedinstvena prijava](#single-sign-on-oidc). Izuzetak su instalacije koje SSO nalozima dozvoljavaju rezervnu lozinku (`OIDC_ALLOW_PASSWORD_LOGIN`). U tom slučaju 2FA je dostupna i preporučuje se za zaštitu lozinke.

### Podešavanje 2FA

1. Idi na **Podešavanja > Bezbednost**
2. Klikni na **Uključi 2FA**
3. Ponovo unesi **Trenutnu lozinku** i klikni na **Nastavi**
4. Skeniraj QR kod aplikacijom za autentifikaciju (Google Authenticator, Authy, 1Password i druge). Ako ne možeš da ga skeniraš, opcija **Ne možeš da skeniraš? Unesi ključ ručno** prikazuje ključ za unos.
5. Unesi šestocifreni kôd iz aplikacije i klikni na **Potvrdi i uključi**
6. **Sačuvaj rezervne kodove** na bezbednom mestu (pogledaj [Rezervni kodovi](#backup-codes) ispod), označi **Sačuvao sam ove rezervne kodove** i klikni na **Gotovo**

![Dijalog za podešavanje 2FA sa QR kodom](images/2fa-setup.png)

Novi nalozi dobijaju ponudu za 2FA odmah posle registracije (**Zaštiti nalog**), uz opciju **Preskoči za sada** ako administrator ne zahteva 2FA.

### Prijava uz 2FA

Posle uključivanja 2FA:

1. Unesi adresu e-pošte i lozinku kao i obično
2. Aplikacija će tražiti šestocifreni **Verifikacioni kod**
3. Unesi kôd iz aplikacije za autentifikaciju ili klikni na **Umesto toga koristi rezervni kod**
4. Po želji označi **Ne pitaj ponovo u ovom pregledaču** da preskočiš 2FA pri sledećim prijavama na ovom uređaju (pogledaj [Pouzdani uređaji](#trusted-devices))
5. Klikni na **Potvrdi**

![Drugi korak prijave, sa unosom koda iz aplikacije za autentifikaciju](images/2fa-login.png)

### Rezervni kodovi

Kad uključiš 2FA, Troškovnik generiše **12 jednokratnih rezervnih kodova**. Koristi ih ako izgubiš pristup aplikaciji za autentifikaciju.

![Rezervni kodovi prikazuju se samo jednom, posle uključivanja 2FA](images/2fa-backup-codes.png)

- Svaki kôd čine dve grupe od po četiri heksadecimalna znaka (na primer `a1b2-c3d4`)
- Kodovi se prikazuju **samo jednom**, pri generisanju. Izaberi **Kopiraj kodove** ili **Preuzmi** i čuvaj ih na bezbednom mestu
- Svaki kôd možeš upotrebiti samo jednom. Posle upotrebe trajno se uklanja
- Tokom provere 2FA klikni na **Umesto toga koristi rezervni kod** da ga uneseš. Posle takve prijave Troškovnik te podseća da zameniš izgubljenu aplikaciju za autentifikaciju pomoću opcije **Resetuj 2FA**.
- Za nove rezervne kodove idi na **Podešavanja > Bezbednost > Rezervni kodovi** i klikni na **Generiši nove kodove**. Za potvrdu unesi važeći šestocifreni kôd. Time se poništavaju svi postojeći rezervni kodovi.

> **Napomena o bezbednosti:** U bazi se čuvaju samo heš vrednosti rezervnih kodova dobijene pomoću bcrypt-a. Kôd u čitljivom obliku se ne čuva na serveru.

![Odeljak Bezbednost sa uključenom 2FA, rezervnim kodovima i pouzdanim uređajima](images/settings-security-2fa.png)

### Resetovanje 2FA

Opcija **Resetuj 2FA** omogućava da zameniš aplikaciju za autentifikaciju. Koristi je ako je neko možda došao do aplikacije ili rezervnih kodova, ili ako kodovi više ne rade (na primer posle promene tajnog ključa servera). Unesi **Lozinku naloga** i kôd iz aplikacije za autentifikaciju ili rezervni kôd ako aplikacija više ne radi. Trenutna aplikacija, rezervni kodovi i pouzdani uređaji prestaju da važe. Troškovnik te odjavljuje sa svih ostalih uređaja, pa odmah podešavaš novu aplikaciju za autentifikaciju.

Ako izgubiš i aplikaciju i rezervne kodove, administrator može da ti resetuje 2FA u odeljku [Upravljanje korisnicima](#user-management).

### Isključivanje 2FA

1. Idi na **Podešavanja > Bezbednost**
2. Klikni na **Isključi 2FA**
3. Za potvrdu unesi važeći šestocifreni kôd ili jedan od rezervnih kodova

### Obavezna 2FA

Administrator može da zahteva dvofaktorsku autentifikaciju za celu instalaciju. Ovo podešavanje nije dostupno u [Troškovniku za Windows](windows.md#what-the-windows-app-cannot-do) ni za [macOS](macos.md#what-the-mac-app-cannot-do), jer te verzije nemaju podešavanja servera:

```bash
FORCE_2FA=true
```

Kad je opcija uključena, novi nalog mora da podesi 2FA pre korišćenja Troškovnika. U odeljku Bezbednost piše **Obavezno po nalogu administratora**. 2FA može da se resetuje, a isključivanje je onemogućeno. Pri OIDC prijavi provajder identiteta mora da potvrdi da je obavljena višefaktorska autentifikacija (preko tvrdnji `amr` ili `acr`). Bez te potvrde prijava se odbija, jer se 2FA u aplikaciji ne primenjuje na SSO naloge.

Na širim ekranima, pored obrasca za prijavu prikazuje se snimak aplikacije sa oznakom **Primer podataka**. Da sakriješ ceo panel, recimo na deljenoj instanci, postavi `AUTH_BRAND_PANEL=false`. Ekran za prijavu tada prikazuje samo obrazac u jednoj koloni.

---

## Pouzdani uređaji

Pri prijavi uz 2FA možeš da označiš uređaj kao pouzdan. Pri sledećim prijavama na tom uređaju Troškovnik neće tražiti TOTP kôd.

Da označiš uređaj kao pouzdan, pri prijavi uz 2FA izaberi **Ne pitaj ponovo u ovom pregledaču**. Uređaj ostaje pouzdan 14 dana. Na spisku vidiš kada taj rok ističe za svaki uređaj.

### Upravljanje pouzdanim uređajima

1. Idi na **Podešavanja > Bezbednost**
2. Pomeri se do odeljka **Pouzdani uređaji**
3. Na spisku vidiš adresu sa koje se svaki uređaj prijavio, datum dodavanja, poslednje korišćenje i datum isteka. Uređaj koji koristiš označen je kao **Trenutni**
4. Klikni na **Opozovi** za jedan uređaj ili **Opozovi sve** za sve uređaje

Ako opozoveš sve uređaje, pri sledećoj prijavi moraćeš da uneseš 2FA kôd, sa kog god uređaja da se prijaviš.

![Spisak pouzdanih uređaja](images/trusted-devices.png)

> **Napomena o bezbednosti:** U bazi se čuvaju SHA-256 heš vrednosti tokena pouzdanih uređaja. Sam token se čuva samo u kolačiću pregledača.

---

## Upravljanje lozinkom

### Promena lozinke

1. Idi na **Podešavanja > Bezbednost**
2. Unesi **Trenutnu lozinku**
3. Unesi i potvrdi novu lozinku (**Nova lozinka**, **Potvrda nove lozinke**)
4. Klikni na **Promeni lozinku**

Lozinka mora da ima najmanje 12 znakova i da sadrži veliko slovo, malo slovo, broj i specijalni znak.

Promena lozinke odmah opoziva sve postojeće tokene za osvežavanje i odjavljuje te iz svih ostalih sesija.

Ako ti je administrator dodelio privremenu lozinku, Troškovnik traži da je promeniš (**Promeni lozinku**) pre nego što nastaviš.

### Provera kompromitovanih lozinki

Troškovnik proverava nove lozinke u bazi [Have I Been Pwned](https://haveibeenpwned.com/) kako bi sprečio korišćenje lozinki koje su poznate iz prethodnih curenja podataka.

- Provera se obavlja pri **registraciji** i **resetovanju lozinke**
- Koristi se HIBP API sa k-anonimnošću i šalje se samo prvih pet znakova heš vrednosti lozinke
- Ako je lozinka pronađena u evidenciji curenja podataka, prikazuje se poruka: *„Ova lozinka je pronađena u curenju podataka. Izaberi drugu lozinku.“*
- Ako HIBP servis nije dostupan, aplikacija dopušta unos lozinke

### Zaboravljena lozinka

> [!NOTE]
> **Troškovnik za Windows i macOS:** resetovanje lozinke e-poštom nije dostupno, jer aplikacija ne može da šalje e-poštu. Administrator može da postavi novu lozinku drugom korisniku u odeljku **Administracija > Upravljanje korisnicima**. Svoju lozinku čuvaj u menadžeru lozinki.

1. Na stranici za prijavu klikni na **Zaboravljena lozinka?**
2. Unesi adresu e-pošte i klikni na **Pošalji vezu za resetovanje**
3. U sandučetu potraži poruku sa linkom za resetovanje
4. Otvori link i postavi novu lozinku

> **Napomena o bezbednosti:** U bazi se čuvaju SHA-256 heš vrednosti tokena za resetovanje lozinke. Token ističe posle unapred određenog vremena.

---

## Zaključavanje naloga

Troškovnik automatski zaključava nalog da ga zaštiti od uzastopnih pokušaja pogađanja lozinke.

| Podešavanje | Vrednost |
|---------|-------|
| **Najviše neuspelih pokušaja** | 5 uzastopnih neuspelih pokušaja |
| **Početno trajanje zaključavanja** | 30 minuta |
| **Produženje** | Udvostručuje se pri svakom sledećem zaključavanju (30, 60, 120 minuta), do 4 sata |

### Kako radi

1. Posle **5 uzastopnih neuspelih pokušaja prijave** nalog se zaključava
2. Trajanje se udvostručuje pri svakom sledećem zaključavanju, do gornje granice:
   - Prvo zaključavanje (5 neuspelih pokušaja): 30 minuta
   - Drugo (10 neuspelih pokušaja): 60 minuta
   - Treće (15 neuspelih pokušaja): 120 minuta
   - Četvrto i naredna: 4 sata
3. Posle 24 sata od isteka zaključavanja poništava se produženje, pa se sledeći neuspeh računa kao prvi
4. Ako je slanje e-pošte podešeno, vlasnik naloga dobija obaveštenje o zaključavanju
5. Uspešna prijava poništava broj neuspelih pokušaja i uklanja zaključavanje
6. Pokušaji se broje po nalogu, pa se sabiraju i kad stižu sa različitih mrežnih adresa

Deset uzastopnih pogrešnih dvofaktorskih kodova takođe zaključava nalog na 30 minuta.

### Prijava tokom zaključavanja iz pregledača koji već koristiš

Svako ko zna tvoju adresu e-pošte može da izazove zaključavanje unosom pogrešnih lozinki. Zato pregledač iz kog se prijaviš pamti tvoj nalog 180 dana. Dok je nalog zaključan zbog pogrešnih lozinki, iz tog pregledača i dalje možeš da se prijaviš ispravnom lozinkom. Ta prijava ostavlja zaključavanje na snazi za ostale pregledače.

- Tokom zaključavanja u tom pregledaču imaš do 10 pogrešnih pokušaja dnevno. Posle toga i on je blokiran dok ne prođe ceo dan bez pokušaja prijave iz njega.
- Promena ili resetovanje lozinke briše zapamćeni nalog iz svih pregledača.
- Zaključavanje zbog pogrešnih dvofaktorskih kodova važi za sve pregledače.

> **Napomena:** Pokušaj prijave na nepostojeći nalog prikazuje opštu poruku „Neispravni podaci za prijavu“, bez otkrivanja da li nalog postoji.

---

## Jedinstvena prijava (OIDC)

> [!NOTE]
> **Troškovnik za Windows i macOS:** jedinstvena prijava nije dostupna, jer zahteva podešavanja servera. Koristi lozinku uz dvofaktorsku autentifikaciju.

Troškovnik podržava OpenID Connect (OIDC) za jedinstvenu prijavu preko provajdera identiteta.

### Podržani provajderi

- Authentik
- Authelia
- Pocket-ID
- Svaki provajder koji podržava OpenID Connect

### Podešavanje

OIDC se podešava preko promenljivih okruženja:

```bash
OIDC_ISSUER_URL=https://your-identity-provider.com   # the provider's base URL, not its .well-known URL
OIDC_CLIENT_ID=troskovnik
OIDC_CLIENT_SECRET=your-client-secret
OIDC_CALLBACK_URL=https://troskovnik.example.com/api/v1/auth/oidc/callback
```

Kada podesiš OIDC, na stranici za prijavu pojaviće se dugme **Prijavi se putem SSO**, a na stranici za registraciju **Registruj se putem SSO**. Preko `OIDC_PROVIDER_NAME` možeš da navedeš ime provajdera koje će se pojaviti na tim dugmadima. Na primer, `OIDC_PROVIDER_NAME=Pocket-ID` prikazuje **Prijavi se putem Pocket-ID**.

![OIDC prijava](images/oidc-login.png)
<!-- Snimak ekrana: Stranica za prijavu sa dugmetom „Prijavi se putem SSO“ ispod uobičajenog obrasca -->

| Promenljiva | Podrazumevano | Dejstvo |
|----------|---------|--------|
| `LOCAL_AUTH_ENABLED` | `true` | Postavi na `false` da dozvoliš samo SSO prijavu, bez obrasca za adresu e-pošte i lozinku |
| `REGISTRATION_ENABLED` | `true` | Postavi na `false` da isključiš registraciju novih naloga |
| `OIDC_PROVIDER_NAME` | nije podešeno | Na dugmadima za prijavu prikazuje ime provajdera (do 40 znakova) umesto „SSO“ |
| `OIDC_ALLOW_PASSWORD_LOGIN` | `false` | SSO nalozima koji imaju lokalnu lozinku dozvoljava prijavu tom lozinkom kada provajder identiteta nije dostupan. Uključi 2FA na tim nalozima da lozinka ne bude jedini faktor. |
| `OIDC_REQUIRE_VERIFIED_EMAIL` | `true` | Prihvata adresu e-pošte od provajdera samo ako je potvrđena tvrdnjom `email_verified`. SSO prijava se tada povezuje s postojećim nalogom sa lozinkom tek posle potvrde e-poštom (potreban je SMTP). Isključi samo ako veruješ da provajder pouzdano proverava vlasništvo nad adresom. |

Administrator može da vrati SSO nalog na lokalnu prijavu opcijom **Prekini SSO vezu** u odeljku [Upravljanje korisnicima](#user-management).

---

## Lični pristupni tokeni (PAT)

Lični pristupni tokeni daju pristup API-ju spoljnim integracijama, kao što su MCP klijenti i tvoje skripte koje pozivaju REST API Troškovnika. Tokenima upravljaš u odeljku **Podešavanja > API pristup**.

![Odeljak API pristup sa URL-om MCP servera](images/settings-api-access.png)

### Opsezi tokena

Svaki token ima jedan ili više opsega koji određuju šta može da uradi:

| Opseg | Opis |
|-------|-------------|
| **Čitanje** | Pregled računa, transakcija, kategorija, primalaca i finansijskih izveštaja |
| **Pisanje** | Dodavanje transakcija, primalaca i kategorija, kao i izmena i brisanje resursa |

Server proverava opsege pri svakom zahtevu. Za izmene je potreban opseg **Pisanje**. Ako token treba i da čita i da menja podatke, dodeli mu oba opsega. OAuth/MCP klijenti koriste ista dva opsega, pa možeš da dodeliš samo opsege koje server prepoznaje.

### Pravljenje tokena

1. Idi na **Podešavanja > API pristup**
2. Klikni na **Napravi token**
3. Unesi **Naziv tokena** (na primer *Claude Desktop*), izaberi bar jedan opseg i podesi **Isticanje**: **30 dana**, **90 dana** (podrazumevano), **1 godina** ili **Bez isticanja** (token važi dok ga ne opozoveš)
4. Klikni na **Napravi token**. Pošto token omogućava pristup nalogu bez prijave, Troškovnik prvo traži da potvrdiš identitet lozinkom, kodom iz aplikacije za autentifikaciju ili ponovnom prijavom kod provajdera identiteta.
5. Kopiraj token iz dijaloga **Token je napravljen**. Prikazuje se samo jednom.

![Dijalog za pravljenje API tokena](images/settings-api-token-dialog.png)

Odeljak prikazuje i **URL MCP servera** za ovu instancu, uz dugme **Kopiraj**, za podešavanje klijenata kao što su Claude Code ili Claude Desktop. Na spisku za svaki token vidiš kada je napravljen, kada ističe i kada je poslednji put korišćen.

### Životni ciklus tokena

- Tokeni počinju prefiksom `pat_` radi lakšeg prepoznavanja
- Ceo token prikazuje se **samo jednom**, pri pravljenju
- U bazi se čuvaju SHA-256 heš vrednosti tokena
- Tokeni ističu posle 90 dana ako ne izabereš drugi rok. Opcija **Bez isticanja** je dostupna, a podrazumevani rok je uvek ograničen
- Token možeš u bilo kom trenutku da opozoveš opcijom **Opozovi** u podešavanjima. Odmah prestaje da radi i prekidaju se MCP veze koje ga koriste
- Token se odbija ako je nalog njegovog vlasnika zaključan ili onemogućen

### Korišćenje tokena sa REST API-jem

Token omogućava skripti pristup REST API-ju bez interaktivne prijave. Radi isto bilo da se na svoj nalog prijavljuješ lozinkom, lozinkom uz dvofaktorsku autentifikaciju, jedinstvenom prijavom ili pristupnim ključem. Pošalji token kao bearer zaglavlje:

```bash
curl -H "Authorization: Bearer pat_..." https://troskovnik.example.com/api/v1/portfolio/summary
```

- Token sa opsegom **Čitanje** može da preuzima podatke (zahtevi GET). Token sa opsegom **Pisanje** može da dodaje, menja i briše (POST, PUT, PATCH, DELETE). Nekoliko POST zahteva samo izračunava rezultat, recimo pretraga ili pregled, pa radi sa opsegom **Čitanje**.
- Ako opseg ne dozvoljava zahtev ili oblast nije dostupna tokenima, server vraća `403`. Za pogrešan, istekao ili opozvan token vraća `401`.
- CSRF zaglavlje nije potrebno. Token uvek deluje u tvoje ime, bez preuzimanja identiteta osobe sa kojom deliš račune.
- Korišćenje tokena se ne računa kao tvoja aktivnost, pa skripta ne odlaže rok za [hitni pristup](emergency-access.md).
- Spiskovi koji se vraćaju po stranicama (transakcije, investicione transakcije, obrisane transakcije, garancije) primaju parametre `page` i `limit`. `limit` je veličina stranice, ceo broj od 1 do 10.000. Ako ga izostaviš, dobijaš uobičajenih 50 redova po stranici. Za dugu istoriju zatraži veću stranicu da smanjiš broj zahteva. Prevelik `limit` dobija odgovor `400`. Za još redova zatraži sledeću vrednost `page`. Odeljak `pagination` u odgovoru prikazuje trenutnu stranicu, njenu veličinu, ukupan broj redova koji odgovaraju upitu i da li ih ima još.

Tokeni pokrivaju finansijske podatke: račune, transakcije, kategorije, primaoce, oznake, hartije od vrednosti i investicije, budžete, izveštaje, zakazane transakcije, valute, uvoz, priloge, garancije, beleške, pravila, obaveštenja i pitanja i uvide AI pomoćnika. Moraš da se prijaviš za prijavu i podatke za prijavu, profil i podešavanja, administraciju, zajednički pristup (delegiranje), hitni pristup, rezervne kopije, vraćanje i izvoz, MCP prosleđivanje, push pretplate, podešavanja AI provajdera i odobravanje AI radnji, sinhronizaciju banaka, pristup poštanskom sandučetu, zajedničke troškove i povezivanje aplikacija. Prijavu traže i pojedine radnje u podržanim oblastima: grupna izmena i brisanje transakcija, poništavanje i ponavljanje radnji, odobravanje pravila za obradu računa iz e-pošte, promena vrste obaveštenja, odbacivanje svih obaveštenja, pokretanje uvoza iz Microsoft Money-ja, AI pretraga kontakta za primaoca i administratorska dopuna istorijskih cena i kurseva.

> **Napomena o bezbednosti:** Čuvaj token kao lozinku. Radi bez drugog faktora. Napravi zaseban token po skripti ili aplikaciji da možeš da opozoveš jedan bez prekidanja ostalih. Dodeli mu potreban opseg (**Čitanje** ako skripta ne menja podatke), drži ga van repozitorijuma i zajedničkih razgovora i opozovi ga kada prestaneš da ga koristiš.

Za integraciju sa MCP-om pogledaj [AI > MCP server](ai.md#mcp-server).

## Povezane aplikacije

U odeljku **Podešavanja > Povezane aplikacije** vidiš sve aplikacije kojima si na ekranu za saglasnost dozvolio pristup nalogu, na primer Claude Desktop ili drugi MCP klijent dodat kao konektor. Aplikacije se same registruju kod Troškovnika i njihova imena se ne proveravaju. Zato svaki red počinje adresom na koju se šalju odobrenja aplikaciji, pa tek onda sledi njeno ime.

![Odeljak Povezane aplikacije sa adresom, nazivom, opsezima i dugmetom Opozovi](images/settings-connected-apps.png)

Za svaku aplikaciju prikazuje se:

- **Adresa** na koju aplikacija prima odobrenja, na primer `https://claude.ai` ili `http://127.0.0.1:...` za aplikaciju na tvom računaru. Oznaka *Registracija je istekla* znači da je Troškovnik zaboravio registraciju zbog neaktivnosti. Aplikacija se pri narednom povezivanju ponovo registruje.
- **Prijavljeni naziv** koji je aplikacija navela pri registraciji.
- **Opsezi** **Čitanje**, **Pisanje** ili oba.
- Datum povezivanja, vreme poslednje upotrebe i rok do kog aplikacija ima pristup ako ga ponovo ne odobriš.

Klikni na **Opozovi** i potvrdi da odmah ukineš pristup aplikaciji. Njeni tokeni prestaju da rade odmah. Ako želiš ponovo da je koristiš, poveži je iz same aplikacije. Ostale aplikacije, API tokeni i lozinka i dalje važe.

> **Sumnjaš u neku aplikaciju?** Ako ne prepoznaješ adresu, opozovi pristup. Ako link otvori ekran za saglasnost Troškovnika, a ti nisi pokrenuo povezivanje, u pitanju je pokušaj krađe podataka bez obzira na prikazano ime.

---

## Vođene ture

Troškovnik nudi kratke ture koje te kroz aplikaciju provode kroz njene funkcije. U odeljku **Podešavanja > Vođene ture** nalaze se sve ture, grupisane po oblastima (Prvi koraci, Transakcije, Investicije, Izveštaji, Podešavanja). Za svaku vidiš broj koraka, verziju u kojoj je dodata i da li si je završio, prekinuo ili još nisi otvorio.

![Stranica Vođene ture](images/settings-guided-tours.png)

- **Pokreni** pokreće turu. **Ponovi** pokreće već završenu turu
- Pritisni **Escape** da u bilo kom trenutku prekineš turu. Kasnije je možeš nastaviti sa ove stranice
- Ako tura zahteva podatke koje još nemaš, prikazaće poruku, na primer *„Prvo dodaj račun. Ova tura pokazuje kako da evidentiraš transakciju.“*
- **Poništi napredak tura**, u odeljku **Počni ispočetka**, briše zabeleženi napredak, pa se ture ponovo nude sa kontrolne table i posle ažuriranja

Ture su dostupne i sa kontrolne table, ekrana Prvi koraci i iz beleški Šta je novo posle nadogradnje.

U odeljku Prvi koraci, posle uvoda sledi tura **Kako da najbolje iskoristiš Troškovnik**. Pokazuje funkcije koje je lako prevideti i omogućava da isprobaš svaku na njenom mestu. Obuhvata **Pretragu primalaca** u podešavanjima, gde se uključuje Google Places (sa 1.000 besplatnih pretraga mesečno), stranicu **Računi iz e-pošte** i njene kartice, polja za skraćenice kod novog primaoca i nove kategorije, kao i polje **Datum** u novoj transakciji. Tu možeš da upišeš datum poput *Apr 5* i isprobaš prečice, brzo popunjavanje i kalkulator iznosa. Tura obuhvata i **Brzo dodavanje** (na primer unos *12.50 coffee yesterday*), stranicu **Pravila**, nedavne izmene iza ikonice sata u zaglavlju uz **Poništi** i **Ponovi**, kao i paletu komandi koju otvaraš pretragom u zaglavlju ili kombinacijom **Ctrl+K**. Unos se upisuje samo ako ga sačuvaš. Tura prelazi na sledeći korak kada zatvoriš obrazac ili dijalog. Ako nemaš račun, saveti za obrazac transakcije prikazuju se u karticama, a korak Brzo dodavanje se preskače. Tura se završava ovde, uz **Vođene ture**. Opširniji saveti imaju link koji otvara deo vodiča u panelu pomoći ili pokreće posebnu turu za tu funkciju. Otvaranjem linka završavaš trenutnu turu, koju možeš ponovo da pokreneš sa ove stranice.

---

## Pomoć i podrška

U odeljku **Podešavanja > Pomoć i podrška** nalaze se mesta na kojima možeš da dobiješ pomoć:

![Kartica Pomoć i podrška u podešavanjima](images/settings-help.png)

| Link | Čemu služi |
|------|------------|
| **Napravi rezervnu kopiju za podršku** | Šifrovana kopija tvojih podataka bez identifikacionih podataka, namenjena održavaocu (pogledaj ispod) |
| **GitHub** | Izvorni kôd |
| **Otvori problem** | Prijavi grešku ili predloži novu funkciju |
| **Diskusije** | Postavi pitanje i podeli ideje sa zajednicom |
| **Dokumentacija** | Ovi vodiči u panelu pomoći (pogledaj [Pomoć u aplikaciji](getting-started.md#getting-help-in-the-app)). Opcija **Otvori na troskovnik.local** pored otvara iste vodiče u novoj kartici pregledača |

Na većini stranica, pored naslova je ikonica pomoći koja otvara odgovarajući deo ove dokumentacije u panelu pomoći.

### Rezervna kopija za podršku

Pomoću **rezervne kopije za podršku** održavalac može da ponovi grešku iz tvoje prijave bez pristupa tvojim ličnim finansijskim podacima. To je uobičajena rezervna kopija iz koje su uklonjeni identifikacioni podaci:

- **Imena su maskirana**, uz zadržavanje prva i poslednja dva znaka
- **Beleške, opisi i brojevi računa se uklanjaju**
- **Evidencija obrisanih transakcija se izostavlja**, jer sadrži slobodan tekst i potpunu kopiju svakog reda
- **Svi privatni iznosi množe se istim skrivenim faktorom**, a javne vrednosti (devizni kursevi, cene hartija od vrednosti i kamatne stope) zadržavaju se kako bi podaci i dalje ispravno funkcionisali
- **Datumi, učestalost i struktura se zadržavaju**, što omogućava da se greška ponovi
- Datoteka je **uvek šifrovana** lozinkom prikazanom u dijalogu i vraća se kao svaka druga rezervna kopija

![Dijalog rezervne kopije za podršku](images/settings-support-backup.png)

Opcije pre generisanja:

| Opcija | Opis |
|--------|-------------|
| **Odeljci za uključivanje** | Investicije, zakazane transakcije, budžete, izveštaje i projekcije, mapiranja kolona za uvoz i podešavanja automatskih rezervnih kopija |
| **Uključi istoriju cena i podele hartija od vrednosti** | Podrazumevano je isključeno. Puna istorija cena ili datumi podela poklapaju se sa javnim tržišnim podacima i mogu da otkriju maskiranu berzansku oznaku. Uključi samo ako je greška vezana za cene, podele ili vrednovanje |
| **Ograniči na određene račune** | Ostavi sve neoznačeno da uključiš sve račune. Ako izabereš samo neke, uključiće se i povezani računi i primaoci. |
| **Period (opciono)** | Opciono. Početna stanja se prilagođavaju kako bi se skraćena kopija i dalje mogla usaglasiti. |
| **Množilac iznosa** | Bilo koji broj veći od 1 koji nije ceo. **Generiši ponovo** bira novi. |
| **Lozinka za šifrovanje** | Unapred je popunjena. **Generiši ponovo** bira novu, a možeš da upišeš i svoju od najmanje osam znakova. Troškovnik će pre pravljenja kopije tražiti da potvrdiš da si je sačuvao. Lozinka se nigde ne čuva i ne može da se povrati. |

**Pregled** prikazuje primer pre i posle maskiranja, tako da možeš da vidiš šta će održavalac dobiti.

> **Nemoj da deliš množilac.** Pomoću njega mogu da se izračunaju prvobitni iznosi. Lozinku za šifrovanje pošalji drugim kanalom od onog kojim si poslao datoteku.
>
> Maskiranje smanjuje rizik od slučajnog otkrivanja. Neko ko te već poznaje može prepoznati tvoje podatke po sačuvanim datumima, učestalosti i strukturi.

---

## O aplikaciji

U odeljku **Podešavanja > O aplikaciji** vidiš podatke o ovoj instalaciji:

![Odeljak O aplikaciji](images/settings-about.png)

| Stavka | Opis |
|------|-------------|
| **Verzija** i **Verzija API-ja** | Verzije veb aplikacije i servera. Klikni na verziju da pročitaš napomene uz izdanje. Ako se razlikuju, Troškovnik prikazuje upozorenje. To obično znači da je nadogradnja završena samo delimično i da servis sa starijom verzijom treba ponovo pokrenuti ili nadograditi. |
| **Ažuriranja** | Da li postoji novije izdanje, sa linkom do njega. Na serveru se podešava preko `UPDATE_CHECK_ENABLED`. |
| **Šta je novo** | Napomene uz ovu verziju, dostupne u aplikaciji |
| **Sva izdanja** | Sva izdanja i njihove napomene na GitHub-u |
| **Licenca** | Troškovnik je slobodan softver pod licencom GNU AGPL v3 |
| **Bezbednosna politika** | Kako da poverljivo prijaviš ranjivost |
| **Kopiraj dijagnostiku** | Kopira verziju, podatke o pregledaču i lokalizaciji za prijavu greške |

---

## Veza sa serverom

Ako server Troškovnika postane nedostupan, na primer tokom ponovnog pokretanja ili zbog problema sa mrežom, aplikacija to automatski otkriva i prikazuje obaveštenje.

### Kako radi

1. Kada neki API poziv dobije **status 502** ili **izostane odgovor** (greška na mreži), aplikacija prelazi u režim rada bez veze sa serverom
2. Na vrhu stranice pojavljuje se crveno obaveštenje: *„Veza je prekinuta. Server nije dostupan. Pokušaj se automatski ponavlja...“*
3. Aplikacija svakih **5 sekundi** proverava stanje servera preko adrese `/health/live`
4. Kada server uspešno odgovori, stranica se automatski učitava ponovo

Tokom privremenog prekida veze ostaješ prijavljen. Aplikacija prikazuje stanje veze i sama nastavlja normalan rad kad se veza vrati.

---

## Arhitektura bezbednosti

Troškovnik primenjuje sledeće mere zaštite:

### Autentifikacija

| Funkcija | Primena |
|---------|---------------|
| **Heširanje lozinki** | bcrypt sa podešenim brojem krugova |
| **Provera kompromitovanih lozinki** | HaveIBeenPwned API sa k-anonimnošću pri registraciji i resetovanju lozinke |
| **Zaključavanje naloga** | Posle pet neuspelih pokušaja, uz eksponencijalno produženje do četiri sata |
| **Pristupni tokeni** | JWT koji ističe posle 15 minuta |
| **Tokeni za osvežavanje** | Tokeni se menjaju i grupišu tako da se otkrije ponovna upotreba. Važe jedan dan ili `REMEMBER_ME_DAYS` dana (podrazumevano 30) uz „Ostani prijavljen“. |
| **Šifrovanje TOTP-a** | Jedinstvena vrednost salt za svakog korisnika (nije deljena tajna) |
| **Rezervni 2FA kodovi** | 12 jednokratnih kodova, zaštićenih pomoću bcrypt-a, generisanih pri podešavanju 2FA |
| **Pouzdani uređaji** | Važe 14 dana, tokeni se čuvaju kao SHA-256 heš vrednosti i mogu da se opozovu |
| **Lični pristupni tokeni** | Opsezi čitanja i pisanja, podrazumevano važe 90 dana, čuvaju se kao SHA-256 heš vrednosti i mogu da se opozovu. Dostupne su REST API rute za podatke, a prijava, administracija, rezervne kopije i deljenje zahtevaju korisničku sesiju |
| **Ograničenje učestalosti zahteva** | 100 zahteva u minutu za celu aplikaciju, 3–5 zahteva na 15 minuta za rute za autentifikaciju |
| **Obavezna 2FA** | `FORCE_2FA=true` zahteva 2FA. Pri OIDC prijavi provajder mora da potvrdi višefaktorsku autentifikaciju |
| **Ponovna potvrda identiteta** | Osetljive radnje, poput pravljenja pristupnog tokena i hitnog pristupa, traže tvoj najjači faktor (lozinku, TOTP ili ponovnu OIDC prijavu) i dobijaju kratkotrajan token koji važi samo za tu radnju |
| **Šifrovanje sačuvanih tajni** | `ENCRYPTION_KEY` štiti ključeve AI provajdera i Google Places, podatke za sinhronizaciju banaka, pristup sandučetu i hitni pristup, par ključeva za push i ključ za šifrovanje automatskih rezervnih kopija |

### Zaštita podataka

| Funkcija | Primena |
|---------|---------------|
| **Razdvajanje korisničkih podataka** | Svi upiti ka bazi filtriraju se po userId |
| **Provera unosa** | DTO provera dozvoljenih polja odbija nepoznata polja |
| **SQL injekcija** | Parametrizovani upiti preko TypeORM-a |
| **Zaštita na nivou reda** | Baza po želji dodatno odvaja podatke korisnika (`RLS_MODE=off\|shadow\|enforce`) |
| **XSS zaštita** | Bez dangerouslySetInnerHTML, uz zaštitu od umetanja HTML-a u e-poruke |
| **CSRF** | Provera tokena uz httpOnly kolačiće |

### HTTP bezbednosna zaglavlja

| Zaglavlje | Vrednost |
|--------|-------|
| **Content-Security-Policy** | Ograničavajući CSP sa listom dozvoljenih izvora za style-src i script-src |
| **Strict-Transport-Security** | max-age=31536000; includeSubDomains |
| **X-Content-Type-Options** | nosniff |
| **X-Frame-Options** | DENY |
| **Referrer-Policy** | strict-origin-when-cross-origin |
| **Cross-Origin-Opener-Policy** | same-origin |
| **Cross-Origin-Resource-Policy** | same-origin |
| **Permissions-Policy** | Ograničavajuća politika |


<a id="plain-http-deployments"></a>

#### Instalacije preko nešifrovanog HTTP-a

Ako Troškovnik koristiš preko običnog HTTP-a bez obrnutog proksija kao što je Traefik, postavi promenljivu okruženja `DISABLE_HTTPS_HEADERS` na `true`:

```bash
DISABLE_HTTPS_HEADERS=true
```

Ovo isključuje dva zaglavlja koja zahtevaju HTTPS za ispravan rad:
- **Strict-Transport-Security (HSTS)** nalaže pregledačima da koriste HTTPS. Preko HTTP-a se ne primenjuje
- **Cross-Origin-Opener-Policy (COOP)** može izazvati probleme u instalacijama koje rade samo preko HTTP-a

Isključuje i oznaku `Secure` na kolačićima za autentifikaciju da bi radili preko običnog HTTP-a.

> **Za produkciju preko HTTPS-a ostavi ovo isključeno.** Podesi ga samo ako aplikacija ne može da koristi HTTPS.

### Ključ za šifrovanje

> [!NOTE]
> **Troškovnik za Windows i macOS:** ključ se pravi pri prvom pokretanju i čuva šifrovan za tvoj korisnički nalog. Sačuvaj kopiju opcijom **Izvezi ključ za oporavak...** u meniju ikonice Troškovnika ([Windows](windows.md#the-recovery-key), [macOS](macos.md#the-recovery-key)).

Sve što Troškovnik čuva u šifrovanom obliku štiti jedna tajna vrednost instalacije. To obuhvata API ključeve AI provajdera i Google Places, podatke za sinhronizaciju banaka, pristup sandučetu i hitni pristup, par ključeva za push i ključ za šifrovanje automatskih rezervnih kopija:

```bash
ENCRYPTION_KEY=  # minimum 32 characters; generate with: openssl rand -hex 32
```

Podešavanje ključa se **snažno preporučuje i biće obavezno u budućem izdanju**. Trenutno se server pokreće i bez ključa i pri svakom pokretanju prikazuje upozorenje. Dok ključ nije podešen, automatske rezervne kopije čuvaju se **bez šifrovanja**. Čuvanje ključeva AI provajdera i Google Places i podataka za sinhronizaciju banaka nije dostupno, a hitni pristup i push pregledača se ne mogu uključiti.

> **Čuvaj ovu vrednost na sigurnom i koristi isti ključ.** Promena ili gubitak ključa ostavlja već sačuvane tajne nečitljivim. Automatske rezervne kopije se zaustavljaju dok se svaki korisnik ponovo ne prijavi. Napravi kopiju na mestu gde čuvaš ostale tajne instalacije.

`ENCRYPTION_KEY` se ranije zvao `AI_ENCRYPTION_KEY`. Instalacija i dalje čita staro ime i daje mu prednost ako su oba podešena, pa se postojeća instalacija nadograđuje sa istim ključem. Za prelazak na novo ime koristi *istu* vrednost u `ENCRYPTION_KEY`.

---

## Zajednički pristup (delegirani korisnici)

U Troškovniku drugoj osobi možeš da dozvoliš ograničen pristup svojim računima bez deljenja lozinke. Delegirani korisnici imaju svoje podatke za prijavu i vide samo račune, odeljke i deljene podatke koje izričito odobriš. Dok pregledaju tvoje podatke, vide stalnu traku „Pregled: [Tvoje ime]“ sa opcijom za promenu naloga koji pregledaju.

Idi na **Podešavanja > Zajednički pristup** da pozoveš delegiranog korisnika, odrediš dozvole po računu i odeljku, resetuješ njegovu lozinku ili ukineš pristup.

Za detaljna uputstva o pozivu, karticama dozvola, prikazu delegiranom korisniku i korišćenju zajedničkog pristupa uz 2FA pogledaj stranicu [Zajednički pristup](shared-access.md).

---

## Hitni pristup

Hitni pristup daje izabranim pouzdanim kontaktima mogućnost da preuzmu tvoj nalog ako se duže vreme ne prijaviš. Namenjen je situacijama kada ne možeš da upravljaš svojim poslovima, a partneru, članu porodice ili izvršiocu testamenta treba pristup tvojim finansijskim podacima.

Idi na **Podešavanja > Hitni pristup** da uključiš funkciju, dodaš kontakte, postaviš rokove neaktivnosti i po želji napišeš šifrovanu poruku koju će kontakti pročitati kada preuzmu pristup.

Uputstvo za dodelu i preuzimanje pristupa, šifrovanu poruku, ponovnu potvrdu identiteta i poništavanje slučajno dodeljenog pristupa nalazi se na stranici [Hitni pristup](emergency-access.md).

---

## Rezervne kopije i vraćanje

U odeljku **Podešavanja > Rezervna kopija i vraćanje** možeš ručno da izvezeš i vratiš svoje podatke. Zakazane automatske kopije podešava administrator u odeljku [Administracija > Rezervne kopije](#automatic-backups-admin). Kompletno uputstvo je na stranici [Rezervne kopije i vraćanje](backup-and-restore.md).

---

## Opasna zona

Odeljak **Opasna zona** na dnu **Podešavanja** omogućava da trajno obrišeš finansijske podatke ili ceo korisnički nalog.

![Odeljak Opasna zona](images/settings-danger-zone.png)

### Brisanje podataka

**Brisanje podataka** uklanja tvoje finansijske podatke i zadržava korisnički nalog. Ovo je korisno, na primer, pri prelasku sa [Quicken-a](importing-from-quicken.md) ili [Microsoft Money-ja](importing-from-microsoft-money.md). Ako uvoz nije uspeo kako si očekivao, možeš da obrišeš podatke i počneš ispočetka uz isti nalog i podešavanja.

Otvori **Podešavanja**, pomeri se do odeljka **Opasna zona** i klikni na **Obriši podatke...**. Odeljak se proširuje i prikazuje šta će biti obrisano, pa traži potvrdu.

![Potvrda brisanja podataka sa dodatnim opcijama](images/settings-delete-data.png)


<a id="what-is-always-deleted"></a>

#### Šta se uvek briše

Pri brisanju podataka uvek se uklanjaju:

- Sve transakcije i njihove podele
- Sve zakazane i ponavljajuće transakcije
- Sve hartije od vrednosti, njihove cene, pozicije i investicione transakcije
- Svi budžeti, budžetski periodi, kategorije i upozorenja o budžetu
- Mesečni pregledi stanja računa (snimci neto vrednosti)
- Prilagođeni izveštaji
- [Sačuvani filteri](transactions.md#saved-filters)
- Oznake
- Sačuvana mapiranja kolona za uvoz
- Istorija radnji (poništavanje i ponavljanje)
- Evidencija [obrisanih transakcija](transactions.md#deleted-transactions)
- AI uvidi i evidencija korišćenja
- Pravila transakcija
- Finansijske institucije


<a id="optional-deletions"></a>

#### Opciono brisanje

Po želji možeš da obrišeš i:

| Opcija | Šta radi |
|--------|-------------|
| **Računi** | Briše sve finansijske račune, kao i izveštaje o investicijama i Monte Karlo scenarije koji navode račun. Oni bez računa ostaju. Ako ostaviš opciju neoznačenu, računi i njihovi dokumenti se zadržavaju, stanja se vraćaju na početna, a izvodi za usaglašavanje i njihove datoteke se brišu. |
| **Kategorije** | Briše sve kategorije. Prvo uklanja veze sa kategorijama na primaocima i računima. |
| **Primaoci** | Briše sve primaoce i njihove alternativne nazive. |
| **Podešavanja valuta** | Briše sačuvana podešavanja deviznih kurseva. |

> **Savet za prelazak sa drugog programa:** Ako ponavljaš uvoz iz Quicken-a ili Microsoft Money-ja i želiš da počneš od nule, označi sve četiri opcije. Ako samo ponovo uvoziš transakcije i želiš da zadržiš strukturu računa, ostavi opciju „Računi“ neoznačenu. Stanja računa automatski se vraćaju na početna.


<a id="confirmation"></a>

#### Potvrda

- **Korisnici sa lozinkom:** Unesi lozinku i klikni na **Potvrdi brisanje podataka**
- **SSO (OIDC) korisnici:** Ponovo potvrdi identitet kod provajdera (**Ponovo potvrdi identitet i obriši**)

Brisanje se izvršava u transakciji baze. Ako dođe do greške, nijedan podatak se ne briše.

Posle brisanja, ovaj pregledač zaboravlja filtere, izabrane račune i druge izbore sa stranica, na primer filtere za primaoce i kategorije na stranici **Računi i uplate**. Tema, gustina redova, skrivene kolone, redosled sortiranja i druga podešavanja prikaza se zadržavaju. Opcija **Počni ispočetka** pri uvozu ima isto dejstvo.

### Brisanje naloga

**Brisanje naloga** trajno briše tvoj korisnički nalog i sve povezane podatke. Posle brisanja, Troškovnik te odjavljuje i preusmerava na prijavu. Brišu se i automatske rezervne kopije naloga sa trenutne lokacije na serveru. Kopije koje su već poslate na drugi uređaj i one koje su ostale na ranijoj lokaciji administrator uklanja posebno.

Otvori **Podešavanja**, pomeri se do odeljka **Opasna zona** i klikni na **Obriši nalog**.

Za potvrdu:
1. Upiši **DELETE** u polje za potvrdu
2. Unesi lozinku ili ponovo potvrdi identitet preko SSO-a
3. Klikni na **Potvrdi brisanje**

> **Napomena:** Ako si jedini administrator, prvo dodeli ulogu administratora drugom korisniku da bi mogao da obrišeš nalog.

> **Napomena:** Ako si vlasnik grupe za zajedničke troškove kojoj su se pridružili drugi članovi, prvo prenesi vlasništvo nad grupom da bi mogao da obrišeš nalog.

> **Ako imaš dozvolu za pristup tuđem nalogu:** Brišu se tvoji podaci, a podaci za prijavu i zajednički pristup koji su ti drugi dodelili ostaju. Tvoj nalog od tada služi samo za delegirani pristup. Da ga ukineš, zatraži od vlasnika da te prvo ukloni sa spiska [Zajednički pristup](shared-access.md).

---

## Administratorske funkcije

Za korisnike sa ulogom **administratora**, meni **Administracija** u zaglavlju ima tri stranice: **Upravljanje korisnicima**, **Podešavanja obaveštenja** i **Rezervne kopije**. Prvi nalog registrovan na instanci postaje administrator.

### Upravljanje korisnicima

Idi na **Administracija > Upravljanje korisnicima** da upravljaš korisnicima aplikacije.

![Stranica Upravljanje korisnicima sa spiskom naloga](images/admin-user-management.png)

Za svakog korisnika prikazuju se **Uloga**, **Provajder** prijave (lokalno ili SSO), **Status**, **Poslednja prijava** i prostor koji zauzimaju **Rezervne kopije** i **Prilozi**. Spisak možeš da sortiraš po prvih pet kolona.

Administrator može da:

- **Doda korisnika** (pogledaj ispod)
- **Promeni ulogu** izborom **Administrator** ili **Korisnik** u polju **Uloga** i potvrdom (**Unapredi u administratora** ili **Vrati u korisnika**). Svoju ulogu ne možeš da promeniš.
- **Onemogući ili omogući nalog** klikom na status **Aktivan** ili **Onemogućen**. Onemogućen korisnik ne može da se prijavi, a njegove sesije, pristupni tokeni i povezane aplikacije prestaju da rade.
- **Resetuje lozinku** i postavi privremenu lozinku, koja se prikazuje jednom. Korisnik mora da je promeni pri sledećoj prijavi. Dostupno za naloge sa prijavom lozinkom.
- **Resetuje 2FA** ako je korisnik izgubio aplikaciju za autentifikaciju i rezervne kodove. Time se isključuje njegova dvofaktorska autentifikacija, brišu se rezervni kodovi i pouzdani uređaji i prekidaju sve sesije. Korisnik zatim može da se prijavi lozinkom i ponovo podesi 2FA.
- **Prekine vezu sa SSO** i pretvori SSO nalog u lokalni uz privremenu lozinku koja se prikazuje jednom. Kasnija SSO prijava istom adresom e-pošte može ponovo da poveže nalog.
- **Obriše nalog** i njegove podatke. Ako je korisnik ujedno delegirani korisnik tuđeg naloga, njegovi podaci se brišu, a prijava i delegirani pristup ostaju.

Tvoj red označen je sa **(ti)** i nema ove radnje.

### Dodavanje korisnika

Administratori mogu da naprave nove naloge direktno na stranici Upravljanje korisnicima. Klikni na **+ Novi korisnik** da otvoriš obrazac **Dodaj korisnika**.

![Dijalog Dodaj korisnika](images/admin-add-user.png)


<a id="required-fields"></a>

#### Obavezna polja

| Polje | Opis |
|-------|-------------|
| **E-pošta** | Adresa e-pošte novog korisnika (mora biti jedinstvena) |


<a id="optional-fields"></a>

#### Opciona polja

| Polje | Opis |
|-------|-------------|
| **Ime** | Ime korisnika |
| **Prezime** | Prezime korisnika |
| **Uloga** | **Korisnik** (podrazumevano) ili **Administrator** |


<a id="credential-methods"></a>

#### Načini postavljanja podataka za prijavu

U odeljku **Pristupni podaci** izaberi jedan od tri načina za postavljanje početnih podataka, pa klikni na **Kreiraj korisnika**:

| Način | Opis |
|--------|-------------|
| **Pošalji pozivnicu e-poštom za postavljanje lozinke** | Korisnik dobija link da sam postavi lozinku. Link važi 24 sata i može da se upotrebi samo jednom. Zahteva podešen SMTP. |
| **Postavi lozinku odmah** | Unesi lozinku pri pravljenju naloga. Mora da ima najmanje 12 znakova i da sadrži veliko slovo, malo slovo, broj i specijalni znak. |
| **Generiši privremenu lozinku** | Privremena lozinka se pravi i prikazuje jednom posle pravljenja naloga. Podeli je drugim kanalom, na primer lično ili bezbednom porukom. Korisnik mora da je promeni pri prvoj prijavi. |

> **Napomena:** Poziv e-poštom je dostupan samo ako je na serveru podešen SMTP. Inače je opcija onemogućena, a podrazumevani izbor je „Postavi lozinku odmah“.


<a id="upgrading-delegate-only-users"></a>

#### Prelazak sa delegiranog na pun nalog

Ako već postoji [delegirani korisnik](shared-access.md) (osoba kojoj je odobren zajednički pristup bez punog naloga), napravi nalog sa istom adresom e-pošte. Time dobija pun nalog i zadržava sve postojeće dozvole.

### Podešavanja obaveštenja za instancu

Idi na **Administracija > Podešavanja obaveštenja** da odrediš koje kanale isporuke ova instanca Troškovnika nudi i podesiš identitet za push. Uređaji, probna obaveštenja i izbor kanala za pojedinačna obaveštenja pripadaju korisničkom nalogu i uređuju se u Podešavanjima. Administrator podešava instancu i nema pristup slanju i pregledu obaveštenja za druge korisnike.

![Administratorska stranica Obaveštenja sa kanalima i identitetom za Web Push](images/admin-notifications.png)


<a id="delivery-channels"></a>

#### Kanali isporuke

Za svaki kanal piše da li je **Uključen**, **Isključen** ili **Nedostupan**.

| Kanal | Napomene |
|---------|-------|
| **Obaveštenja u aplikaciji** | Zvonce u zaglavlju. Uvek je uključeno i čuva obaveštenje čak i kad svi ostali kanali zakažu. |
| **Push iz pregledača** | Obaveštenja stižu na telefon ili računar i kada je Troškovnik zatvoren. Firebase, Google Play i Apple Developer nalozi nisu potrebni. Opcija **Uključi push iz pregledača za ovu instancu** uključuje ili isključuje kanal za celu instancu. |
| **E-pošta** | Podsetnici za račune, pregledi budžeta i sistemska upozorenja. Kanal postaje dostupan kada se podese SMTP promenljive okruženja. |
| **ntfy i UnifiedPush** | Ista šifrovana push obaveštenja isporučuju se preko sopstvenog UnifiedPush distributera. Kanal deli par ključeva i podešavanje sa push-om iz pregledača, pa je dostupan samo dok je taj kanal uključen. |


<a id="web-push-identity"></a>

#### Identitet za Web Push

Stranica prikazuje **Otisak ključa** instance, kada je **Generisan** i broj **Registrovanih uređaja** (aktivnih i povučenih).

Opcija **Zameni par ključeva** pravi novi par ključeva za instancu. Svi registrovani uređaji prestaju da primaju push dok ga ponovo ne uključe. Koristi ovu opciju samo kada je par ključeva možda otkriven ili server više ne može da ga dešifruje.

| Poruka | Šta uraditi |
|---------|-----------|
| *„Instanca nema par ključeva za push. Podesi `ENCRYPTION_KEY` i ponovo pokreni server.“* | Troškovnik sam generiše par pri sledećem pokretanju ako je ključ podešen |
| *„Ova instanca ne može da dešifruje sačuvani par ključeva za push.“* | Najčešće je promenjen `ENCRYPTION_KEY` dok je baza ostala ista ili je kopija vraćena na drugu instancu. Zameni par ključeva za oporavak, pa ponovo registruj svaki uređaj. |
| *„Instanca nema `ENCRYPTION_KEY` i ne može da otvori sačuvani par ključeva za push.“* | Postavi `ENCRYPTION_KEY` u konfiguraciji instalacije i ponovo pokreni server. Push ponovo radi sa postojećim uređajima. |


### Automatske rezervne kopije

U odeljku **Administracija > Rezervne kopije** možeš da podesiš zakazane kopije za celu instalaciju. Jedan raspored, mesto čuvanja i tri roka zadržavanja važe za sve naloge, a svaki nalog dobija svoj direktorijum. Na stranici možeš i da klikneš na **Proveri** da proveriš direktorijum, da izabereš **Napravi kopije svih naloga odmah** ili da pogledaš stanje poslednjeg izvršavanja. Zakazani posao pravi komprimovanu kopiju podataka za svaki nalog posebno. Opis svih polja je na stranici [Rezervne kopije i vraćanje](backup-and-restore.md#automatic-backups).

> **Napomena:** Odeljak Administracija prikazuje se u navigaciji samo nalozima sa ulogom administratora.
