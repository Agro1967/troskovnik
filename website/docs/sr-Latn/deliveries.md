# Praćenje isporuka

Troškovnik može da prikaže **gde se nalazi ono što si kupio**. Čita poruke o slanju koje stižu u tvoje poštansko sanduče za [potvrde iz e-pošte](email-receipts.md) ("vaša porudžbina je poslata", "na isporuci", "isporučeno", "spremno za preuzimanje"), pronalazi kupovinu kojoj svaka pripada i prikazuje napredak paketa pored te transakcije. Prati i porudžbine koje preuzimaš sam: preuzimanje u prodavnici ili paket koji čeka u pošti ili u paketomatu.

Isporuka **nikada ne pomera novac** i ne menja transakciju: ona je zapis koji se čuva pored kupovine.

Praćenje isporuka traži povezano poštansko sanduče za potvrde iz e-pošte (pogledaj [Potvrde iz e-pošte](email-receipts.md)). Čita poruke prodavnice i prevoznika; ne poziva veb-sajt prevoznika i ne javlja ti kad paket stigne. Vidi ga samo vlasnik naloga.

---

## Kako Troškovnik pronalazi kupovinu

Svaka poruka koju poštansko sanduče sačuva čita se jednom radi statusa: **Porudžbina primljena**, **Spremno za slanje**, **Kod prevoznika**, **U transportu**, **Na isporuci**, **Isporučeno**, **Spremno za preuzimanje** ili **Preuzeto**. **Kod prevoznika** znači da prevoznik preuzima paket iz prodavnice. **Preuzeto** znači da paket imaš *ti*. Troškovnik prepoznaje uobičajene fraze na jezicima koje aplikacija podržava, prvo čita naslov, a početak teksta samo kad naslov ništa ne kaže, i zanemaruje reklame ("Besplatna dostava za porudžbine preko 50 USD") i obećanja ("Poslaćemo ti poruku kad porudžbina bude poslata"). Čitaju se samo poruke iz poslednjih otprilike dva meseca, pa uključivanje ove funkcije ne zatrpava te starim porudžbinama.

Poruka koja nosi status zatim se povezuje sa transakcijom, redom probajući sledeće i zaustavljajući se na prvom koje da odgovor:

1. **Broj za praćenje koji Troškovnik već zna**, iz ranije poruke o istom paketu.
2. **Potvrda**: poruka je već povezana sa transakcijom preko [Potvrda iz e-pošte](email-receipts.md).
3. **Broj porudžbine**: transakcija čiji se **Br. ref.** pojavljuje u naslovu ili tekstu poruke. Ovo je pouzdan ključ, zato čuvaj broj porudžbine u polju **Referentni broj** (**Br. ref.**) transakcije (čitač potvrda ga popunjava kad može). Mora imati bar četiri znaka i poklapati se kao cela reč.
4. **Veb-sajt prodavnice**: poruka dolazi sa istog veb-sajta kao i primalac (upiši veb-sajt prodavnice kod primaoca), a jedna od skorašnjih transakcija tog primaoca je ona na koju se poruka odnosi. Kad primalac ima više skorašnjih kupovina, poruka "porudžbina primljena" ide na onu najbližu njenom datumu, a kasniji status na onu koja je još na putu; ako Troškovnik ne može da odluči, poruku ostavlja tebi.

Poruka prevoznika (UPS, Canada Post i slično) stiže do kupovine samo preko broja za praćenje ili broja porudžbine, nikada preko pošiljaoca. Poruka koja se ne poklapa ni sa čim čeka na [listi nepovezanih](#unmatched-emails) na kartici Isporuke. Ako poruka stigne pre nego što si uneo kupovinu, Troškovnik pokušava ponovo pošto napraviš ili izmeniš transakciju, posle uvoza ili sinhronizacije sa bankom i na kraju svake provere poštanskog sandučeta. Da probaš jednu poruku odmah, klikni **Obradi ponovo** na njoj u okviru **Potvrde iz e-pošte**: poklapanje je prikazuje kao **Praćenje**, povezanu sa kupovinom.

### Porudžbine za preuzimanje

Porudžbina je **porudžbina za preuzimanje** čim neka poruka kaže da je spremna za preuzimanje ("Vaša porudžbina je spremna za preuzimanje", "Vaš paket je stigao na mesto preuzimanja", "čeka da bude preuzet"). Računaju se prodavnica, pošta i paketomat. Dok ta prva poruka ne stigne, Troškovnik ne može da razlikuje porudžbinu za preuzimanje od poslate, jer "Hvala na porudžbini" glasi isto za obe.

Pošto je porudžbina bila spremna za preuzimanje, poruka koja kaže da je "preuzeta" ili "isporučena" znači da je imaš, pa porudžbina postaje **Preuzeto**. "Isporučeno" u prvih šest sati tumači se kao prevoznikova prijava da je paket ostavljen, pa porudžbina i dalje čeka. Tekst o promociji ("Besplatno preuzimanje u prodavnici za sve porudžbine") ili o obećanju ("Poslaćemo ti poruku kad bude spremno za preuzimanje") ne čita se kao status.

Mnoge prodavnice nikada ne šalju poruku kad preuzmeš porudžbinu. Porudžbina za preuzimanje ostaje **Spremno za preuzimanje** dok ne klikneš **Označi kao preuzeto** na njenoj kartici ili u vidžetu na kontrolnoj tabli. Troškovnik nikada sam ne označava porudžbinu kao preuzetu osim ako poruka to ne kaže. Ako se 30 dana ništa ne čuje, porudžbina prelazi u **Prošli** kao **Nema skorašnjeg ažuriranja**, i dalje nepreuzeta.

Kad deo porudžbine čeka u prodavnici, a ostatak se šalje kasnije, poslati paket je poseban paket.

Poruke pročitane pre nego što su dodate porudžbine za preuzimanje zadržavaju staro čitanje: ranije pročitana poruka "spremno za preuzimanje" ne prikazuje ništa ili prikazuje pogrešan status. Klikni **Obradi ponovo** na takvoj poruci u okviru **Potvrde iz e-pošte** da se pročita sadašnjim pravilima. Isto važi za potvrdu porudžbine koju je starija verzija pročitala kao poslatu ili isporučenu zato što je obećavala da će poslati poruku kasnije.

Transakcija može imati **više paketa**, koji se razlikuju po broju za praćenje: porudžbina čiji se prvi paket šalje pod jednim brojem, a drugi pod drugim, prikazuje dve isporuke.

Status se sam nikada ne vraća unazad: kasna poruka "poslato" posle "isporučeno" se beleži, a status ostaje **Isporučeno**. Da ga vratiš unazad, ukloni događaj koji nije tačan (pogledaj [U obrascu transakcije](#in-the-transaction-form)).

---

## Na stranici Transakcije

Transakcija sa praćenim paketom prikazuje **oznaku statusa** pored primaoca u desktop registru. Na telefonu se prikazuje pri normalnoj gustini, gde primalac ima sopstveni red; pri zbijenoj i gustoj gustini izostavlja se da primalac zadrži svoj prostor. Oznaka prikazuje paket koji je najmanje odmakao; kad paketa ima više, glasi, na primer, **1 od 2 primljeno**, pri čemu se računaju i isporučeni i preuzeti paketi.

U Pebble [stilu interfejsa](settings-and-security.md#theme-and-colour-theme) oznaka je pored primaoca i na telefonu, jer Pebble primaocu daje sopstveni red pri svakoj širini, a na širokom ekranu je bočni panel navodi kao **Isporuka** za izabranu transakciju.

![Stranica Transakcije sa oznakom pored primaoca kupovine koja je na isporuci](images/deliveries-register.png)

---

## U obrascu transakcije

Kad je Troškovnik povezao paket sa transakcijom, odeljak **Isporuka** nalazi se na vrhu njenog obrasca; transakcija bez otkrivene isporuke nema takav odeljak. Odeljak ima po jedan indikator koraka za svaki paket, po jednu tačku za svaki korak, povezane linijama, sa vremenom ispod svakog dostignutog koraka. Isporuka ima šest koraka i završava se na **Isporučeno**. Preuzimanje u prodavnici ima četiri: **Porudžbina primljena**, **U pripremi**, **Spremno za preuzimanje** i **Preuzeto**. Preuzimanje u pošti ili paketomatu, koje dolazi sa prevoznikom, ima šest: **Porudžbina primljena**, **Spremno za slanje**, **Kod prevoznika**, **U transportu**, **Spremno za preuzimanje** i **Preuzeto**. Korak koji su poruke preskočile (poslato bez "spremno za slanje") crta se kao prođen, bez vremena. Ispod svakog paketa nalaze se njegovi događaji i odakle je svaki došao: iz e-pošte, iz e-pošte koju je pročitao AI ili je dodat ručno.

![Odeljak Isporuka na vrhu obrasca transakcije, sa indikatorom koraka koji prikazuje paket u transportu i događajima ispod njega](images/deliveries-stepper.png)

- **Ažuriraj status** ručno dodaje status, sa vremenom (prazno znači sada), i brojem za praćenje i prevoznikom ako ih znaš. Izaberi **Preuzeto** kad preuzmeš porudžbinu.
- **Prekini praćenje** završava praćenje paketa: poruke od kojih je nastao se odlažu i ne povezuju se ponovo same od sebe, a događaji koje si uneo ručno se brišu. Koristi to za porudžbinu koja nikada neće biti poslata, kao što je pretplata ili preuzimanje. **Obradi ponovo** na jednoj od tih poruka u okviru **Potvrde iz e-pošte** čita je ponovo.
- Dugme za uklanjanje pored događaja briše ga (događaj iz e-pošte se odlaže, ne povezuje se ponovo), a status se vraća na ono što kažu preostali događaji.

Isporuke se ne nude na transakciji na zajedničkom računu niti dok postupaš u tuđe ime, a transakcija koja ima isporuke ne može da se premesti na zajednički račun dok ne prekineš njihovo praćenje.

---

## Kartica Isporuke

Svaki praćeni paket nalazi se na kartici **Isporuke** u okviru **Alati > Potvrde iz e-pošte**.

![Kartica Isporuke: obojene pločice koje broje pakete, uključujući jedan spreman za preuzimanje, krofna dijagram paketa na putu po statusu, prosečno vreme u svakom statusu i kartice paketa ispod](images/deliveries-tab.png)

- **Pločice** na vrhu broje pakete u statusu **Čeka slanje** (porudžbina primljena ili spremna za slanje), **U transportu** (kod prevoznika ili u transportu), **Na isporuci**, **Spremno za preuzimanje** i **Primljeno, poslednjih 30 dana** (isporučeni ili preuzeti). **Traži pažnju** dodaje pakete bez skorašnjeg ažuriranja [nepovezanim porukama](#unmatched-emails); ako nepovezane poruke nisu mogle da se učitaju, prikazuje crticu umesto broja. Svaki status zadržava istu boju na pločicama, dijagramima, karticama i oznakama.
- **Paketi na putu po statusu** je krofna dijagram paketa koji još nisu primljeni, a svaki isečak ima pored sebe naziv sa brojem i udelom.
- **Prosečno vreme u svakom statusu** prikazuje koliko su tvoji isporučeni paketi ostali u svakom statusu i koliko je dana u proseku trebalo od prve poruke do isporuke. Porudžbine za preuzimanje izostavljene su iz ovih proseka, jer čekanje zavisi od toga kad ti odeš.
- **Paketi** navodi pakete na dve kartice. **Trenutni** navodi pakete na putu, sa porudžbinama **Spremno za preuzimanje** na početku, a **Prošli** isporučene i preuzete, kao i one označene sa **Nema skorašnjeg ažuriranja**: paket koji nije isporučen ni preuzet i nije imao novu poruku 30 dana. Tu završava potvrda porudžbine za nešto što nikada neće biti poslato; **Prekini praćenje** u transakciji je uklanja. Oznaka u registru i dalje prikazuje svoj poslednji status.

Svaka kartica paketa prikazuje primaoca, datum i iznos kupovine i njen status, zatim isti indikator koraka i listu događaja kao [obrazac transakcije](#in-the-transaction-form), sa vremenom koje je paket proveo u svakom statusu pored poruke koja ga je započela. Kartica prikazuje i ukupno vreme: **Isporučeno za 4d 3h**, **Preuzeto posle 4d 3h** ili, za porudžbinu koja čeka na šalteru, **Čeka te 2d 1h**. Porudžbina koja čeka ima dugme **Označi kao preuzeto**. Klikni na primaoca da otvoriš transakciju, gde možeš da ažuriraš status ili prekineš praćenje.

Ako se još ništa ne prati, kartica to kaže i povezuje na ovu stranicu. Ako paketi nisu mogli da se učitaju, kaže to sa dugmetom **Pokušaj ponovo** umesto da prikaže praznu listu.

### Nepovezane poruke

Ispod paketa, **Nepovezane e-poruke** navodi poruke o isporuci iz kojih je Troškovnik pročitao status, ali ih nije mogao povezati, sa pošiljaocem i onim kako se čitaju. Izaberi kupovinu sa liste verovatnih i klikni **Poveži**, ili klikni **Odbaci** ako se poruka ne odnosi ni na šta tvoje. Odbačena poruka se ne povezuje ponovo sama od sebe; **Obradi ponovo** na njoj u okviru **Potvrde iz e-pošte** čita je ponovo. Povezana poruka može kasnije da se premesti na drugu kupovinu iz obrasca transakcije.

---

## Vidžet na kontrolnoj tabli

**Isporuke** je opcioni vidžet. Dodaj ga sa kontrolne table: klikni zupčanik **Prilagodi**, zatim **Dodaj vidžet**, izaberi ga i klikni **Gotovo** (pogledaj [Kontrolna tabla](dashboard.md#customizing-your-dashboard)). Prikazuje pakete na putu, sa porudžbinama spremnim za preuzimanje na početku, zatim najskorije primljene, a izostavlja one bez skorašnjeg ažuriranja. Porudžbina koja čeka ima dugme **Označi kao preuzeto** u svom redu. Njen naslov otvara [karticu Isporuke](#the-deliveries-tab).

---

## Kad poruke ne kažu ništa jasno

Troškovnik prvo čita status pomoću čvrstih pravila fraza. Kad ona ne pročitaju ništa, poruka može da se prosledi AI, ali samo kad je ispunjeno sve od sledećeg:

- pošiljalac poruke je poznati prevoznik, ili je Troškovnik pronašao kupovinu kojoj bi poruka mogla da pripada (broj porudžbine koji se poklapa ili skorašnje transakcije same prodavnice);
- **AI režim** poštanskog sandučeta nije **Isključeno** (pogledaj [Podešavanja poštanskog sandučeta](email-receipts.md#mailbox-settings));
- AI provajder je podešen i može da odgovori, a AI kvota za proveru nije iskorišćena.

Bilten pošiljaoca koji nije nijedan od tvojih primalaca nikada ne stiže do AI, pa ne košta ništa. AI odgovara jednim od osam statusa ili "nijedan", a njegovi događaji kažu da ih je pročitao AI. Ako je AI isključen, a pravila ne pročitaju ništa, poruka se nigde ne pojavljuje i kupovina se ne prati. Unos broja porudžbine u polje **Br. ref.** transakcije najsigurniji je način da Troškovnik poveže sledeću poruku prodavnice ili prevoznika.

---

## Rezervne kopije

Isporuke i svaka promena statusa, uključujući one koje si uneo ručno, **uključene su u rezervne kopije**, pa istorija paketa ne zavisi od toga da li su poruke o slanju još u poštanskom sandučetu. Vraćen na istom serveru, svaki status se povezuje nazad sa svojom porukom ako je još imaš; vraćen bilo gde drugde, istorija se vraća bez poruka. Poruke o slanju koje su stigle posle pravljenja rezervne kopije ponovo se čitaju pri sledećoj proveri poštanskog sandučeta.

Rezervna kopija napravljena pre ove verzije ne sadrži isporuke; njeno vraćanje ih ponovo gradi iz poruka koje su još sačuvane, otprilike iz poslednja dva meseca.

---

## Povezano

- [Potvrde iz e-pošte](email-receipts.md) -- poštansko sanduče iz kog se čitaju poruke o slanju, broj porudžbine na transakciji i kartica Isporuke
- [Transakcije](transactions.md) -- registar, polje **Referentni broj** i obrazac transakcije
- [Kontrolna tabla](dashboard.md) -- dodavanje opcionih vidžeta
