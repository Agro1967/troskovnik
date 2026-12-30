# Potvrde iz e-pošte

Troškovnik može da čita **potvrde porudžbina iz poštanskog sandučeta** i pretvara ih u transakcije po stavkama: pronalazi bankovnu transakciju kojoj poruka pripada, popunjava stavke i prikazuje ti šta predlaže pre nego što se bilo šta promeni.

Bankovni red kaže koliko i kada, ali ne i šta si kupio. Poruka o porudžbini kaže i jedno i drugo, pa jedna naplata sa Amazon.ca može da postane podela sa jednim redom za svaku stvar koju si kupio, svaki sa sopstvenom kategorijom i brojem porudžbine u opisu.

Ova stranica obuhvata centar **Potvrde iz e-pošte** (njegove kartice, poruke koje je pročitao, profile koji ih čitaju i predloge koji te čekaju), zatim **povezivanje poštanskog sandučeta** -- pre svega Gmail naloga, jer Googleova pravila određuju kako treba da se povežeš, zatim Microsoft 365 i bilo koji drugi IMAP server -- i šta da radiš kad veza ne uspe.

---

## Kako to radi

- **Gde se nalazi.** **Potvrde iz e-pošte** nalaze se u okviru **Alati** u glavnom meniju, sa pet kartica: **Pregled**, **Poštansko sanduče**, **Profili**, **Poruke** i **Isporuke**, gde su navedeni paketi koje prate poruke o slanju (pogledaj [Praćenje isporuka](deliveries.md#the-deliveries-tab)). Stranica Podešavanja ima karticu **Potvrde iz e-pošte** koja vodi do nje, a **Podešavanja > Potvrde iz e-pošte** otvara karticu **Poštansko sanduče**.
- **Šta čita.** Potvrde porudžbina čitaju se iz posvećenog poštanskog sandučeta preko IMAP-a. Troškovnik ga **samo čita**: nikada ne menja, ne premešta i ne briše nijednu poruku, a fasciklu otvara samo za čitanje. Stare poruke mogu da se otpreme i kao datoteke (pogledaj [Uvoz arhiviranih poruka](#importing-archived-emails)).
- **Koliko često.** Kad je uključeno *Automatski čitaj poštansko sanduče*, fascikla se čita svakih 15 minuta. **Proveri sada** čita je na zahtev u bilo kom trenutku.
- **Koristi posvećeno poštansko sanduče.** Čita se svaka poruka u fascikli, pa ona ne treba da sadrži ništa osim potvrda porudžbina. Kod Gmaila prirodno "posvećeno poštansko sanduče" je **oznaka**: napravi filter koji primenjuje oznaku kao što je `Receipts` na potvrde prodavnica i usmeri Troškovnik na tu oznaku. Gmail oznake se IMAP-u prikazuju kao fascikle (ugnežđena oznaka piše se `Parent/Child`).
- **Prosleđene poruke se računaju.** Poruka koju proslediš iz glavnog poštanskog sandučeta čita se prema originalnom pošiljaocu i datumu, pa prosleđivanje potvrda prodavnica u posvećeno poštansko sanduče radi.
- **Ko može da je koristi.** Samo vlasnik naloga. Delegat ne vidi ni centar ni podešavanja poštanskog sandučeta. U demo režimu povezivanje poštanskog sandučeta i pisanje profila su isključeni.
- **Šta traži na serveru.** `ENCRYPTION_KEY` mora biti podešen: lozinka ili prijava poštanskog sandučeta čuva se šifrovana i ne može da se sačuva bez njega.

### Od poruke do transakcije

Svaka poruka prolazi kroz iste korake:

1. **Čitanje.** **Profil** za pošiljaoca poruke čita ukupan iznos, stavke, broj porudžbine i slično (pogledaj [Profili](#profiles)). Poruka bez profila može se ipak pročitati kad nosi porudžbinu kao strukturirane podatke (schema.org oznake koje klijenti e-pošte koriste za kartice porudžbina); mnoge velike prodavnice ih uključuju. Kad je **AI režim** podešen na **Automatski**, može da pomogne i AI (pogledaj [Podešavanja poštanskog sandučeta](#mailbox-settings)).
2. **Poklapanje.** Troškovnik traži bankovnu transakciju koju je poruka platila: po broju porudžbine ili referenci u tekstu transakcije, po iznosu i primaocu, ili po iznosu u roku od nekoliko dana od kupovine.
3. **Predlog.** Predlaže izmenu te transakcije: podelu sa jednim redom po stavci i kategorijom za svaku, primaoca i opis. Predlog čeka u [AI sandučetu za pregled](#reviewing-and-approving-proposals).
4. **Odobravanje.** Ništa se ne menja u tvom registru dok ne odobriš predlog, osim ako nisi uključio **Automatski primenjuj predloge** i poruka je ispunila stroge uslove.

---

## Centar Potvrde iz e-pošte

### Pregled

![Kartica Pregled: stanje poštanskog sandučeta, četiri obojena broja, krofna dijagram sačuvanih poruka po statusu i po jedna traka za svakog pošiljaoca bez profila](images/email-receipts-overview.png)

Kartica **Pregled** sažima stanje stvari:

- **Poštansko sanduče**: traka obojena prema stanju, zelena dok je **Provera radi**, crvena kad je **Poslednja provera nije uspela** ili je **Nije povezano**, siva kad je **Provera je isključena**; sa načinom prijave i poslednjom uspešnom proverom ili poslednjom greškom.
- **Sačuvane poruke**, **Mogu ponovo da se obrade**, **Predlozi na čekanju** i **Odobreni profili**: četiri broja, svaki sa putem do radnje (**Otvori poruke**, **Pregledaj predloge**, **Otvori profile**). Broj profila kaže i koliko nacrta čeka tvoje odobrenje.
- **Poruke po statusu**: krofna dijagram sačuvanih poruka, sa svakim statusom imenovanim pored svog isečka, sa brojem i ukupnim brojem u sredini. Nazivi su isti kao u filteru kartice Poruke. Na uskom ekranu nazivi se premeštaju na listu ispod dijagrama.
- **Pošiljaoci bez profila**: po jedna traka za svaki domen pošiljaoca čije poruke nijedan profil ne čita, najduža za pošiljaoca sa najviše poruka, sa dugmetom **Napravi profil**, koje otvara [čarobnjak za profile](#creating-a-profile-with-the-wizard) za njega.

Dok se ne poveže poštansko sanduče, ne sačuvaju poruke i ne odobri profil, kartica se otvara sa **Počni sa potvrdama iz e-pošte**: četiri koraka (poveži poštansko sanduče, preuzmi poruke, napravi profil za pošiljaoca, pregledaj predloge), svaki sa vezom do mesta gde se obavlja.

### Poruke

![Kartica Poruke: polje za pretragu, filteri za stanje i pošiljaoca i lista poruka sa transakcijom koju je svaka poklopila i njenim stanjem](images/email-receipts-emails.png)

Kartica **Poruke** navodi svaku poruku koju je Troškovnik pročitao, najnovije prve, sa transakcijom koju je poklopila i njenim **Stanje**:

| Stanje | Značenje |
|-------|---------|
| **Čeka čitanje** | Sačuvana, još neobrađena |
| **Nema profila** | Nijedan profil ne čita ovog pošiljaoca, a poruka ne nosi strukturiranu porudžbinu |
| **Nije moglo da se pročita** | Njen profil nije našao ukupan iznos, nije našao stavke ili su stavke takve da se ne sabiraju |
| **Transakcija nije pronađena** | Nijedna bankovna transakcija joj ne odgovara (još: banka je možda knjiži kasnije) |
| **Odgovara više transakcija** | Više od jedne transakcije podjednako odgovara; izaberi pravu |
| **Drugi zahtev je otvoren** | Transakcija već ima otvoren zahtev za pregled |
| **Čeka odobrenje** | Predlog čeka u sandučetu za pregled |
| **Čeka AI** | Poruka je prosleđena AI, a njegov odgovor nije stigao |
| **Primenjeno**, **Odbačeno**, **Isteklo** | Šta je postalo od njenog predloga |
| **Čeka svoju otplatu** | Poruka o kupovini koja čeka otplatu koja je plaća (pogledaj [Povezani profili](#linked-profiles-buy-now-pay-later)) |
| **Praćenje** | Poruka o slanju ili porudžbini koju je Troškovnik povezao sa kupovinom, po broju porudžbine (**Br. ref.**), broju za praćenje ili pošiljaocu; red vodi do te kupovine, a njen paket se prikazuje u transakciji (pogledaj [Praćenje isporuka](deliveries.md)). Troškovnik je povezuje sam, a veza ostaje dok ne ukloniš događaj ili ne prekineš praćenje paketa. Potvrda porudžbine koja je istovremeno i primenjena potvrda prikazuje **Primenjeno** i **Praćenje** jedno pored drugog |
| **Zanemareno**, **Preskočeno** | Zanemario si je ti ili njen profil; preskočena jer je bila prevelika ili nije mogla da se dekodira |

Iznad liste:

- **Pretraži poruke** po naslovu, pošiljaocu ili sadržaju (**Pretraži u**), kao i po **Od datuma** i **Do datuma**.
- **Filtriraj po stanju**, svako stanje sa svojim brojem (**U pregledu** grupiše poruke sa otvorenim predlogom).
- **Domen pošiljaoca** sužava listu na jednog pošiljaoca i njegove poddomene.

Radnje svakog reda zavise od njegovog stanja: predlog možeš da **Odobri** odavde, **Izaberi transakciju** za poruku koja je nema, **Pripremi profil pomoću AI** ili **Napravi profil** za pošiljaoca bez profila, **Prikaži** poruku, a pod **Više radnji**: **Obradi ponovo**, **Prepoznaj pomoću AI**, **Zanemari** i brisanje. Ponovo obrađena poruka čita se opet sa profilima kakvi su sada, i čita se ponovo radi isporuke: ako se sada poklopi sa kupovinom (na primer zato što si uneo njen broj porudžbine u **Br. ref.** transakcije), prikazuje se kao **Praćenje**, povezana sa tom kupovinom. Ponovna obrada vraća i poruku čiji si događaj isporuke uklonio ili čije si praćenje prekinuo.

**Izbor poruka.** Označi poruke (ili **Izaberi sve poruke na ovoj listi**, pa **Izaberi svih N koje odgovaraju ovom filteru**) da radiš sa mnogo njih odjednom: **Obradi ponovo**, **Vrati zanemarene**, **Odobri predloge**, **Zanemari** ili **Obriši**. **Poništi izbor po** izuzima poruke iz velikog izbora po stanju, po pošiljaocu ili po danu kad su stigle. Brisanje sačuvane poruke ne dira poštansko sanduče, a kasnija provera je ne preuzima ponovo.


<a id="an-emails-details"></a>

#### Detalji poruke

**Prikaži** otvara poruku: njenog pošiljaoca, dan kad je stigla (i dan kad ju je prodavnica poslala, za prosleđenu poruku), njeno **Stanje**, **Profil** koji ju je pročitao (ili **Strukturirani podaci**), kako je transakcija **Poklopljeno po** i samu transakciju. **Šta je profil pročitao** navodi broj porudžbine, stavke sa njihovim kategorijama i ukupan iznos. Poruka može da se prikaže kao **HTML** (udaljene slike se ne učitavaju), kao **Tekst** ili kao numerisani **Redovi** sa kojima se porede obrasci profila. Kad odgovara više transakcija, dijalog ih navodi pod **Transakcije koje odgovaraju** sa **Poveži sa ovom transakcijom**.

**PDF prilozi** kaže šta je postalo od PDF-ova koje poruka nosi (račun, potvrda porudžbine): priloženi su transakciji kad odobriš predlog, čekaju poštansko sanduče, priloženi su, ili zašto neki nisu. Troškovnik ne čuva kopiju PDF-a; pošto odobriš, ponovo čita poruku iz poštanskog sandučeta i prilaže svaki PDF transakciji kao datoteku koju si otpremio, pa je od tada deo transakcije (brisanje poruke ili poštanskog sandučeta ga ne uklanja). U prilozima transakcije takav PDF prikazuje **Iz imejla:** i naslov, što otvara poruku ovde.

| Šta poruka kaže | Šta da radiš |
|---------------------|------------|
| Transakcija već ima onoliko priloga koliko može da primi | Ukloni jedan njen prilog (transakcija prima do 10), pa **Priloži ponovo**. |
| Datoteka je bila veća od 10 MB, nije bila PDF ili se više nije poklapala sa porukom | Preuzmi je iz poruke i priloži transakciji ručno. |
| Poruke više nema u poštanskom sandučetu | Preuzmi PDF-ove iz poruke gde god da si je čuvao i priloži ih ručno, ili vrati poruku u fasciklu i **Priloži ponovo**. |
| Poštansko sanduče nije bilo dostupno posle nekoliko pokušaja | Proveri vezu poštanskog sandučeta (**Poslednja greška** na kartici **Poštansko sanduče**), pa **Priloži ponovo**. |

Poruke pročitane pre ove funkcije, poruke iz **Uvezi arhivirane poruke** i poruke pročitane dok je **Priloži PDF potvrde transakciji posle odobrenja** isključeno nemaju priloge. Dok je taj prekidač isključen, ništa se uopšte ne prilaže, a odobrena poruka to kaže umesto da čeka. PDF-ovi potvrde trgovine takođe se ne prilažu: investiciona transakcija ne prima prilog.

![Detalji poruke: porudžbina Best Buy koju je pročitao njen profil, poklopljena po iznosu i primaocu sa bankovnom transakcijom, sa stavkama i kategorijama koje predlaže](images/email-receipts-email-detail.png)


<a id="choosing-the-transaction-yourself"></a>

#### Samostalan izbor transakcije

Za poruku bez transakcije, **Izaberi transakciju** otvara poruku sa odeljkom **Izaberi transakciju**: tvoje transakcije između **Od** i **Do** (isprva dani oko kupovine), sa pretragom po primaocu, opisu ili iznosu. Klikni **Poveži** na onoj koju je poruka platila, ili promeni datume da potražiš dalje, i Troškovnik predlaže izmenu za nju kao da ju je sam pronašao.

![Poruka o porudžbini koju nijedna transakcija nije poklopila, sa odeljkom Izaberi transakciju koji navodi transakcije oko njenog datuma, svaku sa dugmetom Poveži](images/email-receipts-choose-transaction.png)


<a id="recognize-with-ai"></a>

#### Prepoznaj pomoću AI

**Prepoznaj pomoću AI** (ili **Prepoznaj kao trgovinu pomoću AI** za poruku brokera) prosleđuje jednu poruku AI asistentu u ćaskanju, sa transakcijom koju treba da opiše. Asistentov odgovor je predlog koji odobravaš kao svaki drugi. Traži AI provajdera (pogledaj [AI](ai.md)); bez njega zahtev čeka u sandučetu za pregled na agenta kao što je MCP klijent.

### Profili

**Profil** govori Troškovniku kako da čita potvrde porudžbina jednog pošiljaoca: koje poruke čita (domeni pošiljaoca i, po želji, reči koje naslov mora da sadrži), obrasce koji pronalaze ukupan iznos, stavke i broj porudžbine, kategorije koje stavke dobijaju i kako se pronalazi bankovna transakcija. Kad se jednom odobri, profil radi sam, bez AI.

![Kartica Profili: čarobnjakova lista domena pošiljalaca bez profila i odobreni profil Best Buy](images/email-receipts-profiles.png)

Kartica **Profili** navodi svaki profil sa njegovim **Status** (**Nacrt** ili **Odobren**, **Napisao ti** ili **Nacrt sastavio AI**), njegovim **Primalac** i njegovim radnjama: **Izmeni**, **Odobri** (za nacrt), **Prikaži JSON** i **Obriši**. Brisanje profila zadržava ono što je već pročitao. Pošto odobriš ili promeniš profil, Troškovnik nudi da ponovo obradi sačuvane poruke njegovih pošiljalaca (**Obradi sada**).


<a id="creating-a-profile-with-the-wizard"></a>

#### Pravljenje profila pomoću čarobnjaka

**Napravi profil za domen** navodi pošiljaoce čije poruke nijedan odobreni profil ne čita; izaberi jednog (ili **Napravi profil** na Pregledu) da pokreneš čarobnjak:

1. **Uzorci.** Klikni poruku da je pročitaš i izaberi transakciju koju je platila, zatim označi do pet poruka na osnovu kojih se piše profil. Za poruke brokera označi **Ove poruke su potvrde brokerskih trgovina**: njima ne treba transakcija.
2. **Generisanje.** **Pošalji AI**: asistent čita uzorke i njihove transakcije i piše nacrt profila. Nisi zadovoljan? Napiši šta treba promeniti pod **Tražene izmene** i **Pošalji belešku AI**. Bez AI provajdera u Troškovniku, zahtev čeka u sandučetu za pregled na tvog AI agenta, a čarobnjak to kaže.
3. **Pregled i prihvatanje.** Nacrt se pokreće nad uzorcima i ostalim porukama pošiljaoca, samo za čitanje: za svaku se prikazuje transakcija koju si očekivao, šta je nacrt pročitao, da li se slažu i ishod. **Prihvati i obradi** odobrava profil i čita njime sačuvane poruke pošiljaoca.

![Čarobnjak za profile za IKEA, na prvom koraku: sačuvane poruke pošiljaoca, svaka da se upari sa transakcijom koju je platila](images/email-receipts-profile-wizard.png)

**Pripremi profil pomoću AI** na kartici Poruke radi isto sa porukama koje tamo izabereš.


<a id="writing-or-editing-a-profile"></a>

#### Pisanje ili izmena profila

**Ručno napravi novi profil**, ili **Izmeni** na profilu, otvara uređivač:

- **Koje poruke čita**: **Naziv**, **Primalac** koji transakcije dobijaju, **Domeni pošiljaoca** (poddomen navedenog domena se takođe poklapa) i **Naslov sadrži**.
- **Vrsta profila**: potvrda porudžbine ili potvrda brokerske trgovine (pogledaj [Potvrde trgovine](#trade-confirmations)). **Poruke koje se poklapaju** mogu da naprave i profil koji **zanemaruje** ili **briše** svaku poruku pošiljaoca s kojim nikada ne želiš da imaš posla.
- **Obrasci**: **Obrasci za broj porudžbine**, **Obrasci za ukupan iznos**, **Obrasci za dostavu**, **Obrasci za popust** i **Obrasci za naknade**, i **Stavke** (gde stavke počinju i gde se završavaju, i **Obrasci za stavke**). Svaki obrazac se poredi sa jednim celim redom poruke, bez obzira na velika i mala slova; `*` označava bilo koji tekst, a naziv u vitičastim zagradama, kao `{amount}`, zahvata vrednost. Profil može da čita tekst poruke ili redove njenog HTML dela (**Izvor redova**).
- **Kategorije**: **Podrazumevana kategorija** za stavke koje nijedno pravilo ne pokriva, **Kategorija dostave** i **Kategorija naknada**, i pravila koja daju kategoriju stavkama čiji se naziv poklapa.
- **Poklapanje**: **Strategije, redom kojim se probaju** (broj porudžbine, referenca, iznos i primalac, iznos i datum), gde se traži broj porudžbine ili referenca, **Dana pre kupovine** i **Dana posle kupovine** u kojima transakcija sme da bude datirana i **Tolerancija iznosa**.
- **Predlog**: oznaka koja se dodaje transakcijama koje profil deli i da li AI sme da izabere kategoriju stavki koje nijedno pravilo ne pokriva.

**Obrazac** i **JSON** na vrhu prebacuju između obrasca i JSON definicije profila (definicija koja koristi nešto što obrazac ne može da prikaže otvara se kao JSON).

**Poruka pored obrasca.** Izaberi sačuvanu poruku pod **Poruka dok pišeš profil** (na širokom ekranu nalazi se desno od obrasca i ostaje u vidu dok skroluješ; na uskom je iznad obrasca, a **Sakrij poruku** je savija). Dok kucaš, uređivač ponovo čita poruku sa profilom kakav jeste, sačuvanim ili ne, i označava šta svaki obrazac čita, za potvrde porudžbina i profile trgovina podjednako:

- Polje koje uređuješ crta se ćilibarno i skroluje u vidno polje; redovi svakog drugog polja su obojeni plavo, sa vrednošću koju je svaki zahvatio jačom bojom.
- Oznaka unosa sa oznakom je podvučena, svaka stavka je obojena zeleno (naizmenično, da dve susedne stavke ostanu razdvojene), a redovi koji započinju i završavaju odeljak stavki su uokvireni. **Naslov sadrži** i **Domeni pošiljaoca** označavaju naslov i pošiljaoca.
- **HTML** prikazuje poruku onako kako je poslata, sa oznakama ucrtanim u nju. **Tekst** prikazuje numerisane redove koje obrasci profila čitaju (tekst ili redove HTML dela kad tako kaže **Izvor redova**), pa se brojevi slažu sa listom "Poklopljeno po" u panelu za test. Red koji profil koji čita tekst čita, a koga nema u HTML-u poruke, imenuje se ispod poruke i može se videti u **Tekst**.
- Čipovi iznad poruke navode šta je profil pročitao; izaberi jedan da ga pronađeš u poruci.
- Čipovi se pojavljuju jedan po jedan kako se profil gradi: deo koji još nije gotov (obrazac napola otkucan, trgovina bez iznosa ili računa) izostavlja se iz čitanja, a svaki gotov deo se i dalje čita i označava. Status pored **HTML** i **Tekst** kaže kad je nešto izostavljeno; šta nije u redu navodi se kad sačuvaš. Ništa se ne upisuje.

Panel za test testira istu poruku: **Testiraj** prikazuje šta je profil pročitao, red po red, i koju bi transakciju poklopio.

**Sačuvaj profil** može da se pritisne u bilo kom trenutku. Kad profil još ne može da se sačuva, iskačući prozor to kaže; **Prikaži šta treba ispraviti** ga zatvara i prelazi na problem. Nešto što nedostaje ili nije ispravno u poljima na vrhu (nema naziva, nema domena pošiljaoca, unos koji nije naziv domena, previše reči naslova, JSON koji se ne parsira) navodi se iznad dugmadi, svako polje je uokvireno crveno, a prvo je fokusirano; klikni unos na listi da pređeš na njegovo polje. Svaki nestaje kako se ispravlja. Obrazac ili odeljak koji server odbije navodi se crveno ispod obrasca, a polje koje imenuje takođe je uokvireno; čipovi za delove koji su ispravni ostaju prikazani iznad poruke. Zatvaranje uređivača sa nesačuvanim izmenama (**Otkaži**, klik van njega, Escape ili Nazad) prvo pita: **Odbaci** ih, **Sačuvaj** ih ili **Otkaži** da nastaviš sa uređivanjem.

![Uređivač profila za potvrde porudžbina Best Buy: domen pošiljaoca, obrasci za broj porudžbine, ukupan iznos i stavke i podrazumevana kategorija](images/email-receipts-profile-editor.png)


<a id="linked-profiles-buy-now-pay-later"></a>

#### Povezani profili (kupi sada, plati kasnije)

Kad se kupovina plaća kasnije ili u ratama, itemizovanu poruku prodavnice i bankovnu transakciju povezuje treća poruka provajdera plaćanja. **Profil kupovine** čuva poruku prodavnice, a **profil otplate** čita poruku provajdera i poklapa bankovnu transakciju. Kad otplata stigne, njena transakcija se deli na svaku stavku kupovina koje plaća, proporcionalno raspoređenu na rate; poruka o kupovini koja stigne kasnije ažurira predlog. Povezani predlozi uvek čekaju tvoje odobrenje. Da sastaviš oba profila, izaberi do pet poruka od svakog pošiljaoca zajedno na kartici Poruke i izaberi **Pripremi profil pomoću AI**.


<a id="trade-confirmations"></a>

#### Potvrde trgovine

**Profil trgovine** čita brokerovu poruku "nalog izvršen" i predlaže investicionu transakciju koju ona prijavljuje: kupovinu, prodaju, gotovinsku dividendu ili reinvestiranu dividendu, sa simbolom, brojem udela, ukupnim iznosom ili cenom, provizijom, datumom i računom. Računi koje broker štampa isto (račun u CAD i račun u USD) razlikuju se po valuti. Trgovina koja je već u tvojoj knjizi ne predlaže se ponovo, a ona koja plaća zakazanu investicionu transakciju knjiži tu pojavu.

Kad poruke brokera dve osobe stižu u jedno poštansko sanduče i štampaju isti naziv računa (obe "RRSP"), svako pravilo računa može se ograničiti i na jednu osobu pomoću **Prosledio**: ukucaj celu adresu e-pošte Gmail naloga koji prosleđuje poruke brokera u poštansko sanduče. Velika i mala slova nisu bitna. Pravilo se tada primenjuje samo na poruke koje je ta adresa prosledila; pravilo bez adrese primenjuje se na svaku poruku. Troškovnik proba pravila redom. Ako pravilo navodi drugog prosleđivača, Troškovnik ga preskače i proba sledeće. Ako nijedno pravilo ne odgovara, poruka čeka tebe. Čim bilo koje pravilo profila ima adresu **Prosledio**, podrazumevani račun profila se nikada ne koristi, jer bi to bilo nagađanje između dve osobe. Ostavi podrazumevani račun praznim u takvom profilu. Ovo se oslanja na zaglavlje koje dodaje Gmailovo automatsko prosleđivanje, pa ne radi za poruku koju neko prosledi ručno, niti za druge poštanske servise koji ga ne dodaju, i primenjuje se samo na poruke primljene pošto je funkcija dodata. Poruke koje su već u poštanskom sandučetu nemaju zabeleženog prosleđivača. Zaglavlje mora imenovati poštansko sanduče onako kako se u njega prijavljuješ: ako je korisničko ime tvog poštanskog sandučeta cela adresa, zaglavlje mora dati celu adresu. Ako je to ime bez domena (Gmail prihvata "troskovnikmorley" za prijavu), Troškovnik poredi samo deo pre znaka @, pa se "troskovnikmorley@gmail.com" poklapa. Troškovnik ne tretira tačke, "+" oznake ni googlemail.com kao aliase. Neispravna adresa na bilo kom kraju zaglavlja ostavlja prosleđivača nepoznatim. Prosleđivanje preko više od jedne osobe nije podržano: Troškovnik ne beleži prosleđivača i ne bira račun za takvu poruku (pravilo bez adrese **Prosledio** i dalje se primenjuje na nju, kao na svaku poruku), zato neka svi prosleđuju direktno u poštansko sanduče. Detalji poruke prikazuju ko ju je prosledio, a isto prikazuje i svaki zahtev u AI sandučetu za pregled. Kad ukucaš adresu u **Prosledio**, predlažu se adrese koje su već viđene na tvojim sačuvanim porukama. **Test na sačuvanoj poruci** takođe kaže ko je automatski prosledio poruku koju je pročitao i, kad pravilo profila ima adresu **Prosledio**, kaže ako prosleđivač nije pronađen, što ti govori da li pravilo nije odgovaralo ili poruka uopšte nije imala prosleđivača.

Wealthsimpleove poruke o kupovini i prodaji štampaju i red **Nadimak računa**. Poruke o dividendama ga ne štampaju. Stavi obrazac nadimka prvi, a obrazac računa drugi u obrasce računa profila (prvi koji nešto pročita pobeđuje). **Dodeli adresu Prosledio i svakom pravilu nadimka.** Pravilo nadimka bez adrese prihvata kopije trgovine obe osobe, pa tvoje pravilo zanemarivanja nikada ne dolazi na red: predlažu se obe kopije, a odobravanje obe knjiži trgovinu dvaput. Ako je nadimak samo "RRSP", jedno pravilo bez adrese stavilo bi trgovine obe osobe na isti račun. Za nadimak koji štampaju poruke obe osobe, napravi jedno pravilo sa adresom prve osobe i računom, a jedno pravilo sa adresom druge osobe i **Zanemari ovu poruku**. Pre nego što se osloniš na to, uporedi pravu poruku o trgovini od svake osobe: nadimak može da nedostaje u jednoj od njih ili da bude isti u obe. Poruka bez reda sa nadimkom čita se po tekstu računa, pa joj trebaju pravila i za taj tekst.

Za račun koji šalje poruku obema osobama o svakoj transakciji (zajednički supružnički račun), umesto računa izaberi **Zanemari ovu poruku** u pravilu za drugu osobu i dodeli tom pravilu adresu te osobe: pravilo zanemarivanja bez nje zanemarilo bi svačiju kopiju, pa ga Troškovnik odbija. Njihova kopija se tada navodi na kartici Poruke kao zanemarena, sa razlogom, i ne predlaže ništa, dok kopija prve osobe predlaže trgovinu. Test i pregled profila pokazuju da je pravilo zanemarilo poruku. Ako pravilo navodi i valutu, Troškovnik proverava valutu čak i kad drugi podaci o trgovini nedostaju. Dve odvojene, identične trgovine su i dalje dve trgovine, jer se odbacuju samo poruke koje imenuje pravilo zanemarivanja. Prvo proveri pravu poruku o trgovini zajedničkog računa od svake osobe: ako štampaju samo "RRSP", gornja pravila knjiže svaku kopiju na račun njene osobe i ništa se ne zanemaruje. Ako prosleđivanje druge osobe prestane, tvoje kopije ostaju zanemarene i ništa te ne upozorava da trgovina nikada nije predložena.

Da ponovo pročitaš zanemarenu poruku, promeni ili ukloni pravilo, izaberi poruku i izaberi **Vrati zanemarene**. Sa nepromenjenim pravilom ponovo se zanemaruje. Pojedinačna radnja **Obradi ponovo** ne nudi se za zanemarenu poruku, a **Obradi sada** je preskače. Dodavanje pravila ne čisti predloge koji već čekaju: ako su predložene obe kopije trgovine, odbaci višak pre nego što odobriš drugu, ili će trgovina biti proknjižena dvaput.

Ako je poštansko sanduče ujedno i nečiji lični Gmail, poruke te osobe stižu bez zaglavlja o prosleđivanju, pa im treba pravilo bez adrese, a to pravilo prihvata i poruku svake druge osobe kojoj zaglavlje nedostaje.

AI ne vidi ko je prosledio poruku, pa ne može da popuni **Prosledio**: adrese ukucaj sam. Kad AI revidira profil, kaže mu se da tvoje adrese i pravila zanemarivanja ostavi kakva jesu, ali proveri pravila posle svake revizije. AI sanduče za pregled prikazuje ko je prosledio poruku, a ćaskanje koje otvara **Prepoznaj kao trgovinu pomoću AI** ne prikazuje, pa proveri račun svake trgovine koju je AI pročitao pre nego što je odobriš.

Trgovina se primenjuje bez pitanja samo kad je **Automatski primenjuj predloge** uključeno i cena se slaže sa udelima i ukupnim iznosom.

### Pregled i odobravanje predloga

Svaki predlog čeka u **AI sandučetu za pregled** (**AI > AI sanduče za pregled**, ili **Pregledaj predloge** na Pregledu); filter **Računi iz imejla** prikazuje samo ove. Svaki zahtev imenuje poruku iz koje potiče (**Prikaži račune iz imejla** je otvara) i transakciju koju bi promenio, a njegova kartica **Primeniti ovu izmenu transakcije?** navodi rezultat: račun, iznos, datum i primaoca, redove podele sa njihovim kategorijama, novi opis (stari, praćen nazivom profila i stavkama) i broj porudžbine kao **Br. ref.** Predlog za usklađenu transakciju to kaže.

- **Odobri** prepisuje transakciju kako je prikazano. **Odobri** na kartici Poruke radi isto.
- **Odbaci** ostavlja transakciju kakva jeste.
- **Odobri izabrane** i **Odobri sve prikazane** primenjuju više predloga odjednom; svaki se proverava prema svojoj transakciji kakva je sada, a onaj koji više ne odgovara preskače se i prijavljuje.

Predlozi koje niko ne odobri ističu posle 30 dana.

![AI sanduče za pregled filtrirano na račune iz imejla: predlog Best Buy deli kupovinu na slušalice i futrolu, sa dugmadima Odbaci i Odobri](images/email-receipts-review-inbox.png)

Red **Računi iz e-pošte** u [Podešavanja > Obaveštenja](settings-and-security.md#notifications) javlja ti kad porukama treba profil ili ispravka, a red **Predlozi AI provere** kad predlozi čekaju ili uskoro ističu.

### Uvoz arhiviranih poruka

**Uvezi arhivirane poruke** na kartici **Poštansko sanduče** čita izvezene poruke: datoteke `.eml`, `.mbox`, `.msg` ili `.zip`, više njih odjednom. Datoteka zadržava pošiljaoca i datum kupovine same prodavnice, za razliku od poruke prosleđene kasnije, pa je to način da se pročitaju stare potvrde porudžbina. **Kako da izvezeš poruke od svog provajdera** objašnjava kako ih izvući iz Gmaila (Google Takeout za oznaku ili jednu po jednu poruku), Outlooka, Apple Mail i drugih provajdera (Thunderbird sa ImportExportTools NG). Google Takeout `.zip` može da se otpremi takav kakav jeste. Uvozu treba podešeno poštansko sanduče, svaku poruku čuva jednom (ponovni uvoz iste datoteke ne dodaje ništa) i obrađuje ih odmah.

![Kartica Uvezi arhivirane poruke sa vodičem za izvoz poruka iz Gmaila, Outlooka, Apple Mail i drugih provajdera](images/email-receipts-import.png)

---

## Gmail: izbor načina povezivanja

Postoje dva načina da povežeš Gmail poštansko sanduče, a Googleova pravila -- ne Troškovnik -- određuju koji ti odgovara. IMAP nema uži Googleov opseg od `https://mail.google.com/`, koji Google svrstava u **ograničene**: aplikacija koja ga traži mora ili da bude verifikovana od Googlea (godišnja, plaćena bezbednosna procena) ili da živi sa ograničenjima koja Google nameće neverifikovanim aplikacijama.

| Put | Šta ti treba | Ograničenja | Najbolje za |
|------|---------------|--------|----------|
| **A. Lozinka aplikacije** preko ručnog IMAP obrasca | Lični Google nalog sa uključenom **2-Step Verification** | Nije dostupno za Google Workspace naloge ("posao, škola ili organizacija"), naloge u Advanced Protection ili naloge čija 2-Step Verification koristi samo bezbednosne ključeve | **Lični Gmail. Počni ovde.** Bez Google Cloud projekta, ništa za verifikaciju, bez isteka. |
| **B. Poveži preko Googlea**, publika *External*, status *Testing* | Google Cloud projekat sa OAuth klijentom (podešava administrator) | Mogu da se povežu samo **test korisnici** navedeni u projektu (do 100), a svaka dozvola **ističe posle 7 dana** -- poštansko sanduče tada staje i traži ponovno povezivanje | Isprobavanje funkcije ili sićušna grupa koja prihvata nedeljno ponovno povezivanje |
| **C. Poveži preko Googlea**, publika *Internal* | **Google Workspace** organizacija, sa Cloud projektom unutar nje | Mogu da se povežu samo nalozi u tom Workspace domenu | Porodica ili firma na Google Workspace. Bez verifikacije, bez isteka od 7 dana. |
| **D. Poveži preko Googlea**, *External*, *In production* | Googleova verifikacija ograničenog opsega (oko 6 nedelja) **plus** CASA Tier 2 bezbednosna procena u laboratoriji koju ovlašćuje Google, ponavljana svake godine, koja košta stotine do hiljade dolara | Nikakva posle verifikacije | Nerealno za samostalno hostovanu instalaciju. Troškovnik to ne nudi. |

![Kartica Poštansko sanduče na serveru sa podešenom Google i Microsoft prijavom: Poveži preko Googlea i Poveži preko Microsofta iznad ručnog IMAP obrasca](images/email-receipts-connect-buttons.png)

Oba Googleova puta daju Troškovniku isti pristup: opseg koji *bi mogao* da piše u poštansko sanduče. Troškovnik i dalje otvara fasciklu samo za čitanje i ne izlaže nijednu operaciju pisanja, pa se poštansko sanduče nikada ne menja.

---

## Gmail sa lozinkom aplikacije

Lozinka aplikacije je šifra od 16 znakova koja omogućava jednoj aplikaciji da se prijavi na tvoj Google nalog bez tvoje prave lozinke. To je najjednostavniji način da povežeš lični Gmail nalog.

### 1. Napravi lozinku aplikacije u Googleu

1. Uključi **2-Step Verification** za Google nalog ako već nije uključena (Google Account > Security). Lozinke aplikacija postoje samo na nalozima sa 2-Step Verification.
2. Otvori [myaccount.google.com/apppasswords](https://myaccount.google.com/apppasswords), daj lozinci naziv kao što je `Troškovnik receipts` i klikni **Create**.
3. Prekopiraj prikazanih 16 znakova. Google ih prikazuje jednom; razmaci se zanemaruju.

> **Advanced Protection:** lozinke aplikacija nisu dostupne na nalogu upisanom u Googleov [Advanced Protection Program](https://landing.google.com/advancedprotection/), a naknadni upis opoziva svaku već napravljenu lozinku aplikacije, pa poštansko sanduče sačuvano sa njom prestaje da radi. Umesto toga koristi poseban Gmail nalog za potvrde.

Ako stranica kaže da lozinke aplikacija nisu dostupne, nalog je Workspace nalog, nalazi se u Advanced Protection ili koristi samo bezbednosne ključeve. Takvi nalozi se povezuju preko Googlea (pogledaj ispod) ili, za Workspace, traže od administratora Internal put.

### 2. Unesi poštansko sanduče u Troškovnik

1. Idi na **Alati > Potvrde iz e-pošte** i otvori karticu **Poštansko sanduče**.
2. U ručnom obrascu popuni:

| Polje | Vrednost |
|-------|-------|
| **IMAP server** | `imap.gmail.com` |
| **Port** | `993` |
| **Bezbednost veze** | **TLS (obično port 993)** |
| **Korisničko ime** | cela Gmail adresa |
| **Lozinka** | lozinka aplikacije od 16 znakova |
| **Fascikla** | `INBOX`, ili oznaka koju si posvetio potvrdama (ugnežđena oznaka je `Parent/Child`) |

3. Klikni **Testiraj vezu**. Troškovnik se prijavljuje i prijavljuje *"Veza radi. Fascikla sadrži N poruka."* ili grešku koju je server vratio.
4. Klikni **Sačuvaj poštansko sanduče**.

Kad se jednom sačuva, lozinka se više nikada ne prikazuje. Izmena poštanskog sandučeta sa praznom lozinkom zadržava sačuvanu.

---

## Povezivanje preko Googlea (OAuth)

Na ovaj način korisnik nikada ne kuca lozinku u Troškovnik: prijavljuje se u Googleu, odobrava pristup, a Troškovnik čuva token za osvežavanje (šifrovan pomoću `ENCRYPTION_KEY`) koji menja za kratkotrajni pristupni token svaki put kad čita poštansko sanduče. IMAP host je uvek Googleov `imap.gmail.com:993`; korisnik ne bira host ni port.

Dugme **Poveži preko Googlea** pojavljuje se tek pošto administrator registruje OAuth klijenta i podesi obe njegove promenljive okruženja. Jedan klijent služi svakom korisniku instalacije.

> [!NOTE]
> **Troškovnik za Windows i macOS:** **Poveži preko Googlea** i **Poveži preko Microsofta** nisu dostupni, jer im trebaju ta serverska podešavanja. Koristi [Gmail sa lozinkom aplikacije](#gmail-with-an-app-password) ili [bilo koji drugi IMAP server](#any-other-imap-server).

### Za administratora

Prvo odluči o **publici** pomoću tabele iznad: **Internal** ako tvoja instalacija pripada Google Workspace organizaciji i svi koji će se povezati su u njoj; u suprotnom **External**, koji ostaje u **Testing** sa istekom od 7 dana.

1. Prijavi se u [Google Cloud console](https://console.cloud.google.com/) i napravi projekat (ili izaberi postojeći). Nije potreban račun za naplatu, i nijedan API ne mora da se omogući: IMAP prijava koristi samo OAuth opseg.
2. Otvori **Google Auth Platform** (nekadašnji "OAuth consent screen"; potraži ga u konzoli).
   - **Branding**: daj aplikaciji naziv kao što je `Troškovnik` i adresu e-pošte za podršku. Dodaj domen svoje instalacije pod *Authorized domains* ako ga konzola traži.
   - **Audience**: izaberi **Internal** ili **External**. Za External, dodaj svaki Google nalog koji će se povezati pod **Test users** (do 100). Ostavi status objavljivanja na **Testing**.
   - **Data Access**: klikni **Add or remove scopes** i dodaj `https://mail.google.com/` (naveden je pod *Gmail API* ili može da se nalepi ručno), plus `openid` i `.../auth/userinfo.email`. Sačuvaj.
3. Otvori **Clients** > **Create client**. Vrsta aplikacije **Web application**, bilo koji naziv, a pod **Authorized redirect URIs** dodaj tačno:

```
https://your-troskovnik-host/settings/email-receipts/oauth-callback
```

   To je `PUBLIC_APP_URL` (bez kose crte na kraju) praćen sa `/settings/email-receipts/oauth-callback`. Mora se poklapati znak po znak.

4. Prekopiraj **Client ID** i **Client secret** u okruženje bekenda:

```bash
PUBLIC_APP_URL=https://your-troskovnik-host
ENCRYPTION_KEY=...                     # already required for other secrets
EMAIL_RECEIPTS_GOOGLE_CLIENT_ID=1234567890-abc.apps.googleusercontent.com
EMAIL_RECEIPTS_GOOGLE_CLIENT_SECRET=GOCSPX-...
```

5. Restartuj bekend. Kartica **Poštansko sanduče** sada prikazuje **Poveži preko Googlea** pod **Poveži nalog**, iznad ručnog obrasca. Provajder sa podešenom samo jednom od dve promenljive uopšte se ne nudi.

Šta Troškovnik šalje i čuva: zahtev za autorizaciju traži `https://mail.google.com/ openid email` sa `access_type=offline` i `prompt=consent`, pa Google vraća token za osvežavanje pri svakom povezivanju. Ime za prijavu je adresa e-pošte iz ID tokena. Token za osvežavanje je jedini sačuvani kredencijal, šifrovan; pristupni token živi u memoriji tokom jedne provere.

### Za korisnika

1. Idi na karticu **Poštansko sanduče** u okviru **Alati > Potvrde iz e-pošte** i klikni **Poveži preko Googlea**.
2. Izaberi Google nalog. Na External klijentu u Testing, Google upozorava *"Google hasn't verified this app"*: klikni **Continue** (to se očekuje; administratorov projekat je neverifikovan po dizajnu). Nalog koji nije na listi test korisnika ovde biva odbijen.
3. Odobri pristup koji Google navodi. Pregledač se vraća na Troškovnikovu stranicu *Povezivanje poštanskog sandučeta*, zatim na podešavanja sa **Povezano sa Google kao you@gmail.com.**
4. Podesi **Fasciklu** koja se čita (`INBOX` ili tvoja oznaka za potvrde), uključi **Automatski čitaj poštansko sanduče**, izaberi **AI režim** i klikni **Sačuvaj podešavanja**. Pogledaj [Podešavanja poštanskog sandučeta](#mailbox-settings).
5. Klikni **Proveri sada** da se fascikla pročita odmah i prati *Prikaži sačuvane poruke*.

![Kartica Poštansko sanduče poštanskog sandučeta povezanog preko Googlea: "Povezano sa Google kao ...", Poveži ponovo i Prekini vezu, i podešavanja poštanskog sandučeta ispod](images/email-receipts-oauth-connected.png)

### Ponovno povezivanje, prekid veze i opoziv

- **Poveži ponovo** ponovo pokreće Google prijavu i zamenjuje sačuvani token. Koristi ga kad panel kaže *"Veza sa Google nije aktivna, pa se poštansko sanduče ne čita. Poveži ponovo da nastaviš."* -- na External/Testing klijentu to se dešava svakih 7 dana.
- **Prekini vezu** briše Troškovnikov sačuvani token i prestaje da čita poštansko sanduče. Već sačuvane poruke se zadržavaju.
- Prekid veze **ne** povlači dozvolu koju si dao. Da to uradiš, ukloni Troškovnik na [Google account permissions](https://myaccount.google.com/permissions); panel vodi tamo. Opoziv u Googleu bez prekida veze u Troškovniku takođe je u redu: sledeća provera beleži *"Prijava poštanskog sandučeta je opozvana ili je istekla"* i staje dok se ne povežeš ponovo.

---

## Microsoft 365

Microsoft 365 radi na isti način kao Google: administrator registruje jednu aplikaciju, a korisnici klikću **Poveži preko Microsofta**.

1. U [Microsoft Entra admin center](https://entra.microsoft.com/) otvori **App registrations > New registration**. Platforma **Web**, redirect URI `${PUBLIC_APP_URL}/settings/email-receipts/oauth-callback`.
2. Pod **Certificates & secrets** napravi klijentsku tajnu i prekopiraj njenu vrednost.
3. Pod **API permissions** dodaj **delegiranu** dozvolu `IMAP.AccessAsUser.All` (Office 365 Exchange Online) plus OpenID dozvole `openid`, `email` i `offline_access`. Organizacija će možda još morati da omogući IMAP za poštansko sanduče i dozvoli korisnicima da pristanu na aplikaciju.
4. Podesi okruženje:

```bash
EMAIL_RECEIPTS_MICROSOFT_CLIENT_ID=...
EMAIL_RECEIPTS_MICROSOFT_CLIENT_SECRET=...
EMAIL_RECEIPTS_MICROSOFT_TENANT=common   # optional, default shown
```

`EMAIL_RECEIPTS_MICROSOFT_TENANT` određuje ko može da se prijavi: `common` (poslovni, školski i lični nalozi), `organizations`, `consumers`, ili GUID ili domen jednog tenanta. Vrednost koja nije ispravan tenant isključuje Microsoft prijavu i beleži upozorenje. IMAP host je fiksiran na `outlook.office365.com:993`.

---

## Bilo koji drugi IMAP server

Ručni obrazac prima bilo koji IMAP server: host, port, **TLS** (obično 993) ili **STARTTLS** (obično 143), korisničko ime i lozinku. Većina provajdera traži **lozinku aplikacije** umesto lozinke naloga. Sertifikat servera se uvek proverava; nema prekidača "prihvati bilo koji sertifikat".

Dva pravila na strani servera važe za host:

- **Privatne adrese.** Host koji je privatna, loopback ili link-local adresa (`localhost`, `192.168.x.x`, naziv kontejnera, `.local`, `.internal`) može da koristi samo **administrator**, osim ako ga operater ne navede u `EMAIL_RECEIPTS_PRIVATE_HOST_ALLOWLIST` (na primer `mail.lan:993,192.168.1.30:993`). Provera se izvršava kad se poštansko sanduče sačuva i ponovo pri svakom povezivanju.
- **Koliko jedna provera čita.** `EMAIL_RECEIPTS_MAX_MESSAGES_PER_POLL` (podrazumevano 50) ograničava broj poruka pročitanih u jednoj proveri; ostale čekaju sledeću. `EMAIL_RECEIPTS_MAX_MESSAGE_BYTES` (podrazumevano 2,000,000) je najveća preuzeta poruka; veća se beleži kao preskočena i nikada se ne preuzima.

---

## Podešavanja poštanskog sandučeta

Kartica **Poštansko sanduče** sadrži vezu i ova podešavanja. Ista su za poštansko sanduče sa lozinkom i za povezano.

![Kartica Poštansko sanduče poštanskog sandučeta sa lozinkom: upozorenje o posvećenom poštanskom sandučetu, stanje provere, zatim IMAP server, port, bezbednost, korisničko ime, fascikla, automatsko čitanje i AI režim](images/email-receipts-mailbox.png)

| Podešavanje | Šta radi |
|---------|--------------|
| **Fascikla** | Fascikla koja se čita. Otvara se samo za čitanje. Promena počinje čitanje nove fascikle od početka. |
| **Automatski čitaj poštansko sanduče** | Kad je uključeno, Troškovnik čita poštansko sanduče svakih 15 minuta. Isključivanje ne prekida vezu sa poštanskim sandučetom, a **Proveri sada** ga čita bez obzira na to da li je ovo uključeno ili isključeno. |
| **AI režim** | **Isključeno**: provera nikada ne poziva AI za potvrde. **Na zahtev**: provera nikada ne poziva AI, ali asistenta možeš da pitaš sam pomoću **Prepoznaj pomoću AI** ili **Pripremi profil pomoću AI**. **Automatski**: provera pita AI o poklopljenoj potvrdi koju nijedan odobreni profil nije mogao da pročita u celosti i sastavlja profil za pošiljaoca koji ga nema. Svaki AI odgovor je predlog koji odobravaš. |
| **Automatski primenjuj predloge** | Podrazumevano isključeno. Predlog čije je kategorije stavki izabrao AI uvek čeka tvoje odobrenje. Predlog se primenjuje bez pitanja samo kad je odobreni profil pročitao celu poruku, transakcija je pronađena po broju porudžbine ili referenci, ili po tačnom iznosu i primaocu sa jednim kandidatom, i predlog se slaže do na cent. Potvrda trgovine se knjiži bez pitanja samo kad je njen odobreni profil trgovine pročitao celu trgovinu, cena se slaže sa udelima i ukupnim iznosom, a tvoja knjiga već ne sadrži tu trgovinu. Sve ostalo čeka tvoje odobrenje. |
| **Računaj predloge profila u dnevno AI ograničenje** | Podrazumevano uključeno. Isključi ga kad bi velika grupa sačuvanih poruka inače potrošila dnevno ograničenje izmena koje predlaže AI. Svaki predlog i dalje čeka tvoje odobrenje. |
| **Priloži PDF potvrde transakciji posle odobrenja** | Podrazumevano uključeno. Kad odobriš predlog poruke, PDF-ovi koje nosi ponovo se čitaju iz poštanskog sandučeta i prilažu transakciji (pogledaj [Detalji poruke](#an-emails-details)). Prilažu se samo poruke pročitane dok je ovo uključeno. |

Blok sa statusom prikazuje **Poslednja provera**, **Poslednja uspešna provera** i **Poslednja greška**, i nudi **Proveri sada** i **Obriši poštansko sanduče**. **Proveri sada** javlja koliko je poruka sačuvao, preskočio i obradio, sa *Prikaži sačuvane poruke*. Brisanje poštanskog sandučeta uklanja podešavanja i svaku sačuvanu poruku iz Troškovnika; poruke u samom poštanskom sandučetu se ne diraju.

---

## Rešavanje problema

| Poruka | Šta znači |
|---------|---------------|
| Nema dugmeta **Poveži preko Googlea**, samo ručni obrazac | Server nije podesio obe promenljive `EMAIL_RECEIPTS_GOOGLE_CLIENT_ID` i `EMAIL_RECEIPTS_GOOGLE_CLIENT_SECRET`, ili nije restartovan pošto su podešene. |
| *"Prijava preko ovog provajdera nije podešena na ovom serveru."* | Isti uzrok, dostignut preko stare stranice ili zastarele veze. Pitaj administratora. |
| Google: **Error 400: redirect_uri_mismatch** | Redirect URI registrovan na klijentu nije jednak `PUBLIC_APP_URL` + `/settings/email-receipts/oauth-callback`. Proveri šemu (`https`), host, port i da `PUBLIC_APP_URL` nema kosu crtu na kraju. |
| Google: **Error 403: access_denied** ili *"has not completed the Google verification process"* | Klijent je External u Testing, a ovaj nalog nije na njegovoj listi **Test users**; ili je klijent Internal, a nalog je van Workspace domena. |
| *"Google hasn't verified this app"* | Očekuje se za neverifikovanog (Testing) klijenta. Klikni **Continue**. |
| *"Provajder nije dao trajan pristup. Ukloni pristup ove aplikacije u bezbednosnim podešavanjima naloga i poveži ponovo."* | Google nije vratio token za osvežavanje. Ukloni Troškovnik na [Google account permissions](https://myaccount.google.com/permissions) i ponovo klikni **Poveži preko Googlea**. |
| *"Prijava poštanskog sandučeta je opozvana ili je istekla. Poveži poštansko sanduče ponovo u podešavanjima poštanskog sandučeta."* | Na External/Testing klijentu ovo je istek od 7 dana; inače je dozvola opozvana ili je lozinka naloga promenjena. Klikni **Poveži ponovo**. Da se ne ponavlja, pređi na publiku Internal ili na lozinku aplikacije. |
| *"Ova veza za prijavu više ne važi. Počni povezivanje poštanskog sandučeta ponovo."* | Prijava je trajala predugo ili je povratni poziv otvoren dvaput. Počni ponovo iz podešavanja. |
| *"Provajder nije prihvatio prijavu, pa poštansko sanduče nije povezano."* | Razmena koda nije uspela, najčešće zbog pogrešne klijentske tajne ili tajne koja je istekla. Administrator treba da proveri kredencijale klijenta. |
| *"Ovaj server nema podešen ključ za šifrovanje, pa prijava poštanskog sandučeta ne može da se sačuva."* | Instalacija nema `ENCRYPTION_KEY`. Ništa ne može da se sačuva dok administrator ne podesi ključ. |
| *"Sačuvana prijava ne može da se pročita na ovom serveru. Poveži poštansko sanduče ponovo u podešavanjima poštanskog sandučeta."* | Token je sačuvan pod drugim `ENCRYPTION_KEY`, obično posle vraćanja na drugu instancu. Poveži ponovo. |
| Testiranje veze: *"Application-specific password required"* ili *"Invalid credentials"* | Umesto lozinke aplikacije korišćena je lozinka naloga, ili nalog ne može da je ima (Workspace, Advanced Protection, samo bezbednosni ključevi). Napravi lozinku aplikacije ili koristi **Poveži preko Googlea**. |
| *"Ova adresa servera pošte je privatna ili adresa lokalne mreže..."* | Korisnik koji nije administrator uneo je privatni host. Samo administrator može da koristi takav, osim ako ga operater ne dozvoli u `EMAIL_RECEIPTS_PRIVATE_HOST_ALLOWLIST`. |
| Povezano, ali fascikla čita 0 poruka | **Fascikla** se ne poklapa: Gmail oznake razlikuju velika i mala slova, a ugnežđena oznaka je `Parent/Child`. **Testiraj vezu** na ručnom obrascu prijavljuje broj; na povezanom poštanskom sandučetu koristi **Proveri sada**. |

---

## Povezano

- [Podešavanja i bezbednost](settings-and-security.md) -- stranica Podešavanja, kartica Potvrde iz e-pošte i podešavanja obaveštenja
- [Početak rada](getting-started.md) -- odeljci `.env.example`, uključujući *Email receipts*
- [AI](ai.md) -- AI provajderi koje podešavanje **AI režim** može da koristi i AI sanduče za pregled
- [Oznake](tags.md#tags-and-rules) -- pravila, koja mogu i da pošalju transakciju na AI pregled
