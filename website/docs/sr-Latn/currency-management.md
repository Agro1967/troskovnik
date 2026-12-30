# Upravljanje valutama

Troškovnik podržava više valuta za međunarodne korisnike i za sve koji imaju račune, hartije od vrednosti ili kupovine u različitim valutama. Svaki iznos se pretvara u tvoju matičnu valutu po kursu za svoj datum.

---

## Podržane valute

Troškovnik poznaje svaku valutu iz standarda ISO 4217, a možeš da dodaš i sopstvenu valutu, uključujući kriptovalutu (pogledaj [Kriptovalute](#cryptocurrencies)). Ti biraš koje koristiš: matičnu valutu pri prvoj prijavi i sve ostale koje dodaš sa stranice Valute, iz obrasca transakcije ili kroz uvoz. Valuta koju nisi dodao ne pojavljuje se na tvojim listama.

### Upravljanje valutama

Idi na **Alati > Valute** da vidiš valute i upravljaš njima.

![Stranica Valute, sa spiskom valuta, njihovom upotrebom i kursom prema matičnoj valuti](images/currencies-page.png)

Stranica prikazuje broj **Ukupno valuta**, **Aktivne** i **Neaktivne**, polje za pretragu i filter **Sve** / **Aktivne** / **Neaktivne**. Red ispod dugmadi navodi odakle dolaze kursevi. Svaki red prikazuje:

| Kolona | Opis |
|--------|------|
| **Oznaka** | Trocifrena oznaka valute. Tvoja matična valuta je označena kao **Podrazumevana**, a kriptovaluta kao **Kripto**, sa simbolom cene ispod |
| **Naziv** | Naziv valute |
| **Simbol** | Simbol koji se prikazuje uz iznose, na primer $, € ili £ |
| **Decimale** | Koliko decimalnih mesta imaju iznosi u ovoj valuti (2 za većinu, 0 za jen, do 8 za kriptovalutu, podrazumevano 8) |
| **Upotreba** | Koliko tvojih računa i hartija od vrednosti koristi valutu, skraćeno: "15 računa, 5 hartija" |
| **Kurs** | Vrednost jedne jedinice valute u tvojoj matičnoj valuti, prema poslednjem sačuvanom kursu (N/A kada još nijedan nije sačuvan) |
| **Status** | Aktivna ili neaktivna |
| **Radnje** | **Detalji**, **Izmeni** (za valute koje si sam napravio), **Deaktiviraj** / **Aktiviraj** i **Obriši** |

Valuta koja je u upotrebi i tvoja matična valuta ne mogu da se deaktiviraju niti obrišu. Deaktiviranje valute sakriva je sa lista valuta, bez brisanja.

### Detalji valute

Klikni na red valute ili na **Detalji** u njenim radnjama da otvoriš stranicu sa detaljima. **Nazad na valute** iznad naslova vraća te na listu, a strelica pored naslova vodi pravo na drugu aktivnu valutu (neaktivne valute nisu na spisku). Na telefonu ili tabletu, kada se naslov pomeri iz vidokruga, traka zaglavlja prikazuje **Valute – *valuta*** sa strelicom koja otvara isti meni.

![Stranica sa detaljima valute, sa zbirovima, grafikonom kursa i istorijom kurseva](images/currency-detail.png)

Kartice na vrhu prikazuju:

| Kartica | Opis |
|---------|------|
| **Transakcije** | Koliko tvojih transakcija koristi valutu: onih knjiženih na računu u toj valuti i onih plaćenih u njoj sa računa u drugoj valuti. Poništene transakcije i stavke podele se ne računaju |
| **Ukupno u** valuti | Svi ti iznosi sabrani, bez obzira da li su potrošeni ili primljeni, pa se kupovina i njen povraćaj računaju kao novac koji se kretao |
| **Ukupno u** tvojoj matičnoj valuti | Isti zbir u tvojoj matičnoj valuti, svaka transakcija po sopstvenom kursu ako ga ima, a inače po kursu za svoj datum. Ako kurs nedostaje za neke transakcije, kartica umesto toga prikazuje **Konvertovani deo u** tvojoj matičnoj valuti, navodi koliko transakcija izostavlja i koji kurs nedostaje; koristi **Popuni praznine u istoriji kurseva** ispod kartica da ga preuzmeš, ili stranicu sa detaljima valute koju nedostajući kurs navodi kada je to druga valuta (plaćanje u ovoj valuti sa računa u trećoj) |
| **Poslednji kurs** | Vrednost jedne jedinice valute u tvojoj matičnoj valuti, sa datumom i izvorom poslednjeg sačuvanog kursa |

Ispod kartica, **Sačuvani kursevi** navodi koliko dnevnih kurseva Troškovnik ima za valutu u odnosu na tvoju matičnu valutu i koje datume pokrivaju, i nudi **Popuni praznine u istoriji kurseva** (pogledaj [Istorija kurseva](#rate-history)). Grafikon i tabela se ponovo učitavaju sa onim što je preuzeto.

Grafikon **Kurs** crta sačuvani kurs tokom vremena kao liniju, u tvojoj matičnoj valuti za 1 jedinicu valute, sa dugmadima za period iznad njega. Kursevi po kojima su se poravnale tvoje transakcije (kupovina uneta u stranoj valuti ili prenos između računa u dve valute) istaknuti su kao tačke na sopstvenoj vrednosti, pa se plaćanje izvršeno po kursu daleko od tržišnog jasno izdvaja. Pređi mišem preko grafikona da vidiš kurs na neki dan i transakcije oko njega.

Period koji izabereš na grafikonu važi i za kartice i tabelu ispod njega:

| Kartica | Opis |
|---------|------|
| **Kursevi u periodu** | Koliko kurseva period sadrži, sačuvanih i onih iz tvojih transakcija, kao i prvi i poslednji datum među njima |
| **Prosečno odstupanje** | Koliko su se u proseku kursevi po kojima su se poravnale tvoje transakcije razlikovali od sačuvanog kursa za isti datum, bilo da je tvoj bio viši ili niži. Transakcija koja nema sačuvan kurs u 45 dana pre svog datuma ne može da se poredi; kartica navodi koliko ih je, imenuje par koji nedostaje i najstariji datum na koji nedostaje, a **Popuni praznine u istoriji kurseva** preuzima ono što izvor kurseva ima za njih |

Tabela **Istorija kurseva** navodi svaki kurs u periodu, stranicu po stranicu, sa **Datum**, kursom u oba smera i **Izvor**: Yahoo Finance, Frankfurter (ECB), Frankfurter (centralne banke), Fiksni kurs evra, Uvoz iz Money-ja, Uvoz iz KMyMoney-ja, ili **Transakcija** za kurs po kom se poravnala neka tvoja transakcija, sa opisom te transakcije. Klikni na zaglavlje kolone da sortiraš po njoj, koristi **Sve** / **Yahoo** / **Frankfurter** / **Transakcije** iznad tabele da prikažeš jedan izvor i klikni na **Izvezi CSV** da preuzmeš svaki red koji filter prikazuje.

Tvoja matična valuta nema sopstveni kurs, pa njena stranica prikazuje samo broj transakcija i zbir.

### Dodavanje valute

1. Klikni na **+ Nova valuta**
2. Upiši **Oznaka valute** (na primer `SEK`) ili njen naziv i klikni na **Potraži** da se popune **Naziv**, **Simbol** i **Broj decimala**. Ako **Potraži** ništa ne pronađe, popuni ih sam
3. Proveri podatke i klikni na **Napravi valutu**

Ako je oznaka već na tvojoj listi, ali neaktivna, obrazac umesto toga nudi **Ponovo aktiviraj**.

![Obrazac Nova valuta](images/currency-form.png)

Valutu možeš da dodaš i bez napuštanja transakcije: izbor valute u obrascu transakcije ima **Dodaj valutu...**.

Prihvata se i oznaka koja nije ISO 4217 oznaka, a obrazac navodi da to nije standardna oznaka valute. Ako je reč o kriptovaluti, klikni na **Koristi kriptovalutu** i pogledaj [Kriptovalute](#cryptocurrencies) ispod.

---

## Kriptovalute

Kriptovaluta kao što je bitkoin može da bude valuta u Troškovniku, tako da je [račun kripto novčanika](accounts.md#cryptocurrency-wallets) može držati. Dodaj kovanicu na stranici Valute kao i svaku drugu valutu, sa **Kriptovaluta** kao njenom vrstom.

![Obrazac Nova valuta za kriptovalutu, sa proverenim simbolom cene](images/currency-form-crypto.png)

### Dodavanje kriptovalute

1. Na **Alati > Valute** klikni na **+ Nova valuta**
2. Upiši **Oznaka valute**, na primer `BTC`
3. Pod **Vrsta** izaberi **Kriptovaluta** (drugi izbor, **Zvanična valuta**, je obična valuta). Za oznaku koja nije standardna oznaka valute obrazac nudi **Koristi kriptovalutu**, što radi isto
4. Upiši **Simbol cene** kovanice (pogledaj ispod) i klikni na **Proveri**. Troškovnik proverava simbol preko Yahoo Finance, prikazuje **Cena u valuti** i valutu u kojoj se simbol kotira (na primer "Cena u valuti EUR") i popunjava **Naziv** ako je prazan
5. Popuni **Simbol** koji se prikazuje uz iznose, na primer ₿, proveri **Broj decimala** i klikni na **Napravi valutu**

Kovanica se zatim nudi na listi **Valuta** novog računa kripto novčanika. Na stranici Valute označena je sa **Kripto** pored svoje oznake, sa simbolom cene ispod.

### Oznake i simboli cene

Oznaka valute uvek ima tri slova. Ticker većine kovanica to već jeste (`BTC`, `ETH`, `SOL`); kovanica čiji je ticker duži dobija trocifrenu oznaku po tvom izboru, a njen simbol cene nosi pravi ticker. Dogecoin, na primer, može da bude `DOG` sa simbolom cene `DOGE-USD`.

**Simbol cene** je Yahoo Finance simbol kovanice u odnosu na običnu valutu: ticker kovanice, crtica i trocifrena oznaka valute, kao `BTC-EUR`, `ETH-USD` ili `DOGE-USD`. On govori Troškovniku za koju kovanicu da preuzima kurseve. **Proveri** prihvata samo simbol koji Yahoo Finance prijavljuje kao kriptovalutu.

Simbol cene nije obavezan, ali bez njega kovanica nema kurs: novčanik u toj kovanici i dalje čuva stanje u kovanici, ali se njegova vrednost u tvojoj matičnoj valuti svuda prikazuje kao nepoznata (nikada kao nula), a stranica navodi koji kurs nedostaje. Na stranici Valute takva kovanica prikazuje **Nema simbola cene**. Izmeni valutu da dodaš simbol; sledeće osvežavanje kurseva preuzima njene kurseve.

### Kursevi za kriptovalutu

Kursevi kovanice preuzimaju se svaki dan, **uključujući vikende**, jer kripto tržišta nikada ne zatvaraju: sa ostalim valutama radnim danima, a subotom i nedeljom samostalno. Red ispod dugmadi na stranici Valute navodi **Kripto parovi (Yahoo)** među izvorima kurseva.

Simbol cene imenuje kovanicu; valuta u kojoj se ceni je svaka valuta koju koristiš. Ako je tvoja matična valuta CAD, Troškovnik traži `BTC-CAD` čak i kada je simbol cene `BTC-EUR`, pa je kurs tržišni, a ne preračunat preko treće valute.

### Šta možeš da promeniš

- **Vrsta** -- kada išta koristi oznaku (račun, transakcija, hartija od vrednosti, sačuvani kurs i tako dalje), njena vrsta ne može da se menja i Troškovnik odbija izmenu. Kovanica ostaje kovanica, a obična valuta ostaje obična
- **Simbol cene** -- može da se promeni u svakom trenutku; sledeće osvežavanje preuzima kurseve za novi simbol
- **Broj decimala** -- do osam; kriptovaluta podrazumevano ima osam (satoši za bitkoin), dok obične valute zadržavaju dva ili svoj standardni broj. Iznos sa više decimala nego što valuta nosi se odbija umesto da se zaokruži; [Preciznost](accounts.md#precision) ima detalje

Kriptovaluta je samo za račune kripto novčanika: nijedna druga vrsta računa i nijedna hartija od vrednosti ne može da je koristi. Da držiš kovanicu kao investiciju, evidentiraj je umesto toga kao [kripto hartiju od vrednosti](investments.md#cryptocurrency) čija je cena u običnoj valuti.

---

## Matična valuta

Tvoja matična valuta (**Podrazumevana valuta**) je osnovna valuta koja se koristi za:

- **Zbirove na početnoj tabli** -- Stanja svih računa se pretvaraju u tvoju matičnu valutu
- **Obračune neto vrednosti** -- Sva imovina i obaveze izražavaju se u tvojoj matičnoj valuti
- **Izveštaje** -- Finansijski izveštaji koriste tvoju matičnu valutu za zbirove
- **Zbirove portfolija** -- Pozicije u drugim valutama se pretvaraju za zbirove na stranici Investicije

Biraš je pri prvoj prijavi, a možeš da je promeniš u svakom trenutku u **Podešavanja > Podešavanja** pod **Podrazumevana valuta**. Kolona Kurs na stranici Valute zatim prikazuje svaki kurs prema novoj matičnoj valuti.

---

## Kursevi

### Automatska ažuriranja

Troškovnik preuzima najnovije kurseve za valute koje koristiš svakog radnog dana u 17:05 po njujorškom vremenu, posle zatvaranja tržišta, i čuva ih tako da svaki prošli datum zadrži sopstveni kurs. Klikni na **Osveži kurseve** na stranici Valute da ih preuzmeš odmah; red ispod te oznake prikazuje koliko je prošlo od poslednjeg ažuriranja kurseva.

Kursevi dolaze od **Frankfurter**, koji objedinjuje objavljene kurseve oko stotinu centralnih banaka i seže decenijama unazad (američki dolar prema kanadskom dolaru od 1953), uključujući valute koje više ne postoje, kao što je nemačka marka, a zatim od **Yahoo Finance** za sve na šta Frankfurter ne odgovara. Valuta koju je evro zamenio 1999. (austrijski šiling, belgijski franak, nemačka marka, španska peseta, finska marka, francuski franak, irska funta, italijanska lira, luksemburški franak, holandski gulden i portugalski eskudo) pretvara se u evre po svom fiksnom konverzionom kursu na svaki datum, i pre 1999, uz oznaku **Fiksni kurs evra**. Prema bilo kojoj drugoj valuti koristi Frankfurterove tržišne kurseve, koji se završavaju kada je valuta povučena (2001. ili 2002). Kursevi sačuvani pre nego što je Troškovnik prešao na mešavinu kurseva centralnih banaka zadržavaju oznaku **Frankfurter (ECB)**. Kursevi kriptovalute uvek dolaze od Yahoo Finance preko njenog simbola cene, svakog dana u nedelji (pogledaj [Kursevi za kriptovalutu](#exchange-rates-for-a-cryptocurrency)).

### Istorija kurseva

[Stranica sa detaljima](#currency-details) valute prikazuje kurseve koje Troškovnik ima za nju prema tvojoj matičnoj valuti. Njen odeljak **Sačuvani kursevi** sadrži:

- **Sačuvana istorija** -- prvi i poslednji sačuvani datum i broj zapažanja
- **Popuni praznine u istoriji kurseva** -- preuzima dnevne kurseve koji nedostaju tvojim izveštajima, od prvog datuma na koji tvoji podaci koriste valutu do danas

Grafikon i tabela **Istorija kurseva** ispod njega navode same sačuvane kurseve. Isti pregled i isto dugme pojavljuju se u obrascu za izmenu valute koju si sam napravio.

![Sačuvani kursevi valute, sa dugmetom koje popunjava praznine](images/currency-rate-history.png)

Izveštaji sa datumom pre prvog sačuvanog kursa ne mogu da pretvore tu valutu. Posle uvoza ili vraćanja iz rezervne kopije, Troškovnik u pozadini popunjava istoriju kurseva svake strane valute koju koriste uvezeni ili vraćeni računi i njihove hartije od vrednosti, od prvog datuma na koji je koriste do danas; ne moraš to da pokrećeš. Koristi **Popuni praznine u istoriji kurseva** za sve što nije moglo da se preuzme, na primer dok izvor kurseva nije odgovarao.

### Smer kursa

Kurs je uvek broj jedinica jedne valute za **jednu jedinicu** druge, a smer u kom se čita zavisi od mesta na kom ga gledaš:

- Kolona **Kurs** na stranici Valute i stranica sa detaljima valute prikazuju tvoju matičnu valutu za 1 jedinicu valute iz tog reda; tabela na stranici sa detaljima pored njega prikazuje i recipročnu vrednost.
- Kurs same transakcije (kupovina u stranoj valuti, prenos između valuta, investiciona trgovina u stranoj valuti) prikazuje valutu *računa* za 1 jedinicu valute u kojoj si je uneo -- što je isti broj kao na stranici Valute samo kada je račun slučajno u tvojoj matičnoj valuti.

Troškovnik čuva istoriju svakog para valuta u jednom stalnom smeru -- kriptovaluta u paru sa zvaničnom valutom uvek se čuva kao kovanica prema zvaničnoj valuti, a svaki drugi par po običnom abecednom redosledu oznaka -- i prikazuje ti recipročnu vrednost kad god to nije smer koji si tražio, tako da je kurs na stranici sa detaljima isto zapažanje u kom god smeru da je sačuvano.

### Istorijski kursevi

Kada Troškovnik pretvara iznos, koristi kurs za datum same transakcije -- najnoviji sačuvani kurs na taj datum ili pre njega -- a ne današnji kurs. Tako istorijski izveštaji ostaju tačni. Ako nijedan kurs dovoljno blizu tom datumu nije sačuvan, Troškovnik ne pogađa: iznos se prikazuje kao delimičan, a stranica navodi par valuta kome je potreban kurs.

### Kursevi na pojedinačnim transakcijama

Transakcija koja beleži sopstveni kurs -- prenos između valuta, kupovina u stranoj valuti ili investiciona trgovina u valuti različitoj od valute računa -- uvek se pretvara po tom kursu, a ne po tržišnom kursu tog dana.

---

## Kupovine u stranoj valuti

Da evidentiraš kupovinu u drugoj valuti, na primer račun hotela u evrima plaćen karticom u kanadskim dolarima:

1. U obrascu transakcije klikni na izbor valute pored iznosa (**Valuta unosa**) i izaberi valutu u kojoj si platio
2. Unesi iznos u toj valuti
3. Troškovnik prikazuje **Ukupno u** valuti računa, pretvoreno po kursu tog dana (prikazano kao "1 EUR = ... CAD" sa datumom). Ako za taj dan nije sačuvan kurs, sam unesi pretvoreni iznos -- na primer iz izvoda

Registar može da prikaže takve transakcije u valuti računa ili u originalnoj valuti.

### Naknade za transakcije u stranoj valuti

Mnoge kreditne kartice dodaju naknadu na kupovine u stranoj valuti. Podesi **Naknada za konverziju strane valute (nije obavezno)** u podešavanjima računa, i Troškovnik uključuje naknadu u pretvoreni zbir svake strane kupovine ("Uključuje 2.5% naknade za transakciju u stranoj valuti"). Stranica računa tada prikazuje odeljak **Naknade za transakcije u stranoj valuti**, a izveštaj **Provizije za transakcije u stranoj valuti** sabira naknade na tvojim računima tokom vremena. Kada računi koje izabereš koriste različite valute, izveštaj prikazuje naknade u tvojoj podrazumevanoj valuti, svaku pretvorenu po kursu sopstvene transakcije. Ako valuta nema kurs, njene naknade se izostavljaju, a zbir se označava kao delimičan. Podešavanja računa pogledaj u [Računi](accounts.md).

![Izveštaj Provizije za transakcije u stranoj valuti](images/report-foreign-currency-fees.png)

---

## Prenosi između valuta

Kada prenosiš novac između računa koji koriste različite valute, Troškovnik obavlja pretvaranje:

### Kako to radi

1. Napraviš prenos sa Računa A (npr. USD) na Račun B (npr. CAD)
2. Unesi **Iznos prenosa** u valuti izvornog računa
3. **Primljeni iznos** u valuti odredišta izračunava se iz kursa; ispravi ga na iznos koji je zaista stigao ako je tvoja banka koristila drugi kurs
4. Obe transakcije su povezane

### Tokom uvoza

Prenosi između valuta uvezeni iz QIF datoteka zahtevaju posebno rukovanje jer QIF format ne beleži podatke o kursu:

1. Prva strana prenosa uvozi se normalno. Strana drugog računa pravi se umesto tebe sa **procenjenim iznosom**: iznosom pretvorenim po istorijskom kursu za datum prenosa. Ako za taj par i datum nije dostupan kurs, red se ne uvozi, a rezultat uvoza navodi par i datum
2. Procenjena strana prikazuje oznaku **Procenjeni iznos**, a zadržavanje miša iznad nje objašnjava procenu. Pretraži transakcije po `is:provisional` da navedeš svaki takav red
3. Kada se uveze datoteka drugog računa, Troškovnik uparuje prenos, zamenjuje procenu iznosom koji ta datoteka navodi i oznaka nestaje. Kada jedna QIF datoteka sadrži oba računa, prenos se evidentira jednom, sa iznosom koji navodi svaki račun
4. Ako već znaš iznos koji je zaista stigao, ili je procena tačna, izaberi **Potvrdi iznos** na redu da ga zadržiš kakav jeste. Radnja može da se poništi iz istorije radnji. Izmena prenosa i unos drugačijeg iznosa za tu stranu takođe je potvrđuje

Ako dva investiciona računa imaju nekoliko različitih prenosa između sebe istog dana, Troškovnik uparuje iznose koji odgovaraju kursu tog dana. Red koji ne može da razlikuje od ostalih ne uvozi se, a rezultat uvoza ga navodi sa njegovim računima, datumom i iznosom. Isto se dešava kada si već potvrdio procenu, a datoteka drugog računa zatim navodi malo drugačiji iznos. Pronađi evidentirani prenos kome pripada i tamo unesi ispravan iznos; ponovni uvoz datoteke tada ne dodaje ništa. Ako je red poseban prenos, unesi ga ručno.

Procena se računa u tvoja stanja, neto vrednost i izveštaje, koji označavaju svaki iznos koji je sadrži ("uključuje procenjene iznose") umesto da je izostave. Zatvoren račun sa stanjem nula ne dodaje ništa tvojoj neto vrednosti, pa njegove procene ne označavaju tvoju trenutnu neto vrednost; meseci u kojima je još imao novca i dalje su označeni. Izmena beleške ili bilo kog drugog polja nikada ne menja da li je iznos procena.

Uvoz Microsoft Money `.mny` datoteke donosi i Moneyjevu istoriju kurseva (prikazanu sa izvorom "Uvoz iz Money-ja"). Uvoz KMyMoney datoteke radi isto sa sopstvenom istorijom kurseva programa KMyMoney (prikazanom sa izvorom "Uvoz iz KMyMoney-ja").

---

## Valuta u izveštajima

### Pretvaranje za izveštaje

Svi izveštaji automatski pretvaraju iznose u tvoju matičnu valutu koristeći:

- Kurs na datum transakcije radi istorijske tačnosti
- Najnoviji kurs za izveštaje o trenutnom stanju

### Računi u više valuta u izveštajima

Kada izveštaj obuhvata račune u različitim valutama, svi iznosi se pretvaraju u tvoju matičnu valutu pre sabiranja. To znači:

- Izveštaj o potrošnji ispravno upoređuje kupovinu od 100 USD sa kupovinom od 130 CAD
- Izveštaji o neto vrednosti tačno spajaju imovinu u različitim valutama

Ako kurs nedostaje za neke iznose, izveštaj navodi koji su iznosi delimični i kojoj valuti je potreban kurs, umesto da tiho izostavi iznose ili ih računa nepretvorene.

### Izloženost valutama

Izveštaj **Izloženost valutama** (pod **Investicije** na stranici [Izveštaji](reports.md#investment-reports)) prikazuje koliki deo tvog portfolija je u kojoj valuti, sa njegovom izvornom vrednošću, kursom i pretvorenom vrednošću.

![Izveštaj Izloženost valutama](images/report-currency-exposure.png)

---

## Hartije od vrednosti i valuta

Svaka hartija od vrednosti trguje u sopstvenoj valuti, koja se popunjava kada pretražiš hartiju (na primer USD za listing na NYSE ili NASDAQ, CAD za TSX, GBP za Londonsku berzu). Možeš da je promeniš u obrascu hartije.

Ako imaš hartije od vrednosti koje trguju u valuti različitoj od tvog investicionog računa, tržišne vrednosti se pretvaraju u valutu računa radi prikaza, a u tvoju matičnu valutu za zbirove portfolija. Investiciona transakcija u stranoj hartiji beleži sopstveni **Kurs** i **Konvertovani zbir**. Pogledaj [Investicije](investments.md#transaction-fields).
