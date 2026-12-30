# Zajednički troškovi

Troškovnik prati **novac koji trošiš zajedno sa drugim ljudima**: putovanje, zajednički stan, klub. Beležiš ko je platio svaku kupovinu i za koga je bila, a Troškovnik izračunava stanje svake osobe i najmanji broj otplata kojima se grupa izmiruje.

Zajednički unosi ostaju **odvojeni od tvojih ličnih računa**. Dodavanje troška ili beleženje otplate ovde ne prenosi novac između bankovnih računa, i ništa iz grupe se ne pojavljuje u tvojim stanjima, budžetima ni izveštajima.

---

## Gde se nalazi

**Podeljeni troškovi** su u meniju **Alati** na računaru, a u navigacionom meniju na telefonu. Pripadaju tvom sopstvenom profilu: delegat koji gleda tvoje podatke ih ne vidi, pa se vrati na svoj profil da otvoriš svoje grupe.

![Stranica Zajednički troškovi: koliko ti duguju i koliko ti duguješ u svim grupama, iznad spiska grupa](images/shared-expenses-overview.png)

Stranica ima dve kartice:

- **Grupe** prikazuje tvoje grupe sa tvojim stanjem u svakoj. Iznad spiska, **Duguju ti** i **Ti duguješ** sabiraju tvoja stanja u svim grupama, po valutama. Prebacuj se između **Aktivne** i **Arhivirane** grupe ili koristi **Pretraži grupe**.
- **Osobe** sadrži tvoj privatni spisak osoba (vidi [Zadržavanje iste osobe u više grupa](#keeping-the-same-person-across-groups)).

Klikni na grupu da je otvoriš.

---

## Pravljenje grupe

Izaberi **Nova grupa**.

![Obrazac Nova grupa sa nazivom grupe, tvojim imenom, valutom izmirenja i osobama koje učestvuju](images/shared-expenses-new-group.png)

- **Naziv grupe**, na primer "Skijanje" ili "Računi za stan".
- **Tvoje ime** je kako te vide ostali u ovoj grupi.
- **Valuta izmirenja** je valuta u kojoj se izračunavaju stanja i otplate. Kupovine i dalje mogu biti u drugim valutama (vidi [Strane valute](#foreign-currencies)). Valuta se ne može menjati čim grupa dobije prvi unos.
- **Osobe**: jedan red za svaku osobu koja učestvuje; **Dodaj osobu** dodaje još jedan red. Niko ne mora da ima Troškovnik nalog. Možeš da beležiš troškove za sve, pa ih [pozoveš](#inviting-people) kasnije, ili nikad.

Izaberi **Napravi grupu**. Drži jednu grupu za celo putovanje: svaka kupovina može da uključuje drugačiji izbor osoba.

---

## Stranica grupe

![Troškovi vikenda u brvnari: ukupni iznosi grupe i tvoje stanje iznad spiska kupovina i jedne otplate](images/shared-expenses-group.png)

Na vrhu, **Troškovi grupe** je ono što je grupa potrošila, **Tvoj trošak** je tvoj udeo u tome, a **Ti si platio/la** je ono što si ti platio/la, sve u valuti izmirenja. Tvoje stanje, koliko ti duguju ili koliko duguješ nakon što se uračunaju otplate, nalazi se na kartici [Stanja](#balances-and-repayments) i u spisku grupa. Birač pored naziva grupe prebacuje te na drugu grupu.

Kartice ispod su:

| Kartica | Šta sadrži |
|-----|---------------|
| **Troškovi** | Svaki unos, sa pretragom i filterima |
| **Stanja** | Stanje svake osobe i predložene otplate |
| **Fajlovi** | Računi, karte i fotografije grupe |
| **Aktivnost** | Ko je šta promenio i kada |
| **Podešavanja** | Osobe, pristup, pozivi i sama grupa |

Na kartici **Troškovi**, **Pretraži opise i beleške** pronalazi unos po njegovom tekstu, a filteri ispod sužavaju spisak po **Vrsta unosa** (troškovi, povraćaji, prihodi ili otplate), po jednoj od **Osobe**, ili po datumu **Od** i **Do**. Svaki aktivan filter se prikazuje kao čip koji možeš da ukloniš. **Izvezi CSV** preuzima celu grupu: unose, udeo i uplate svake osobe, i stanja.

---

## Beleženje troška

Izaberi **Dodaj trošak**, zatim **Trošak**.

![Trošak za večeru u lovačkoj kući: opis, iznos, ko je platio i podela među članovima grupe](images/shared-expenses-expense.png)

1. **Opis**, **Iznos** i njegova valuta, i **Datum**.
2. **Platio**: ko je platio. Izaberi **Platilo je više osoba** da uneseš koliko je svaki platilac uplatio; iznosi moraju davati ukupan iznos.
3. **Podeli između** pokazuje za koga je kupovina bila. Počinje kao jednaka podela među svima; izaberi **Promeni podelu** da je promeniš.
4. **Više opcija** sadrži **Beleška (nije obavezno)**, **Oznaka grupe (nije obavezno)** (slobodna oznaka, na primer "Hrana", koju grupa vidi) i **Dogovoreni kurs** kada je kupovina u drugoj valuti.
5. Dodaj račun ili fotografiju u prilozima ako ih imaš. Dele se sa grupom kad sačuvaš.
6. Proveri iznose u pregledu i izaberi **Sačuvaj**.

Osoba može da plati a da nema udeo: prijatelj koji je platio tvoju kartu za koncert potražuje ceo iznos.

Izaberi **Dodaj trošak**, zatim **Prihod**, za novac koji je grupa primila umesto potrošila, na primer depozit vraćen grupi ili dobitak koji delite. Radi na isti način: **Primio** zamenjuje **Platio**, a podela kaže kome pripada.

### Promena podele

![Dijalog Podeli između: Čen je isključen, a večera je podeljena podjednako između ostala tri člana](images/shared-expenses-split.png)

Svaka osoba ima prekidač. Isključi nekoga ko nije učestvovao; izostavljen je samo iz ovog troška. Za osobe koje ostaju:

- Ostavi svaki iznos praznim da podeliš **podjednako**.
- Unesi **fiksni iznos** ili **procenat** za osobu; ono što ostane deli se podjednako među osobama čija su polja prazna. **Nula** zadržava osobu u podeli bez zaduženja.
- Koristi **Udeli** za relativne delove: udeli 2, 1 i 1 daju prvoj osobi polovinu, a ostalima po četvrtinu.

Red na vrhu kaže da li je podela potpuna, ili koliko je još ostalo za raspodelu ili je prekoračeno. **Podeli podjednako** počinje iznova. Izaberi **Primeni podelu** da se vratiš na trošak. Procenti prikazani dok kucaš mogu biti zaokruženi; sačuvani iznosi se izračunavaju na serveru i tačno daju ukupan iznos.

### Podrazumevana podela

Kada grupa uvek deli troškove na isti način, na primer 60/40 za kiriju, vlasnik je čuva pod **Podrazumevana podela** u **Podešavanja** grupe. Novi troškovi počinju od nje. Postojeći unosi zadržavaju podelu sa kojom su sačuvani, a neko ko je kasnije dodat u grupu nije u podrazumevanoj podeli dok je ne izmeniš. **Koristi jednaku podelu za sve** je uklanja.

### Planirani troškovi

Trošak sa datumom u budućnosti je **Planirano**: nalazi se na spisku, ali ne utiče na stanja do svog datuma. Otvori ga tog dana da ga zabeležiš.

---

## Izmena, povraćaji i otkazivanje

Klikni na unos da ga otvoriš.

![Trošak otvoren sa spiska: iznos, ko je platio, udeo svake osobe i radnje Izmeni, Zabeleži povraćaj i Otkaži unos](images/shared-expenses-entry.png)

- **Izmeni** menja bilo koji deo unosa. Stanja prate promenu, a ranija verzija unosa ostaje u njegovoj istoriji.
- **Zabeleži povraćaj** beleži novac vraćen za trošak, na primer otkazanu rezervaciju. Povraćaj prati originalnu podelu, uzima u obzir ranije povraćaje i koristi kurs originalnog troška.
- **Otkaži unos** uklanja unos zabeležen greškom. Navedi razlog; njegov uticaj se uklanja iz stanja, a on ostaje na spisku i u aktivnosti kao **Otkazano**.

Unosi se nikad ne brišu, pa svi u grupi mogu da vide šta se promenilo.

---

## Povezivanje tvojih transakcija

Kada si zajednički trošak platio/la sa jednog od svojih računa, možeš da povežeš to dvoje, da bi se svaka uplata lako našla iz unosa kojem pripada. Možeš da počneš sa bilo koje strane.

### Iz zajedničkog unosa

Otvori unos; **Povezane transakcije** prikazuje transakcije koje si povezao/la, sa datumom, računom i iznosom svake.

![Povezane transakcije na zakupu brvnare: iznos koji si platio/la, povezana uplata sa Otvori i Ukloni vezu, i dva načina da se doda nova](images/shared-expenses-linked-transactions.png)

- **Poveži transakciju** prikazuje tvoje transakcije koje odgovaraju tvom delu unosa, najbolje poklapanje prvo. Počinje sa 60 dana pre i posle unosa; koristi pretragu, spisak **Račun** i datume da nađeš neku drugu, ili **Pretraži širi period** kada ništa ne odgovara. Izaberi **Poveži** pored prave transakcije.
- **Napravi transakciju** otvara obrazac Nova transakcija sa datumom, opisom i iznosom koji **si ti** platio/la ili primio/la, a ne sa ukupnim iznosom unosa. Ako si platio/la 120,00 od večere od 300,00, obrazac se otvara sa -120,00. Iznos u drugoj valuti se pretvara po kursu za taj datum, kao za svaku [stranu transakciju](currency-management.md). Za otplatu, primalac je onaj koga si povezao/la sa tom osobom pod **Osobe**. Izaberi račun i kategoriju, proveri ostalo i sačuvaj; nova transakcija se povezuje čim se sačuva.
- **Otvori** vodi na transakciju u tvom registru.
- **Ukloni vezu** uklanja vezu nakon što potvrdiš. I unos i transakcija ostaju.

Unos može da sadrži više tvojih transakcija, na primer depozit u martu i ostatak u junu. Transakcija može da bude povezana samo sa jednim unosom. Na spisku, ikona veze označava unose koje si povezao/la.

![Birač Poveži transakciju: pretraga, filteri računa i datuma, i tvoje uplate sa najboljim poklapanjem prvo](images/shared-expenses-link-picker.png)

### Iz transakcije

Na spisku transakcija, oznaka **Zajednički** pored primaoca (ikona veze na telefonu) pokazuje da je transakcija povezana; klikni na nju da otvoriš unos. Ako taj unos više ne možeš da otvoriš, na primer zato što si napustio/la grupu, oznaka glasi **Trošak nedostupan** (precrtana ikona veze na telefonu).

Otvori sačuvanu transakciju i njen odeljak **Zajednički trošak**, na dnu obrasca ispod **Prilozi** i **Garancije**, prikazuje grupu, naslov unosa, datum i stanje, i ono što si u njemu platio/la ili primio/la, sa **Otvori** i **Ukloni vezu**. Transakcija bez veze nudi tu dve mogućnosti:

- **Poveži sa troškom** prikazuje unose u tvojim grupama koji odgovaraju transakciji, najbolje poklapanje prvo, sa istom pretragom i filterima datuma i grupe.
- **Napravi zajednički trošak** otvara **Podeli sa osobama**. **Podeli sa osobama** u meniju **Kopiraj** u redu (na telefonu, u radnjama dugog pritiska) radi isto.

![Odeljak Zajednički trošak povezane transakcije: grupa, unos, ono što si u njemu platio/la, i Otvori i Ukloni vezu](images/shared-expenses-transaction-section.png)

![Podeli sa osobama za uplatu: izaberi grupu da napraviš zajednički trošak ili se poveži sa već zabeleženim](images/shared-expenses-from-transaction.png)

Na **Podeli sa osobama** biraš grupu i šta je taj novac bio: za isplatu, trošak ili otplatu koju si izvršio/la; za uplatu, otplatu koju si primio/la, prihod ili povraćaj troška koji izabereš. **Nastavi** otvara obrazac unosa sa:

- datumom transakcije i tvojim primaocem (ili opisom, ako nema primaoca) kao naslovom. Grupa vidi naslov, pa ga proveri pre čuvanja;
- iznosom, u valuti u kojoj si ga uneo/la ako se razlikuje od valute računa, koji si u celini platio/la ili primio/la ti. Iznos sa više od četiri decimale ostaje prazan, da ga ukucaš; povraćaj se beleži u valuti originalnog troška, pa unesi iznos u toj valuti.

Oznake, kategorija i prilozi se nikad ne kopiraju, a opis se koristi samo kao rezervni naslov, nikad kao beleška unosa. Promeni podelu, pa sačuvaj; unos se povezuje sa transakcijom čim se sačuva. Ako ne može da se poveže, ništa se ne čuva i tvoje vrednosti ostaju u obrascu.

Transakcije koje možeš da povežeš su tvoje sopstvene, pa neko ko deluje u tvoje ime, i drugi ljudi na zajedničkom računu, ne vide ni oznaku ni odeljak.

**Veza ne menja ništa drugo.** Tvoja stanja, budžeti i izveštaji ostaju isti, a isto važi i za stanja grupe: večera od 300,00 i dalje je 300,00 tvoje potrošnje. Izmena jedne strane ne menja drugu, pa se dva iznosa mogu razlikovati, na primer zbog napojnice ili bankovne naknade.

**Svoje veze vidiš samo ti.** Niko drugi u grupi ne vidi da veza postoji, i nema je u aktivnosti grupe ni u CSV izvozu. Možeš da povezuješ u grupi koju možeš samo da gledaš, i u arhiviranoj.

Šta može da se poveže:

| Unos | Tvoja transakcija |
|-------|------------------|
| Trošak koji si platio/la, u celini ili delimično | Isplata |
| Povraćaj ili prihod koji si primio/la | Uplata |
| Otplata koju si poslao/la | Isplata |
| Otplata koju si primio/la | Uplata |

Kada u unosu nisi platio/la ni primio/la novac, to piše umesto ponude za povezivanje. Prenosi, poništene i investicione transakcije ne mogu da se povežu, a ništa novo ne može da se poveže sa otkazanim unosom. Usklađena transakcija može da se poveže, jer veza na njoj ništa ne menja.

Brisanje transakcije uklanja njenu vezu i ostavlja unos kakav jeste. Poništavanje tog brisanja vraća transakciju bez veze; ponovo je povežeš ako želiš.

---

## Stanja i otplate

Kartica **Stanja** pokazuje ko na čemu stoji.

![Kartica Stanja za vikend u brvnari: tri predložene otplate Robertu i stanje svake osobe](images/shared-expenses-balances.png)

**Stanje svake osobe** je ono što osoba potražuje (pozitivno) ili duguje (negativno). **Pregled** ispod imena razlaže to na ono što je platila, njen udeo, njen udeo u prihodu, i otplate koje je poslala i primila.

**Predložene otplate** su najmanji broj prenosa kojima bi se svi izmirili. Koriste neto stanje svake osobe preko svih kupovina, pa možeš dobiti zahtev da vratiš novac nekome ko nije platio baš tvoj trošak; to je i dalje ispravno. Izmirenje jednom na kraju putovanja obično je jednostavnije od vraćanja posle svake kupovine.

### Beleženje otplate

Troškovnik ne šalje novac. Nakon što je novac promenio vlasnika, izaberi **Zabeleži otplatu** pored predloga, ili **Zabeleži drugu otplatu** za bilo koju drugu uplatu između dve osobe.

![Obrazac Zabeleži otplatu, popunjen iz predloga: iznos, ko je platio i ko je primio](images/shared-expenses-repayment.png)

**Od**, **Za** i **Iznos** popunjavaju se iz predloga; promeni iznos za delimičnu otplatu. Otplata veća od trenutnog predloga se odbija osim ako uključiš **Razumem da ova uplata može premašiti trenutni predlog.**, što te štiti od dvostrukog beleženja iste uplate.

### Podsetnici

Kada neko ko se pridružio grupi sa sopstvenim Troškovnik nalogom duguje novac, **Podseti** ispod njegovog predloga, pa **Pošalji podsetnik**, šalje mu obaveštenje koje otvara stanja grupe. Istu osobu možeš da podsetiš jednom u 24 sata, a podsetnik poštuje njena podešavanja obaveštenja i to da li je utišala grupu.

---

## Strane valute

Kupovina može biti u bilo kojoj valuti. Njen iznos se pretvara u valutu izmirenja pomoću:

- **dogovorenog kursa** koji si uneo/la pod **Više opcija** (kurs ostaje uz trošak), ili
- **istorijskog tržišnog kursa** za datum kupovine, kada ga nisi uneo/la.

Kada Troškovnik nema kurs za taj par valuta i datum, trošak se označava i grupa prikazuje obaveštenje: stanja i predlozi čekaju dok se kurs ne sazna, a **Poznato stanje** prikazuje tvoje stanje bez tog troška. Otvori označeni trošak iz obaveštenja da uneseš kurs koji ste se dogovorili, ili ponoviš traženje. Vidi [Upravljanje valutama](currency-management.md) za to odakle dolaze tržišni kursevi.

---

## Fajlovi i aktivnost

**Fajlovi** prikuplja svaki dokument u grupi: fajlove otpremljene direktno u grupu (karte, rezervacije, fotografija računa pre nego što ga je neko uneo) i priloge pojedinačnih troškova. **Otpremi fajlove** dodaje dokumente; svaki može da se preimenuje i da mu se dodeli vrsta dokumenta.

- **Napravi trošak iz ovog fajla** otvara novi trošak sa već priloženim fajlom, za račun otpremljen prvi.
- **Otvori povezani unos** otvara trošak kojem fajl pripada.
- **Podeli privatni dokument** kopira dokument sa jedne od tvojih transakcija u grupu. Kopija je zasebna: original ostaje privatan.

**Aktivnost** navodi svaku promenu u grupi: unose koji su dodati, promenjeni ili otkazani, dodate osobe, pozive, promene pristupa i dokumente, sa podatkom ko je to uradio i kada.

---

## Pozivanje osoba

Svako u grupi može da ostane samo ime. Da bi neka osoba mogla sama da vidi grupu i dodaje troškove, pozovi je iz **Podešavanja**. Treba joj Troškovnik nalog na istom serveru.

![Kartica Podešavanja: osobe u grupi sa njihovim pristupom, povezivanje sa tvojim osobama i opcije grupe](images/shared-expenses-settings.png)

Izaberi **Pozovi** pored osobe.

![Dijalog Pozovi za Čena, sa opcionim ograničenjem na e-adresu](images/shared-expenses-invite.png)

1. Po želji unesi **Ograniči na e-adresu (nije obavezno)** da bi vezu mogao da koristi samo taj nalog.
2. Izaberi **Napravi poziv**, zatim **Kopiraj vezu** i pošalji im je kako god želiš. Troškovnik je ne šalje e-poštom.
3. Oni otvaraju vezu, prijavljuju se i biraju **Pridruži se grupi**. Pridružuju se kao osoba koja je već u grupi, sa njenom istorijom.

Veza važi 7 dana, a pravljenje druge za istu osobu zamenjuje prethodnu. **Ukloni pristup** ispod **Pozovi** na dnu Podešavanja opoziva vezu koju niko nije iskoristio.

Pridruživanje pokazuje drugoj osobi troškove, osobe i dokumente grupe. **Tvoje lične finansije ostaju privatne**: niko u grupi ne vidi tvoje račune, kategorije, primaoce ni bankovne zapise.

### Nivoi pristupa

| Pristup | Može |
|--------|-----|
| **Vlasnik** | Sve: da menja osobe, poziva, menja pristup, arhivira ili briše grupu |
| **Može da dodaje troškove** | Da dodaje, menja, vraća i otkazuje unose, beleži otplate, otprema fajlove |
| **Može da gleda** | Da čita grupu, njena stanja i fajlove |

Pristup pridružene osobe menjaš pomoću spiska pored njenog imena. **Ukloni pristup** prekida njen pristup, ali ostavlja nju i njenu istoriju u grupi.

### Prenos vlasništva

Da predaš grupu, izaberi **Zatraži preuzimanje vlasništva** u spisku pored pridružene osobe. Ona vidi **Prihvati vlasništvo** u svojim Podešavanjima; kada prihvati, ti biraš **Završi primopredaju**. Novi vlasnik upravlja pristupom i podešavanjima grupe, a ti ostaješ kao neko ko može da dodaje troškove.

---

## Upravljanje osobama

Vlasnik iz **Podešavanja** može:

- **Izmeni** ime osobe.
- **Dodaj osobu** u postojeću grupu.
- **Deaktiviraj** osobu koja se nije pridružila, na primer nekoga ko je napustio domaćinstvo. Njeni raniji troškovi i stanja ostaju; izostavlja se iz novih troškova. **Ponovo aktiviraj** je vraća.

### Zadržavanje iste osobe u više grupa

Kartica **Osobe** na glavnoj stranici je tvoj sopstveni spisak ljudi sa kojima deliš troškove; niko drugi ga ne vidi. To je tabela: **Ime** svake osobe, njen **Povezani primalac** (veza ka primaocu, ili **Nijedno**), **Grupe** u kojima je povezana sa tvojim stanjem u svakoj, i **Izmeni** i **Ukloni privatni kontakt**. Sačuvaj osobu tamo pomoću **Nova osoba**, po želji povezanu sa jednim od tvojih primalaca, pa u Podešavanjima grupe koristi **Poveži sa privatnom osobom** da povežeš njeno pojavljivanje u toj grupi. **Nova grupa** zatim nudi **Dodaj nekoga iz svojih osoba**, pa ne moraš ponovo da kucaš imena. Grupe ostaju odvojene: povezivanje ne spaja stanja.

---

## Arhiviranje, napuštanje i brisanje

- **Arhiviraj grupu** (vlasnik) zatvara završeno putovanje. Arhivirana grupa ostaje čitljiva, a njena stanja i dalje se računaju na glavnoj stranici; **Ponovo otvori grupu** pre dodavanja ili izmene unosa.
- **Napusti grupu** (svako osim vlasnika) prekida tvoj pristup. Tvoja zabeležena istorija ostaje u grupi.
- **Obriši praznu grupu** (vlasnik) nudi se samo dok grupa nema unosa. Grupa sa unosima, dokumentima ili rezervacijama se umesto toga arhivira.
- **Utišaj obaveštenja grupe** zaustavlja obaveštenja iz jedne grupe; **Uključi obaveštenja grupe** ih ponovo uključuje.

---

## Obaveštenja

Kada neko drugi promeni grupu u kojoj si ili promeni tvoj pristup, Troškovnik ti šalje obaveštenje koje otvara grupu. Izaberi kako ti stižu pod **Podešavanja > Obaveštenja**, u redu **Zajednički rashodi** (vidi [Podešavanja i bezbednost](settings-and-security.md#notifications)).

---

## Uzmi vođeni obilazak

Otvori **Podešavanja > Vođeni obilasci** i izaberi **Pokreni** pored **Zajednički troškovi**. Obilazak ukazuje na navigaciju, pravljenje grupe, troškove i stanja. Ne pravi primere zapisa umesto tebe.

![Obilazak zajedničkih troškova ističe svoju stavku u meniju Alati](images/shared-expenses-tour.png)

Kada se od tebe traži da otvoriš grupu, izaberi jednu sa spiska. Ako je još nemaš, izaberi **Preskoči ovaj korak**; obilazak se završava bez otvaranja grupe. Grupu možeš da napraviš posle i da koristiš **Ponovi** u Vođenim obilascima da vidiš preostale korake. Koristi **Završi obilazak** ili Escape da izađeš u bilo kom trenutku.

---

## Povezano

- [Upravljanje valutama](currency-management.md) -- kursevi i odakle dolaze
- [Podešavanja i bezbednost](settings-and-security.md#notifications) -- matrica isporuke obaveštenja
- [Zajednički pristup](shared-access.md) -- deljenje tvojih računa sa delegatom, što je druga funkcija
