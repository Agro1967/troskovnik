# Pravila

Pravila umesto tebe popunjavaju transakcije. Pravilo prati transakcije koje praviš i one koje uvoziš, a kada neka ispuni njegove uslove, ono postavlja kategoriju, primaoca ili opis, dodaje ili uklanja oznake, traži AI pregled ili pretvara transakciju u prenos ili podelu. Pravilo možeš da isprobaš na postojećim transakcijama pre nego što ga sačuvaš, a sačuvano pravilo možeš da pokreneš nad transakcijama koje već imaš, uz mogućnost poništavanja.

---

## Pregled

Svako pravilo ima tri dela, to su ista tri odeljka koja vidiš u uređivaču pravila:

| Deo | Šta određuje |
|------|-----------------|
| **Kada** | Koje transakcije pravilo posmatra: one koje praviš, one koje uvoziš ili obe, po želji samo one datirane unutar određenog opsega |
| **Ako** | Uslovi koje transakcija mora da ispuni: njen primalac, iznos, račun, kategorija, opis, oznake, datum i drugo |
| **Onda** | Šta pravilo menja na transakciji koja se poklapa, po redu |

Nekoliko primera:

| Pravilo | Ako | Onda |
|------|----|------|
| Kafa u prolazu | Primalac je bilo koji od Tim Hortons, Starbucks | Postavi kategoriju na Kafići (samo ako je prazna), dodaj oznaku `Coffee run` |
| Računi iz Costca | Tekst primaoca kako je primljen poklapa se sa obrascem `*costco*` | Postavi primaoca na Costco, postavi kategoriju na Namirnice |
| Večere napolju preko 100 USD | Kategorija je Restorani, a Iznos (bez znaka) je najmanje 100 | Dodaj oznaku `Date night` |

Pravilo popunjava; podrazumevano ne prepisuje. **Postavi kategoriju**, **Postavi primaoca** i **Postavi primaoca iz teksta** počinju sa uključenim **Samo ako je prazno**, pa se kategorija koju si sam upisao, ili ona koja potiče iz podrazumevane kategorije primaoca, zadržava.

---

## Stranica Pravila

Otvori **Alati > Pravila**. Spisak prikazuje tvoja pravila redom kojim se izvršavaju, po jedan red za svako, sa njegovim **Redosledom**, prekidačem **Uključeno**, nazivom pravila i **Rezimeom** kada se pokreće i koliko uslova i radnji ima. Isključeno pravilo prikazuje se zatamnjeno i ne radi ništa dok ga ponovo ne uključiš. Klikni na red, ili na **Izmeni**, da otvoriš pravilo. **Napravi pravilo** pokreće novo; dok još nemaš nijedno pravilo, stranica umesto toga nudi **Napravi prvo pravilo**.

![Stranica Pravila: šest pravila redom kojim se izvršavaju, svako sa svojim prekidačem i rezimeom kada se pokreće, kakve uslove i radnje ima](images/rules-list.png)

Meni na kraju svakog reda (na telefonu, pritisni i drži red) sadrži ostale radnje:

| Radnja | Šta radi |
|--------|--------------|
| **Dupliraj** | Pravi kopiju pod nazivom "*naziv* (kopija)". Kopija je isključena dok je ne uključiš, da se oba pravila ne bi izvršavala |
| **Pokreni na postojećim transakcijama** | Primenjuje sačuvano pravilo na transakcije koje već imaš; pogledaj [Pokretanje pravila na postojećim transakcijama](#running-a-rule-on-existing-transactions) |
| **Pomeri gore**, **Pomeri dole** | Menja mesto na kojem se pravilo izvršava u spisku |
| **Obriši** | Briše pravilo nakon potvrde. Transakcije koje je već promenilo ostaju kakve jesu |

![Meni reda pravila, sa stavkama Dupliraj, Pokreni na postojećim transakcijama, Pomeri gore, Pomeri dole i Obriši](images/rules-row-menu.png)

### Neispravna pravila

Pravilo koje više ne može da se izvrši označeno je kao **Neispravno**, a zadržavanje pokazivača iznad oznake kaže zašto: oznaka, primalac, kategorija ili račun koji koristi više ne postoji, nema radnji, ili je njegova definicija na neki drugi način neispravna. Neispravno pravilo se preskače dok ga ne otvoriš, ne popraviš i ne sačuvaš; u međuvremenu ne može da se pokrene na postojećim transakcijama.

---

## Kada se pravila izvršavaju

Pravilo se izvršava jednom na svakoj novoj transakciji, u trenutku kada se ona upisuje:

| Okidač | Obuhvata |
|---------|--------|
| **Transakcija se pravi** | Transakcije i prenose koje uneseš, transakcije proknjižene iz zakazane obaveze ili uplate (ručno ili automatski), kao i one koje umesto tebe naprave AI asistent ili MCP klijent |
| **Transakcija se uvozi** | Uvoze CSV, OFX/QFX i QIF, uvoz iz programa Microsoft Money i transakcije koje stižu preko opcije Sinhronizacija banke |

Kasnije uređivanje transakcije ne pokreće pravila ponovo, a ne pokreće ih ni išta što je pravilo promenilo: svaka transakcija prolazi jednom. Vraćanje rezervne kopije, poništavanje ili ponovno primenjivanje izmene i gotovinska strana investicione transakcije takođe ih ne pokreću. Da bi primenio pravilo na transakcije koje već postoje, pokreni ga na njima (pogledaj [Pokretanje pravila na postojećim transakcijama](#running-a-rule-on-existing-transactions)).

### Redosled i zaustavljanje obrade

Pravila se izvršavaju redom spiska, odozgo nadole. Kasnije pravilo vidi šta su ranija promenila: ako prvo pravilo postavi kategoriju, uslov **Kategorija** kasnijeg pravila čita tu kategoriju. Koristi **Pomeri gore** i **Pomeri dole** da pravilo koje treba prvo da odluči staviš na vrh.

Kada pravilo ima uključeno **Zaustavi obradu ostalih pravila** i poklopi se sa transakcijom, pravila posle njega u spisku preskaču se za tu transakciju.

### Pravila i podrazumevana kategorija primaoca

Na novoj transakciji prvo dolaze vrednosti koje si upisao, zatim podrazumevana kategorija primaoca, pa pravila redom. Kada je **Samo ako je prazno** uključeno, pravilo popunjava kategoriju ili primaoca samo ako ih transakcija u tom trenutku nema; kada je isključeno, pravilo zamenjuje sve što je tamo. Za podrazumevane kategorije pogledaj [Kategorije i primaoci](categories-and-payees.md).

---

## Pravljenje i izmena pravila

Klikni na **Napravi pravilo** ili otvori postojeće pravilo. Uređivač prikazuje **Naziv** pravila i prekidač **Pravilo je uključeno**, zatim odeljke **Kada**, **Ako** i **Onda**, panel **Test** i, za sačuvano pravilo, njegovu **Istoriju**. Ništa se ne čuva dok ne klikneš na **Sačuvaj pravilo**; **Otkaži** izlazi bez čuvanja.

![Uređivač sačuvanog pravila: njegov naziv i prekidač, odeljak Kada sa oba okidača i opsegom Aktivno između, i početak uslova](images/rules-editor.png)

### Kada

| Opcija | Opis |
|--------|-------------|
| **Transakcija se pravi** | Izvršava se na transakcijama koje praviš. Bar jedna od dve opcije ostaje izabrana |
| **Transakcija se uvozi** | Izvršava se na uvezenim transakcijama i transakcijama dobijenim sinhronizacijom banke |
| **Zaustavi obradu ostalih pravila** | Kada se ovo pravilo poklopi, pravila posle njega se preskaču za tu transakciju |
| **Aktivno između** | **Prvi datum** i **Poslednji datum**. Pravilo se primenjuje samo na transakcije datirane unutar ovog opsega: kada se prave ili uvoze, i kada se pravilo testira ili pokreće. Ostavi datum praznim za bez ograničenja |

Opseg je koristan za pravilo koje ne treba da dopre do starije, već usaglašene istorije: daj mu **Prvi datum** i kasnije pokretanje na postojećim transakcijama ostavlja sve pre njega na miru.

### Ako: uslovi

Uslovi su grupa kartica. Svaki uslov bira **Polje**, **Operator** i **Vrednost**; **+ Dodaj uslov** dodaje novi. Na vrhu grupe, **Svi od ovih** znači da svaki uslov mora da važi, a **Bilo koji od ovih** znači da je dovoljan jedan. **+ Dodaj grupu** stavlja grupu unutar grupe, sa sopstvenim **Svi od ovih** ili **Bilo koji od ovih**, tako da možeš da napišeš "ovo i ono, i bilo koje od ova dva". **Negiraj grupu** okreće grupu: poklapa se kada se njeni uslovi ne poklapaju.

![Odeljak Ako novog pravila: kategorija je Hrana: Restorani, iznos je najmanje 50 USD, a unutar grupe Bilo koji od ovih, dan u nedelji je jedan od dva izabrana dana ili transakcija ima oznaku Date night](images/rules-conditions.png)

Pravilo bez uslova primenjuje se na svaku transakciju, a uređivač te upozorava na to.

| Polje | Operatori | Napomene |
|-------|-----------|-------|
| **Račun** | je, nije, je bilo koji od, nije nijedan od | Račun u kojem se transakcija nalazi |
| **Sa računa (prenosi)**, **Na račun (prenosi)** | je, nije, je bilo koji od, nije nijedan od, je prazno | Postavljeno samo na prenosu; prazno na svemu ostalom |
| **Vrsta** | je, nije, je bilo koji od | **Rashod**, **Prihod** ili **Prenos**, prema tome šta transakcija jeste, a ne prema računu |
| **Primalac** | je, nije, je bilo koji od, nije nijedan od, je prazno | Primalac nakon uparivanja alijasa |
| **Tekst primaoca kako je primljen** | je, sadrži, počinje sa, poklapa se sa obrascem, je prazno | Tekst primaoca tačno onako kako ga je poslala datoteka ili banka, ili kako si ga ukucao, pre uparivanja alijasa |
| **Kategorija** | je, nije, je bilo koji od, nije nijedan od, je prazno, je u ili ispod | "je u ili ispod" obuhvata potkategorije |
| **Opis** | je, sadrži, počinje sa, poklapa se sa obrascem, je prazno | |
| **Iznos (sa znakom)** | je, je manje od, je najviše, je veće od, je najmanje, je između | Negativan za novac koji izlazi |
| **Iznos (bez znaka)** | je manje od, je najviše, je veće od, je najmanje, je između | Tako da "najmanje 100" ne zavisi od smera |
| **Valuta** | je, je bilo koji od | Valuta računa |
| **Oznake** | ima bilo koju od, ima sve od, nema nijednu od | Oznake koje transakcija ima kada se pravilo izvršava, uključujući one koje je dodalo ranije pravilo |
| **Ima podele** | je | Da ili Ne |
| **Poziv na broj** | je, sadrži, počinje sa, poklapa se sa obrascem, je prazno | Broj čeka ili poziv na broj |
| **Dan u mesecu** | je, je manje od, je najviše, je veće od, je najmanje, je između, je bilo koji od | Od 1 do 31 |
| **Dan u nedelji** | je, je bilo koji od | Od ponedeljka do nedelje |
| **Status** | je, nije, je bilo koji od | Neusaglašeno, potvrđeno, usaglašeno ili poništeno |
| **Ima prilog** | je | Da ili Ne |
| **Datum** | je, je manje od, je najviše, je veće od, je najmanje, je između | Datum transakcije |

Poređenja teksta ignorišu velika i mala slova i razmake na oba kraja. Polje koje se ne odnosi na transakciju (sa računa za nešto što nije prenos) poklapa se samo sa **je prazno**.

Grupa može biti ugnežđena do četiri nivoa dubine, a pravilo može imati do 50 uslova.


<a id="patterns-and-captures"></a>

#### Obrasci i zahvati

**poklapa se sa obrascem** poredi ceo tekst sa obrascem u kojem `*` označava bilo koji tekst: `*coffee*` poklapa svaki tekst koji sadrži "coffee", dok `coffee` bez zvezdice poklapa samo tekst "coffee". Regularni izrazi nisu podržani, a uređivač odbija obrazac koji liči na njih; da bi poklopio jedan od nekoliko tekstova, koristi grupu **Bilo koji od ovih** sa po jednim uslovom za svaki.

Obrazac takođe može da zadrži deo teksta za radnje: stavi naziv u vitičaste zagrade tamo gde tekst treba zadržati, na primer `*PRINCIPAL: {principal} INTEREST: {interest}*`. Naziv čine mala slova i cifre, a počinje slovom, i obrazac može da zadrži do pet njih. Tekstualne radnje tada mogu da koriste `{principal}` kao oznaku mesta, a podela može da ga koristi kao iznos jednog dela.


<a id="expression-view"></a>

#### Prikaz izraza

**Vizuelno** i **Izraz** na vrhu odeljka Ako prebacuju između kartica i istih uslova napisanih kao tekst, na primer `transaction.absAmount >= 50 && (transaction.weekday in ["FRI", "SAT"] || transaction.tagIds.hasAny([tag("Date night")]))`. Oba prikaza uređuju iste uslove. U izrazu `&&` znači svi od ovih, `||` bilo koji od ovih, a `!( ... )` negaciju; stavke se pišu po nazivu, kao što je `payee("Tim Hortons")` ili `category("Food: Restaurants")`. Spisak **Predlozi** ispod polja nudi polja, operatore i nazive koji odgovaraju mestu na kojem kucaš. Dok tekst sadrži grešku, uređivač navodi red i kolonu, a ne možeš da sačuvaš niti da se vratiš na Vizuelno dok se ne ispravi.

![Isti uslovi u prikazu Izraz: kategorija i iznos, zatim dan u nedelji (petak ili subota) ili oznaka Date night u zagradi](images/rules-expression.png)

### Onda: radnje

**+ Dodaj radnju** dodaje karticu radnje; izaberi njenu **Vrstu radnje** i popuni ono što joj treba. Radnje se izvršavaju redom kojim su prikazane, a meni svake kartice može da je duplira, pomeri gore ili dole, ili obriše. Pravilu je potrebna bar jedna radnja, a može imati do deset.

![Odeljak Onda novog pravila: dodaj oznaku Date night, zatim zameni opis tekstom sastavljenim iz primaoca](images/rules-actions.png)

| Radnja | Šta radi |
|--------|--------------|
| **Dodaj oznake** | Dodaje izabrane oznake; ostale oznake transakcije se zadržavaju |
| **Ukloni oznake** | Uklanja izabrane oznake ako ih transakcija ima |
| **Postavi kategoriju** | Postavlja kategoriju. Ne primenjuje se na prenos, koji nema kategoriju, niti na podeljenu transakciju, čije kategorije pripadaju njenim stavkama |
| **Postavi primaoca** | Postavlja primaoca na jednog od tvojih primalaca |
| **Postavi primaoca iz teksta** | Sastavlja naziv primaoca iz oznaka mesta i postavlja primaoca sa tim nazivom. Uz **Napravi primaoca ako ne postoji**, pravi se novi primalac kada nijedan primalac ne odgovara nazivu (po nazivu, alijasu ili bliskom poklapanju) |
| **Postavi opis** | Upisuje opis sastavljen iz oznaka mesta. **Režim opisa** je **Zameni opis**, **Dodaj posle opisa** ili **Dodaj pre opisa** |
| **Pretvori u prenos** | Pretvara poklopljen rashod u prenos na drugi račun, ili poklopljen prihod u prenos sa drugog računa (**Smer**). Drugi račun mora da koristi istu valutu. **Obriši kategoriju** uklanja kategoriju koju je transakcija imala |
| **Podeli transakciju** | Pretvara transakciju u podelu; pogledaj [Podele sa fiksnim iznosima ili procentima](#splits-by-fixed-amounts-or-percentages) i [Podele iz teksta banke](#splits-from-the-banks-text) |
| **Poravnaj ratu kredita** | Knjiži bankovno zaduženje kao ratu hipoteke ili kredita; pogledaj [Poravnanje rate kredita](#settling-a-loan-installment) |
| **Zatraži AI pregled** | Stavlja transakciju u **AI > AI sanduče za pregled** sa tvojim **Uputstvom za pregled**, na primer "podeli ovu kupovinu prema računu". Pravilo samo ništa ne menja; osoba odobrava svaku izmenu koju AI predloži |

**Postavi kategoriju**, **Postavi primaoca**, **Postavi primaoca iz teksta** i **Postavi opis** imaju prekidač **Samo ako je prazno**: uključen, pravilo popunjava polje samo kada ga transakcija nema; isključen, zamenjuje ga.

Tekst u **Postavi primaoca iz teksta** i **Postavi opis** je običan tekst sa oznakama mesta u vitičastim zagradama, koje možeš da umetneš sa spiska **Oznake mesta** ispod polja: `{payeeText}` je tekst primaoca kako je primljen, `{description}` je opis onakav kakav je kada se radnja izvršava, a ostale oznake mesta su zahvati imenovani u obrascima pravila. Uz **Dodaj posle opisa** i **Dodaj pre opisa**, tekst se spaja tačno onako kako je napisan, pa uključi svaki razmak ili separator koji želiš.

Pravilo može imati jednu radnju **Zatraži AI pregled** i jednu od radnji **Pretvori u prenos**, **Podeli transakciju** i **Poravnaj ratu kredita**, koje ne mogu da se kombinuju sa **Postavi kategoriju**.


<a id="splits-by-fixed-amounts-or-percentages"></a>

#### Podele sa fiksnim iznosima ili procentima

**Podeli transakciju** može da podeli svaku transakciju koja se poklapa na isti način, bez iznosa u njenom tekstu. Za svaki deo izaberi **Fiksan iznos** i upiši ga u **Fiksan iznos**, ili **Procenat transakcije** i upiši ga u **Procenat**, a izaberi **Ostatak** za deo koji uzima ono što drugi ostave. Svaki deo ide ili u **Kategoriju** ili, kao **Prenos**, na **Račun**. Na primer, za uplatu osiguranja od -150,00, 100,00 kao Osiguranje, 30,00 kao Naknade i ostatak kao Ostalo daje -100,00, -30,00 i -20,00.

Fiksan iznos je u sopstvenoj valuti transakcije: 100,00 je 100 dolara na dolarskom računu i 100 jena na jenskom računu, pa pravilo koje poklapa račune u različitim valutama treba ograničiti uslovom **Račun** ili **Valuta**. Fiksan iznos može imati najviše onoliko decimalnih mesta koliko ih valuta transakcije nosi (četiri za obične valute); pravilo čiji iznos ima više ostavlja transakciju na miru.

Procenti moraju da se saberu tačno na 100% kada je svaki deo procenat; u suprotnom moraju da se saberu na manje od 100%, a jedan deo mora da uzme ostatak. Procenat se zaokružava na pare valute transakcije, a kada je svaki deo procenat, poslednji uzima razliku zaokruživanja, pa su 33,33%, 33,33% i 33,34% od 100,00 jednaki 33,33, 33,33 i 33,34. Fiksni iznosi koji zajedno daju više od transakcije, ili bilo šta osim njenog iznosa kada nijedan deo ne uzima ostatak, ostavljaju transakciju na miru. Deo koji ostane bez ičega izbacuje se, a podela traži bar dva dela koja nisu izbačena.


<a id="splits-from-the-banks-text"></a>

#### Podele iz teksta banke

**Podeli transakciju** je za red banke koji sam imenuje svoje delove, kao što je uplata kredita koju banka opisuje kao `PRINCIPAL: 1200,50 INTEREST: 300,25`. U odeljku Ako dodaj uslov na tekst primaoca ili opis sa **poklapa se sa obrascem**, zahvatajući svaki iznos (`*PRINCIPAL: {principal} INTEREST: {interest}*`). U radnji, svaki deo uzima svoj **Iznos** iz zahvata, fiksnog iznosa, procenta ili **Ostatak**, i ide ili u **Kategoriju** ili, kao **Prenos**, na **Račun**, sa neobaveznom **Beleškom**; **Primalac transakcije (neobavezno)** postavlja primaoca cele transakcije. Podela ima od 2 do 10 delova i oni moraju da se saberu na iznos transakcije; u suprotnom pravilo ostavlja transakciju na miru. Vodič **Kako ovo da koristiš** na kartici prolazi kroz ovaj primer.

![Radnja Podeli transakciju: glavnica zahvaćena iz opisa ide na račun Hipoteka za kuću kao prenos, a kamata u kategoriju Kamata na hipoteku, sa vodičem Kako ovo da koristiš pored njih](images/rules-split-action.png)


<a id="settling-a-loan-installment"></a>

#### Poravnanje rate kredita

**Poravnaj ratu kredita** je za bankovno zaduženje koje plaća ratu hipoteke ili kredita kao jedan iznos. Izaberi **Račun kredita** i koliko **Dana pre datuma dospeća** i **Dana posle datuma dospeća** banka sme da naplati uplatu. Poklopljeno zaduženje plaća ratu koja dospeva u tom opsegu: postaje podela, sa glavnicom prenetom na račun kredita i kamatom proknjiženom u kategoriju kamate kredita (ili u **Kategoriju kamate** koju izabereš), obe obračunate u Troškovniku za tu ratu. Svaka [naknada](accounts.md#mortgage-fees) hipoteke takođe postaje sopstvena stavka, u iznosu koji naknada naplaćuje za tu ratu, a samo ostatak zaduženja deli se na glavnicu i kamatu. **Zaduženje veće od rate** i **Zaduženje manje od rate** određuju šta se dešava kada se iznosi razlikuju za više od nekoliko para: plati razliku kao dodatnu glavnicu, prvo plati kamatu, ili ostavi transakciju na miru. Isključi automatsko knjiženje na zakazanoj uplati kredita da se rata ne bi platila dvaput; uređivač te upozorava kada je uključeno. Opcija **Uparivanje uplata** na hipoteci ili kreditu pravi ovakvo pravilo umesto tebe; pogledaj [Uparivanje uplata](accounts.md#payment-matching).

---

## Testiranje pravila

Uređivač može da pokaže šta bi pravilo uradilo pre nego što ga sačuvaš. Nijedan test ništa ne menja.

### Testiraj pravilo: koje transakcije se poklapaju

**Testiraj pravilo** na dnu odeljka Ako navodi tvoje postojeće transakcije koje se poklapaju sa uslovima, unutar opsega **Aktivno između** tog pravila, po deset na stranici, na istom spisku kao stranica Transakcije. Gleda samo uslove, pa radi i pre nego što dodaš radnju.

![Testiraj pravilo ispod uslova: broj transakcija koje se poklapaju i njihova prva stranica](images/rules-test-match.png)

### Panel Test: šta bi se promenilo

Panel **Test** ispod radnji isprobava celo pravilo, sačuvano ili ne, na tvojim postojećim transakcijama. Izaberi **Račune** (podrazumevano svi), datum **Od** i **Do**, i koliko **Najnovijih transakcija za pregled** (podrazumevano 200, do 1.000), pa klikni na **Testiraj pravilo**. Rezultat kaže koliko bi se transakcija promenilo od koliko ih je pregledano, navodi svaku sa njenom **Planiranom izmenom**, a transakcije koje bi pravilo ostavilo na miru navodi sa razlogom (na primer, to je prenos, koji nema kategoriju). Kada datumi obuhvataju više transakcija nego što je pregledano, rezultat to kaže: uključene su samo najnovije, pa povećaj broj ili suzi datume da bi stigao do starijih.

![Panel Test posle opcije Testiraj pravilo: koliko bi se transakcija promenilo od pregledanih, i svaka sa novim opisom i, gde je nema, oznakom Date night](images/rules-test-panel.png)

Kada promeniš pravilo ili filtere posle testa, rezultat ostaje na ekranu ali je označen kao zastareo dok ponovo ne testiraš. Ako je poslednji test pokazao da se pravilo ne poklapa ni sa jednom pregledanom transakcijom, uređivač to kaže pored **Sačuvaj pravilo**; čest uzrok je obrazac bez `*`, koji poklapa samo ceo tekst.

---

## Pokretanje pravila na postojećim transakcijama

Sačuvano pravilo može da se primeni na transakcije koje već imaš: izaberi **Pokreni na postojećim transakcijama** u meniju njegovog reda na stranici Pravila, ili klikni na **Pokreni na postojećim transakcijama** u uređivaču (prvo sačuvaj izmene).

1. Izaberi **Račune**, datume **Od** i **Do** i koliko **Najnovijih transakcija za pregled**.
2. Klikni na **Pregled**. Dijalog navodi svaku transakciju koju bi pravilo promenilo i kako, kao i one koje bi ostavilo na miru sa razlogom. Ništa još nije promenjeno.
3. Klikni na **Potvrdi i pokreni** da primeniš tačno ono što je pregled pokazao.

![Dijalog Pokreni za pravilo Kafa u prolazu posle opcije Pregled: starije kupovine u kafićima koje bi dobile oznaku Coffee run, sa opcijom Potvrdi i pokreni ispod](images/rules-run-dialog.png)

Ako su se tvoje transakcije ili pravilo promenili između pregleda i potvrde, ništa se ne upisuje, a dijalog umesto toga prikazuje novi pregled za potvrdu. Pokretanje može da se poništi kao jedan korak iz istorije radnji; pogledaj [Poništavanje i ponovno primenjivanje](transactions.md#undo-and-redo). Pokretanje koje je samo stavilo AI preglede u red nema šta da se poništi.

Pokretanje neke transakcije ostavlja na miru i kaže zašto: prenos nema kategoriju koju bi trebalo postaviti, kategorije podele pripadaju njenim stavkama, a kada je uključeno **Zaključaj usaglašene transakcije** (pogledaj [Podešavanja](settings-and-security.md#transactions)) usaglašena transakcija se ne menja. Opseg **Aktivno između** tog pravila važi i za pokretanje.

---

## Istorija pravila

Odeljak **Istorija** sačuvanog pravila navodi najnovije transakcije koje je promenilo, najnovije prve: **Datum**, **Primalac** i **Iznos** svake, **Izvor** izmene (**Napravljeno**, **Uvezeno** ili **Ručno pokretanje**), **Izmenu** koju je napravilo i kada je **Primenjeno**. **Prikaži** otvara transakciju na stranici Transakcije. Istorija čuva poslednjih 50 izmena i drži ih godinu dana.

![Odeljak Istorija pravila Kafa u prolazu: dve nove transakcije koje je označilo kada su napravljene, sa izmenom i vremenom kada je primenjeno](images/rules-history.png)

---

## Pravila na drugim mestima u Troškovniku

- **Uvozi.** Pravila podešena da se izvršavaju pri uvozu primenjuju se na svaku uvezenu transakciju; vide tekst primaoca onakav kakav je bio u datoteci. Pogledaj [Uvoz transakcija](importing-transactions.md#rules).
- **Pregled sinhronizacije banke.** Širenje reda u pregledu prve sinhronizacije bankovnog računa prikazuje koja se tvoja pravila uvoza poklapaju sa njim i šta bi promenila. Pogledaj [Pregled i sinhronizacija](settings-and-security.md#previewing-and-syncing).
- **Oznake.** Pogledaj [Oznake i pravila](tags.md#tags-and-rules) za pravila koja dodaju, uklanjaju i testiraju oznake.
- **AI asistent.** Asistent i MCP klijenti mogu umesto tebe da navode, prave, menjaju, testiraju i pokreću pravila, uvek uz potvrdu. Pogledaj [Pravljenje izmena](ai.md#making-changes).

> [!TIP]
> Novo pravilo počni sa uključenim **Samo ako je prazno** i prvo ga isprobaj na postojećim transakcijama. Kada panel Test pokaže ono što očekuješ, sačuvaj ga, pa ga pokreni na istoriji ako želiš da se i starije transakcije poklope.
