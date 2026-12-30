# Kontrolna tabla

Kontrolna tabla je tvoj finansijski komandni centar -- pregled na jednoj stranici tvojih računa, potrošnje, prihoda, neto vrednosti, investicija i predstojećih obaveza.

Koristi zupčanik **Prilagodi** pored pozdrava da urediš kontrolnu tablu u [režimu izmene](#customizing-your-dashboard). Funkcije kao što su [Podeljeni troškovi](shared-expenses.md) otvaraš iz **Alati**, ili iz navigacionog menija na telefonu.

![Pozdrav na kontrolnoj tabli i njen zupčanik Prilagodi](images/dashboard-header.png)

---

## Pregled

Kada se prijaviš, kontrolna tabla je prva stranica koju vidiš. Pozdravlja te po imenu prema dobu dana (Dobro jutro, Dobar dan ili Dobro veče, prema podešavanju tvoje vremenske zone), prikazuje današnji datum, otvara se [glavnim prikazom kontrolne table](#dashboard-hero) i raspoređuje svoje vidžete u mrežu sa dve kolone (jedna kolona na telefonu). Naslov svakog vidžeta je veza ka stranici ili izveštaju koji sažima, pa jednim klikom možeš da pređeš sa pregleda na detalje.

![Kontrolna tabla sa podrazumevanim vidžetima](images/dashboard-overview.png)

Podrazumevani raspored prikazuje ove vidžete, ovim redom:

| Vidžet | Prikazuje |
|--------|-----------|
| [Omiljeni računi](#favourite-accounts) | Stanja računa koje si označio/la zvezdicom |
| [Predstojeći računi i uplate](#upcoming-bills) | Zakazane transakcije koje uskoro dospevaju |
| [Najveći pokretači](#top-movers) | Najveće dnevne promene cena među tvojim hartijama od vrednosti (samo uz investicije) |
| [Vrednost portfolija tokom vremena](#portfolio-value-over-time) | Vrednost tvojih investicija tokom vremena (samo uz investicije) |
| [Neto vrednost](#net-worth-chart) | Neto vrednost mesec po mesec |
| [Imovina i obaveze](#assets-vs-liabilities) | Šta poseduješ u odnosu na ono što duguješ danas |
| [Rashodi po kategorijama](#expenses-pie-chart) | Gde je otišao tvoj novac |
| [Prihodi i rashodi](#income-vs-expenses-bar-chart) | Novac koji stiže u odnosu na novac koji odlazi |
| [Stanje budžeta](#budget-status) | Kako ide tvoj tekući budžetski period |
| [Uvidi u potrošnju](#spending-insights) | Zapažanja iz AI uvida |

Dostupno je mnogo više vidžeta, ali su podrazumevano skriveni; vidi [Opcioni vidžeti](#optional-widgets).

### Glavni prikaz kontrolne table

Iznad vidžeta, ispod pozdrava, glavni prikaz kontrolne table sažima gde stojiš. Ima dva skupa, koji se biraju u **Podešavanja glavnog prikaza** u [režimu izmene](#customizing-your-dashboard). Na **Automatski**, podrazumevano, ako imaš investicije prelazi sa jednog na drugi svakog minuta, a inače ostaje na neto vrednosti. Izaberi umesto toga **Neto vrednost** ili **Vrednost portfolija** da ostane na jednom skupu. Šta god da izabereš, dve tačke posle ikona zupčanika i pomoći pored pozdrava u bilo kom trenutku prebacuju na drugi skup. Na Automatski se ne menja dok je pokazivač iznad njega ili dok koristiš neku od njegovih kontrola, a kada klikneš na tačku, ostaje na tom skupu dok ponovo ne otvoriš kontrolnu tablu.

**Neto vrednost**:

- **Neto vrednost** -- tvoja neto vrednost na dan tekućeg meseca, u tvojoj podrazumevanoj valuti
- **Promena ovog meseca** -- koliko se neto vrednost pomerila od kraja prošlog meseca, kao iznos i kao procenat
- **Imovina, obaveze i uloženo** -- šta poseduješ, šta duguješ i vrednost hartija od vrednosti koje držiš (gotovina na tvojim investicionim računima ne računa se kao uloženo). Račun sa uključenom opcijom **Isključi iz neto vrednosti** nije ni u jednom od njih
- **Grafikon neto vrednosti** -- neto vrednost mesec po mesec u periodu od **1G**, **2G**, **5G** ili **10G**

![Glavni prikaz kontrolne table sa neto vrednošću](images/dashboard-header.png)

**Vrednost portfolija**:

- **Vrednost portfolija** -- ukupna vrednost investicionih računa koje izabereš, sa tim računima navedenim u zagradi onako kako ih navodi Pregled portfolija na stranici [Investicije](investments.md)
- **Promena u vremenskom okviru** -- koliko se ta vrednost pomerila u izabranom vremenskom okviru, uključujući uplate i isplate. To je promena, a ne prinos
- **Pozicije i gotovina** -- vrednost hartija od vrednosti koje držiš i gotovina pored njih
- **Jedan prinos** -- tvoj izbor između **Jednostavan prinos**, **TWR**, **MWR** ili **CAGR**, iste brojke, od početka, kao Pregled portfolija na stranici Investicije
- **Grafikon portfolija** -- vrednost hartija od vrednosti tokom vremenskog okvira, koji može biti bilo koji sa grafikona na stranici Investicije: **1D**, **1N**, **MTD**, **1M**, **3M**, **YTD**, **1G**, **2G**, **5G** ili **Sve**. Ako davalac kotacija za neku poziciju nema unutardnevne cene, **1D** to kaže umesto da crta grafikon

![Glavni prikaz kontrolne table sa vrednošću portfolija](images/dashboard-hero-portfolio.png)

U oba skupa najviša i najniža tačka na grafikonu nose zeleni i crveni balon sa vrednošću; klikni na **x** balona da ga sakriješ dok se grafikon ne promeni. Brojka koja uključuje račun čija valuta nije mogla da se konvertuje, ili poziciju bez tekuće cene, označena je ćilibarnom **\***; zadrži pokazivač iznad nje da vidiš šta nedostaje. Tačka koja nije mogla u potpunosti da se izračuna ostavlja se kao praznina na grafikonu, a promena ili prinos koje brojke ne mogu da podrže prikazuju se kao nepoznati, sa razlogom pri zadržavanju pokazivača.

Glavni prikaz je podrazumevano uključen. Kada je isključen, kontrolna tabla se otvara samo sa pozdravom i današnjim datumom.

Da tvoju neto vrednost niko ne bi čitao preko tvog ramena, klikni na oko pored velike brojke, ili na samu brojku. Svaki iznos u glavnom prikazu zamenjuje se tačkama, u oba skupa istovremeno: velika brojka, promena, brojke ispod nje, prinos i iznos sledeće obaveze u stilu Pebble. Grafikon zadržava svoju liniju, ali gubi balone sa vrednostima i vrednosti koje prikazuje pri zadržavanju pokazivača, a na telefonu je skrivena i brojka koju zaglavlje ponavlja kada skroluješ nadole. Klikni na oko ili na velike tačke da ih ponovo prikažeš. **Vidžeti ispod glavnog prikaza i dalje prikazuju svoje iznose**, pa se stanja računa i obaveze na istoj stranici i dalje mogu pročitati. Tvoj izbor pripada pregledaču u kome ga napraviš, a ne tvom nalogu, i ostaje onakav kakav si ga ostavio/la sledeći put kada se prijaviš, pa možeš da držiš brojke skrivene na telefonu a da ih i dalje vidiš na računaru. U slučaju da prikažeš brojke i zaboraviš da ih ponovo sakriješ, uključi **Sakrij brojke na početku svake posete** u podešavanjima glavnog prikaza: svaki put kada se kontrolna tabla otvori u tom pregledaču, brojke počinju skrivene. **Vrati na podrazumevano** u podešavanjima glavnog prikaza isključuje podešavanje za svaku posetu.

Kada podaci iza nekog od podrazumevanih vidžeta (Omiljeni računi, Predstojeći računi, Najveći pokretači, Vrednost portfolija, Rashodi po kategorijama, Prihodi i rashodi, Stanje budžeta, Neto vrednost i Imovina i obaveze), glavnog prikaza ili Prognoze novčanog toka nisu mogli da se učitaju, to se kaže (na primer „Učitavanje tvojih računa nije uspelo“) i traži se da ponovo učitaš kontrolnu tablu. Ne prikazuje se njegova poruka o praznom stanju, kao što je „Nema predstojećih obaveza“ ili „Nema aktivnog budžeta“, jer bi to tvrdilo da nema šta da se prikaže. Ostali vidžeti nastavljaju da rade. Neki opcioni vidžeti još nemaju ovu poruku.

---

## Prilagođavanje kontrolne table

Klikni na zupčanik **Prilagodi** pored pozdrava da kontrolnu tablu prebaciš u režim izmene. Ispod zaglavlja se pojavljuje traka (na telefonu ili tabletu stranica skroluje do nje), svaki vidžet se zatamnjuje i duž svoje gornje ivice prikazuje svoje kontrole, a isprekidana pločica **Dodaj vidžet** završava mrežu. Sami vidžeti ne reaguju na klikove dok ih uređuješ.

![Kontrolna tabla u režimu izmene](images/dashboard-customize.png)

- **Pomeri vidžet** -- koristi dugmad sa strelicama na vidžetu da ga pomeriš jedno mesto ranije ili kasnije. Vidžeti teku sleva nadesno na velikom ekranu i slažu se u jednu kolonu na telefonu, gde strelice pokazuju gore i dole. Vidžet možeš i da prevučeš za ručicu, šest tačaka levo na njegovoj traci, mišem ili prstom, ili da ga pomeraš jedno mesto po jedno tasterima sa strelicama dok je ručica u fokusu
- **Promeni veličinu vidžeta** -- na širokom ekranu, traka svakog vidžeta ima izbor **Širina** i **Visina**. Širina ide od trećine reda (za vidžete dovoljno uske da to dozvole) do punog reda; visina postavlja koliko je vidžet najmanje visok, od **Auto** do **L**. Vidžet se menja čim pritisneš jedno od njih. Veličine ne važe na telefonu, gde svaki vidžet ispunjava širinu ekrana, pa se izbori tamo ne prikazuju. Na širokom ekranu veličinu vidžeta možeš da menjaš i prevlačenjem njegovog donjeg desnog ugla, koji se prilepljuje na iste veličine
- **Ukloni vidžet** -- klikni na **X** vidžeta. Vraća se na spisak vidžeta koje možeš da dodaš
- **Dodaj vidžet** -- klikni na **Dodaj vidžet** na traci, ili na isprekidanu pločicu, i izaberi jedan od vidžeta koji nisu na kontrolnoj tabli. Dodaje se na kraj
- **Ponovo dodaj vidžet** -- vidžet sa sopstvenim podešavanjima (vremenski okvir, računi koje pokriva, vrsta grafikona), kao što su Neto vrednost, Rashodi po kategorijama ili Potrošnja po primaocima, ostaje na spisku **Dodaj vidžet** nakon što ga dodaš. Ponovnim dodavanjem stavlja se još jedna kopija na kontrolnu tablu, sa podrazumevanim podešavanjima, a svaka kopija zadržava sopstvena podešavanja, veličinu, naziv i opis, pa možeš da prikažeš, recimo, potrošnju ovog meseca pored potrošnje ove godine. Daj kopiji sopstveni naziv pomoću zupčanika vidžeta da razlikuješ dve. Uklanjanjem kopije brišu se njena podešavanja; ostale kopije zadržavaju svoja. Vidžeti bez sopstvenih podešavanja, kao što su Omiljeni računi, Predstojeći računi i Najveći pokretači, mogu da budu na kontrolnoj tabli samo jednom
- **Popuni kratak red** -- na širokom ekranu, gde red završava praznim prostorom od trećine reda ili više, režim izmene tamo prikazuje isprekidani prostor **Dodaj vidžet**. Klikom na njega prikazuju se samo skriveni vidžeti koji staju u taj prostor, a onaj koji izabereš ga tačno popunjava. Vidžet možeš i da prevučeš za ručicu na prostor: pomera se tamo i, ako je širi od prostora, sužava se da stane. Vidžet koji ne može da bude toliko uzak prostor ne prihvata
- **Podešavanja glavnog prikaza** -- uključuje ili isključuje [glavni prikaz](#dashboard-hero), određuje da li iznosi glavnog prikaza počinju skriveni pri svakoj poseti (samo u ovom pregledaču) i bira **Automatski** ili jedan skup. **Neto vrednost** određuje koliko unazad ide njen grafikon; **Vrednost portfolija** određuje račune koje pokriva (sve ako ne izabereš nijedan), vremenski okvir i prinos prikazan pored pozicija i gotovine. **Automatski** nudi podešavanja oba, svako pod svojim naslovom **Neto vrednost** ili **Vrednost portfolija** da znaš kom grafikonu podešavanje pripada. **Sačuvaj** u tom dijalogu odmah čuva podešavanja glavnog prikaza, a **Vrati na podrazumevano** tamo vraća glavni prikaz na Automatski, u periodu od jedne godine
- **Vrati na podrazumevano** -- na traci, vraća standardni raspored

Vidžet koji još nema šta da prikaže, kao što su Najveći pokretači pre nego što imaš ijednu hartiju od vrednosti, u režimu izmene se crta kao pločica sa svojim nazivom, pa ga i dalje možeš pomeriti ili ukloniti.

Klikni na **Gotovo** da zadržiš novi raspored, ili na **Otkaži** (ili pritisni **Escape**, ili dugme Nazad u pregledaču) da vratiš raspored kakav je bio; ako si nešto menjao/la, Troškovnik pita pre nego što odbaci izmene. Raspored se ne čuva dok ne klikneš na **Gotovo**; izuzetak su podešavanja glavnog prikaza, koja se čuvaju čim pritisneš **Sačuvaj** u **Podešavanja glavnog prikaza**, pa ih Otkaži ne poništava. Najmanje jedan vidžet mora da ostane na kontrolnoj tabli. Tvoj raspored se čuva u tvom nalogu, pa se **sinhronizuje na svim tvojim uređajima**.

Na telefonu režim izmene radi na isti način: možeš da dodaješ, uklanjaš i pomeraš vidžete, ali ne i da im menjaš veličine.

### Podešavanja po vidžetu

Vidžeti koji se mogu podešavati prikazuju **ikonu zupčanika** u svom zaglavlju. Klikni na nju da otvoriš podešavanja tog vidžeta, gde (zavisno od vidžeta) možeš da:

- Izabereš unapred postavljeni **Vremenski okvir**. Svaki vidžet nudi opsege koji mu odgovaraju: vidžeti za potrošnju i prihod nude MTD, 1M, 3M, 6M, 1G i YTD; Vrednost portfolija nudi 1N, MTD, 3M, 6M, YTD, 1G, 2G, 5G i Sve; Neto vrednost nudi 1G, 2G, 5G i 10G
- Filtriraš vidžet na određene **Račune**
- Izabereš **Vrsta grafikona** ili **Prikaz** (na primer, kružni ili stubični, region ili država, oznake ili legenda)
- Postaviš sopstveni **Prikazani naziv** i **Opis** da zaglavlje vidžeta glasi kako želiš

![Podešavanja vidžeta Rashodi po kategorijama](images/dashboard-widget-settings.png)

Izabrani vremenski okvir prikazuje se pored zupčanika. Ova podešavanja po vidžetu takođe se čuvaju na svim tvojim uređajima.

### Opcioni vidžeti

Vidžeti ispod su podrazumevano skriveni i mogu se dodati pomoću **Dodaj vidžet** u [režimu izmene](#customizing-your-dashboard). Većina je izvedena iz izveštaja i ima sopstvena podešavanja zupčanikom.

| Vidžet | Prikazuje | Dostupnost |
|--------|-----------|------------|
| [Prognoza novčanog toka](#cash-flow-forecast) | Projektovana stanja iz tvojih zakazanih transakcija | Uvek |
| [Omiljene hartije od vrednosti](#favourite-securities) | Kotacije hartija od vrednosti koje si označio/la zvezdicom | Samo uz hartije od vrednosti |
| Omiljeni izveštaji | Izveštaji koje si označio/la zvezdicom; klikni na jedan da ga otvoriš | Uvek |
| [Potrošnja po primaocima](#spending-by-payee) | Potrošnja grupisana po primaocu | Uvek |
| [Trend mesečne potrošnje](#monthly-spending-trend) | Potrošnja i prihod po mesecima | Uvek |
| [Prihod po izvorima](#income-by-source) | Prihod grupisan po izvoru, kao kružni ili stubični grafikon | Uvek |
| [Iskorišćenost kredita po računima](#credit-utilization) | Iskorišćenost za svaki kreditni račun | Uvek |
| [Ukupna iskorišćenost kredita](#credit-utilization) | Zbirno iskorišćen i raspoloživ kredit | Uvek |
| [Raspodela po sektorima](#investment-allocation-widgets) | Raspodela portfolija po sektorima | Samo investicije |
| [Raspodela po vrsti hartije od vrednosti](#investment-allocation-widgets) | Pozicije po vrsti hartije od vrednosti ili klasi imovine | Samo investicije |
| [Geografska raspodela](#investment-allocation-widgets) | Pozicije po regionu, berzi ili državi | Samo investicije |
| [Najveći ponavljajući rashodi](#top-recurring-expenses) | Tvoji najveći ponavljajući rashodi | Uvek |
| [Potrošnja vikendom i radnim danima](#weekend-vs-weekday-spending) | Potrošnja podeljena na vikende i radne dane | Uvek |
| [Sankey dijagram novčanog toka](#cash-flow-sankey) | Odakle je došao tvoj prihod i kuda je otišao | Uvek |
| Garancije koje uskoro ističu | Garancije koje ističu u narednih 30 dana (vidi [Garancije](warranties.md#dashboard-widget)) | Uvek |
| [Penzioni planovi](#retirement-plans) | Tekuća godina svakog penzijskog plana u odnosu na njegove granice | Uvek (ne za delegate) |
| [Zanimljivosti](#trivia) | Činjenice o tvom novcu i tvojim evidencijama u Troškovniku, jedna po jedna | Uvek |

> [!NOTE]
> Investicioni vidžeti (Najveći pokretači, Vrednost portfolija, Raspodela po sektorima, Raspodela po vrsti hartije od vrednosti i Geografska raspodela) pojavljuju se samo kada imaš investicione pozicije, a Omiljene hartije od vrednosti samo kada imaš hartije od vrednosti.

> [!NOTE]
> **Delegati:** Ako gledaš račun kome ti je odobren pristup, kontrolna tabla nema glavni prikaz i ograničena je na vidžet Omiljeni računi, plus Predstojeći računi i vidžet garancija koje uskoro ističu ako su ti ti odeljci odobreni. Zupčanik **Prilagodi** je skriven za delegate, pa delegat ne može da uređuje vlasnikovu kontrolnu tablu. Vidi [Zajednički pristup](shared-access.md).

---

## Omiljeni računi

Ovaj vidžet navodi račune koje si označio/la zvezdicom kao omiljene. Svaka kartica prikazuje:

- **Naziv računa** i njegovu instituciju, pored logotipa institucije kada ga ima (ili zvezdice kada ga nema)
- **Tekuće stanje** u valuti računa (valuta se navodi kada nije tvoja matična valuta)
- Za kreditne kartice sa postavljenim datumima izvoda, dan plaćanja **Dospeva** i dan **Obračun** ciklusa naplate

![Vidžet Omiljeni računi](images/dashboard-favourite-account.png)

Klikni na karticu da otvoriš transakcije tog računa, ili njegovu stranicu sa detaljima ako si izabrao/la **Prikaži njegovu kontrolnu tablu** pod **Podrazumevani prikaz računa** u [Podešavanja -> Podešavanja](settings-and-security.md#preferences).

Da račun označiš kao omiljen, idi na **Računi** i klikni na zvezdicu pored njega. Vidi [Omiljeni računi](accounts.md#favourite-accounts).

### Promena redosleda omiljenih

Možeš da promeniš redosled kartica omiljenih računa da ih rasporediš onako kako ti odgovara:

1. Klikni na **Promeni redosled** u zaglavlju vidžeta
2. Prevuci kartice računa u željeni redosled, ili koristi dugmad sa strelicama gore i dole
3. Klikni na **Gotovo**; novi redosled se čuva automatski

### Brokerski računi

Kada je investicioni račun omiljen, kartica na kontrolnoj tabli prikazuje njegovu **tržišnu vrednost** umesto gotovinskog stanja. Klikom na nju otvara se stranica Investicije filtrirana na taj račun.

---

## Predstojeći računi

Vidžet **Predstojeći računi i uplate** prikazuje tvoje zakazane transakcije koje uskoro dospevaju, poređane po datumu. Svaka stavka prikazuje:

- **Kada dospeva** -- Kasni, Danas, Sutra ili broj preostalih dana
- **Naziv** i primaoca, sa oznakom **Račun**, **Uplata**, **Prenos** ili **Podsetnik**
- Oznaku **Ručno** na rasporedima koji se ne knjiže automatski
- **Iznos** pojavljivanja
- **Upozorenje** kada bi knjiženje spustilo račun ispod nule, uz navođenje koji je račun, na koje stanje i kog dana, na primer „Račun Primary Chequing bi pao na -$2,099.10 dana Jan 1“

Upozorenje uračunava zakazane prenose na račun i druge rasporede koji dospevaju pre navedene obaveze, čak i kada nisu na spisku. Raspored koji se ponavlja pre te obaveze, kao što je nedeljni prenos ili račun, računa se na svakom pojavljivanju, ali se upozorenje prikazuje samo na pojavljivanju koje lista prikazuje. U jednom danu, novac koji stiže (uplata ili prenos na račun) računa se pre obaveza tog dana. Transakcije koje si već uneo/la sa kasnijim datumom računaju se od tog datuma. Ako nisu mogle da se učitaju, vidžet navodi račune koje nije mogao da proveri, a za njih nema upozorenja.

![Vidžet Predstojeći računi i uplate](images/dashboard-upcoming-bills.png)

Dva prekidača u zaglavlju menjaju šta vidžet prikazuje:

- **Uskoro dospeva** navodi ono što kasni ili je unutar prozora podsetnika svakog rasporeda, i svaki raspored koji dospeva u roku od mesec dana a spustio bi račun ispod nule, bez obzira koliko je kratak njegov prozor podsetnika; **Sve predstojeće** navodi sledeće pojavljivanje svakog aktivnog rasporeda, koliko god daleko bilo
- Dugmad **Lista** i **Kalendar** prebacuju između liste i malog mesečnog kalendara, koji prikazuje iste stavke bez upozorenja

![Vidžet Predstojeći računi i uplate u prikazu kalendara](images/dashboard-upcoming-bills-calendar.png)

Lista prikazuje nekoliko stavki više nego što imaš omiljenih računa, sa vezom **+N još** ka ostalima. Za svaki račun, prva stavka koja dospeva u roku od mesec dana a spustila bi ga ispod nule uvek dobija mesto na njoj. Klikni na stavku da je otvoriš u [Obaveze i uplate](bills-and-deposits.md), spremnu za knjiženje.

Ovo ti pomaže da predvidiš potrebe novčanog toka i da obezbediš dovoljno sredstava.

---

## Prognoza novčanog toka

Vidžet **Prognoza novčanog toka** (opciono) je ista prognoza kao na stranici [Obaveze i uplate](bills-and-deposits.md#cash-flow-forecast), sa sopstvenim periodom i računima. Izaberi **7D**, **30D**, **90D**, **6M** ili **1G** u zaglavlju, a račune za prognozu izaberi u podešavanjima zupčanika. Kada nijedan nije izabran, jedna linija prikazuje zbir tvojih tekućih, štednih i gotovinskih računa. Napomena iznad grafikona navodi koji od njih ide ispod nule, i kada.

![Vidžet Prognoza novčanog toka](images/dashboard-cash-flow-forecast.png)

Zakazana transakcija koja je dospela a nije ni proknjižena ni preskočena računa se prvog dana prognoze.

---

## Stanje budžeta

Ako imaš aktivan budžet, vidžet Stanje budžeta sažima tvoj tekući budžetski period:

- **Ukupan napredak** -- udeo potrošenog budžeta i potrošeni iznos u odnosu na ukupan
- **Bezbedno za trošenje danas** -- koliko možeš da potrošiš dnevno a da ostaneš na kursu
- **Preostalo dana** u tekućem budžetskom periodu
- **Najveće kategorije** -- kategorije najbliže svojim limitima, sa trakama napretka

Klikni na **Prikaži ceo budžet** da otvoriš celu [kontrolnu tablu budžeta](budgets.md#budget-dashboard).

![Vidžet Stanje budžeta](images/dashboard-budget-status.png)

> [!NOTE]
> Bez aktivnog budžeta, vidžet umesto toga nudi dugme **Kreiraj budžet**.

---

## Uvidi u potrošnju

Vidžet Uvidi u potrošnju navodi aktivna zapažanja iz [Finansijskih uvida](ai.md#financial-insights) -- značajne promene u potrošnji, neuobičajene transakcije i druge stvari vredne tvoje pažnje -- svako kao kratku belešku jednostavnim jezikom, obojenu prema ozbiljnosti. Zaglavlje broji koliko ih je aktivno.

Uvide generiše tvoj AI provajder na stranici Uvidi. Dok ih nema, vidžet nudi **Idi na Uvide**, gde možeš da ih generišeš.

![Vidžet Uvidi u potrošnju](images/dashboard-spending-insights.png)

---

## Vidžet Početak rada

Za nove korisnike, kartica **Početak rada** iznad vidžeta vodi do prvih zadataka podešavanja:

- **Pregledaj podešavanja** -- valuta, format datuma i tema
- **Podesi kategorije** -- kreiraj kategorije ili uvezi podrazumevani skup
- **Dodaj prvi račun**
- **Uvezi transakcije** -- unesi račune i transakcije iz bilo kog od [sedam podržanih formata datoteka](importing-transactions.md#supported-formats): CSV, OFX, QFX, QIF, QMTF, Microsoft Money i KMyMoney

**Kreni na turu Početak rada** pokreće vođeni uvod u aplikaciju (**Ponovi** je kada je završiš), a **Vidi sve ture u Podešavanjima** otvara [Vođene ture](settings-and-security.md#guided-tours), spisak svih tura. Klikni na **Odbaci** (X) da kartica nestane zauvek.

---

## Najveći pokretači

Ako držiš investicije, vidžet Najveći pokretači prikazuje hartije od vrednosti u tvom portfoliju sa najvećim dnevnim promenama cene, a trgovinski dan koji poredi naveden je u zaglavlju.

- **Svi**, **Dobitnici** i **Gubitnici** filtriraju listu po smeru
- **Cena** rangira prema promeni cene svake hartije od vrednosti; **Pozicije** rangira prema promeni vrednosti onoga što držiš
- Klikni na hartiju od vrednosti da otvoriš njenu istoriju cena, sa tvojim sopstvenim kupovinama i prodajama označenim na grafikonu
- Dugme za osvežavanje preuzima najnovije cene; **Prikaži portfolio** otvara [Investicije](investments.md)

![Vidžet Najveći pokretači](images/dashboard-top-movers.png)

Porede se samo promene istog trgovinskog dana, pa se hartija od vrednosti čija cena danas nije ažurirana izostavlja umesto da se rangira prema današnjim promenama.

---

## Vrednost portfolija tokom vremena

Ako držiš investicije, ovaj vidžet crta grafikon ukupne vrednosti tvojih investicija u izabranom vremenskom okviru, sa tekućom vrednošću i **Rezultat ulaganja** za period (šta su investicije same zaradile, bez tvojih sopstvenih uplata i isplata i neuložene gotovine). Dugme za osvežavanje ažurira tekuću vrednost. Filtriraj ga na određene investicione račune u podešavanjima zupčanika.

![Vidžet Vrednost portfolija tokom vremena](images/dashboard-portfolio-value.png)

---

## Omiljene hartije od vrednosti

Vidžet Omiljene hartije od vrednosti (opciono) navodi hartije od vrednosti koje si označio/la zvezdicom, svaku sa najnovijom kotacijom i dnevnom promenom cene. To je lista praćenja za oznake koje te zanimaju, bez obzira da li ih trenutno držiš.

Da ovde dodaš hartiju od vrednosti, otvori **Alati -> Hartije od vrednosti** i označi zvezdicom one koje želiš da pratiš. Dugme za osvežavanje preuzima najnovije cene, a klikom na hartiju od vrednosti otvara se njena istorija cena.

![Vidžet Omiljene hartije od vrednosti](images/dashboard-favourite-securities.png)

---

## Kružni grafikon rashoda

Vidžet **Rashodi po kategorijama** je krofna grafikon tvoje potrošnje po kategorijama u izabranom vremenskom okviru (podrazumevano: 1M), opciono filtriran na određene račune. Ukupno potrošeno nalazi se unutar krofne.

- Zadrži pokazivač iznad segmenta da vidiš naziv kategorije i iznos
- Klikni na segment da otvoriš njegove transakcije za isti period i račune izabrane u vidžetu
- Male kategorije se grupišu u **Ostalo**; klikni na to da vidiš šta sadrži
- Povraćaji smanjuju kategoriju pod kojom su evidentirani, pa se brojke slažu sa izveštajem Potrošnja po kategorijama
- Kategorija čiji povraćaji premašuju njene kupovine u periodu nema segment; navedena je pod **Povraćaji prebijeni** ispod krofne sa svojim negativnim iznosom, a ukupan iznos unutar krofne je umanjen za nju. Kada povraćaji dostignu ili premaše svu potrošnju u periodu, vidžet umesto crtanja krofne navodi svaku kategoriju sa njenim iznosom
- U podešavanjima zupčanika, **Kategorije najvišeg nivoa** računa potkategorije uz nadređenu, a izbor **Prikaz** navodi kategorije u **Oznake** pored krofne ili u **Legenda** ispod nje

![Vidžet Rashodi po kategorijama](images/dashboard-expenses-pie.png)

---

## Stubični grafikon prihoda i rashoda

Ovaj stubični grafikon poredi tvoje prihode i rashode u izabranom vremenskom okviru (podrazumevano: 1M), opciono filtriran po računu. Svaki period prikazuje:

- **Zeleni stub** za ukupan prihod
- **Crveni stub** za ukupne rashode
- Ukupne iznose za **Prihod**, **Rashodi** i **Neto** ispod grafikona

Prihodi i rashodi se razvrstavaju prema **vrsti kategorije** (kategorija prihoda ili kategorija rashoda), a ne prema znaku iznosa. Klikom na stub prihoda ili rashoda otvara se stranica Transakcije filtrirana na odgovarajuću vrstu kategorije za taj period.

U podešavanjima vidžeta uključi **Ostvareni dobici** da uključiš svoje ostvarene kapitalne dobitke i gubitke, kao što to radi [izveštaj Prihodi i rashodi](reports.md#including-realized-capital-gains). Grafikon tada dodaje stub za ostvarene dobitke svakog perioda i jedan za njegove ostvarene gubitke, izbor računa nudi tvoje investicione račune, a ukupni iznosi ispod grafikona glase **Prihod**, **Rashodi**, **Operativni rezultat**, **Ostvareni dobici**, **Ostvareni gubici** i **Ukupan rezultat**. Podešavanje te prati preko uređaja kao i ostala podešavanja vidžeta.

![Vidžet Prihodi i rashodi](images/dashboard-income-expenses-bar.png)

---

## Grafikon neto vrednosti

Grafikon Neto vrednost prati tvoju ukupnu neto vrednost mesec po mesec, sa tekućom brojkom i njenom promenom u vremenskom okviru:

- **Imovina** -- svaki račun sa pozitivnim stanjem, plus tržišne vrednosti investicija
- **Obaveze** -- ono što duguješ na kreditnim karticama, zajmovima, hipotekama i kreditnim linijama. Račun koji je na kraju meseca u plusu (plaćen preko nule) računa se tog meseca uz imovinu
- **Neto vrednost** -- imovina minus obaveze

Podrazumevano su stubovi složeni **Po vrsti računa**, pokazujući šta svaka vrsta dodaje tvojoj neto vrednosti (ili oduzima od nje), sa samom neto vrednošću kao linijom preko njih. U podešavanjima zupčanika izaberi **Neto vrednost** za jedan pun stub po mesecu, i vremenski okvir od 1G, 2G, 5G ili 10G. Dva dugmeta u zaglavlju prebacuju na složeni prikaz udela imovine u odnosu na obaveze svakog meseca.

![Vidžet Neto vrednost](images/dashboard-net-worth.png)

Računi koje si isključio/la iz neto vrednosti se izostavljaju.

---

## Imovina i obaveze

Vidžet Imovina i obaveze poredi tvoju **tekuću ukupnu imovinu** sa tvojim **ukupnim obavezama** u vidu krofne, sa tvojom neto vrednošću unutar nje. Dok grafikon Neto vrednost prati trend, ovaj vidžet prikazuje ravnotežu između dve strane danas. U podešavanjima zupčanika izaberi da li se dve strane navode u **Oznake** pored krofne ili u **Legenda** ispod nje.

![Vidžet Imovina i obaveze](images/dashboard-assets-liabilities.png)

---

## Potrošnja po primaocima

Vidžet Potrošnja po primaocima (opciono) rangira potrošnju nakon povraćaja po primaocu u izabranom vremenskom okviru (podrazumevano: 3M). Njegov ukupan iznos uključuje primaoce van vidljivog grafikona.

![Vidžet Potrošnja po primaocima](images/dashboard-spending-by-payee.png)

---

## Trend mesečne potrošnje

Vidžet Trend mesečne potrošnje (opciono) prikazuje trend tvojih rashoda i prihoda mesec po mesec, u periodu od 6M, YTD, 1G (podrazumevano) ili 2G.

![Vidžet Trend mesečne potrošnje](images/dashboard-monthly-spending-trend.png)

---

## Prihod po izvorima

Vidžet Prihod po izvorima (opciono) razlaže tvoj prihod po kategorijama u izabranom vremenskom okviru (podrazumevano: 1G), nakon storniranja. Kada izvor ima negativan neto prihod, vidžet koristi stubove da bi njegov znak bio vidljiv.

![Vidžet Prihod po izvorima](images/dashboard-income-by-source.png)

---

## Iskorišćenost kredita

Dva opciona vidžeta prate koliko od svog raspoloživog kredita koristiš. Obuhvataju kreditne kartice i kreditne linije sa postavljenim kreditnim limitom.

- **Iskorišćenost kredita po računima** prikazuje iskorišćenost svakog računa

![Vidžet Iskorišćenost kredita po računima](images/dashboard-credit-utilization-accounts.png)

- **Ukupna iskorišćenost kredita** prikazuje tvoj zbirni iskorišćen i raspoloživ kredit

![Vidžet Ukupna iskorišćenost kredita](images/dashboard-credit-utilization-total.png)

---

## Vidžeti raspodele investicija

Tri opciona vidžeta razlažu tvoje pozicije, svaki se može filtrirati na određene investicione račune:

- **Raspodela po sektorima** -- tvoj portfolio po sektorima, uračunavajući i akcije koje držiš direktno i sektore unutar tvojih ETF-ova

![Vidžet Raspodela po sektorima](images/dashboard-sector-allocation.png)

- **Raspodela po vrsti hartije od vrednosti** -- tvoje pozicije po vrsti hartije od vrednosti (akcije, ETF-ovi, investicioni fondovi, obveznice, gotovina), ili po **Klasa imovine**, koja gleda unutar fondova i neuloženu gotovinu računa kao Gotovinu, pa njen ukupan iznos može biti veći od iznosa u prikazu po vrsti hartije od vrednosti

![Vidžet Raspodela po vrsti hartije od vrednosti](images/dashboard-security-type-allocation.png)

- **Geografska raspodela** -- tvoje pozicije po **Region**, **Berza** ili **Država**; region i berza grupišu svaku poziciju prema mestu gde je izlistana, dok država gleda unutar fondova i neuloženu gotovinu na tvojim investicionim računima računa kao **Gotovina**

![Vidžet Geografska raspodela](images/dashboard-geographic-allocation.png)

---

## Najveći ponavljajući rashodi

Vidžet Najveći ponavljajući rashodi (opciono) pronalazi rashode koji se ponavljaju i crta najveće, sa tvojim procenjenim mesečnim ukupnim iznosom unutar krofne. U podešavanjima zupčanika izaberi opseg u koji gleda unazad (od 6M do Sve), **Minimalan broj pojavljivanja** koji naplata mora da ima da bi se računala, i da li da prikazuje **Oznake** ili **Legenda**.

![Vidžet Najveći ponavljajući rashodi](images/dashboard-recurring-expenses.png)

---

## Potrošnja vikendom i radnim danima

Vidžet Potrošnja vikendom i radnim danima (opciono) deli tvoju potrošnju između vikenda i radnih dana u periodu od 1M, 3M (podrazumevano), 6M ili 1G. Prikaz **Po danima** razlaže je po danima u nedelji. Povraćaj smanjuje potrošnju na dan kada se knjiži. Kada povraćaji premašuju kupovine, pregled prikazuje iznose sa znakom na stubičnom grafikonu. Kupovine i povraćaji ostaju vidljivi kada se međusobno poništavaju.

![Vidžet Potrošnja vikendom i radnim danima](images/dashboard-weekend-weekday.png)

---

## Sankey dijagram novčanog toka

Vidžet Sankey dijagram novčanog toka (opciono) je dijagram toka za izabrani period (podrazumevano: MTD): kategorije prihoda utiču u tvoj prihod, a odlaze ka kategorijama rashoda, štednji i investicijama, otplatama duga i drugim računima, sa onim što preostane prikazanim kao nepotrošeno. Svaki deo prikazuje svoj iznos pored svog naziva; kada su potkategorije prikazane u uskoj kartici, skroluj dijagram u stranu da ga vidiš ceo. U podešavanjima zupčanika izaberi **Kategorije** ili **Potkategorije** za nivo **Detalji**, i prikaz **Dijagram** ili **Tabela**. Klikni na čvor da otvoriš njegove transakcije. Pun prikaz je izveštaj Sankey dijagram novčanog toka u [Izveštaji](reports.md).

![Vidžet Sankey dijagram novčanog toka](images/dashboard-cash-flow-sankey.png)

---

## Penzioni planovi

Vidžet Penzioni planovi (opciono) prikazuje tekuću godinu plana svakog plana koji si podesio/la u [Penzijski računi](taxes.md#retirement-accounts), onako kako stranica prikazuje skupljenu godinu: traku za svaku granicu sa onim što je iskorišćeno i što je preostalo, sa onim što bi tvoje zakazane uplate dodale do kraja prozora, ili zbir svake vrste za plan bez granica. Trougao upozorenja pored plana znači da nešto u njegovoj godini zahteva pažnju na stranici Penzijski računi, a u poslednja dva meseca prozora uplate vidžet kaže koliko je dana ostalo. Brojke svakog plana su u njegovoj sopstvenoj valuti. U podešavanjima zupčanika izaberi **Planovi** koje želiš da prikažeš; kada nijedan nije izabran, prikazuje se svaki plan, uključujući one koje kasnije kreiraš. Klikni na naslov da otvoriš Penzijski računi.

![Vidžet Penzioni planovi: demo RRSP sa svojom tekućom godinom plana, trakom za granicu odbitka i onim što će njegova zakazana uplata dodati do kraja godine](images/dashboard-retirement-plans.png)

---

## Zanimljivosti

Vidžet **Zanimljivosti** ukazuje na nešto o tvom Troškovniku, jednu činjenicu po jednu. Svakog dana prikazuje otprilike osam činjenica, izabranih iznova iz svega što Troškovnik može da kaže o tebi. Lista se menja iz dana u dan: činjenica koja se menja sa kalendarom ili sa tvojom poslednjom potrošnjom (jučerašnja potrošnja, godišnjica) prikazuje se kada ima nešto novo da kaže, a ostale se smenjuju, pa se činjenica koju si video/la vraća nakon otprilike nedelju dana. Rečenica je takođe iz dana u dan formulisana malo drugačije. Ako imaš samo nekoliko činjenica za prikaz, vidiš ih sve. Činjenice pokrivaju šest tema, svaku sa sopstvenom bojom i slikom:

- **Neto vrednost**: tvoja najviša tačka, tvoj najveći skok u jednom mesecu, tvoj najveći pad, tvoja najveća imovina, gde si bio/la pre godinu dana i prekretnice koje prelaziš.
- **Investicije**: tvoj dobitak ili gubitak, tvoj godišnji prinos, tvoja najveća pozicija, tvoj najbolji učinak i najveći pokretač poslednje trgovinske sesije.
- **Potrošnja**: juče i poslednjih sedam dana, mesec do sada u odnosu na prošli mesec, kojim tempom ide tvoj budžet, tvoja najveća skorašnja kupovina, niz dana bez potrošnje i koliko je prošlo otkako si platio/la nekom primaocu. U okviru perioda koji se menja (poslednjih 30 ili 90 dana, godina do sada, poslednjih dvanaest meseci ili sve tvoje evidencije) navodi kategoriju ili primaoca koji je odneo najviše, ponekad drugog ili trećeg po veličini, kao i mesec pre godinu dana i tvoj mesec sa najvećom potrošnjom.
- **Prihod**: u okviru perioda, koliko si od onoga što je stiglo zadržao/la, koliko je meseci završeno u plusu i tvoj najveći izvor prihoda, ponekad drugi ili treći.
- **Tvoje evidencije**: koliko transakcija sadrže tvoji registri i koliko unazad idu, koliko primalaca držiš, koliko zakazanih transakcija Troškovnik prati, tvoje predstojeće obaveze za nedelju i sledeća koja dospeva, i godišnjice tvoje prve transakcije i tvojih računa.
- **Garancije**: koliko tvojih garancija je još na snazi, koja prva ističe i odbrojavanje kada je neka pred istekom.

Brojke jedne činjenice istaknute su u rečenici. Vidžet ostaje iste veličine bez obzira na rečenicu, pa se vidžeti oko njega nikada ne pomeraju. Prelazi na sledeću činjenicu svakih 12 sekundi, pauzira dok pokazuješ na njega, a strelice ispod njega ručno prelaze kroz njih.

Lista se ponovo gradi u prvim satima svakog dana, u tvojoj vremenskoj zoni, dok je vidžet na tvojoj kontrolnoj tabli, a činjenica se iznosi samo kada je svaka brojka u njoj potpuno poznata. Predstojeće obaveze se izračunavaju tim dnevnim ponovnim građenjem, pa lista izgrađena kada prvi put otvoriš kontrolnu tablu nema nijednu do sledećeg. Ako imaš podešen [AI provajder](ai.md), on formuliše činjenice na tvom jeziku, označene sa **Napisala veštačka inteligencija na osnovu tvojih brojeva**, i može da spoji dve činjenice jedne teme u jednu rečenicu; svaka brojka i dalje dolazi iz tvojih sopstvenih podataka. Provajderu se šalju iznosi, datumi i brojevi činjenica tog dana da zna šta svaka kaže, kao i formulacija jučerašnjih rečenica da ih ne ponavlja. Nikada mu se ne šalju nazivi računa, hartija od vrednosti, kategorija, primalaca ili garancija, niti brojke iz jučerašnjih rečenica. Bez provajdera, ili ako ne odgovori, Troškovnik sam formuliše činjenice iz istih proračuna. Provajder kome se pristupa preko MCP releja ne koristi se za ovo. Da isključiš činjenice, koristi **AI zanimljivosti** u [AI podešavanjima](ai.md#ai-trivia).

## Osvežavanje podataka

Cene investicija mogu se osvežiti ručno pomoću dugmadi za osvežavanje na vidžetima Najveći pokretači, Omiljene hartije od vrednosti i Vrednost portfolija. Cene i devizni kursevi takođe se ažuriraju automatski radnim danima u 17 časova po njujorškom vremenu.
