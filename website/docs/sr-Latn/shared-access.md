# Zajednički pristup (delegirani korisnici)

Zajednički pristup omogućava ti da drugoj osobi odobriš ograničen pristup svojim računima u Troškovniku -- idealno za supružnike, članove porodice, računovođe ili knjigovođe kojima treba da vide (i po potrebi ažuriraju) delove tvojih finansijskih podataka, bez deljenja tvoje lozinke.

Račun može da se deli na dva načina, a biraju se po računu i po osobi:

| Način deljenja | Kako to izgleda drugoj osobi | Najbolje za |
|--------------|----------------------------------|----------|
| **Delegiranje** (prvobitno ponašanje) | Prebaci se u tvoj kontekst i gleda *tvoju* knjigu, pa se prebaci nazad | Računovođe, knjigovođe, nekoga ko ti povremeno pomaže |
| **Zajednički račun** (dodato u v1.14.0) | Tvoj račun se jednostavno pojavljuje u *njihovoj* sopstvenoj listi računa, registru i neto vrednosti -- bez prebacivanja konteksta | Parovi koji dele tekući račun |

Oba se podešavaju u istom dijalogu **Izmeni pristup**, a oba važe uz ista odobrenja čitanja / pravljenja / izmene / brisanja po računu. Zajednički je dodatni prekidač povrh odobrenja čitanja, a ne zasebna funkcija.

Svaki delegat ima sopstvenu prijavu. Zajednički pristup nije dostupan u demo režimu.

---

> [!NOTE]
> **Troškovnik za Windows i macOS:** Zajednički pristup radi. Svi se prijavljuju na računaru na kome radi Troškovnik, ili na sopstvenom uređaju kada ga pustiš iz kućne mreže ([Windows](windows.md#using-troskovnik-on-other-devices), [macOS](macos.md#using-troskovnik-on-other-devices)).

## Pojmovi

| Pojam | Značenje |
|------|---------|
| **Vlasnik** | Korisnik koji poseduje račune i odobrava pristup |
| **Delegat** | Zaseban korisnik kome je odobren pristup jednom ili više računa vlasnika |
| **Korisnik pristupa** | Delegat posmatran sa stanovišta određenog zajedničkog računa -- osoba sa kojom se račun deli |
| **Korisnik samo za delegiranje** | Korisnički nalog koji je vlasnik napravio putem zajedničkog pristupa i koji se nikada nije registrovao niti preuzeo sopstvene podatke |
| **Pun nalog** | Delegat koji je korisnik Troškovnika sam po sebi: ima sopstvene račune, deli svoje podatke sa nekim ili je administrator. Zajednički pristup mogu da dobiju samo puni nalozi. |
| **Rad u ime vlasnika** | Stanje sesije kada delegat trenutno gleda podatke vlasnika |
| **Zajednički račun** | Račun koji je vlasnik označio kao zajednički za određenog delegata, pa se pojavljuje direktno u delegatovim sopstvenim podacima |

Delegati uvek imaju sopstvene pristupne podatke. Lozinka vlasnika se nikada ne deli, a delegat vidi samo podatke koje mu je vlasnik izričito odobrio -- ništa više.

---

## Stranica Zajednički pristup

Otvori **Podešavanja** (ikonica zupčanika sa tvojim imenom u gornjem desnom uglu) i u meniju podešavanja izaberi **Zajednički pristup**, ili klikni karticu **Zajednički pristup** na stranici Podešavanja.

Stranica prikazuje sve sa kojima si podelio/la pristup. Svaki red prikazuje e-poštu osobe i sažetak onoga do čega može da dođe: njen **Status**, koliko je **Odeljaka** i **Računa** odobreno, koliko dozvola za **Zajedničke podatke** ima i koliko je računa **zajedničkih**. Svaki red ima tri dugmeta: **Izmeni pristup**, **Resetuj lozinku** i **Ukloni**.

![Stranica Zajednički pristup sa dva delegata i sažetkom onoga do čega svaki može da dođe](images/shared-access-list.png)

---

## Dodavanje delegata

1. Otvori **Podešavanja > Zajednički pristup**
2. Klikni **Dodaj delegata**
3. Unesi **E-poštu** delegata

![Dijalog Dodaj delegata za novu adresu e-pošte, sa poljima za ime, prekidačem za pozivnicu e-poštom i poljem za lozinku](images/shared-access-add.png)

Troškovnik proverava adresu u postojećim Troškovnik nalozima trenutak nakon što prestaneš da kucaš ("Provera ove adrese e-pošte u postojećim Troškovnik nalozima..."). Odatle važi jedan od tri puta:

| Scenario | Šta radiš | Rezultat |
|----------|-----------|----------|
| **E-pošta već ima prijavu u Troškovnik** | Klikni **Dodaj delegata** | Postojeći korisnik dobija pristup uz svoju trenutnu prijavu. Nema lozinke ni pozivnice, a njegovi pristupni podaci se nikada ne diraju. |
| **Nova e-pošta, ti postavljaš lozinku** | Po želji unesi **Ime** i **Prezime**, pa **Lozinku** | Pravi se novi korisnik sa tom lozinkom. Prosledi je delegatu van aplikacije; može da je promeni nakon prijave. |
| **Nova e-pošta, šalješ pozivnicu e-poštom** | Po želji unesi imena, pa uključi **Pošalji pozivnicu e-poštom umesto postavljanja lozinke** | Pravi se novi korisnik bez lozinke. Šalje se poruka sa pozivnicom koja sadrži jednokratnu vezu važeću 24 sata; delegat sam postavlja lozinku. |

![Dijalog Dodaj delegata za adresu koja već ima prijavu u Troškovnik: osoba zadržava sopstvene pristupne podatke](images/shared-access-add-existing.png)

> [!NOTE]
> Lozinka mora da ispuni standardne zahteve Troškovnika: najmanje 12 znakova, sa velikim slovom, malim slovom, brojem i posebnim znakom. Lozinke se proveravaju i u bazi procurelih lozinki [Have I Been Pwned](https://haveibeenpwned.com/). Pozivnica e-poštom zahteva odlaznu e-poštu; na serveru bez nje postavi lozinku.

Ako sama provera adrese ne uspe (na primer, server nije bio dostupan), dijalog to kaže i pauzira dodavanje delegata dok se **Proveri ponovo** ne završi uspešno. Tako lozinka postojeće osobe nikada ne može biti greškom prepisana.

> [!IMPORTANT]
> **Zajednički pristup i vrsta naloga.** Delegat kog ovde napraviš sa lozinkom ili pozivnicom je identitet *kojim upravlja vlasnik*. Zajedničko deljenje nudi se samo za delegate koji su puni Troškovnik nalozi, pa ako nameravaš da podeliš račun zajednički sa supružnikom, neka se on registruje (ili ga dodaj preko njegove postojeće e-pošte) umesto da mu praviš pristupne podatke.

Nakon dodavanja delegata, on se pojavljuje na listi sa nula odobrenih računa. Sledeći korak je podešavanje dozvola.

### Pretvaranje delegatove prijave u pun nalog

Delegat kog si napravio sa lozinkom kasnije može da prisvoji prijavu: otvori stranicu za registraciju, unese istu e-poštu i registruje se sa lozinkom koju si mu dao/la (ili sa novom lozinkom, uz unos tvoje kao dokaz da poseduje prijavu). Od tada je prijava njegova -- više ne možeš da mu resetuješ lozinku, a čim ima sopstvene podatke možeš sa njim da deliš račune zajednički. Prijava zaštićena dvofaktorskom autentifikacijom ne može se prisvojiti na ovaj način; ta osoba se jednostavno prijavljuje.

---

## Podešavanje dozvola delegata

U redu delegata na listi Zajedničkog pristupa klikni **Izmeni pristup** da otvoriš dijalog sa dozvolama. Ima tri kartice: **Računi**, **Odeljci** i **Zajednički podaci**. Ništa se ne menja dok ne klikneš **Sačuvaj**; zatvaranje dijaloga sa nesačuvanim izmenama traži potvrdu pre odbacivanja.

### Kartica Računi

Izaberi koje račune delegat može da vidi i šta sa svakim sme da radi.

![Kartica Računi u dijalogu Izmeni pristup, sa računom Vacation Fund podeljenim zajednički i računom Mastercard samo za čitanje](images/shared-access-edit.png)

Svaki red računa ima pet prekidača:

| Prekidač | Značenje |
|--------|---------|
| **Čitanje** | Vidi račun, njegovo stanje i transakcije |
| **Pravljenje** | Dodaje nove transakcije na račun |
| **Izmena** | Menja postojeće transakcije na računu |
| **Brisanje** | Briše transakcije sa računa |
| **Zajednički** | Račun se pojavljuje direktno u delegatovoj sopstvenoj listi računa, registru i neto vrednosti -- bez prebacivanja konteksta. Vidi [Zajednički računi](#joint-accounts). |

**Čitanje je potrebno za Pravljenje, Izmenu, Brisanje i Zajednički.** U redu računa ova četiri prekidača ostaju zasivljena dok je Čitanje isključeno, a isključivanje Čitanja ih briše. Ako ne odobriš nikakvo Čitanje, delegat za taj račun ne vidi ništa.

Računi su grupisani po vrsti (Tekući račun, Štedni račun, Kreditna kartica itd.), a svaka grupa ima red **Odobri sve** čiji prekidači uključuju ili isključuju kolonu za sve račune u grupi -- uključivanje Pravljenja, Izmene, Brisanja ili Zajedničkog tu uključuje i Čitanje. Tako možeš široko da ograničiš pristup, na primer da sa supružnikom podeliš sve tekuće račune, a investicione račune zadržiš privatnim.

**Zajednički je onemogućen za delegate koji nisu puni Troškovnik nalozi.** Zadržavanje pokazivača iznad prekidača objašnjava zašto: *"Zajednički računi mogu se deliti samo sa korisnicima koji imaju sopstveni Troškovnik nalog"*.

> [!NOTE]
> **Možeš da deliš samo ono što poseduješ.** Računi koje je neko drugi podelio sa tobom uopšte se ne pojavljuju na ovoj kartici, pa se zajednički račun nikada ne može dalje prosleđivati -- može ga deliti samo njegov vlasnik.

### Kartica Odeljci

Prekidači odeljaka daju delegatu pristup samo za **čitanje** celim funkcionalnim oblastima aplikacije:

![Kartica Odeljci u dijalogu Izmeni pristup, sa odobrenim odeljcima Računi i uplate, Budžeti i Izveštaji](images/shared-access-edit-sections.png)

| Odeljak | Šta kontroliše |
|---------|------------------|
| **Računi i uplate** | Zakazane transakcije za račune koje delegat može da čita |
| **Investicije** | Pozicije i investicione transakcije za račune koje delegat može da čita. Brokerski račun i njemu povezan gotovinski račun odobravaju se zasebno: delegat koji može da čita samo jedan od njih vidi brojke samo za taj. Odobri **Čitanje** na oba da podeliš ceo portfolio. |
| **Budžeti** | Budžetske brojke, samo za čitanje |
| **Izveštaji** | Ugrađeni i prilagođeni izveštaji, samo za čitanje |
| **AI asistent** | Pitanja na prirodnom jeziku na koja odgovara tvoj podešeni AI provajder |
| **Garancije** | Tvoje garancije, njihova dokumenta i reklamacije, veza Garancije u Alatima i vidžet na kontrolnoj tabli. Kupovina povezana sa garancijom pojavljuje se samo kada je njen račun jedan od onih koje delegat može da čita. Vidi [Garancije](warranties.md#sharing-with-a-delegate). |

Odeljci važe za delegata **dok radi u tvoje ime**. Nemaju nikakve veze sa zajedničkim računima, koji žive u delegatovom sopstvenom kontekstu.

Odeljak je koristan samo ako delegat ima i Čitanje na računima koji ga napajaju. Na primer, odobravanje **Izveštaja** bez Čitanja ijednog računa daje prazne izveštaje.

> [!NOTE]
> **AI asistent.** Asistent čita sve račune i odeljke, pa odgovara delegatu samo ako ovaj može da čita **sve** tvoje račune i ima uključen svaki drugi odeljak. Uz manje od toga odeljak je odobren, ali asistent ne odgovara. Kada odgovara, delegat koristi *tvog* podešenog AI provajdera i troši *tvoju* AI potrošnju.

### Kartica Zajednički podaci

Kategorije, primaoci i oznake su zajednički referentni podaci za sve tvoje račune. Ova kartica kontroliše da li delegat sme da ih menja:

![Kartica Zajednički podaci u dijalogu Izmeni pristup, sa dozvoljenim Pravljenjem za primaoce i oznake](images/shared-access-edit-shared-data.png)

| Resurs | Prekidači |
|----------|---------|
| **Primaoci** | Pravljenje, Izmena, Brisanje |
| **Kategorije** | Pravljenje, Izmena, Brisanje |
| **Oznake** | Pravljenje, Izmena, Brisanje |

Čitanje sva tri je uvek dozvoljeno -- delegatima je potrebno da vide primaoce, kategorije i oznake da bi razumeli bilo koju transakciju. Delegat vidi **Primaoce**, **Kategorije** ili **Oznake** u meniju **Alati** samo ako ima bar jednu od ovih dozvola za njih.

> [!TIP]
> Uobičajeno podešavanje je da se uključi **Pravljenje** za sva tri, a **Izmena** i **Brisanje** ostave isključeni. Tako delegat prirodno unosi transakcije (praveći nove primaoce po potrebi), a ne može da preimenuje ili ukloni postojeće stavke koje utiču na tvoju istorijsku evidenciju.

Dozvole **Primaoci > Pravljenje** i **Kategorije > Pravljenje** određuju i da li korisnik pristupa sme da napravi novog primaoca ili kategoriju dok unosi transakciju na zajedničkom računu.

Penzioni planovi pripadaju samo tebi: delegat ih nikada ne vidi. Zato čak ni uz **Brisanje** delegat ne može da obriše primaoca, kategoriju, poresku formu ili red poreske forme koje neki od tvojih penzionih planova koristi za brojanje uplata. Brisanje se odbija, bez navođenja koji plan ga koristi.

---

## Zajednički računi

*Dodato u v1.14.0.*

Obično delegiranje znači *rad u ime* druge osobe: prebaciš kontekst, vidiš njenu knjigu i vratiš se nazad. To je pravo za knjigovođu, a pogrešno za par koji deli tekući račun.

Uključivanje **Zajedničkog** za račun (povrh **Čitanja**) čini da se taj račun pojavljuje u podacima druge osobe kao da je njen. Ništa da se pamti, ništa da se prebacuje.

### Šta korisnik pristupa dobija

Čim je račun zajednički, korisnik pristupa ga vidi u sopstvenom kontekstu:

- **Lista računa** -- navedeno uz njegove sopstvene račune, sa značkom **Zajednički** i tekstom *"Podelio/la [tvoje ime]"*. Prekidač filtera **Podeljeno sa mnom** na stranici računa sužava listu samo na podeljene račune.
- **Registar** -- transakcije računa i (gde je dozvoljeno) mogućnost dodavanja, izmene i brisanja redova u njemu
- **Neto vrednost** -- uključeno podrazumevano; vidi [Neto vrednost](#net-worth)
- **Stranica detalja računa** -- grafikon stanja, tok gotovine, najčešće kategorije, najčešći primaoci i prognoza stanja, izračunati tačno onako kako ih vidi vlasnik
- **AI asistent i MCP** -- asistent navodi račun (imenujući tebe kao vlasnika i šta korisnik pristupa sme na njemu), čita njegove transakcije kada se pita samo o tom računu, i dodaje, menja i briše transakcije na njemu u skladu sa tim šta **Pravljenje**, **Izmena** i **Brisanje** dozvoljavaju, uz tvoje kategorije i primaoce kao što je opisano ispod. Ne može da priloži datoteku uz transakciju na zajedničkom računu, da joj postavi oznake, niti da menja podeljene transakcije ili prenose na njemu.

![Sopstvena stranica Računi korisnika Jordan: njegov tekući račun, a uz njega dva računa korisnika Demo User navedena kao Zajednički, podelio/la Demo User](images/shared-access-joint-grantee.png)

Šta korisnik pristupa može da *radi* i dalje zavisi od tvojih postojećih odobrenja po računu: **Čitanje**, **Pravljenje**, **Izmena**, **Brisanje**. Ta odobrenja sprovodi server, a ne samo skrivanje dugmadi.

Korisnik pristupa nikada ne dobija vlasništvo nad računom. Preimenovanje, zatvaranje, usklađivanje, menjanje podešavanja i brisanje zajedničkog računa pripadaju samo vlasniku -- te radnje se ne nude na zajedničkom redu i server ih odbija.

### Na koje vrste računa može da se piše

Samo svakodnevni bankarski računi prihvataju upise korisnika pristupa. Ostali se dele samo za čitanje, bez obzira na to koje su oznake odobrenja uključene:

| Vrsta računa | Može se deliti kao zajednički | Upisi korisnika pristupa |
|--------------|--------------------|----------------|
| Tekući račun, Štedni račun, Gotovina, Kreditna kartica, Kreditna linija | Da | Pravljenje / Izmena / Brisanje, kako je odobreno |
| Investicioni, Kredit, Hipoteka, Imovina, Kripto novčanik, Ostalo | Da | **Nijedan** -- samo za čitanje bez obzira na oznake odobrenja |

Stvarna dozvola koju prikazuje ekran korisnika pristupa je kombinacija oznaka odobrenja i ovog pravila, pa se interfejs i server nikada ne mogu razilaziti.

### Kategorije, primaoci i oznake na zajedničkim računima

Svaka transakcija na zajedničkom računu pripada **vlasnikovoj** knjizi, čak i redovi koje upiše korisnik pristupa:

- Korisnik pristupa bira kategorije i primaoce sa **tvojih** lista, a ne sa svojih. Njegovi sopstveni referentni podaci nikada ne mogu da završe na tvojim redovima.
- Kucanje potpuno novog imena primaoca pravi ga u tvojoj knjizi, ali samo ako delegiranje ima **Primaoci > Pravljenje**. Inače se transakcija odbija porukom koja traži da izabere jednog od tvojih postojećih primalaca.
- Nova kategorija može se napraviti na isti način, u tvojoj knjizi, kada delegiranje ima **Kategorije > Pravljenje**.
- **Oznake su lične na obe strane.** Korisnik pristupa ne može da postavi oznake na zajedničkom redu; tvoje postojeće oznake na tim redovima prikazuju mu se samo za čitanje, a razlaganja po oznakama ostaju samo za vlasnika.

Redovi koje korisnik pristupa napravi zadržavaju oznaku svog autora, ali su to tvoje transakcije, na tvom računu, u tvojim izveštajima.

### Premeštanje transakcije na zajednički račun

Korisnik pristupa može da premesti jednu od svojih **sopstvenih** transakcija na zajednički račun na kome sme da pravi transakcije: izmeni je, u polju **Račun** izabere zajednički račun i sačuva. To je zgodno kada je račun prvo greškom unet na pogrešan račun. Transakcija tada postaje red u tvojoj knjizi, tačno kao da je uneta na zajednički račun, i istim čuvanjem napušta njegov račun. Oba stanja se menjaju zajedno ili nijedno.

- Pošto je premešteni red tvoj, njegov primalac i kategorija moraju biti sa **tvojih** lista. Nakon promene računa korisnik pristupa ponovo bira primaoca i kategoriju sa lista koje obrazac sada prikazuje; obrazac traži od njega da to uradi ako pokuša da sačuva sa svojima.
- Transakcija sa **oznakama**, **prilozima** ili **povezanom garancijom** ne može da se premesti, jer oni pripadaju korisniku pristupa. Prvo ih ukloni (ili odveži garanciju), pa onda premesti transakciju.
- Ne može se premestiti ni transakcija kojom je plaćena neka od zakazanih transakcija korisnika pristupa, niti ona proknjižena iz potvrde primljene e-poštom: premeštanje bi ponovo otvorilo to plaćanje ili izgubilo vezu sa potvrdom. Takvu unosi direktno na zajednički račun.
- Transakcija sa još otvorenim AI pregledom ne može se premestiti dok se pregled ne primeni ili odbije.
- Transakcija koja je deo podeljenog troška ne može se premestiti dok se ne razveže u **Podeljeni troškovi**.
- Usklađena transakcija stiže kao **Potvrđena**, jer je usklađena prema računu korisnika pristupa, a ne tvom.
- Prenosi i podeljene transakcije ne mogu se ovako premeštati.
- Premeštena transakcija dobija novi id. Ne pojavljuje se na listi **Obrisane transakcije** korisnika pristupa, jer je premeštena, a ne obrisana.

Suprotan smer je samo tvoj: korisnik pristupa ne može da premesti transakciju sa zajedničkog računa. Ti, kao vlasnik, i dalje možeš da premeštaš transakcije svog zajedničkog računa na svoje druge račune kao i obično.

### Neto vrednost

Korisnik pristupa odlučuje da li zajednički račun ulazi u **njegovu** neto vrednost, pomoću **Izuzmi iz moje neto vrednosti** / **Uključi u moju neto vrednost** u meniju reda računa. To podešavanje je samo njegovo: tebi je nevidljivo i nikada se ne meša sa tvojim sopstvenim podešavanjem "izuzmi iz neto vrednosti".

| Slučaj | U neto vrednosti korisnika pristupa? |
|------|-----------------------------|
| Zajednički račun, korisnik pristupa nije postavio izuzimanje | Da (podrazumevano) |
| Zajednički račun koji je korisnik pristupa izuzeo | Ne |
| Zajednički račun koji si ti izuzeo iz *svoje* neto vrednosti | Da -- tvoja oznaka važi samo za tvoj prikaz |
| Običan (nezajednički) odobreni račun | Ne -- nikada se ne uračunava u delegatove sopstvene brojke |

Tvoja sopstvena neto vrednost se u svakom slučaju ne menja.

### Šta vidi vlasnik

Na tvojoj strani, podeljeni račun je označen brojem osoba sa kojima je podeljen:

- Red u **listi računa** prikazuje značku **Zajednički** i tekst *"Podeljeno sa N osoba"*
- Obrazac za **izmenu računa** prikazuje *"Zajednički račun podeljen sa N osoba"* sa vezom **Upravljaj deljenjem** koja vodi pravo na Zajednički pristup

![Vlasnikova lista računa: Vacation Fund ima značku Zajednički i tekst Podeljeno sa 1 osobom, Emergency Fund nije podeljen](images/shared-access-joint-owner.png)

### Šta zajednički računi još ne obuhvataju

Ovo su namerna ograničenja obima, a ne greške:

- **Izveštaji** (ugrađeni i prilagođeni) isključuju zajedničke redove
- **AI asistent i MCP server** isključuju zajedničke redove -- obe AI površine se menjaju zajedno i nijedna ih još ne čita
- **Razlaganja investicija** isključuju zajedničke investicione račune (običan zbir neto vrednosti ih i dalje uključuje)
- Prilozi, zakazane transakcije i investicione pozicije na zajedničkom računu nisu direktno vidljivi korisniku pristupa
- Korisnici pristupa ne mogu da dodaju podele, oznake ili priloge na zajedničke redove (podeljenim redom na deljenom računu može da upravlja samo vlasnik)
- Izvoz zajedničkih redova u CSV / QIF za korisnike pristupa još nije dostupan

Sve sa ove liste i dalje je dostupno na stari način, ako odobriš i običan delegirani pristup: korisnik pristupa se prebaci u tvoj kontekst i tamo to vidi.

---

## Prenosi između računa dve osobe

Možeš da prenosiš novac **između računa koji poseduješ i računa podeljenog sa tobom**, u oba smera i sa obe strane. U obrascu za prenos, birač računa navodi **Tvoji računi** i, pod **Deljeno sa tobom**, tuđe račune na koje smeš da prebaciš novac, svaki označen svojim vlasnikom.

- Ovlašćenje je uobičajeno odobrenje upisa (**Pravljenje** / **Izmena** / **Brisanje**) na podeljenoj strani.
- Svaka noga prenosa pripada vlasniku svog računa, pa obe knjige ostaju samostalne -- stanja, neto vrednost, izveštaji i izvozi i dalje sabiraju samo tvoje sopstvene redove.
- Premeštanje noge prenosa između vlasnika se odbija; odbijaju se i podeljeni prenosi i zakazani prenosi između vlasnika.
- AI asistent i MCP server ne mogu da prave ni menjaju prenose između vlasnika; prijavljuju jasnu grešku umesto da posao urade napola.

---

## Ukidanje i ponovno deljenje

Sve u vezi sa zajedničkim pristupom izračunava se iz odobrenja koja postoje **upravo sada**. Ništa se ne kopira, pa ništa ne treba popravljati.

Isključi **Zajednički** (ili **Čitanje**, ili potpuno ukloni delegata) i pri sledećem učitavanju stranice korisnika pristupa:

- Račun nestaje iz njegove liste, registra, stranica detalja i neto vrednosti -- bez ostataka i bez tragova
- Postojeći prenosi između njegovog i tvog računa su **zamrznuti, ne prekinuti**. Svaka strana zadržava svoju nogu, druga strana se prikazuje kao **Skriveni račun** umesto da otkriva podatke o tuđem računu, i nijedna strana kroz njega ne može da menja iznos, datum ni račun. Opisna polja na tvojoj nozi ostaju izmenljiva, a obrazac kaže zašto je ostalo zaključano.
- Brisanje sopstvene noge zamrznutog prenosa uklanja samo tvoju nogu i odvaja drugu, koja opstaje kao jednostrani prenos.
- Redovi koje je korisnik pristupa napravio na računu ostaju u tvojoj knjizi, netaknuti -- oni su oduvek bili tvoji redovi.

Kasnije ponovo uključi **Zajednički** i sve gore navedeno se samo preokreće: račun se vraća, maskiranje se skida, a zamrznuti prenosi se ponovo povezuju bez koraka popravke. Imaj na umu da ponovno odobravanje običnog **Čitanja** *ne* vraća tiho oznaku zajedničkog -- uključuješ je ponovo namerno.

Maskiranje **Skrivenog računa** primenjuje se svuda gde se prenos može pročitati: liste, detalji transakcije, izvozi i ono što AI asistent i MCP server mogu da vide.

---

## Šta vidi delegat

Kada delegat radi u tvoje ime, njegova navigacija je filtrirana na ono do čega može da dođe:

- **Transakcije** se pojavljuju kada može da čita bar jedan tvoj neinvesticioni račun; **Računi** kada može da čita bar jedan račun
- **Obaveze i uplate**, **Investicije**, **Budžeti** i **Izveštaji** pojavljuju se samo ako je odgovarajući odeljak uključen, a meni **AI** samo uz odeljak AI asistent (prijemno sanduče AI pregleda se delegatu nikada ne prikazuje)
- U **Alatima**, **Primaoci**, **Kategorije** i **Oznake** pojavljuju se samo uz odgovarajuću dozvolu za Zajedničke podatke, a **Garancije** samo uz odeljak Garancije
- Račun koji delegat ne može da čita prikazuje se kao **Skriveni račun** tamo gde ga uključuje transakcija koju vidi: druga strana prenosa ili račun sa kog je plaćena investiciona transakcija
- Delegat može da označava račune kao omiljene nezavisno od tvojih omiljenih -- njegov redosled na kontrolnoj tabli ne utiče na tvoj

Ako delegat nema sopstvenih podataka u Troškovniku i samo jedna osoba deli sa njim, posle prijave odmah ulazi u podatke te osobe.

---

## Prebacivanje konteksta (traka za pregled)

Delegat koji ima više mesta na kojima može da bude -- svoje podatke i tvoje, ili podatke više vlasnika -- vidi ćilibarnu traku ispod navigacione trake na svakoj stranici, sa padajućom listom **Promeni nalog** koja navodi podatke koje gleda.

![Jordan gleda podatke korisnika Demo User: ćilibarna traka sa izabranim Demo User i navigaciona traka koja sadrži samo podeljene odeljke](images/shared-access-viewing-banner.png)

Padajuća lista omogućava delegatu da se prebacuje između:

- **Svog sopstvenog naloga** (ako ga ima, označenog sa "(ti)")
- **Svakog vlasnika** koji je podelio pristup sa njim

Izbor drugog konteksta ponovo učitava stranicu da bi se svi podaci osvežili pod novim identitetom. Delegat bez sopstvenih podataka i sa jednim vlasnikom nema između čega da bira, pa se traka ne prikazuje.

> [!NOTE]
> **Čisto zajednička delegiranja se ne navode.** Ako je sve što si podelio sa nekim zajedničko -- svaki čitljiv račun se već direktno pojavljuje, bez odeljaka i dozvola za zajedničke podatke -- prebacivanjem nema šta dodatno da se vidi, pa ti se ne nudiš kao kontekst. Delegiranje u kome još ništa nije čitljivo ostaje na listi, tako da delegat i dalje može da uđe čim nešto odobriš, a kontekst u kome neko trenutno radi nikada se ne izvlači ispod njega.

> [!TIP]
> Traka je namerno uvek vidljiva. Štiti delegata od zaboravljanja koji skup podataka gleda i unošenja informacija na pogrešan račun.

---

## Resetovanje delegatove lozinke

Ako delegat zaboravi lozinku, vlasnik može da izda novu privremenu lozinku sa liste Zajedničkog pristupa -- ali samo kada je delegat **korisnik samo za delegiranje**.

1. Otvori **Podešavanja > Zajednički pristup**
2. Klikni **Resetuj lozinku** u redu delegata
3. Kopiraj privremenu lozinku (dugme **Kopiraj** u dijalogu) i prosledi je delegatu van aplikacije. Ne prikazuje se ponovo.
4. Delegat se prijavljuje privremenom lozinkom i traži se da izabere novu

Resetovanje takođe odjavljuje delegata svuda, uklanja njegove pouzdane uređaje i lične pristupne tokene i briše svako zaključavanje zbog neuspelih pokušaja prijave.

Dugme **Resetuj lozinku** je zasivljeno (zadrži pokazivač iznad njega da vidiš razlog) za delegate koji:

- Su registrovali sopstveni Troškovnik nalog (oni poseduju svoje pristupne podatke -- ne možeš ih prepisati)
- Poseduju sopstvene finansijske račune
- Su istovremeno delegati za drugog vlasnika
- Imaju ulogu administratora
- Se prijavljuju jedinstvenom prijavom (single sign-on)

U bilo kom od ovih slučajeva delegat mora da koristi standardni tok **Zaboravljena lozinka** na stranici za prijavu.

> [!NOTE]
> Pošto zajedničko deljenje zahteva pun Troškovnik nalog, delegat sa kojim deliš zajednički uvek sam upravlja svojom lozinkom.

---

## Uklanjanje delegata

1. Otvori **Podešavanja > Zajednički pristup**
2. Klikni **Ukloni** u redu delegata
3. Potvrdi sa **Ukloni** u dijalogu

Uklanjanje delegata odmah opoziva sav njegov pristup:

- Sva odobrenja po računu se brišu, uključujući oznake zajedničkog
- Svaki zajednički račun nestaje iz njegove sopstvene liste računa, registra i neto vrednosti
- Prenosi između vas dvoje se zamrzavaju kako je opisano u [Ukidanje i ponovno deljenje](#unsharing-and-re-sharing)
- Njegova izuzimanja iz neto vrednosti po računu za tvoje račune odbacuju se zajedno sa odobrenjima
- Delegatova lista omiljenih računa (za tvoje račune) se uklanja
- Ako je delegat trenutno prijavljen i gleda tvoje podatke, njegov sledeći zahtev ne uspeva uz poruku "Delegirani pristup više nije važeći" i on se odjavljuje

Ako je delegat **korisnik samo za delegiranje** koji nikada nije napravio sopstvene račune i nema drugih delegiranja, njegova prijava se takođe briše. U suprotnom korisnik ostaje (zadržava sopstvenu prijavu i sva druga delegiranja) -- uklanja se samo veza sa *tvojim* računima.

> [!NOTE]
> Uklanjanje delegata ne briše transakcije koje je napravio. Zapisi zadržavaju prvobitnu oznaku autora, a redovi koje je uneo na zajednički račun ostaju u tvojoj knjizi.

---

## Dvofaktorska autentifikacija i delegiranje

Ako ti (vlasnik) imaš uključen 2FA, **delegat takođe mora da uključi 2FA na svom nalogu** pre nego što može da radi u tvoje ime.

Kada delegat pokuša da pređe u kontekst vlasnika, a vlasnik ima 2FA, a delegat nema, prebacivanje se blokira porukom:

> *"Taj nalog zahteva dvofaktorsku autentifikaciju. Podesi 2FA u podešavanjima pre prebacivanja."*

Ovo je neupitan zahtev. Tajne autentifikatora su po korisniku i nikada se ne dele između vlasnika i delegata -- pa delegat mora samostalno da dokaže posedovanje drugog faktora za sopstvenu prijavu pre nego što pristupi skupu podataka zaštićenom 2FA.

Detalje podešavanja vidi u [Podešavanja i bezbednost > Dvofaktorska autentifikacija](settings-and-security.md#two-factor-authentication-2fa).

---

## Bezbednosne napomene

- Delegati nikada ne vide tvoju lozinku, tvoju 2FA tajnu, tvoje rezervne kodove niti listu tvojih pouzdanih uređaja.
- Promena tvoje lozinke **ne** opoziva automatski aktivne sesije delegata -- ako treba da prekineš delegatu pristup, koristi **Ukloni** na stranici Zajednički pristup.
- Zahteve delegata ograničava server. Čak i da je delegat sastavio direktan API poziv ka računu koji mu nije odobren, zahtev bi bio odbijen greškom o dozvoli.
- Zajednički pristup se sprovodi na isti način. Koji su računi direktno vidljivi, koji od njih prihvataju upise, da li se prenos povezuje i šta neto vrednost uključuje -- sve se ponovo izračunava iz aktuelnih odobrenja pri svakom zahtevu -- interfejs nikada ne odlučuje.
- Račun podeljen sa nekim on ne može dalje da deli. Delegirani računi uopšte nisu u dijalogu Izmeni pristup, pa se deljenje nikada ne lančava.
- Zahtev za zajednički račun koji ti nije odobren vraća "nije pronađeno" umesto "zabranjeno", pa ispitivanjem ne može da se potvrdi da račun postoji.
- Veze pozivnica čuvaju se samo kao otisak, ističu posle 24 sata i rade samo jednom.
- Zajednički pristup i pristup u hitnim slučajevima nisu deo [rezervne kopije](backup-and-restore.md#what-is-backed-up): vraćanje tvojih podataka ne vraća to sa kim si ih podelio.
- Lični pristupni tokeni (vidi [Podešavanja i bezbednost > Lični pristupni tokeni](settings-and-security.md#personal-access-tokens-pats)) pripadaju korisniku koji ih je napravio. Delegatov token ne daje pristup vlasnikovim podacima -- delegat bi morao interaktivno da pređe u kontekst i napravi token dok radi u ime vlasnika.
