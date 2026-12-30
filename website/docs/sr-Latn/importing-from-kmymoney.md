# Uvoz iz programa KMyMoney

Ovo je kompletan vodič za prelazak sa podacima o finansijama iz programa KMyMoney u Troškovnik. Uvoziš samu KMyMoney datoteku -- nije potreban nikakav QIF ni CSV izvoz.

Za uvoz iz drugih izvora pomoću CSV ili OFX/QFX datoteka vidi [Uvoz transakcija](importing-transactions.md). Ako dolaziš iz programa Microsoft Money, vidi [Uvoz iz programa Microsoft Money](importing-from-microsoft-money.md).

---

## Pregled

Troškovnik direktno čita KMyMoney datoteku -- `.kmy` (podrazumevani KMyMoney format, komprimovan XML dokument) ili običnu `.xml` datoteku -- sa nepromenjenim računima, stablom kategorija, primaocima, oznakama, transakcijama, prenosima, podelama, hartijama od vrednosti, istorijom cena, kursevima i zakazanim transakcijama. Ništa ne treba instalirati, KMyMoney ne mora da bude na računaru, a datoteka nikada ne napušta tvoj Troškovnik server.

Uvoz prati isti tok kao [uvoz iz programa Microsoft Money](importing-from-microsoft-money.md): otpremanje, pregled, uvoz u pozadini i izveštaj o proveri. Razlika koja je bitna za tebe: Troškovnik **stanje svakog računa i svaku poziciju izračunava direktno iz tvoje KMyMoney datoteke**, koristeći sopstvenu KMyMoney aritmetiku, i poredi rezultat sa onim što je zaista uvezao. Zato se problem u mapiranju vidi kao razlika koju možeš da pronađeš, a ne kao tiha greška.

---

## Pre nego što počneš

**Sačuvaj datoteku bez enkripcije.** Jedina enkripcija u KMyMoney-u je GPG nad celom datotekom, a Troškovnik ne može da je dešifruje. U KMyMoney-u isključi enkripciju (**Settings > Configure KMyMoney > Encryption**) i ponovo sačuvaj datoteku, ili dešifruj kopiju pomoću `gpg -d`, pa uvezi to.

**Koristi `.kmy` ili `.xml` datoteku.** Korak otpremanja prihvata `.kmy` i `.xml`. `.kmy` ide u KMyMoney uvoznik, koji iz sadržaja odlučuje šta je. `.xml` se prvo pregleda: Troškovnik čita početak datoteke i otvara je kao KMyMoney datoteku ako to jeste, kao OFX bankovni izvod ako je to (vidi [Uvoz transakcija](importing-transactions.md)), a inače je odbija, pa se zalutala XML datoteka nikada ne pogađa.

**Ako su tvoji podaci u SQL bazi, prvo ih sačuvaj kao datoteku.** KMyMoney SQL baza (SQLite) ne može da se uveze. Otvori je u KMyMoney-u, izaberi **File > Save As**, odaberi KMyMoney (`.kmy`) format i uvezi sačuvanu datoteku.

**Ne koristi anonimizovanu datoteku.** KMyMoney može da napiše anonimizovanu kopiju (`.anon.xml`) za izveštaje o greškama. Ona izmeša svaki iznos i zameni imena, pa to nisu tvoji podaci i Troškovnik je odbija. Uvezi originalnu datoteku.

**Veoma stare datoteke.** Binarni format programa KMyMoney 0.8 i starijih se odbija. Otvori datoteku u aktuelnom KMyMoney-u, ponovo je sačuvaj i uvezi rezultat.

**Ništa ne treba zatvarati i ništa se ne menja.** Troškovnik čita kopiju koju otpremiš i nikada ne piše u tvoju KMyMoney datoteku. Pravljenje rezervne kopije godina finansija ipak ništa ne košta.

**Prvi put uvezi u prazan profil.** Prvi uvoz pravi ono što datoteka opisuje; račun istog imena koji već postoji dobija transakcije iz datoteke bez toga da Troškovnik utvrđuje koje već ima, pa ćeš na profilu sa podacima unetim na neki drugi način dobiti duplikate. Ako si isprobavao Troškovnik i želiš da počneš iznova, korak pregleda nudi **Počni iznova**, što pokreće istu operaciju Obriši moje podatke kao **Podešavanja > Opasna zona**, pre početka uvoza. Traži da ukucaš reč za potvrdu i ponovo uneseš lozinku, i ne može da se poništi. Takođe poništava filtere i izbore koje je ovaj pregledač zapamtio za tvoje stranice, uz zadržavanje podešavanja prikaza.

**Otpremi istu datoteku ponovo kad god želiš.** Troškovnik pamti KMyMoney datoteku koju je uvezao, pa je kasnije otpremanje te datoteke sinhronizacija: uvozi se samo ono što se promenilo u KMyMoney-u. Vidi [Ponovna sinhronizacija](#syncing-again). Ponovno otpremanje tačno istih bajtova prvog uvoza se odbija, jer ne sadrže ništa novo.

**Ako sam hostuješ, proveri ograničenja veličine datoteke.** Otpremljena datoteka može biti do 300 MB podrazumevano, što se podešava promenljivom `MNY_IMPORT_LIMIT_MB`. `.kmy` je komprimovan, pa važi i drugo ograničenje za ono što sadrži: najviše 100 MB XML-a kada se raspakuje (oko 200.000 transakcija uobičajene veličine; prava datoteka sa 120.000 transakcija ima 59 MB) i najviše 600.000 zapisa. Ova dva ograničenja su fiksna i ne mogu da se menjaju. Ako veliko otpremanje ne uspe, vidi [Rešavanje problema sa KMyMoney uvozom](#troubleshooting-the-kmymoney-import).

---

## Korak po korak

Idi na **Alati > Uvoz transakcija** da počneš.

**Korak 1: Otpremi datoteku**

Izaberi ili prevuci svoju `.kmy` ili `.xml` datoteku na površinu za otpremanje. KMyMoney datoteke uvozi **jednu po jednu** -- KMyMoney datoteka sadrži ceo profil, pa nema šta da se bira grupno. Troškovnik čita datoteku na serveru i prikazuje pregled. Ništa još nije upisano.

![Čarobnjak za uvoz: otpremi svoje datoteke](images/import-upload-step.png)

Ako datoteka ne može da se otvori, razlog se prikazuje crvenom bojom u koraku otpremanja (vidi [Rešavanje problema sa KMyMoney uvozom](#troubleshooting-the-kmymoney-import)). Za razliku od Microsoft Money datoteka, KMyMoney datoteka nikada ne traži lozinku.

**Korak 2: Pregledaj šta će biti uvezeno**

Ovaj korak vredi minuta koji traje.

![Pregled tvoje KMyMoney datoteke: sažetak datoteke i brojevi](images/import-kmy-review.png)

- Sažetak datoteke navodi datoteku, verziju formata KMyMoney datoteke i osnovnu valutu, i kaže da su prikazana stanja izračunata iz datoteke, na dan koji navodi. Transakcije sa kasnijim datumom se u njih ne uračunavaju.
- **Brojevi** za transakcije (sa brojem povezanih prenosa), primaoce, aliase primalaca (sa brojem primalaca koji dobijaju podrazumevanu kategoriju), kategorije, oznake, račune, hartije od vrednosti, investicione transakcije, istoriju cena, kurseve i zakazane transakcije prikazani su svaki prema ukupnom broju u datoteci, pa se "40 od 500 primalaca" vidi pre, a ne posle uvoza.
- **Svaki račun** je naveden sa svojom vrstom, valutom, brojem transakcija, početnim stanjem i **konačnim stanjem izračunatim iz same KMyMoney datoteke**. Uporedi nekoliko njih sa KMyMoney-om -- upravo taj broj je ono sa čim se izveštaj o proveri kasnije usklađuje. KMyMoney investicioni račun pojavljuje se kao dve Troškovnikove polovine, " - Gotovina" i " - Brokerski". Račun koji je Troškovnik morao da preimenuje (dva računa sa istim imenom) prikazuje ispod "u programu KMyMoney se zove X", a zatvoreni, omiljeni i računi izuzeti iz neto vrednosti su označeni.
- **Nazivi predugački za Troškovnik** pojavljuju se u sopstvenoj listi kada ih datoteka ima. Troškovnik čuva najviše 255 znakova u nazivu primaoca, računa, kategorije, hartije od vrednosti, zakazane transakcije ili ustanove, a 100 u oznaci, dok KMyMoney nema ograničenje: primalac napravljen iz SEPA direktnog zaduženja, na primer, često nosi ceo tekst svrhe uplate. Svaki naziv je prikazan onako kako ga KMyMoney ima, uz skraćeni naziv koji će Troškovnik koristiti i koji možeš da promeniš; polje staje na ograničenju, a **Počni uvoz** čeka dok je neki naziv prazan. Transakcije zadržavaju svog primaoca, račun i kategoriju bez obzira koji naziv izabereš, a ceo KMyMoney naziv se ne gubi: primalac ga čuva u svojim **Beleškama**, a račun u svom **Opisu**, posle svega što je KMyMoney tamo već imao (do 500 znakova; napomena kaže kada je naziv bio duži). Dva naziva skraćena na isti tekst se numerišu, "(2)", "(3)", da ostanu razdvojena; dva primaoca kojima daš isti naziv postaju jedan primalac. KMyMoney pravilo primaoca "podudaranje po nazivu" i dalje prati njegov KMyMoney naziv, a ne novi. Kada datoteka ima više od 1.000 takvih naziva, ostali se automatski skraćuju i samo se broje.

![Nazivi predugački za Troškovnik, svaki sa skraćenim nazivom pod kojim će biti uvezen](images/import-kmy-name-fixes.png)

- **Isključi bilo koji račun koji ne želiš**, ili koristi **Izaberi sve** / **Ne izaberi nijedan**. Zatvoreni računi su podrazumevano uključeni i ostaju zatvoreni; i dalje sadrže istoriju vrednu čuvanja.
- **Zameni valutu računa** njegovom padajućom listom ako je KMyMoney imao pogrešnu.

![Računi u KMyMoney datoteci, sa stanjem izračunatim iz nje](images/import-kmy-accounts.png)

- **Zakazane transakcije za pravljenje** pojavljuju se kao lista sa poljima za potvrdu, sa računom, učestalošću, sledećim datumom dospeća i iznosom svakog rasporeda, i podatkom da li je prenos. Svi aktivni rasporedi su unapred označeni; rasporedi koje KMyMoney označava kao završene ne nude se. Neoznačen raspored se jednostavno ne pravi. Učestalost koju Troškovnik ne može tačno da izrazi označava se kao najbliža kraća, tako da nijedno pojavljivanje nije propušteno.

![Zakazane transakcije pronađene u KMyMoney datoteci](images/import-kmy-bills.png)

- **Napomene o ovoj datoteci** prikupljaju sve što je dvosmisleno ili izostavljeno -- budžete koji nisu uvezeni, hartiju od vrednosti bez simbola, transakciju koja nije uravnotežena. Kada se napomena odnosi na određene transakcije, **Prikaži *n* transakcija** ih navodi sa datumom, računom, primaocem i iznosom, da ih možeš pronaći u KMyMoney-u. Vredi pročitati; ništa od toga ne zaustavlja uvoz. Jedna napomena zaslužuje posebnu pažnju: ako Troškovnik prijavi da bi neki račun ili pozicija **završili sa stanjem koje se razlikuje od onog izračunatog iz datoteke**, ne uvozi dok se to ne objasni.

![Napomene o ovoj datoteci](images/import-kmy-notes.png)

**Korak 3: Počni uvoz**

Izaberi [opcije uvoza](#import-options) ispod računa, pa klikni **Počni uvoz**. Radi na serveru, pa možeš da napustiš stranicu i vratiš se: u istoj kartici pregledača stranica uvoza se ponovo otvara na uvozu koji je u toku, čak i posle ponovnog učitavanja. Velika datoteka traje nekoliko minuta. Lista napretka prikazuje koja faza je u toku, sa brojačem redova: priprema; računi, kategorije i primaoci; transakcije; investicije; zakazane transakcije; cene i kursevi; ponovno izračunavanje stanja; provera.

Za tvoj nalog može da radi samo jedan uvoz istovremeno. Ako se server restartuje usred uvoza, ništa ne ostaje napola upisano: **Pokušaj ponovo** ga ponovo pokreće iz datoteke koju si već otpremio, a **Počni iznova** vraća na korak otpremanja. Uvoz koji nije uspeo i ponovo se prikazuje posle ponovnog učitavanja stranice nudi samo **Počni iznova**, jer su izbori iz koraka pregleda otišli sa stranicom: otpremi datoteku ponovo.

**Korak 4: Proveri izveštaj o proveri**

Vidi [Posle uvoza](#after-the-import) kako da ga pročitaš.

---

## Opcije uvoza

Podešavaju se u koraku pregleda, pre početka uvoza.

| Opcija | Podrazumevano | Šta radi |
|---|---|---|
| **Uvezi samo primaoce koji se koriste** | Uključeno | Preskače primaoce na koje se nijedna transakcija ne odnosi |
| **Uvezi samo kategorije koje se koriste** | Uključeno | KMyMoney svoje stablo kategorija pravi iz šablona bez obzira da li ga koristiš. Ako ostane uključeno, uvoze se samo kategorije koje tvoje transakcije koriste, plus njihove nadređene kategorije |
| **Uvezi zatvorene račune** | Uključeno | Zatvoreni računi zadržavaju istoriju i prave se kao zatvoreni |
| **Uvezi istoriju cena** | Uključeno | KMyMoney-ova sopstvena evidencija o vrednosti svake hartije od vrednosti, dan po dan. Isključi je ako radije počinješ od kotacija uživo |
| **Uvezi kurseve** | Uključeno | Istorijski kursevi između valuta u tvojoj datoteci, koriste se samo za datume za koje Troškovnik nema kurs. Već sačuvani kursevi se nikada ne zamenjuju |
| **Počni iznova: prvo ukloni moje postojeće Troškovnik podatke** | Isključeno | Uklanja tvoje postojeće Troškovnik podatke pre uvoza. Potrebni su ukucana potvrda i lozinka |

![Opcije uvoza](images/import-kmy-options.png)

Kada je **Počni iznova** označeno, **Počni uvoz** prvo otvara **Uklanjanje postojećih podataka**. Navodi šta se uklanja i upozorava da to ne može da se poništi, čak i ako uvoz posle toga ne uspe. Ukucaj `DELETE` i svoju **Lozinku** (nalog koji se prijavljuje jedinstvenom prijavom potvrđuje preko svog provajdera identiteta), pa klikni **Obriši moje podatke i uvezi**.

---

## Šta se uvozi

- **Računi.** Tekući, štedni, gotovinski, kreditne kartice, krediti, investicioni, novčano tržište, oročena štednja, imovina, obaveze i valutni računi, sa početnim stanjima, valutama i oznakama zatvorenog i omiljenog. Ustanova KMyMoney računa postaje naziv ustanove računa. Vidi tabelu ispod za mapiranje svake KMyMoney vrste.
- **Kategorije**, u punoj dubini. Kategorije prihoda i rashoda zadržavaju strukturu nadređenih i podređenih kategorija bez obzira na broj nivoa.
- **Transakcije**, uključujući podele, referentne brojeve (brojevi čekova), beleške, oznake, i stanje potvrđeno ili usklađeno i datum usklađivanja svake strane. KMyMoney stanje "frozen" stiže kao usklađeno.
- **Prenosi**, povezani tačno iz dve strane koje KMyMoney beleži. Transakcija koja meša prenose i kategorije, kao plata koja istovremeno stavlja novac na štednju, stiže kao jedna podeljena transakcija sa nogom prenosa i nogama kategorija. Prenos između valuta zadržava iznos svake strane u valuti sopstvenog računa i kurs koji iz toga sledi. Ako iznosi ne impliciraju kurs, a datoteka ne daje cenu za taj par, prenos se uvozi bez kursa i napomene ga navode: otvori njegovu stranu primaoca i unesi kurs.
- **Početna stanja.** KMyMoney čuva početno stanje kao transakciju prema računu kapitala. Troškovnik najraniju uklapa u početno stanje računa, pa se ne pojavljuje kao transakcija.
- **Primaoci**, sa svojim **pravilima podudaranja kao aliasima primalaca**, svojom **podrazumevanom kategorijom** i svojim **kontakt podacima** (beleške, e-pošta, telefon i adresa). Pravilo podudaranja se uvozi kad god ga Troškovnik može tačno da reprodukuje; svako koje ne može preskače se pojedinačno i navodi u napomenama. Vidi [Pravila podudaranja primalaca](#payee-matching-rules). Referentni broj, bankovni identifikatori i obrazac veze koje KMyMoney čuva uz primaoca se ne prenose (vidi [Šta se ne uvozi](#what-is-not-imported)).
- **Oznake**, na transakcijama i podelama koje ih nose.
- **Investicije.** Kupovine, prodaje, dividende, kamate, reinvestirane dividende, dodati i uklonjeni udeli i podele akcija. Naknade i porezi se čuvaju: svaka KMyMoney podela naknade ili poreza postaje jedan **red naknade ili poreza** sa sopstvenom kategorijom rashoda, a isplata dividende ili kamate zadržava svoju kategoriju prihoda. Ukupan iznos koji KMyMoney beleži na dividendi je neto uplaćeno, pa Troškovnik bruto iznos prikazuje kao taj neto plus naknade i porezi. Izvršeni ukupan iznos se tretira kao činjenica, a cena po udelu se iz njega izvodi. Kategorija koju Troškovnik ne može da drži na transakciji (naknada ili porez prima samo kategoriju rashoda, raspodela samo kategoriju prihoda), trgovina sa više od 20 podela naknada i podela povraćaja navode se u sažetku uvoza, a iznosi se uvoze nepromenjeni. Hartija od vrednosti premeštena između brokerskih računa (uklonjena sa jednog, dodata na drugi istog datuma u istoj količini) postaje povezan prenos van i unutra koji nosi svoju osnovicu troška. KMyMoney investicioni račun postaje Troškovnik povezan par gotovinskog i brokerskog računa; Troškovnik pronalazi gotovinsku stranu preko brokerskog računa koji KMyMoney povezuje sa investicionim računom, ili, ako to ne uspe, preko sopstvenog KMyMoney imenovanja (`<naziv računa> (Brokerage)`, na engleskom ili bilo kom jeziku koji KMyMoney isporučuje).
- **Podele akcija se primenjuju.** KMyMoney podela akcija je samo kretanje udela, pa svaka postaje podela u Troškovniku sa istim odnosom (podela 3:2 je 1,5).
- **Hartije od vrednosti i istorija cena.** Samo hartije od vrednosti na koje se odnosi neka pozicija u uvezenom računu, sa njihovom vrstom (akcija, uzajamni fond, obveznica) tamo gde KMyMoney beleži vrstu.
- **Kursevi**, za valute koje tvoji računi i hartije od vrednosti zaista koriste. Kursevi već sačuvani u Troškovniku se nikada ne zamenjuju, a svaki uvezeni kurs i cena označeni su kao da potiču iz KMyMoney uvoza.
- **Zakazane transakcije** koje si označio, sa učestalošću i sledećim datumom dospeća, napravljene kao aktivne i podešene da se **ne** knjiže automatski, pa ništa ne stiže na tvoje račune bez tebe.
- **Krediti.** Struktura rata se čuva: noga glavnice je prenos na kreditni račun, a noga kamate je kategorija. Tamo gde rate i izabrani raspored to čine nedvosmislenim, popunjavaju se i račun sa kog se kredit finansira, iznos rate, učestalost i datum početka. Kamatna stopa, prvobitni iznos i rok kredita prenose se sa kreditnog računa: prva stopa postaje kamatna stopa računa, a svaka kasnija promena postaje stavka u istoriji stopa kredita, sa datumom kao u KMyMoney-u. Rok (KMyMoney broj rata) postaje period amortizacije kredita u mesecima. Kredit na kome si već nešto od ovoga podesio u Troškovniku zadržava tvoje vrednosti.

### Pravila podudaranja primalaca

KMyMoney koristi pravilo podudaranja primaoca da izabere primaoca kada uvoziš bankovni izvod. Ekvivalent u Troškovniku je [alias primaoca](categories-and-payees.md#payee-aliases): uvezeno ime koje odgovara aliasu ide tom primaocu. Dva pravila nisu isti jezik, pa uvoz prevodi svako pravilo samo kada rezultat odgovara **tačno istim imenima**, i javlja ti za svako koje nije preveo.

| KMyMoney pravilo | Šta dobijaš u Troškovniku |
|---|---|
| Podudaranje isključeno | Nema aliasa. Troškovnik ne može da isključi podudaranje: kasniji uvoz ili sinhronizacija banke čiji je primalac tačno naziv primaoca i dalje se povezuje sa njim. Navodi se jednom po primaocu |
| "Match Payees name (partial)" | Alias naziva sa `*` sa obe strane, pa `Netflix` postaje `*Netflix*` |
| "Match Payees name (exact)" | Alias naziva, kada pravilo ignoriše veličinu slova i naziv ima slova. Troškovnik već povezuje primaoca po tačnom nazivu, koji razlikuje veličinu slova, pa pravilo koje razlikuje veličinu slova, ili naziv bez slova (`7/11`), ne treba alias |
| "Match on a name listed below" | Jedan alias po navedenom nazivu (ili obrascu) koji se prevodi. Vrsta napravljena iz izvoda, `^THE\ AMERICAN\ CHE\ CONS\ PAY$`, postaje `THE AMERICAN CHE CONS PAY`; običan naziv kao `CITY POWER` postaje `*CITY POWER*`; `^AMZN.*MKTP$` postaje `AMZN*MKTP` |

KMyMoney pravila su regularni izrazi koji se podudaraju bilo gde u nazivu; Troškovnik aliasi se podudaraju sa celim nazivom i poznaju samo džoker `*`. Prevodi se ključ sastavljen od običnog teksta, opcionog `^` na početku (naziv mora tu da počne), opcionog `$` na kraju (mora tu da se završi), `.*` za "bilo šta" i obrnute kose crte ispred znaka interpunkcije ili razmaka. Sve ostalo se **ne uvozi**, a napomene navode primaoca i pravilo da ih možeš pronaći:

- obrasci koji su više od teksta: `AMAZON.COM` (gde tačka znači "bilo koji znak"), `(SHELL|ESSO)`, `\d{4} PAYROLL`, `[0-9]+`, `colou?r`;
- pravilo koje sadrži bukvalno `*`, `<` ili `>`, ili počinje ili se završava razmakom, što Troškovnik ne može da sačuva u aliasu;
- pravilo koje bi odgovaralo svakom nazivu (`.*`), ili duže od 255 znakova.

Da zadržiš neko od ovih, dodaj alias ručno: otvori primaoca u Troškovniku, dodaj obrazac u **Aliasi** (na primer `AMAZON*`) i pritisni **Dodaj**.

Još tri stvari se kažu umesto da se tiho urade:

- **Veličina slova.** KMyMoney pravilo može da razlikuje veličinu slova; Troškovnik aliasi nikada ne razlikuju. Alias se uvozi, a napomene kažu da sada odgovara i istom nazivu drugim velikim slovima.
- **Sukobi.** Troškovnik ne dozvoljava alias koji odgovara aliasu drugog primaoca, niti je jednak nazivu drugog primaoca. Gde bi se dva primaoca iz datoteke sukobila, prvi primalac u datoteci zadržava svoj alias, a kasniji se preskače i navodi. Isto odbijanje važi za aliase i primaoce koje već imaš u Troškovniku.
- **Preklapanje.** Dva aliasa koji mogu da odgovaraju istom nazivu, a ne sukobljavaju se otvoreno (`*Amazon*` i `*Prime*` oba odgovaraju "Amazon Prime"), oba se uvoze i navode. KMyMoney takav naziv daje primaocu sa dužim podudaranjem; Troškovnik može da izabere bilo kog, pa ih proveri.

Aliasi deluju na kasnije uvoze i sinhronizacije banke, a ne na transakcije iz ove datoteke, koje već nose primaoca kog je dodelio KMyMoney.

**Podrazumevana kategorija** primaoca uvozi se kada je kategorija prihoda ili rashoda; kategorija i njene nadređene se prave čak i ako si ostavio uključeno **Uvezi samo kategorije koje se koriste**. KMyMoney dozvoljava da podrazumevano za primaoca bude običan račun, što Troškovnik ne može da koristi, pa se to podrazumevano preskače i navodi u napomenama. Kada primalac već postoji u Troškovniku, uvoz **popunjava samo ono što je prazno**: tvoja sopstvena podrazumevana kategorija, beleške, e-pošta, telefon i adresa se zadržavaju, a napomene navode primaoce kod kojih KMyMoney vrednost nije korišćena.

Kontakt podaci se uvoze samo kada staju u Troškovnik ograničenja: ispravna adresa e-pošte, broj telefona koji Troškovnik može da pročita (broj bez pozivnog broja zemlje čita se u regionu tvojih podešavanja formata brojeva i jezika, a izostavlja se ako nijedno ne navodi region), i beleške i adresa do 500 znakova. Podatak koji ne staje navodi se u napomenama.

### Kako se mapiraju KMyMoney vrste računa

| KMyMoney | Troškovnik |
|---|---|
| Checking | Tekući račun |
| Savings, Money Market, Certificate of Deposit | Štedni račun |
| Cash | Gotovina |
| Credit Card | Kreditna kartica (kreditni limit se prenosi) |
| Loan, Liability | Kredit |
| Investment (sa svojim brokerskim gotovinskim računom) | Investicioni: gotovinski i brokerski račun |
| Asset, Currency trading, Loan to someone else (Asset Loan) | Imovina |
| Income, Expense | Kategorije |
| Equity | Nije račun; vidi ispod |
| Račun čija je valuta kriptovaluta | Kripto novčanik |

**Kapital (Equity).** Troškovnik nema račune kapitala. Osim početnog stanja, novac premešten na račun kapitala ili sa njega stiže sa tim računom kapitala kao kategorijom tipa prihoda, pa svako stanje računa ostaje tačno, a kretanje se vidi u izveštajima.

---

## Šta se ne uvozi

| Vrsta podataka | Napomene |
|---|---|
| **Budžeti** | KMyMoney budžeti nemaju čist ekvivalent. Ponovo ih napravi pomoću [Budžeta](budgets.md) -- Troškovnik može da napravi budžete iz tvoje uvezene istorije potrošnje |
| **Sačuvani izveštaji** | Ponovo ih napravi pomoću [Izveštaja](reports.md) |
| **Podešavanja onlajn bankarstva i onlajn naloga za prenos** | Ne čitaju se. Sinhronizaciju banke možeš da podesiš u Troškovniku |
| **Brojevi računa i IBAN-ovi** | Ne uvoze se |
| **Referentni brojevi primalaca, bankovni identifikatori i obrasci veza** | Ne uvoze se; Troškovnik nema polje za njih. Beleške, e-pošta, telefon, adresa, podrazumevana kategorija i pravila podudaranja se uvoze (vidi [Pravila podudaranja primalaca](#payee-matching-rules)) |
| **Pravila podudaranja primalaca koja Troškovnik ne može tačno da reprodukuje** | Svako takvo pravilo se preskače pojedinačno i navodi u napomenama sa svojim primaocem. Dodaj alias u Troškovniku ako želiš neki |
| **Kontakt podaci primalaca koji ne staju** | Neispravna adresa e-pošte, broj telefona bez pozivnog broja zemlje kada tvoja podešavanja ne navode region, ili tekst duži od 500 znakova navode se u napomenama i izostavljaju |
| **Mesta troškova** | Troškovnik nema mesta troškova |
| **Podešavanja poreza i PDV-a na kategorijama** | Ne uvoze se |
| **Boje, beleške i zatvoreno stanje oznaka** | Oznake se uvoze samo po nazivu |
| **Hijerarhija računa između računa imovine i obaveza** | Troškovnik navodi račune jedan pored drugog, pa račun ugnežden pod drugim postaje račun na najvišem nivou |
| **Opcije rasporeda** | Pravilo vikenda (pomeranje datuma dospeća sa vikenda), automatski unos i fiksni naspram procenjenih iznosa. Ne uvoze se ni zabeležena prošla plaćanja |
| **Datum unosa transakcije** | Troškovnik nema takvo polje |
| **Neiskorišćene hartije od vrednosti i neiskorišćeni kursevi** | Hartije od vrednosti na koje se nijedna uvezena pozicija ne odnosi i kursevi za valute koje nijedan tvoj račun ni hartija od vrednosti ne koristi preskaču se da uvoz ne pravi stvari koje niko ne koristi |

Uopšte nije podržano: KMyMoney datoteke šifrovane GPG-om, SQL baze, anonimizovane datoteke i binarni format pre 0.9 (svaka se odbija porukom koja kaže šta da uradiš), kao i pisanje KMyMoney datoteka.

Svaka od gornjih stavki koja postoji u tvojoj datoteci prebrojana je na listi **Napomene o ovoj datoteci**, pa znaš šta je ostalo.

---

## Ponovna sinhronizacija

Ako nastavljaš da koristiš KMyMoney dok prelaziš na Troškovnik, sačuvaj datoteku u KMyMoney-u i otpremi je ponovo, koliko god često želiš. KMyMoney nema opciju "izvezi izmene", pa se otprema cela datoteka; Troškovnik je prepoznaje po identitetu datoteke koji KMyMoney čuva u njoj, a korak pregleda kaže **Sinhronizovao si ovu KMyMoney datoteku dana** uz datum poslednje sinhronizacije.

Sinhronizacija:

- **dodaje** transakcije koje Troškovnik još nije video;
- **ažurira** transakciju koju je KMyMoney promenio od poslednje sinhronizacije, pod uslovom da je niko nije menjao u Troškovniku, da nije usklađena u Troškovniku, da nije investiciona transakcija i da su njene podele i računi isti. Stanja računa se pomeraju tačno za ono što se promenilo;
- **zadržava Troškovnik verziju** transakcije promenjene na obe strane, ili one čije su se podele ili račun promenili u KMyMoney-u, i navodi je pod **Transakcije zadržane onakve kakve su u Troškovnik** uz ono što KMyMoney sada ima, da je možeš ručno uskladiti. Svaka se navodi jednom;
- **zadržava** transakciju obrisanu u KMyMoney-u i navodi je jednom pod **Transakcije obrisane u KMyMoney**. Sinhronizacija nikada ne briše ništa u Troškovniku;
- ostavlja samu transakciju koju KMyMoney nije promenio, šta god da si joj radio u Troškovniku;
- pravi račune, kategorije, primaoce, oznake, hartije od vrednosti i zakazane transakcije koji su novi u KMyMoney-u. Oni koje Troškovnik već ima zadržavaju tvoja Troškovnik podešavanja, a preimenovanje u KMyMoney-u ne pravi drugi;
- dodaje cene i kurseve za datume koje Troškovnik nema. Cena koju Troškovnik već ima za neki datum se zadržava.

Korak pregleda prikazuje brojeve (**Novo**, **Ažurirano**, **Nepromenjeno**, **Zadržano kao u Troškovnik**, **Obrisano u KMyMoney**) pre nego što počneš, a rezultat ih prikazuje ponovo sa listama. Navodi i svaki račun čije se početno stanje razlikuje između ta dva programa, i svaku zakazanu transakciju čiji je sledeći datum dospeća u KMyMoney-u kasniji nego u Troškovniku: ne knjiži pojavljivanje koje je KMyMoney već uneo, jer bi pri sledećoj sinhronizaciji stiglo ponovo kao nova transakcija. Zadržana ili obrisana transakcija je zakonita razlika u proveri stanja.

**Datoteka bez identiteta ne može da se sinhronizuje.** Datoteka koju je sam KMyMoney napisao od verzije 4 ima identitet. Ako korak pregleda kaže da datoteka nema identitet datoteke, otvori je u KMyMoney-u 5 i sačuvaj, pa otpremi sačuvanu datoteku.

**Profil uvezen pre nego što je sinhronizacija postojala.** Ako tvoj profil već sadrži KMyMoney podatke uvezene pre ovog izdanja, Troškovnik ne može da utvrdi koje od svojih transakcija datoteka sadrži. Korak pregleda tada pita kako da uveze datoteku: **Počni iznova: obriši moje postojeće podatke, pa uvezi ovu datoteku** (unapred izabrano) prvo briše tvoje postojeće podatke, da se transakcije iz datoteke ne dupliraju, a **Ovo je druga KMyMoney datoteka: uvezi je uporedo sa mojim postojećim podacima** uvozi je pored tvojih postojećih podataka. **Počni uvoz** čeka dok se jedno ne izabere. Ovo treba da uradiš jednom; svako sledeće otpremanje se sinhronizuje.

**Dve KMyMoney datoteke.** Otpremanje druge KMyMoney datoteke uvozi je pored one koju si sinhronizovao, a korak pregleda to kaže. Svaka datoteka se sinhronizuje zasebno.

---

## Poznata ograničenja

**Preciznost podele akcija.** KMyMoney množi tvoje stanje udela odnosom podele i zaokružuje rezultat na sopstvenu frakciju hartije od vrednosti. Troškovnik čuva odnose na 8 decimala i zadržava delove udela. Zato se dve stvari mogu razlikovati za sitan iznos: odnos kao 1 prema 3 koji ne može tačno da se zapiše i podela koja ostavlja deo udela koji je KMyMoney zaokružio. Svaka takva podela navedena je u napomenama, pa razlika u pozicijama stiže već objašnjena. Troškovnik takođe proverava svaku podelu prema cenama oko nje i javlja kada podela izgleda obrnuta u odnosu na njih; nikada sam ne menja odnos, pa proveri prema svom izvodu.

**Udeli dodati bez troška.** KMyMoney beleži "Add shares" bez troška. Troškovnik ne može da izračuna dobitak na udelima za koje nema trošak, pa prodaja koja ih koristi prijavljuje nepoznat dobitak umesto da ih tretira kao besplatne. Udeli dodati na jedan račun i uklonjeni sa drugog istog datuma u istoj količini uparuju se kao prenos i nose svoj trošak; svako drugo dodavanje je navedeno. Izmeni ga u Troškovniku da dodaš trošak ako ga znaš.

**Rasporedi.** Pravilo vikenda i automatski unos se ne prenose: datum dospeća ostaje na zakazanom datumu, a raspored koji bi KMyMoney uneo automatski čeka da ga ti proknjižiš. Raspored čiji je sledeći datum dospeća već prošao stiže kao zakasneo, kao što se prikazuje u KMyMoney-u. Troškovnik takođe svaki uvezeni raspored piše bez automatskog knjiženja. Raspored rate kredita uvozi se kao jedan prenos iznosa rate, jer KMyMoney izračunava podelu na glavnicu i kamatu kada se rata unese i ne čuva je.

**Uslovi kredita.** Stavka istorije stopa beleži samo stopu: KMyMoney čuva jedan iznos rate za kredit, a ne ratu pri svakoj stopi, pa rata kredita ostaje jedan iznos koji je uvezen. Promeni ratu na stavci istorije stopa ako se promenila sa stopom. Stopa, prvobitni iznos ili rok koji ne može da se pročita navodi se u napomenama, a tako i stopa kredita koji si dao nekome drugom, a koji se uvozi kao račun imovine. Iznos poslednje rate, podešavanje fiksne ili promenljive stope i učestalost kapitalizacije se ne uvoze.

**Investicioni računi bez pronađivog gotovinskog računa.** Ako Troškovnik ne može da pronađe brokerski račun investicionog računa, pravi za njega prazan gotovinski račun i to kaže. Trgovine plaćene sa drugih računa i dalje ispravno pomeraju te račune.

**Trgovine čiji se iznosi ne slažu.** Svaka trgovina se proverava prema vrednosti udela koju datoteka beleži. Trgovina čiji se ukupan iznos i provizija ne slažu sa njom navedena je sa dve brojke, a napomena kaže da ne uvoziš dok se to ne objasni.

**Kretanja udela koja ne odgovaraju nijednoj investicionoj aktivnosti.** Transakcija koja pomera udele, a ne odgovara nijednoj investicionoj aktivnosti koju Troškovnik poznaje, uvozi se kao podeljena transakcija za svoju gotovinu i kategorije, a udeli kao kupovina ili prodaja po vrednosti koju datoteka beleži. Svaka je navedena; proveri je.

**Novac premešten sa računa na isti račun.** Svaka strana se uvozi kao zaseban unos, a ne kao prenos, i transakcija je navedena.

**Istorija usklađivanja.** Svaki unos zadržava svoje usklađeno stanje i datum, ali se KMyMoney datumi i stanja izvoda ne uvoze. Računi koji su imali istoriju su navedeni.

**Prenosi udela koje je Troškovnik morao da zaključi.** Uklanjanje i dodavanje istih udela istog dana uvoze se kao prenos između brokerskih računa koji nosi trošak. Svaki takav par je naveden da možeš da proveriš da je to bio prenos, a ne prodaja i poklon.

**Brojevi udela precizniji od osam decimala.** Troškovnik čuva osam, pa se takav broj zaokružuje na osam i navodi.

**Transakcije koje nisu uravnotežene.** KMyMoney označava transakciju čije se podele ne sabiraju kao pogrešnu. Troškovnik uvozi razliku kao nekategorisanu podelu da stanje računa ostane ono što KMyMoney prikazuje, i navodi transakciju.

**Kriptovalute.** Kovanica može biti samo valuta Kripto računa u Troškovniku. Hartija od vrednosti sa cenom u kriptovaluti se ne uvozi, a njene trgovine stižu kao obična kretanja gotovine.

**Hartije od vrednosti sa istim simbolom.** Troškovnik simboli su jedinstveni, pa druga hartija od vrednosti sa istim simbolom dobija sufiks (`VOO-2`) i napomenu. Hartija od vrednosti bez simbola dobija generisanu zamenu i isključena je iz automatskih ažuriranja cena.

**Prvi uvoz se ne spaja sa podacima unetim na drugi način.** Vidi [Pre nego što počneš](#before-you-start). Kasnija otpremanja iste datoteke se sinhronizuju; vidi [Ponovna sinhronizacija](#syncing-again).

**Neuspeh posle čuvanja podataka to kaže.** Ako uvoz ne uspe pošto su njegovi zapisi upisani (na primer, završna provera), čarobnjak ti kaže da su zapisi na tvom nalogu i ne nudi da pokuša ponovo: ponovni uvoz iste datoteke bi ih duplirao. Proveri svoje račune pre nego što uvezeš bilo šta drugo.

---

## Posle uvoza

Kada se uvoz završi, tabela **Provera stanja** navodi svaki račun sa tri stvari: stanjem **Iz KMyMoney datoteke**, stanjem **U Troškovnik** i razlikom. **Provera poseda** radi isto za udele svakog investicionog računa: **Akcije u KMyMoney** naspram udela koje Troškovnik sada drži. Oba su KMyMoney-ovo sopstveno izračunavanje stanja, urađeno nezavisno od Troškovnik mapiranja. Brojevi iznad tabela kažu šta je napravljeno.

- **Zeleno izvršavanje** kaže da se svaki račun i pozicija usklađuju.
- **Red sa razlikom** je naveden sa brojkom da ga možeš direktno pogledati. Stanje koje se razlikuje je greška, a ne efekat zaokruživanja, pa je prijavi.
- **Red sa datumom** iznad tabele stanja kaže na koji dan se brojke završavaju. Transakcije sa kasnijim datumom se ne uračunavaju ni u jednu od njih; korak pregleda prikazuje isti datum.
- **"Uvezeni redovi se sabiraju na X"** pojavljuje se ispod očekivane brojke kada se ono što je proizvelo Troškovnik mapiranje razlikuje od brojke izračunate iz datoteke. Kaže ti da li je razlika nastala pri čitanju tvoje datoteke ili pri upisu.
- Broj udela koji se razlikuje posle podele akcija obično objašnjava neka od napomena o podeli akcija (vidi Poznata ograničenja).
- **Napomene o ovom uvozu** ponavlja sve o čemu je uvoz morao da odluči. **Preuzmi izveštaj** ga čuva kao JSON; **Gotovo** vraća na korak otpremanja.

Zatim:

1. **Pregledaj automatski napravljene hartije od vrednosti** u **Alati > Hartije od vrednosti**. Hartija od vrednosti koja nije imala simbol dobija zamenu i isključena je iz ažuriranja cena dok joj ne daš pravi simbol i berzu.
2. **Proveri istoriju stopa svojih kredita** i unesi svaku stopu ili rok koje su napomene navele (vidi Poznata ograničenja).
3. **Ponovo napravi budžete** -- vidi [Budžeti](budgets.md).
4. **Proveri svoje zakazane transakcije** u [Obaveze i uplate](bills-and-deposits.md). Uvezeni rasporedi su aktivni, ali podešeni da se ne knjiže automatski; uključi automatsko knjiženje za one za koje ga želiš, a proknjiži ili preskoči sve što je stiglo zakasnelo.
5. **Proveri svoje aliase primalaca** u **Primaoci** za one koje su napomene navele kao preklapajuće, i ručno dodaj svako pravilo podudaranja koje je preskočeno.
6. **Proveri neto vrednost** na kontrolnoj tabli prema svom KMyMoney izveštaju o neto vrednosti.

Ako rezultat nije ono što si želeo, ponovo pokreni uvoz sa označenim **Počni iznova**. Da uneseš kasnije izmene iz KMyMoney-a, otpremi datoteku ponovo: sinhronizuje se (vidi [Ponovna sinhronizacija](#syncing-again)).

---

## Rešavanje problema sa KMyMoney uvozom

Ništa se ne upisuje ako ceo uvoz ne uspe, pa neuspeh ostavlja tvoje podatke kakvi su bili, a otpremljena datoteka se čuva za još jedan pokušaj.

| Šta vidiš | Šta znači |
|---|---|
| "No KMyMoney file was uploaded." | Otpremanje je bilo prazno. Ponovo izaberi datoteku |
| "This XML file is neither a KMyMoney file nor an OFX file" | `.xml` datoteka koju si izabrao je neki drugi XML, kao format izvoda druge banke, izveštaj ili slika. Ništa nije uvezeno. Izaberi `.kmy` ili `.xml` datoteku koju KMyMoney čuva, ili OFX ili QFX izvod |
| "That file is not a KMyMoney file." | Pogrešna datoteka, šablon kategorija ili neki drugi XML. Izaberi `.kmy` ili `.xml` datoteku koju KMyMoney čuva. Ako su tvoji podaci u SQL bazi, otvori je u KMyMoney-u i koristi **File > Save As** da je prvo sačuvaš kao `.kmy` datoteku |
| "That KMyMoney file is encrypted with GPG, which Troškovnik cannot open." | Isključi enkripciju u KMyMoney-u (**Settings > Configure KMyMoney > Encryption**) i ponovo sačuvaj datoteku, ili dešifruj kopiju pomoću `gpg -d`, pa uvezi to |
| "That is a KMyMoney SQL database." | Otvori je u KMyMoney-u, izaberi **File > Save As**, odaberi KMyMoney (`.kmy`) format i uvezi sačuvanu datoteku |
| "That is an anonymized KMyMoney file" | Anonimizovana datoteka ima izmešane iznose i zamenjena imena. Umesto nje uvezi svoju originalnu `.kmy` datoteku |
| "That file uses the binary format of KMyMoney 0.8 or earlier." | Otvori je u aktuelnom KMyMoney-u i ponovo sačuvaj, pa uvezi rezultat |
| "That KMyMoney file is damaged or incomplete and could not be read." | Ako je kopirana ili preuzeta, probaj ponovo sa originalnom datotekom |
| "That KMyMoney file is larger than the N MB import limit." | Vidi Neuspesi pri samostalnom hostovanju ispod. Ista poruka kaže "once uncompressed" kada se komprimovana datoteka uklopila, a njen sadržaj nije; to ograničenje je 100 MB i ne može da se podešava |
| "That KMyMoney file holds more records than Troškovnik imports from one file." | Datoteka je u granicama veličine, ali sadrži više od 600.000 zapisa, ili jednu transakciju sa više od 10.000 podela. Ništa nije uvezeno. Ovo ograničenje je fiksno |
| "Troškovnik could not convert this KMyMoney file." | Ovo je greška u Troškovniku, a ne u tvojoj datoteci, i ništa nije sačuvano. Prijavi je, ako možeš sa verzijom datoteke iz koraka pregleda |
| "The existing account ... is closed, so the KMyMoney file cannot be merged into it." | Račun tog naziva već postoji u Troškovniku i zatvoren je. Ponovo ga otvori ili preimenuj, pa ponovo uvezi |
| "The existing account ... uses X, but the KMyMoney file account uses Y." | Preimenuj jedan od dva računa, pa ponovo uvezi |
| "This file was already imported into your account" | Ovi tačni bajtovi su bili prvi uvoz ove datoteke. Ponovo sačuvaj datoteku u KMyMoney-u posle svake izmene i otpremi nju: sinhronizuje se. Da sve zameniš, počni iznova sa označenim **Počni iznova** |
| "This profile already holds KMyMoney data imported before Troškovnik could sync a KMyMoney file" | Ništa nije sačuvano. Ponovo otpremi datoteku i izaberi **Počni iznova**, ili potvrdi da je ovo druga KMyMoney datoteka da je uvezeš pored postojećih podataka (vidi [Ponovna sinhronizacija](#syncing-again)) |
| "The import saved your data, but a step after that failed" ili "...stopped responding after it had already saved your data" | Zapisi su na tvom nalogu. Proveri svoje račune pre nego što uvezeš bilo šta drugo; ponovni uvoz iste datoteke bi ih duplirao |
| "The import stopped responding" | Server se restartovao usred uvoza. Tvoja datoteka je i dalje tu: pritisni **Pokušaj ponovo**. Posle ponovnog učitavanja stranice pritisni **Počni iznova** i ponovo otpremi datoteku |
| "The uploaded KMyMoney file is no longer available." | Otpremljene datoteke se čuvaju 24 sata. Otpremi je ponovo |
| "This KMyMoney file is being imported." | Sačekaj da se uvoz završi pre nego što odbaciš datoteku |
| "An import is already running" | Sačekaj da se završi -- možda u drugoj kartici |

### Neuspesi pri samostalnom hostovanju

Dva neuspeha izgledaju kao da je aplikacija pokvarena, a zapravo su konfiguracija:

- **Otpremanje se odbija kao preveliko.** Frontend prosleđuje KMyMoney datoteku backendu kroz sopstvenu putanju za otpremanje, koja odbija sve preko `MNY_IMPORT_LIMIT_MB` (podrazumevano 300). Promenljiva mora da bude postavljena i na **frontendu** i na backendu. Veličina nakon raspakivanja je zasebno, fiksno ograničenje od 100 MB, i povećanje `MNY_IMPORT_LIMIT_MB` ga ne menja.
- **Server se prekida na pola svakog pokušaja.** Ostaje bez memorije. KMyMoney datoteka se drži u memoriji dok se čita, u komprimovanom i raspakovanom obliku; datoteka na granicama košta oko 470 MB povrh sopstvene potrošnje backenda. Vidi `helm/README.md` za pravila dimenzionisanja.
