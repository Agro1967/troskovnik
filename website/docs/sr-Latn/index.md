# Dokumentacija za Troškovnik

Dobro došao u dokumentaciju za Troškovnik -- vodič za upravljanje ličnim finansijama pomoću Troškovnika, modernog zamenika za Microsoft Money.

---

## Šta je Troškovnik?

Troškovnik je veb aplikacija za upravljanje ličnim finansijama koju sam hostuješ. Nudi kompletan skup alata za praćenje prihoda, rashoda, investicija i neto vrednosti -- sve preko moderne, prilagodljive veb stranice koja radi podjednako dobro na telefonu i na računaru, na jeziku i u formatu brojeva koji ti odgovaraju.

### Ključne funkcije

**Računi i transakcije**

- **Podrška za više računa** -- Prati tekuće račune, štednju, kreditne kartice, zajmove, hipoteke, kreditne linije, investicije, gotovinu, kripto novčanike i imovinu. Pogledaj [Računi](accounts.md)
- **Transakcije** -- Podele, prenosi, oznake, prilozi, usklađivanje, napredna pretraga (`payee:costco -cat:gas`, `amount:50..100`), kolone koje možeš da sortiraš i sakriješ, i mesečni kalendarski prikaz sa dnevnim stanjima i beleškama za dan. Pogledaj [Transakcije](transactions.md)
- **Prilozi i skeniranje dokumenata** -- Priloži račune i izvode uz transakcije, skeniraj papirni račun kamerom telefona i pregledaj fajlove bez preuzimanja
- **Pravila za transakcije** -- Automatski popuni kategoriju, primaoca, opis i oznake kad transakcije stignu, podeli red ili ga pretvori u prenos, ili ga pošalji u AI sanduče za pregled
- **Ponavljajuće transakcije** -- Zakaži obaveze, uplate i prenose uz fleksibilne opcije ponavljanja i prognozu novčanog toka. Pogledaj [Obaveze i uplate](bills-and-deposits.md)
- **Zajmovi i hipoteke** -- Anuitetne, kanadske hipoteke sa fiksnom kamatom, linearne i hipoteke samo sa kamatom, istorija kamatnih stopa, planovi otplate, scenariji prekomernog plaćanja i bankovna terećenja koja direktno izmiruju ratu
- **Kategorije, primaoci i oznake** -- Hijerarhija kategorija, primaoci sa kontakt podacima i opcionom pretragom, i fleksibilne oznake preko kategorija (npr. „Odmor 2026“, „Poreski odbitak“). Pogledaj [Kategorije i primaoci](categories-and-payees.md) i [Oznake](tags.md)

**Unos podataka**

- **Uvoz transakcija** -- Uvezi CSV, OFX/QFX i QIF fajlove uz pametno automatsko povezivanje kolona, sačuvana podešavanja, automatsko prepoznavanje primaoca, ponovni uvoz OFX fajlova koji preskače već uvezene redove i podršku za QIF fajlove sa više računa. Pogledaj [Uvoz transakcija](importing-transactions.md)
- **Sinhronizacija sa bankom** -- Preuzmi proknjižene transakcije direktno iz banke preko otvorenog bankarstva (Enable Banking), uz pregled pre nego što se bilo šta uveze
- **Potvrde iz e-pošte** -- Čitaj potvrde porudžbina iz Gmail, Microsoft 365 ili bilo kog IMAP sandučeta i pretvori ih u stavke transakcija usklađene sa onim što banka već prikazuje, uključujući potvrde brokerskih trgovina. Pogledaj [Potvrde iz e-pošte](email-receipts.md)
- **Uvoz celog Microsoft Money fajla** -- Učitaj `.mny` fajl direktno: račune, transakcije, prenose, podele, investicije, istoriju cena, devizne kurseve i zakazane obaveze, pri čemu se svako stanje posle toga usklađuje sa fajlom. Pogledaj [Uvoz iz programa Microsoft Money](importing-from-microsoft-money.md)
- **Uvoz celog KMyMoney fajla** -- Učitaj `.kmy` ili `.xml` fajl direktno: račune, celo stablo kategorija, transakcije, prenose, podele, investicije, istoriju cena, devizne kurseve i zakazane transakcije, pri čemu se svako stanje i svaka pozicija usklađuju sa vrednostima izračunatim iz fajla. Pogledaj [Uvoz iz programa KMyMoney](importing-from-kmymoney.md)
- **Prelazak sa programa Quicken** -- Prenesi istoriju iz programa Quicken preko QIF-a. Pogledaj [Uvoz iz programa Quicken](importing-from-quicken.md)
- **Deli u Troškovnik** -- Pošalji fajlove iz menija za deljenje na telefonu ili računaru direktno u novu transakciju, čarobnjak za uvoz ili AI asistenta

**Planiranje i analiza**

- **Praćenje investicionog portfolija** -- Brokerski računi, pozicije, osnovica troška, učinak portfolija i automatsko ažuriranje cena, kao i državne obveznice vrednovane prema uslovima emisije. Pogledaj [Investicije](investments.md)
- **Pametni budžeti** -- Budžeti napravljeni na osnovu istorije potrošnje, uz praćenje brzine trošenja i proaktivna upozorenja. Pogledaj [Budžeti](budgets.md)
- **Sveobuhvatno izveštavanje** -- Skoro 50 ugrađenih izveštaja u 10 kategorija, uključujući Sankey dijagram novčanog toka i projekcije otplate duga, kao i alat za izradu prilagođenih izveštaja sa grafikonima. Pogledaj [Izveštaji](reports.md)
- **Prilagodljiva kontrolna tabla** -- Vidžeti za neto vrednost, potrošnju, predstojeće obaveze, budžete, vrednost portfolija, prognozu novčanog toka i još mnogo toga. Pogledaj [Kontrolna tabla](dashboard.md)
- **Više valuta** -- Računi u bilo kojoj valuti, uz automatsko ažuriranje deviznih kurseva i zbirove preračunate u tvoju matičnu valutu. Pogledaj [Upravljanje valutama](currency-management.md)
- **Garancije** -- Čuvaj garanciju svake kupovine zajedno sa dokumentima i reklamacijama, dodaj je iz transakcije, dobij podsetnik pre isteka i uvezi podatke iz programa Warracker. Pogledaj [Garancije](warranties.md)

**AI**

- **AI asistent** -- Postavljaj pitanja o svojim finansijama običnim jezikom, dobij uvide u potrošnju i pregledaj izmene koje predlaže AI u sandučetu pre nego što se primene. Pogledaj [AI](ai.md)
- **MCP integracija** -- Poveži Claude Desktop ili druge MCP klijente direktno sa svojim finansijskim podacima. Pogledaj [AI](ai.md)

**Deljenje, bezbednost i administracija**

- **Deljeni pristup i zajednički računi** -- Daj supružniku, računovođi ili knjigovođi ograničen pristup izabranim računima, ili deli račun zajednički tako da se pojavi na spisku računa druge osobe. Pogledaj [Deljeni pristup](shared-access.md)
- **Pristup u hitnim slučajevima** -- Odredi pouzdane kontakte koji automatski dobijaju magični link za preuzimanje tvog naloga ako duže vreme budeš neaktivan. Pogledaj [Pristup u hitnim slučajevima](emergency-access.md)
- **Šifrovane rezervne kopije** -- Ručne i zakazane rezervne kopije koje se podrazumevano šifruju tvojom lozinkom, mogu da se vrate iz podešavanja, uz opcione kopije van servera na S3 skladište ili e-poštom i deidentifikovanu rezervnu kopiju za podršku pri prijavi grešaka. Pogledaj [Rezervne kopije i vraćanje](backup-and-restore.md)
- **Obaveštenja** -- Za svaku vrstu izaberi da li ćeš biti obavešten e-poštom, push obaveštenjem u pregledaču (bez usluge treće strane), UnifiedPush-om ili samo u zvonu za obaveštenja, uz podsetnike koje možeš da ponavljaš ili zaustaviš. Pogledaj [Podešavanja i bezbednost](settings-and-security.md)
- **Bezbednost** -- Dvofaktorska autentifikacija sa rezervnim kodovima, jedinstvena prijava (OIDC), produžene sesije „Ostani prijavljen“, provera lozinke u poznatim curenjima, zaključavanje naloga, rotacija tokena za osvežavanje, ograničavanje broja zahteva i sveobuhvatna bezbednosna zaglavlja. Pogledaj [Podešavanja i bezbednost](settings-and-security.md)
- **Više jezika** -- Prikaži interfejs na željenom jeziku, uz format datuma, brojeva i valuta prilagođen lokalnim podešavanjima i podršku za raspored sdesna nalevo. Pogledaj [Jezik](settings-and-security.md#language)
- **Vođene ture** -- Kratki obilasci glavnih funkcija, dostupni u svakom trenutku iz podešavanja
- **Samostalno hostovanje** -- Tvoji finansijski podaci ostaju na tvom serveru, u Docker-u ili na Kubernetes-u, uz administratorski deo za korisnike, obaveštenja i automatske rezervne kopije
- **Progresivna veb aplikacija** -- Može da se instalira na računaru i telefonu za doživljaj nalik izvornoj aplikaciji, sa sopstvenim prozorom, ikonom na početnom ekranu i keširanim okvirom aplikacije. Pogledaj [Instaliranje kao progresivne veb aplikacije](getting-started.md#installing-as-a-progressive-web-app)

### Tehnološki sklop

| Komponenta | Tehnologija |
|-----------|------------|
| Frontend  | Next.js (React), Tailwind CSS |
| Backend   | NestJS (Node.js/TypeScript) |
| Baza podataka  | PostgreSQL 16 |
| Isporuka | Docker Compose, Kubernetes (Helm) |

---

## Brza navigacija

| Želim da... | Idi na... |
|--------------|----------|
| Prvi put podesim Troškovnik | [Početak rada](getting-started.md) |
| Instaliram Troškovnik na telefon ili računar kao aplikaciju | [Početak rada](getting-started.md#installing-as-a-progressive-web-app) |
| Uvezem transakcije iz banke | [Uvoz transakcija](importing-transactions.md) |
| Pređem sa programa Quicken | [Uvoz iz programa Quicken](importing-from-quicken.md) |
| Pređem sa programa Microsoft Money | [Uvoz iz programa Microsoft Money](importing-from-microsoft-money.md) |
| Pređem sa programa KMyMoney | [Uvoz iz programa KMyMoney](importing-from-kmymoney.md) |
| Razumem kontrolnu tablu | [Kontrolna tabla](dashboard.md) |
| Napravim račune i upravljam njima | [Računi](accounts.md) |
| Unesem, pretražim, podelim ili uskladim transakcije | [Transakcije](transactions.md) |
| Napravim budžet na osnovu istorije potrošnje | [Budžeti](budgets.md) |
| Pratim svoje investicije | [Investicije](investments.md) |
| Podesim ponavljajuće obaveze | [Obaveze i uplate](bills-and-deposits.md) |
| Pretvorim e-poštu sa potvrdama porudžbina u transakcije sa stavkama | [Potvrde iz e-pošte](email-receipts.md) |
| Pratim garancije, račune i reklamacije | [Garancije](warranties.md) |
| Organizujem potrošnju kategorijama i primaocima | [Kategorije i primaoci](categories-and-payees.md) |
| Označim transakcije oznakama | [Oznake](tags.md) |
| Automatski kategorizujem i označim transakcije | [Pravila](rules.md) |
| Zaustavim odbitak od plate kad se dostigne godišnji maksimum | [Porezi](taxes.md) |
| Vidim koliko prostora je ostalo u RRSP, 401(k) ili TFSA računu ove godine | [Penzioni računi](taxes.md#retirement-accounts) |
| Pokrenem finansijske izveštaje | [Izveštaji](reports.md) |
| Vidim projekcije otplate duga | [Izveštaji](reports.md) |
| Držim račune u više od jedne valute | [Upravljanje valutama](currency-management.md) |
| Pitam AI o svojim finansijama | [AI](ai.md) |
| Dobijem uvide u potrošnju | [AI](ai.md) |
| Povežem Claude Desktop sa Troškovnikom | [AI](ai.md) |
| Podesim svoja podešavanja, obaveštenja ili bezbednost | [Podešavanja i bezbednost](settings-and-security.md) |
| Napravim rezervnu kopiju ili vratim podatke | [Rezervne kopije i vraćanje](backup-and-restore.md) |
| Podesim automatske rezervne kopije za sve na mom serveru | [Rezervne kopije i vraćanje](backup-and-restore.md#automatic-backups) |
| Šifrujem rezervne kopije pre sinhronizacije sa oblakom | [Rezervne kopije i vraćanje](backup-and-restore.md#encrypted-backups) |
| Pošaljem održavaocu svoje podatke a da ne otkrijem svoje finansije | [Rezervne kopije i vraćanje](backup-and-restore.md#support-backup-share-a-bug-report-safely) |
| Podelim račune sa supružnikom, računovođom ili članom porodice | [Deljeni pristup](shared-access.md) |
| Podelim tekući račun sa supružnikom da se pojavi na njegovom spisku računa | [Deljeni pristup > Zajednički računi](shared-access.md#joint-accounts) |
| Prenesem novac između svog računa i računa koji je podeljen sa mnom | [Deljeni pristup > Prenosi između računa dve osobe](shared-access.md#transfers-between-two-peoples-accounts) |
| Odredim pouzdan kontakt koji će preuzeti moj nalog u hitnom slučaju | [Pristup u hitnim slučajevima](emergency-access.md) |
| Pretražim ovaj vodič sa bilo kog ekrana, a da ne prekidam ono što radim | [Početak rada > Pomoć u aplikaciji](getting-started.md#getting-help-in-the-app) |
