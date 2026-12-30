# Garancije

Troškovnik vodi evidenciju o tome **šta si kupio i kada ističe garancija**: kupovina, račun, uputstvo i fotografije koji je dokazuju, serijski i modelski brojevi, svi zahtevi koje si podneo i podsetnik pre nego što pokriće istekne. Većina garancija počinje od transakcije koja je već u tvom registru, pa kupovina i njen dokaz ostaju na okupu.

Garancija **nikada ne pomera novac**. Njena kupovna cena služi samo za referencu i nikada se ne dodaje stanju, izveštaju ni zbiru.

---

## Gde se nalazi

**Garancije** su u meniju **Alati**.

![Stranica Garancije: pregled statusa iznad spiska garancija koje su aktivne, uskoro ističu, istekle i doživotne](images/warranties-list.png)

Iznad spiska četiri kartice broje garancije koje **Uskoro ističu** (u roku od 30 dana), **Aktivne**, **Istekle** i **Doživotne**; klikni na karticu da prikažeš samo njih. Ispod njih:

- **Filtriraj po statusu**: **Sve**, **Ističu**, **Aktivne**, **Istekle** ili **Doživotne**, svaka sa svojim brojem.
- **Pretraga garancija** poklapa naziv, prodavca, broj modela i serijske brojeve.
- **Prikaži arhivirane** prikazuje arhivirane garancije umesto tekućih.
- **Izvezi CSV** i **Uvezi CSV** (pogledaj [Uvoz iz Warrackera](#importing-from-warracker-csv) i [Izvoz](#exporting)).

Spisak prikazuje **Naziv** svake garancije (sa prodavcem ispod njega), **Status** i preostale dane, datum kada **Ističe**, datum kada je **Kupljeno**, **Cena**, broj **Dokumenti** i **Otvoreni zahtevi**. Klikni na zaglavlje **Naziv**, **Ističe** ili **Kupljeno** da sortiraš po njemu (na telefonu je sortiranje niz čipova). Svaki red ima **Izmeni**, **Arhiviraj** i **Obriši**; klikni bilo gde drugde na red da otvoriš garanciju.

### Stranica sa detaljima

![Stranica sa detaljima garancije: datum isteka, datum kupovine, cena i otvoreni zahtevi pri vrhu, zatim detalji sa povezanom kupovinom, dokumentima i zahtevima](images/warranties-detail.png)

Stranica sa detaljima prikazuje datum isteka garancije i preostale dane, datum kupovine, **Kupovna cena** i **Otvoreni zahtevi**, a zatim:

- **Detalji**: **Kupovina** kojom je kupljena, **Vrsta garancije**, **Prodavac** (sa logotipom primaoca kada ga Troškovnik ima), **Broj modela**, **Serijski brojevi**, **Stranica proizvoda** i **Beleške**.
- **Dokumenti** i **Zahtevi** (pogledaj u nastavku).

Klikni na **Kupovina** da izmeniš tu transakciju odmah, u istom prozoru koji koristi registar. **Prikaži u registru** otvara stranicu Transakcije sa istaknutom kupovinom. **Promeni garanciju** u zaglavlju prelazi na drugu garanciju bez povratka na spisak.

### Povezivanje kupovine

Garancija koju si dodao samostalno, ili uvezao, može se naknadno povezati sa svojom kupovinom. Tamo gde stranica sa detaljima kaže **Nema povezane transakcije**, izaberi **Poveži transakciju**: Troškovnik navodi tvoje transakcije od tri dana pre datuma kupovine garancije do dve nedelje posle njega, najbliže tom datumu prvo. Promeni datume **Od** i **Do** ako je naplata knjižena van njih, ili upiši u polje za pretragu da suziš spisak po primaocu, opisu ili beleškama, a zatim izaberi **Poveži** pored kupovine. Prenosi, stornirane transakcije i redovi zajedničkog računa koje je uneo drugi vlasnik ne nude se.

![Dijalog Promena povezane transakcije za garanciju slušalica: datumi Od i Do oko datuma kupovine, polje za pretragu i kupovine u Best Buy u tom opsegu, svaka sa dugmetom Poveži](images/warranties-link-transaction.png)

Kada je kupovina povezana, **Promeni** pored **Prikaži u registru** otvara isti spisak da izabereš drugu, a **Prekini vezu** uklanja vezu posle pitanja. Prekid veze zadržava i garanciju i transakciju; dokumenti garancije prestaju da se pojavljuju među prilozima te transakcije.

**Arhiviraj** garanciju koja te više ne zanima: nestaje sa spiska, vidžeta, podsetnika i AI asistenta, ali se ništa ne briše, a **Vrati iz arhive** je vraća. **Obriši** uklanja garanciju zajedno sa njenim zahtevima i dokumentima.

---

## Dodavanje garancije

Klikni na **Dodaj garanciju** i popuni:

| Polje | Napomene |
|-------|-------|
| **Naziv** | Šta si kupio. Obavezno, do 200 znakova. |
| **Prodavac** | Izaberi primaoca ili upiši naziv. |
| **Vrsta garancije** | **Proizvođač** (podrazumevano), **Produžena**, **Prodavnica** ili **Ostalo**. |
| **Broj modela**, **Serijski brojevi** | Klikni na **Dodaj serijski broj** za svaki, najviše 10. |
| **Datum kupovine** | Obavezno. |
| **Pokriće ističe** | **Na datum**, **Posle određenog perioda** (godine, meseci i dani od datuma kupovine; Troškovnik prikazuje datum koji izračuna) ili **Nikad** za doživotnu garanciju. Nova garancija počinje sa **Posle određenog perioda** od 1 godine. Doživotna garancija nema datum isteka ni podsetnik. |
| **Kupovna cena** | Opciono, sa svojom valutom. |
| **Stranica proizvoda**, **Beleške** | Opciono. |
| **Dokumenti** | Opciono. **Dodaj prilog** ili **Skeniraj dokument** za račun, uputstvo ili sertifikat dok kreiraš garanciju; otpremaju se kada je sačuvaš. |

Trajanje koje padne na dan kog mesec nema završava se poslednjeg dana meseca: 1 mesec od 31. januara je 28. februar. Kada kasnije izmeniš garanciju, **Pokriće ističe** prikazuje datum isteka sa kojim je sačuvana.

---

## Dodavanje iz transakcije

Većina garancija počinje od kupovine u tvom registru. Otvori prozor za izmenu transakcije na stranici **Transakcije**: njen odeljak **Garancije** navodi garancije već povezane sa njom, svaku sa statusom i datumom isteka, i nudi **Dodaj garanciju**.

![Prozor za izmenu transakcije sa odeljkom Garancije koji navodi povezanu garanciju za slušalice, i dokumentima garancije među prilozima transakcije](images/warranties-transaction-form.png)

**Dodaj garanciju** vodi te na stranicu Garancije sa formularom unapred popunjenim iz transakcije: naziv (primalac ili opis), prodavac, datum kupovine, cena i valuta. Formular sa nesačuvanim izmenama prvo pita; nova transakcija se čuva pre nego što je napustiš. Transakcija sa podelom popunjava ceo svoj iznos, pa izmeni cenu pre čuvanja ako garancija pokriva samo jednu stavku. Jedna transakcija može imati više garancija (tri stavke na jednom računu su tri garancije).

![Formular Nova garancija unapred popunjen iz kupovine na Amazon.ca, sa podrazumevanim trajanjem od godinu dana i datumom isteka koji izračuna](images/warranties-add-from-transaction.png)

Kada sačuvaš, stranica Garancije prikazuje samo garancije te transakcije (**Garancije za jednu transakciju**); **Prikaži sve garancije** to poništava.

U registru, red sa garancijom prikazuje **štit** sa brojem garancija pored spajalice, a polje za pretragu prihvata `has:warranty`. Klikni na garanciju u odeljku **Garancije** prozora za izmenu da je otvoriš.

Da povežeš garanciju koju već imaš, izaberi **Poveži postojeću** u odeljku **Garancije** prozora za izmenu, pronađi garanciju po nazivu i izaberi **Poveži**. Veza se čuva odmah, bez čuvanja transakcije. Garancija pripada jednoj kupovini, pa garancija već povezana sa drugom transakcijom to kaže, a njeno povezivanje ovde prvo pita (**Premesti ovde**) jer druga transakcija gubi vezu. **Poveži postojeću** nudi se na sačuvanoj transakciji tvog sopstvenog računa koja nije prenos niti stornirana; za novu je prvo sačuvaj.

Brisanjem transakcije garancija i njeni sopstveni dokumenti se zadržavaju; stranica sa detaljima tada kaže **Nema povezane transakcije**.

---

## Status i preostali dani

| Status | Značenje |
|--------|---------|
| **Aktivne** | Preostalo više od 30 dana |
| **Uskoro ističu** | 30 dana ili manje, uključujući dan isteka (**Ističe danas**) |
| **Istekle** | Datum isteka je prošao |
| **Doživotne** | Nikad ne ističe |

Dani se broje u tvojoj vremenskoj zoni, a status izračunava server, pa se svi ekrani slažu.

---

## Dokumenti i skeniranje

![Odeljak Dokumenti garancije: slika računa i PDF uputstvo, svaki sa svojom vrstom dokumenta](images/warranties-documents.png)

Odeljak **Dokumenti** radi kao prilozi transakcije: otpremi fajl ili skeniraj papirni račun kamerom telefona, a slike i PDF fajlove pregledaj u aplikaciji. Svaki dokument ima **Vrsta dokumenta**: **Račun**, **Uputstvo**, **Fotografija**, **Garancija** ili **Ostalo**. Novi dokument počinje kao **Ostalo**; izaberi njegovu vrstu u izboru **Vrsta dokumenta** u njegovom redu i menjaj je tamo kad god želiš. Kada je garancija povezana sa svojom kupovinom, i prilozi same transakcije kupovine pojavljuju se u Dokumentima garancije, pod **Iz povezane kupovine**, bez ičega za kopiranje: to su fajlovi transakcije, pa ih ovde pregledaš i ovde postavljaš njihovu **Vrsta dokumenta** kao i svaki drugi dokument, ali same fajlove menjaš ili brišeš na transakciji, i prestaju da se pojavljuju ovde ako prekineš vezu sa kupovinom. Ne računaju se u 10 dokumenata garancije. Da ponovo iskoristiš fajl odnekud drugde, na primer račun na drugoj transakciji ili uputstvo na drugoj garanciji, izaberi **Dodaj postojeći**. Svaki dokument koji možeš da dodaš odmah je naveden, najnovija kupovina prvo, svaki sa podatkom gde se sada nalazi (primalac, datum i iznos transakcije, ili naziv garancije); više se učitava dok se pomeraš, a polje za pretragu sužava spisak po nazivu fajla, primaocu ili garanciji. Izaberi dokument (ostaje istaknut), proveri ga pomoću **Pregled**, postavi njegovu **Vrsta dokumenta na ovoj garanciji** i izaberi **Dodaj dokument**. Garancija dobija sopstvenu kopiju, a original ostaje gde je bio. Garancija sadrži do 10 dokumenata od po najviše 10 MB. Dokument pripada garanciji, a kada je garancija povezana sa transakcijom, on je i jedan od priloga te transakcije: pojavljuje se u prilozima transakcije (označen nazivom garancije), u broju spajalica u registru i u pretrazi `has:attachment`, čak i pošto je garancija arhivirana. Brisanjem garancije njeni dokumenti se uklanjaju svuda.

---

## Zahtevi

Odeljak **Zahtevi** beleži šta si tražio i kako se završilo, najnovije prvo.

![Odeljak Zahtevi garancije: otvoren zahtev i rešen zahtev sa svojim rešenjem](images/warranties-claims.png)

Klikni na **Dodaj zahtev** i unesi **Datum zahteva**, **Status** (**Otvoren**, **Odobren**, **Odbijen** ili **Rešen**), **Opis** onoga što nije u redu, i, kada se reši, **Rešenje** i datum kada je **Zatvoren** (samo za rešen ili odbijen zahtev; ne može biti pre datuma zahteva). Svaki zahtev ima **Izmeni** i **Obriši**.

![Dijalog Novi zahtev sa datumom zahteva, statusom, opisom, rešenjem i datumom zatvaranja](images/warranties-claim-dialog.png)

Otvoreni zahtevi se broje na spisku i na stranici sa detaljima. Zahtev nikada ne menja status garancije.

---

## Podsetnici

Troškovnik te podseća **30 dana** i **7 dana** pre isteka garancije, i **na sam dan** isteka. Svaki podsetnik se šalje jednom; ništa se ne šalje posle dana isteka, niti za arhiviranu ili doživotnu garanciju. Ako promeniš datum isteka, podsetnici počinju ponovo za novi datum. Podsetnik otvara stranicu sa detaljima garancije i, kao svako obaveštenje, može se odložiti ili ponavljati iz centra za obaveštenja.

Kako ti podsetnik stiže podešava se u redu **Podsetnici o garanciji** tabele **Kako da me obaveštavate** u [Podešavanja > Obaveštenja](settings-and-security.md#notifications): uvek je u zvoncu, podrazumevano je u izveštaju e-poštom, a upozorenje e-poštom, push i UnifiedPush isključeni su dok ih ne uključiš.

![Tabela Kako da me obaveštavate u Podešavanjima, sa redom Podsetnici o garanciji](images/warranties-reminder-settings.png)

---

## Vidžet na kontrolnoj tabli

**Garancije koje uskoro ističu** je opcioni vidžet. Dodaj ga sa kontrolne table: klikni na zupčanik **Prilagodi**, zatim **Dodaj vidžet**, izaberi ga i klikni na **Gotovo** (pogledaj [Kontrolna tabla](dashboard.md#customizing-your-dashboard)). Prikazuje do pet garancija koje ističu u roku od 30 dana, najskorije prvo, a njegov naslov otvara stranicu Garancije.

---

## Deljenje sa delegatom

U [Zajedničkom pristupu](shared-access.md), prekidač **Garancije** na kartici **Odeljci** delegata omogućava mu da vidi tvoje garancije, njihove dokumente i zahteve, i daje mu vezu **Garancije** u njegovom meniju Alati i vidžet na kontrolnoj tabli. Delegat može da čita i izvozi, ali ne može da dodaje, menja, arhivira, briše, uvozi, otprema ni beleži zahtev.

Povezana kupovina se prikazuje samo ako je njen račun onaj koji delegat sme da čita. U suprotnom stranica sa detaljima kaže **Kupovina je na računu koji ne možeš da vidiš.**

---

## Uvoz iz Warrackera (CSV)

**Uvezi CSV** na stranici Garancije čita fajl sa skupom kolona iz [Warrackera](https://github.com/sassanix/Warracker), pa se izvoz iz Warrackera, ili fajl izvezen sa ove stranice, uvozi direktno:

`ProductName`, `PurchaseDate`, `WarrantyDurationYears`, `WarrantyDurationMonths`, `WarrantyDurationDays`, `ExpirationDate`, `IsLifetime`, `PurchasePrice`, `SerialNumber`, `ProductURL`, `Vendor`, `Tags`, `Notes`, `Currency`, `ModelNumber`, `WarrantyType`

- `ProductName` i `PurchaseDate` (kao `YYYY-MM-DD`) su obavezni. Zaglavlja se poklapaju bez obzira na velika i mala slova.
- Svakom redu treba jedan način isteka: `ExpirationDate`, kolona `WarrantyDuration` ili `IsLifetime` (`true`, `false`, `yes`, `no`, `1` ili `0`). Kada red daje i datum i trajanje, koristi se datum, a red to kaže.
- `SerialNumber` prima više serijskih brojeva razdvojenih zarezima, ili JSON niz kada sam serijski broj sadrži zarez.
- `WarrantyType` je `manufacturer`, `extended`, `store` ili `other`; sve ostalo se uvozi kao `other`, uz napomenu.
- Cena sa praznom ili nepoznatom `Currency` koristi tvoju podrazumevanu valutu.
- `Tags` se čita i prijavljuje kao neuvezeno (garancija nema oznake).

Izaberi fajl i Troškovnik ga prvo proverava: tabela prikazuje svaki red kao **Spremno** ili **Neispravno**, sa problemom i svakom napomenom, i kolone koje nije uvezao. Ništa se ne čuva dok ne klikneš na **Uvezi**. Fajl sa neispravnim redovima ne uvozi ništa osim ako ne označiš **Preskoči neispravne redove i uvezi ostale**.

![Dijalog Uvoz garancija iz CSV-a koji proverava fajl: dva reda spremna, jedan neispravan, i kolona Tags prijavljena kao neuvezena](images/warranties-import-preview.png)

---

## Izvoz

**Izvezi CSV** preuzima svaku garanciju koju odgovara trenutni filter statusa stranice, pretraga, podešavanje **Prikaži arhivirane** i filter transakcije, u istim Warracker kolonama. Datum isteka ide u `ExpirationDate`, a kolone trajanja ostaju prazne.

---

## AI asistent i MCP

[AI](ai.md) asistent i MCP klijenti mogu da navedu tvoje garancije alatom `list_warranties` samo za čitanje („Koje moje garancije ističu ove godine?”): status, preostali dani, datum isteka, prodavac, otvoreni zahtevi i dokumenti, filtrirano po statusu ili pretrazi, do 50 odjednom. Nijedan ne može da kreira ni menja garanciju.

---

## Ograničenja

| Ograničenje | Vrednost |
|-------|-------|
| Dokumenata po garanciji | 10 (do 10 MB svaki) |
| Serijskih brojeva po garanciji | 10, do 100 znakova svaki |
| Fajl za uvoz | 1 MiB i 1000 redova |
| Prozor isteka i podsetnici | 30 dana; podsetnici na 30, 7 i 0 dana (fiksno) |

---

## Povezano

- [Transakcije](transactions.md) -- registar, padajući meni Kopiraj i prilozi
- [Kontrolna tabla](dashboard.md) -- dodavanje opcionih vidžeta
- [Zajednički pristup](shared-access.md) -- delegati i odeljci
- [Podešavanja i bezbednost](settings-and-security.md#notifications) -- tabela isporuke obaveštenja
