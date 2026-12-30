# Oznake

Oznake pružaju fleksibilan, presečan način da obeležiš i organizuješ transakcije. Za razliku od kategorija (koje svakoj transakciji dodeljuju jednu klasifikaciju), oznake ti omogućavaju da na svaku transakciju ili podelu staviš više oznaka -- što olakšava praćenje pojmova koji obuhvataju više kategorija.

---

## Pregled

Oznake su oznake koje definiše korisnik, sa opcionom bojom i ikonom. One dopunjuju kategorije jer omogućavaju da grupišeš transakcije iz različitih kategorija i računa.

**Primeri upotrebe:**

| Oznaka | Svrha |
|-----|---------|
| `Vacation 2026` | Prati sve troškove jednog putovanja kroz restorane, prevoz i smeštaj |
| `Tax Deductible` | Označi rashode koji se odbijaju od poreza kroz više kategorija |
| `Reimbursable` | Označi službene troškove koje treba podneti na nadoknadu |
| `Home Renovation` | Grupiši troškove projekta kroz građevinski materijal, rad i dozvole |
| `trip:Lisbon` | [Oznaka ključ:vrednost](#keyvalue-tags): jedna vrednost ključa `trip` |

Svaka oznaka ima:

| Svojstvo | Opis |
|----------|-------------|
| **Naziv** | Naziv oznake (jedinstven po korisniku, bez razlike između velikih i malih slova) |
| **Boja** | Opciona boja za vizuelno prepoznavanje na listama i u filterima |
| **Ikona** | Opciona ikona prikazana pored naziva |

Oznake se mogu staviti na transakcije, na stavke podeljene transakcije, na zakazane transakcije i na hartije od vrednosti.

---

## Upravljanje oznakama

Idi na **Alati > Oznake** da otvoriš stranicu za upravljanje oznakama.

![Stranica Oznake: brojevi oznaka sa bojom i sa ikonom iznad liste, svaka oznaka sa svojom bojom, ikonom i brojem upotreba](images/tags-page.png)

Tri kartice na vrhu broje **Ukupno oznaka**, **Oznake sa bojom** i **Oznake sa ikonom**. **Pretraga oznaka...** sužava listu po nazivu. Lista prikazuje **Naziv** svake oznake sa njenom bojom, kao i kolone **Ikona** i **Broj** mesta koja je koriste (transakcije, stavke podele, zakazane transakcije, hartije od vrednosti, pravila i sačuvani izveštaji); klikni na zaglavlje kolone da sortiraš po njoj. Klikni na naziv oznake da vidiš njene transakcije na stranici Transakcije; klikni bilo gde drugde u redu da je izmeniš. **Izmeni** i **Obriši** nalaze se na kraju svakog reda (na telefonu pritisni i zadrži red ili klikni desnim tasterom miša).

### Kreiranje oznake

1. Klikni na **+ Nova oznaka**
2. Popuni obrazac oznake:

| Polje | Obavezno | Opis |
|-------|----------|-------------|
| **Naziv oznake** | Da | Naziv oznake (1-100 znakova, mora biti jedinstven) |
| **Boja** | Ne | **Crvena**, **Narandžasta**, **Žuta**, **Zelena**, **Tirkizna**, **Plava**, **Ljubičasta**, **Roze** ili **Siva**, ili **Bez boje** |
| **Ikona** | Ne | Izaberi ikonu za vizuelno prepoznavanje. Pretraži ceo skup ili izaberi među ikonama predloženim za naziv oznake ([kako radi izbor ikone](categories-and-payees.md#colours-and-icons)) |

3. Klikni na **Kreiraj oznaku**

![Dijalog Nova oznaka sa nazivom u obliku ključ:vrednost, izabranom bojom i ikonom](images/tags-form.png)

### Izmena oznake

Klikni na **Izmeni** u redu oznake (ili na sam red) da promeniš njen naziv, boju ili ikonu, a zatim klikni na **Ažuriraj oznaku**. Preimenovanje oznake ažurira je na svim povezanim transakcijama.

### Brisanje oznake

Klikni na **Obriši** u redu oznake i potvrdi. Kada se oznaka koristi, potvrda navodi na koliko transakcija; oznaka se sa njih uklanja, a same transakcije se inače ne menjaju. Potvrda navodi i stavke poreskog obrasca kategorije koje zahtevaju oznaku (pogledaj [Stavke poreskog obrasca](categories-and-payees.md)): oznaka se uklanja i sa njih, a stavka koja ostane bez zahtevane oznake ponovo obuhvata sve transakcije. Poništavanje brisanja vraća oznaku na te stavke. Oznaka koju još navodi [pravilo](rules.md) ili sačuvani izveštaj ne može se obrisati: Troškovnik ne otvara potvrdu, a dijalog kaže da oznaku nije moguće obrisati, sa brojem za svaku vrstu i vezom do mesta gde ih možeš videti (**Pravila** ili **Izveštaji**). Prvo ukloni oznaku sa tih mesta, pa je ponovo obriši. Ista provera važi i kada se AI asistent zatraži da obriše oznaku.

---

## Označavanje transakcija

### Dodavanje oznaka transakciji

1. Otvori obrazac transakcije (nova ili postojeća)
2. U polju **Oznake** izaberi jednu ili više oznaka iz padajuće liste. Oznake koje si najskorije koristio navedene su prve. Ako koristiš [oznake ključ:vrednost](#a-field-for-each-key), svaki ključ ima sopstveno polje iznad.
3. Sačuvaj transakciju

Oznake se pojavljuju kao obojeni čipovi u obrascu transakcije, sa nazivom i bojom oznake, i kao čipovi u redu transakcije u registru.

### Oznake na podeljenim transakcijama

Kada je transakcija podeljena na više kategorija, svaki red podele može imati sopstveni skup oznaka. To omogućava precizno označavanje -- na primer, označavanje samo poslovnog dela kupovine mešovite namene kao "Reimbursable."

1. Otvori uređivač podele
2. Svaki red podele ima sopstvenu padajuću listu **Oznake**
3. Izaberi oznake za pojedinačne podele po potrebi

### Pravljenje oznake u hodu

Ako ti treba nova oznaka dok unosiš transakciju, možeš da je napraviš bez napuštanja obrasca:

1. U padajućoj listi Oznake klikni na **Kreiraj novu oznaku...**
2. Unesi naziv oznake, opcionu boju i ikonu
3. Sačuvaj oznaku -- odmah je dostupna i izabrana

Isto je moguće u obrascu zakazane transakcije i u obrascu hartije od vrednosti.

### Označavanje više transakcija odjednom

Izaberi nekoliko transakcija na stranici Transakcije i upotrebi grupno ažuriranje da im sve dodeliš iste oznake u jednom koraku. Grupno ažuriranje zamenjuje oznake koje su transakcije imale. Dok filter navodi podeljenu transakciju po nekim njenim stavkama (filter po kategoriji, oznaci ili izveštaju, ili pretraga), oznake dobijaju te stavke, a ne cela podela; pogledaj [Transakcije](transactions.md).

---

## Oznake na zakazanim transakcijama

Zakazane transakcije (obaveze i uplate) podržavaju oznake. Kada se zakazana transakcija knjiži automatski ili ručno, oznake se prenose na nastalu transakciju.

1. Otvori obrazac zakazane transakcije
2. Izaberi oznake u polju **Oznake**
3. Kada se transakcija knjiži, oznake se primenjuju automatski

Ovo je korisno za označavanje ponavljajućih transakcija -- na primer, označavanje mesečne članarine za teretanu kao "Health" bez potrebe da pamtiš da označiš svako knjiženo ponavljanje.

---

## Oznake i pravila

[Pravila](rules.md) (**Alati > Pravila**) automatski popunjavaju oznake, kategorije i primaoce kada se transakcija kreira ili uveze. Pravilo ima tri dela: **Kada** se izvršava (transakcija je kreirana, uvezena ili oboje), **Ako** transakcija odgovara njegovim uslovima (primalac, iznos, račun, dan u mesecu, opis, oznake i drugo) i **Onda** šta menja.

Oznake učestvuju na obe strane pravila:

- **Dodaj oznake** i **Ukloni oznake** su radnje: na primer, pravilo koje dodaje `Coffee run` svakoj transakciji sa Tim Hortons ili Starbucks.
- **Oznake** je uslov, sa **ima bilo koju od**, **ima sve od** i **nema nijednu od**: na primer, pravilo koje postavlja kategoriju na svaku transakciju označenu sa `Reimbursable`.

![Pravilo u uređivaču pravila koje označava kupovine u kafićima: kada se transakcija kreira ili uveze, ako je njen primalac Tim Hortons ili Starbucks, postavi kategoriju i dodaj oznaku Coffee run](images/tags-rule-editor.png)

Druge radnje postavljaju kategoriju, primaoca ili opis, ili traže AI pregled; pravilo nikada ne menja iznos niti premešta novac. **Testiraj pravilo** u uređivaču navodi postojeće transakcije koje odgovaraju uslovima pre nego što sačuvaš, a **Pokreni na postojećim transakcijama** primenjuje sačuvano pravilo na transakcije koje već imaš, uz mogućnost poništavanja. Pravila se izvršavaju redosledom sa liste, a **Zaustavi obradu ostalih pravila** sprečava kasnija pravila da diraju transakciju koju je ovo pravilo obuhvatilo. Pravilo koje koristi oznaku koju kasnije obrišeš označeno je kao nevažeće dok ga ne popraviš.

---

## Oznake KLJUČ:VREDNOST

Oznake razumeju konvenciju imenovanja **`ključ:vrednost`**. Nazovi oznaku `country:poland`, `strategy:dividend` ili `account-owner:sam` i Troškovnik deo pre dvotačke tretira kao **ključ**, a deo posle kao njegovu **vrednost**. Nema migracije ni posebnog modela podataka -- to je samo konvencija koja se čita iz naziva oznake, pa svaka oznaka imenovana na ovaj način odmah radi, a oznake bez dvotačke ponašaju se potpuno isto kao ranije.

Grupisanje oznaka pod zajedničkim ključem omogućava ti da presečeš podatke po vrednostima tog ključa -- na primer, označi nekoliko hartija od vrednosti sa `country:poland`, `country:canada` i `country:usa`, pa prikaži grafikonom kako se tvoj portfolio deli po zemljama.

### Polje za svaki ključ

Kada tvoje transakcije nose oznake `ključ:vrednost`, obrazac transakcije prikazuje po jednu padajuću listu za svaki ključ, jednu pored druge, nazvanu po ključu i sa samo vrednostima tog ključa. Sa `Cost Centre:Family` i `Project:Holiday Japan`, na primer, biraš **Family** pod **Cost Centre** i **Holiday Japan** pod **Project**, umesto da tražiš oba u jednoj dugačkoj listi.

![Obrazac Nova transakcija sa poljem za svaki ključ oznake: Cost Centre postavljen na Family, Project otvoren sa sopstvenim vrednostima i Vehicle, iznad polja Oznake](images/tags-key-fields.png)

- Ništa ne treba uključivati. Ključ dobija svoje polje čim je jedna njegova oznaka na transakciji koja nije poništena i čiji je datum danas ili ranije. Do tada, i za ključ koji koristiš samo na hartijama od vrednosti, njegove oznake ostaju u polju **Oznake**.
- Svako polje prima više vrednosti, a izbor u jednom nikada ne menja drugo.
- Polje **Oznake** zadržava sve ostale oznake i tu praviš novu pomoću **Kreiraj novu oznaku...**. Nova oznaka kao što je `Project:Rome` zatim se pojavljuje, izabrana, u polju **Project**.
- U liniji za unos u stilu MS Money u registru, polja stoje jedno ispod drugog, svako sa svojim ključem pored sebe.
- Ako nemaš nijednu oznaku `ključ:vrednost`, obrazac ima samo polje **Oznake**, kao ranije.

Stavke podele, zakazane transakcije i grupno ažuriranje zadržavaju jednu listu oznaka.

### Raspodela portfolija po ključu

Na stranici [Investicije](investments.md#asset-allocation), grafikon **Raspodela imovine** dobija režim grupisanja **Po ključu** kada tvoje pozicije nose oznake `ključ:vrednost`. Izaberi ključ (npr. `country` ili `strategy`) i grafikon prikazuje **podelu vrednosti portfolija po vrednostima tog ključa**, pri čemu se pozicije bez tog ključa slivaju u traku bez oznake.

### Filtriranje transakcija po ključu oznake

Filteri transakcija mogu da se podudaraju sa **ključem** oznake umesto sa određenom oznakom. Otvori **Ključ oznake** u panelu filtera i izaberi **Ključ oznake** (ili **Bilo koji (bez filtera po ključu)**), a zatim **Uslov**:

| Uslov | Podudara se sa |
|-----------|---------|
| **Ima vrednost** | Svaka oznaka sa tim ključem, bez obzira na vrednost |
| **Nema vrednost** | Transakcije bez oznake koja koristi taj ključ |
| **Vrednost sadrži** | Vrednost ključa sadrži tekst koji upišeš |
| **Vrednost ne sadrži** | Vrednost ključa ne sadrži tekst koji upišeš |

Filteri po ključu obuhvataju i redove podele, pa se stavka podele označena sa `project:reno` pronalazi na isti način kao cela transakcija.

### Razlaganje izveštaja po ključu

**Prihodi i rashodi** i **Novčani tok** imaju listu **Ključ oznake**: izaberi ključ i izveštaj prikazuje iznos za svaku njegovu vrednost, plus **Bez oznake**. Sa **Uključi prenose sa oznakom**, prenosi koji nose ključ (na primer novac podignut sa štednog računa za putovanje) pojavljuju se kao sopstveni iznos i nikada se ne računaju kao prihod ili rashod. Red označen sa više od jedne vrednosti pod ključem računa se u svaku od njih, pa udeli po vrednostima mogu da se zbiraju na više od 100%.

Na [stranici detalja](categories-and-payees.md#category-detail-page) kategorije, panel **Raspodela po oznakama** deli potrošnju kategorije po vrednostima ključa koji izabereš.

---

## Filtriranje po oznakama

Oznake su povezane sa panelom filtera transakcija, što ti omogućava da pronađeš sve transakcije sa određenim oznakama.

![Stranica Transakcije filtrirana na jednu oznaku, sa čipom oznake iznad liste](images/tags-filtered-transactions.png)

### Filtriranje na listi transakcija

1. Klikni na **Filteri** na stranici Transakcije i otvori **Oznake**, ili upiši naziv oznake u polje za pretragu i izaberi je sa liste
2. Označi jednu ili više oznaka
3. Lista transakcija se ažurira i prikazuje samo transakcije (ili podele) koje odgovaraju izabranim oznakama

Filteri oznaka rade zajedno sa drugim filterima (računi, kategorije, primaoci, period, pretraga). Oznake koje si izabrao pojavljuju se u čipu **Oznake** pored dugmeta **Filteri**.

Polje za pretragu razume i oznake: `tag:lisbon` pronalazi transakcije sa oznakom čiji naziv sadrži "lisbon", a `has:tag` pronalazi transakcije koje nose bilo koju oznaku.

### Brzo filtriranje po oznaci

Na računaru su oznake prikazane u redovima transakcija klikabilne. Klikni na oznaku direktno na listi transakcija da odmah filtriraš listu na sve transakcije sa tom oznakom. Na mobilnom uređaju dodirni transakciju i izaberi oznaku iz liste radnji da primeniš isti filter.

### Oznake u izveštajima

Oznake se mogu koristiti u [prilagođenim izveštajima](reports.md#custom-report-builder): filtriraj izveštaj na transakcije sa izabranim oznakama, grupiši ga po **Oznaka** ili prikaži kolonu **Oznaka** -- na primer, ukupna potrošnja označena sa "Vacation 2026" razložena po kategorijama. Nekoliko ugrađenih izveštaja, među njima Potrošnja po kategorijama, Prihodi po izvoru i Budžet i ostvarenje, mogu takođe da računaju prenose sa oznakom kao raspoloživa sredstva.
