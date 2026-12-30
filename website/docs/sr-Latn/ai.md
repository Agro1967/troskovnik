# AI
Troškovnik uključuje AI asistenta koji može da odgovara na pitanja o tvojim finansijama postavljena prirodnim jezikom, da generiše uvide o tvojim navikama u potrošnji i da se integriše sa spoljnim AI klijentima preko Model Context Protocol (MCP). Donosiš sopstveni API ključ -- Troškovnik podržava Anthropic Claude, OpenAI, Ollama (lokalni ili Ollama Cloud) i bilo kog provajdera kompatibilnog sa OpenAI -- ili sopstvenu AI pretplatu preko [MCP releja](#mcp-relay).

---

## Podešavanje AI-ja

Pre korišćenja AI funkcija potreban ti je bar jedan podešen AI provajder -- ili centralni provajder koji podesi administrator, ili lični provajder koji podesiš sam/a.

### Centralni AI provajder

Administrator može da podesi zajedničkog AI provajdera na nivou servera, tako da svi korisnici imaju pristup AI funkcijama bez sopstvenih API ključeva. To se radi postavljanjem promenljivih okruženja na serveru.

| Promenljiva | Opis |
|----------|-------------|
| `AI_DEFAULT_PROVIDER` | Tip provajdera: `anthropic`, `openai`, `ollama` ili `openai-compatible` |
| `AI_DEFAULT_API_KEY` | API ključ za provajdera |
| `AI_DEFAULT_MODEL` | Nije obavezno -- konkretan model koji se koristi (u suprotnom se koristi podrazumevani model provajdera) |
| `AI_DEFAULT_BASE_URL` | Nije obavezno -- prilagođeni osnovni URL za provajdere kompatibilne sa OpenAI ili Ollama provajdere |

Na primer, u tvom `.env` fajlu:

```
AI_DEFAULT_PROVIDER=anthropic
AI_DEFAULT_API_KEY=sk-ant-...
```

Kada je centralni provajder podešen, svi korisnici mogu odmah da koriste AI asistenta i finansijske uvide, a **AI podešavanja** kažu *"Dostupan je sistemski podrazumevani AI provajder"*. Korisnici koji podese sopstvenog provajdera koriste ličnog provajdera umesto centralnog.

Koliko posla centralni provajder sme da obavi da odgovori na jedno pitanje podešava se pomoću `AI_QUERY_MAX_ITERATIONS` (podrazumevano 10), `AI_QUERY_MAX_TOOL_CALLS` (20), `AI_QUERY_TIMEOUT_MINUTES` (20), `AI_QUERY_MAX_INPUT_TOKENS` (200.000) i `AI_QUERY_MAX_TOOL_RESULT_CHARS` (50.000). `AI_QUERY_MAX_OUTPUT_TOKENS` (4.096; bez ograničenja za Ollama) određuje najduži odgovor koji njegov model sme da napiše, za uvide, prognoze i zanimljivosti kao i za asistenta. Lični provajder određuje sopstvena ograničenja u svom obrascu (vidi [Ograničenja upita](#query-limits)).

### Dodavanje provajdera

1. Idi na **Podešavanja > AI podešavanja**
2. Klikni na **Dodaj provajdera**
3. Izaberi tip u polju **Provajder**, i po želji mu daj **Prikazani naziv**
4. Unesi svoj **API ključ** (nije potreban za Ollama ni za MCP relej)
5. Po želji izaberi konkretan **Model** (ili ga ostavi praznim za podrazumevani) i unesi **Osnovni URL** za Ollama ili provajdera kompatibilnog sa OpenAI
6. Podesi njegov **Prioritet**
7. Klikni na **Dodaj provajdera**

![Stranica AI podešavanja sa podešenim provajderom i sažetkom korišćenja](images/ai-settings.png)

![Obrazac Dodaj AI provajdera](images/ai-provider-form.png)

Možeš da podesiš više provajdera (do 10 podrazumevano; `AI_MAX_PROVIDERS_PER_USER` to menja) i da im dodeliš nivoe prioriteta: manji broj je veći prioritet. Troškovnik će preći na sledećeg provajdera ako primarni nije dostupan.

Kartica svakog provajdera prikazuje njegovo stanje (**Aktivan** ili **Neaktivan**), prioritet, model, maskirani ključ i sve cene, sa dugmadima **Isključi** / **Uključi**, **Izmeni** i **Obriši**. Brisanjem provajdera briše se i njegov sačuvani API ključ. Kada `ENCRYPTION_KEY` nije podešen na serveru, provajderi u oblaku ne mogu da se dodaju, jer njihovi API ključevi ne bi mogli bezbedno da se čuvaju; Ollama i dalje radi.

### Podržani provajderi

| Provajder | Podrazumevani model | Opis |
|----------|---------------|-------------|
| **Anthropic (Claude)** | claude-sonnet-5-6 | Claude modeli preko Anthropic API-ja |
| **OpenAI (GPT)** | gpt-4o | GPT modeli preko OpenAI API-ja |
| **Ollama (Local)** | (podešava korisnik) | Lokalni, samostalno hostovani modeli -- tvoji podaci nikad ne napuštaju tvoj računar. Usmeri njegov **Osnovni URL** na svoj Ollama server, na primer `http://localhost:11434` (vidi napomenu ispod). |
| **Ollama Cloud** | (podešava korisnik) | Modeli koje hostuje Ollama, sa API ključem. Nazivi modela moraju da sadrže sufiks `-cloud` (na primer `gpt-oss:20b-cloud`). |
| **OpenAI-Compatible** | (podešava korisnik) | Bilo koji API koji prati OpenAI format (Groq, Together, LM Studio itd.) |
| **MCP Relay** | -- | Odgovara na upite u četu pomoću tvog sopstvenog MCP agenta i pretplate umesto modela na serveru (vidi [MCP relej](#mcp-relay)) |

Za provajdere kompatibilne sa OpenAI možeš da postaviš prilagođeni **Osnovni URL** koji pokazuje na željenu adresu.

> [!NOTE]
> Privatni ili lokalni osnovni URL (`localhost`, `192.168.x.x`, naziv kontejnera) radi samo za administratora, ili kada operater servera navede tu adresu u `AI_PRIVATE_BASE_URL_ALLOWLIST`. U suprotnom provajder mora da koristi javnu adresu. Ovo sprečava bilo kog registrovanog korisnika da natera server da poziva mašine u sopstvenoj mreži.

### Testiranje veze

Klikni na **Testiraj** pored polja **Model** dok dodaješ ili menjaš provajdera, ili na **Testiraj** na kartici sačuvanog provajdera, da proveriš da li tvoj API ključ i podešavanja rade. Test šalje minimalan zahtev provajderu i prijavljuje *"Veza je uspešna. Model ... je spreman."*, da model nije dostupan kod ovog provajdera, ili grešku koju je provajder vratio.

### Cene

Pod **Cene (opciono)** unesi objavljene cene svog provajdera, **Cena ulaza / 1M tokena** i **Cena izlaza / 1M tokena**, i **Valuta cene** u kojoj su izražene. Koriste se samo da prikažu procenjeni trošak na tabli [Korišćenje](#usage-tracking); ostavi ih praznim da preskočiš procene troška. Kada se valuta cene razlikuje od tvoje podrazumevane valute, procena se pretvara pomoću tvojih sačuvanih kurseva.

### Ograničenja upita

Pod **Ograničenja upita (opciono)** odlučuješ koliko posla ovaj provajder sme da obavi da odgovori na jedno pitanje. Ostavi polje prazno da se koristi prikazana podrazumevana vrednost.

| Ograničenje | Podrazumevano | Šta ograničava |
|-------|---------|----------------|
| **Koraci analize** | 10 | Prolazi kroz petlju pozivanja alata. Manji lokalni model obično troši jedan korak po pretrazi, pa prvo povećaj ovo ako se asistent često zaustavlja prerano. |
| **Pretrage podataka** | 20 | Ukupan broj pretraga koje asistent sme da napravi dok odgovara na jedno pitanje |
| **Vremensko ograničenje (minuti)** | 20 | Vremenski budžet za jedno pitanje. Povećaj ga za sporo lokalno izvršavanje. |
| **Ulazni tokeni** | 200.000 | Ukupan broj ulaznih tokena kroz sve korake -- glavna kontrola troška za plaćenog provajdera |
| **Veličina rezultata (znakova)** | 50.000 | Koliko rezultata jedne pretrage model vidi pre nego što se skrati |
| **Maks. izlaznih tokena** | 4.096 (bez ograničenja za Ollama i Ollama Cloud) | Najduži odgovor koji model sme da napiše, uključujući sve razmišljanje. Povećaj ga za modele koji razmišljaju pre odgovora. Važi i za uvide, prognoze i zanimljivosti. |

### Plutajući čet balon

**Plutajući čet balon**, ispod spiska provajdera u **AI podešavanjima**, stavlja dugme za čet na svaku stranicu, tako da asistenta možeš da pitaš sa bilo kog mesta. Otvara se kao panel (donji list na telefonu) koji možeš da proširiš na ceo ekran. Isključen je dok ga ne uključiš, a nudi se čim je AI provajder dostupan.

### AI zanimljivosti

**AI zanimljivosti**, ispod plutajućeg čet balona u **AI podešavanjima**, popunjavaju [vidžet Zanimljivosti](dashboard.md#trivia) na kontrolnoj tabli činjenicama o tvom novcu i tvojim zapisima: neto vrednosti, investicijama, potrošnji, prihodima, tvojim registrima i garancijama. Svaki dan se prikazuje oko osam činjenica, a spisak se menja svakog jutra. Dodaj vidžet pomoću zupčanika **Prilagodi** na kontrolnoj tabli, sa **Dodaj vidžet**, pa klikni na **Gotovo**. Podešavanje je podrazumevano uključeno, sa AI provajderom ili bez njega. Isključi ga i vidžet to kaže, ništa se ne pravi za njega svaki dan, i nijedan AI provajder se o tome ne pita.

Sa provajderom, model formuliše činjenice dana. Šalju mu se iznosi, datumi i brojevi tih činjenica, nikad nazivi računa, hartija od vrednosti, kategorija, primalaca ni garancija, kao i rečenice koje je napisao dan ranije da se ne bi ponavljao. Može da spoji dve činjenice iste teme u jednu rečenicu. Provajder dostupan preko MCP releja se nikad ne koristi. Bez provajdera, Troškovnik sam formuliše činjenice.

---

## AI asistent

AI asistent ti omogućava da postavljaš pitanja o svojim finansijama običnim jezikom. Koristi pozivanje alata da upita tvoje stvarne finansijske podatke i vrati tačne odgovore sa navedenim izvorom.

### Postavljanje pitanja

1. Idi na **AI > AI asistent** (ili otvori plutajući čet balon)
2. Ukucaj pitanje u polje za čet. Pritisni **Enter** da pošalješ, **Shift+Enter** za novi red.
3. Asistent prenosi svoj odgovor u realnom vremenu, prikazujući svaku pretragu koju pravi usput

![Stranica AI asistent sa predloženim pitanjima](images/ai-chat.png)

Razgovor se čuva u tvom pregledaču, pa je i dalje tu kada se vratiš; **Obriši razgovor** počinje novi. Bez ijednog podešenog provajdera stranica kaže *"AI nije podešen"* i vodi na podešavanja.

**Primeri pitanja:**

- "Koliko sam potrošio/la na namirnice prošlog meseca?"
- "Koje su mojih 5 najvećih kategorija rashoda ove godine?"
- "Uporedi moju potrošnju ovog meseca sa prošlim"
- "Kakvo je kretanje moje neto vrednosti u poslednjih 6 meseci?"
- "Koliko još mogu da potrošim ovog meseca u okviru budžeta?"
- "Kako izgledaju moji prihodi po kategorijama?"
- "Kako da poništim podelu?"

Na pitanja o korišćenju samog Troškovnika (kako nešto da uradiš, gde je neko podešavanje, šta neka cifra znači) odgovara se iz ovog uputstva. Asistent ga pretražuje, odgovara na osnovu odeljaka koje nađe i povezuje svaki koji je koristio, da bi mogao sam/a da pročitaš korake. Ako nijedan odeljak uputstva ne pokriva pitanje, to kaže umesto da nagađa.

Asistent ima pristup sledećim finansijskim alatima:

| Alat | Opis |
|------|-------------|
| **Spisak transakcija** | Pretraga i sažimanje transakcija pomoću filtera |
| **Spisak računa** | Stanja računa i neto vrednost, sa stranim računima pretvorenim u tvoju podrazumevanu valutu |
| **Spisak kategorija**, **Spisak primalaca** i **Spisak oznaka** | Tvoje stablo kategorija, primaoci i [oznake](tags.md) (sa brojem korišćenja svake oznake) |
| **Poređenje perioda** | Poredi dva vremenska perioda. Grupisanja po kategoriji i primaocu uključuju istu potrošnju; povraćaji mogu ostaviti nulu ili negativnu potrošnju za primaoca. |
| **Pravljenje izveštaja** | Ugrađeni izveštaj: potrošnja po kategoriji ili primaocu, prihodi naspram rashoda, trendovi, odstupanja, poređenje meseci, istorija neto vrednosti, Poreski pregled za poresku godinu |
| **Stanje budžeta** | Trenutni budžet naspram stvarne potrošnje |
| **Predstojeće obaveze** | Zakazane obaveze i uplate |
| **Sažetak portfolija**, **Investicione transakcije**, **Kapitalni dobici** | Pozicije, učinak, trgovanja i ostvareni dobici |
| **Garancije** | Tvoje [garancije](warranties.md) i kada ističu |
| **Izračunavanje** | Aritmetika nad zadatim vrednostima, uključujući pretvaranje iznosa između valuta po kursu na određeni datum |
| **Crtanje grafikona** | Crta grafikon u četu |
| **Pretraga pomoći** | Pretražuje ovo uputstvo da vidi kako Troškovnik radi i povezuje odeljke koje je našla |

### Predloženi upiti

Stranica AI prikazuje dugmad sa predloženim upitima da brzo počneš: **Mesečna potrošnja**, **Najveće kategorije**, **Stanja računa**, **Poređenje meseci**, **Kretanje neto vrednosti** i **Stopa štednje**.

### Grafikoni i vizualizacije

Kada asistent vrati podatke koji se pogodno prikazuju vizuelno, grafikon se prikazuje direktno u četu. Na primer, upit o potrošnji po kategorijama može da prikaže stubičasti ili kružni grafikon uz tekstualni odgovor. Grafikon može da se preuzme kao PNG, a tabela kao CSV. Stubičasti grafikoni i vremenske serije čuvaju vrednosti sa znakom, uključujući negativnu neto potrošnju posle povraćaja. Kružni grafikoni zahtevaju nenegativne isečke.

### Veze ka stavkama

Kada asistent po imenu pomene jedan od tvojih računa, kategorija, primalaca ili transakcija, to ime se prikazuje kao veza na koju se može kliknuti u aplikaciji. Klik te vodi pravo na tu stavku -- ili na spisak transakcija filtriran na nju -- tako da jednim klikom možeš da pređeš sa odgovora na zapise iza njega. Iste veze se pojavljuju na [karticama uvida](#financial-insights).

### Pravljenje izmena

Pored odgovaranja na pitanja, asistent može da pravi izmene u tvoje ime -- pravi, menja i briše transakcije, prenose, primaoce, oznake, kategorije, [poreske obrasce i njihove linije](taxes.md#tax-forms-and-lines), hartije od vrednosti, investicione transakcije i pravila za transakcije (**Alati > Pravila**), menja kategoriju transakcije, dodaje ili uklanja oznake na transakcijama i pokreće pravilo nad postojećim transakcijama.

Dodavanje ili uklanjanje oznaka na transakciji zadržava sve druge oznake koje nosi i ne menja ništa drugo na njoj; kod prenosa menjaju se obe strane. Naziv za koji još nemaš oznaku pravi se kada odobriš karticu, a kartica ga označava kao novi. Kada asistent prepravlja linije podeljene transakcije, svaka linija zadržava oznake linije koju zamenjuje. Asistent takođe može da doda ili ukloni oznake na jednoj liniji podeljene transakcije bez diranja njenih iznosa ili kategorija. Kada je ta linija prenos na drugi račun, odgovarajuća transakcija na tom računu dobija istu izmenu, a kartica imenuje taj račun. Poništavanje vraća tačno one oznake koje je izmena dotakla, na liniji i na drugom računu.

Primaoci uvezeni iz banke često stižu kao jedan primalac po filijali ili broju prodavnice (`ROSSMANN 09`, `ROSSMANN 11`, `www.rossmann.pl`). Zatraži od asistenta da ih spoji u jednog primaoca i da mu dâ podrazumevanu kategoriju. Kartica spajanja imenuje primaoca koji se briše, primaoca koji ostaje i koliko se transakcija, pravila i prilagođenih izveštaja prenosi na njega, i kaže da li se spojeno ime čuva kao alias, tako da kasniji uvozi tog imena završavaju kod primaoca koji je ostao. Izmena primaoca može takođe da doda ili ukloni [aliase](categories-and-payees.md#payee-aliases) i da primeni podrazumevanu kategoriju na postojeće nekategorizovane transakcije tog primaoca; njegova kartica prikazuje aliase i na koliko transakcija se primenjuje kategorija. Spajanje briše primaoca, a primena kategorije na postojeće transakcije menja mnoge od njih, pa se MCP klijentu koji ne može da ti prikaže dijalog za potvrdu odbija jedno i drugo, kao što mu se odbija brisanje ili izmena više stavki. Dok je uključeno **Zaključaj usaglašene transakcije**, usaglašene transakcije ne dobijaju kategoriju.

Asistent može da prikaže tvoje [poreske obrasce i linije](taxes.md#tax-forms-and-lines), napravi obrazac zajedno sa njegovim linijama, preimenuje obrazac ili promeni njegov opis ili jurisdikciju, doda, izmeni ili obriše liniju, i obriše obrazac. Linija se imenuje svojim brojem, nazivom, ili oboje, kao `33099 Medical expenses`. Kartica brisanja kaže koliko linija ide sa obrascem i koliko kategorija gubi obrazac ili liniju, i koliko vrsta doprinosa za penzijski plan, kada ih ima; te kategorije zadržavaju svoje druge obrasce i linije i sve ostalo, a vrste zadržavaju svoj poreski tretman. Da bi kategoriju prijavio/la na obrascu ili liniji, zatraži od asistenta da promeni kategoriju.

Asistent može da pravi, menja i briše tvoje [kategorije](categories-and-payees.md) sa svim podešavanjima koje ima dijalog kategorije: naziv i nadređenu kategoriju, tip, opis, boju i ikonu, automatski znak, grupu kategorija, **Oznaka (budžetiranje i trendovi)**, skraćenicu i poreska podešavanja, uključujući dodavanje ili uklanjanje linija poreskog obrasca i kopiranje poreskih podešavanja na potkategorije. Imenuj potkategoriju zajedno sa nadređenom, kao `Bills: Cell Phone`, kada dve kategorije dele naziv. Kartica izmene prikazuje samo ono što se menja; brisanje grupe ili oznake umesto toga prikazuje da se preuzima ona iz nadređene kategorije. Asistent ne pravi grupe kategorija ni poreske obrasce umesto tebe: prvo zatraži obrazac, ili napravi grupu na stranici Kategorije. Kategorija sa potkategorijama ne može da se obriše, a ona koja se još koristi traži mesto za svoje transakcije, drugu kategoriju ili Bez kategorije; kartica kaže koliko zapisa se premešta i gde. Premeštanje kategorije, promena njenog tipa i kopiranje poreskih podešavanja na njene potkategorije menjaju i potkategorije (promena tipa kaže koliko ih preuzima novi tip), pa se MCP klijentu koji ne može da ti prikaže dijalog za potvrdu odbijaju, kao što mu se odbija brisanje.

Kada investiciona transakcija ne može da se izmeni zato što je njena gotovinska strana podeljena na linije (vidi [Ukidanje podele podeljene gotovinske transakcije](investments.md#un-splitting-a-split-cash-transaction)), zatraži od asistenta da ukine podelu. Njegova kartica navodi svaku liniju koja nestaje, imenuje račun čija transakcija nestaje sa svakom linijom prenosa i prikazuje iznos, koji se ne menja. Kartica je uklanjanje, pa se MCP klijentu koji ne može da ti prikaže dijalog za potvrdu odbija, kao što mu se odbija brisanje.

Asistent takođe može da prikaže tvoje hartije od vrednosti, sve ili samo aktivne ili deaktivirane, i da deaktivira ili ponovo aktivira hartiju od vrednosti. Kao na stranici Hartije od vrednosti, hartija od vrednosti se deaktivira tek kada nijedan račun ne drži nijedan njen udeo; asistent ti to kaže umesto da priprema karticu.

Asistent takođe može da zabeleži kupovinu plaćenu u drugoj valuti, na način kako to radi obrazac transakcije. Reci mu šta si platio/la (recimo EUR 100) i, ako znaš, koliko je naplaćeno tvom računu (USD 110) ili koliki je kurs. Sa datim naplaćenim iznosom izračunava kurs; sa datim kursom izračunava iznos, uključujući naknadu računa za stranu transakciju ako je ima; bez ičega od toga koristi tržišni kurs za taj datum. Ako se naplaćeni iznos i kurs ne slažu, kaže ti to umesto da menja bilo koji od njih. Kartica prikazuje šta si platio/la i kurs, i kaže odakle kurs potiče. Isto važi pri izmeni transakcije: iznos naplaćen tvom računu ostaje kakav jeste dok ne promeniš njega ili kurs, a zahtev da se transakcija zabeleži u sopstvenoj valuti računa uklanja strani iznos. Prenosi između računa u različitim valutama umesto toga uzimaju kurs ili primljeni iznos.

Ništa se ne čuva dok to ne odobriš. Svaka predložena izmena prikazuje se kao kartica za potvrdu na ekranu koja pokazuje tačno šta bi bilo upisano, a ti je **Odobri** ili **Otkaži**:

- **1-5 stavki** -- svaka stavka dobija sopstvenu karticu za potvrdu.
- **6 ili više stavki** (do 25) -- serija se grupiše u jednu zbirnu karticu za potvrdu koju odobravaš ili odbijaš u celini (**Odobri sve**). Zatraži "pojedinačno" razmatranje da dobiješ jednu karticu po stavci bez obzira na broj.

Kartica takođe kaže šta bi tvoja pravila uradila sa novom transakcijom, upozorava kada izmena dotiče usaglašenu transakciju, i ističe ako se predugo ostavi (zatraži ponovo da pokušaš).

### Prilozi

Fajlove možeš da priložiš uz poruku u četu dugmetom **Dodaj prilog**, ili da ih prevučeš na čet. Podržani tipovi su slike (PNG, JPEG, GIF, WebP), PDF, CSV i običan tekst -- do **5 fajlova po poruci**, svaki do **5 MB** i **20 MB** ukupno. Iz PDF-ova se izvlači tekst da asistent može da pročita njihov sadržaj. Na telefonu, fajl podeljen u instaliranu aplikaciju Troškovnik može da se pošalje pravo asistentu.

### Pomeranje čet panela

Na računaru, plutajući čet panel može da se pomera po svom zaglavlju: prevuci ga, pomeri strelicama na tastaturi, ili klikni da skoči u sledeći ugao. Njegov položaj se pamti po uređaju. **Proširi na ceo ekran** i **Skupi u panel** prebacuju između dve veličine.

![Plutajući čet panel otvoren preko stranice](images/ai-chat-panel.png)

---

## Finansijski uvidi

AI u Troškovniku svakodnevno automatski analizira tvoje finansijske podatke i generiše uvide na osnovu kojih možeš da delaš. Uvidi se pojavljuju na stranici **AI > Uvidi** (**Uvidi u potrošnju**) i ističu obrasce, odstupanja i prilike koje bi inače mogao/la da propustiš.

Ukupne potrošnje i ponavljajuće naplate isključuju promene vrednosti fizičke imovine. Ako podela sadrži kupovinu i procenu, kupovina se i dalje računa.

![Stranica Uvidi u potrošnju](images/ai-insights-page.png)

Stranica prikazuje koliko je uvida aktivno i koliko je upozorenja i opomena, i omogućava da suzis spisak po **Tip** i **Ozbiljnost**. **Prikaži odbačene** vraća one koje si odbacio/la, a **Osveži uvide** ponovo analizira tvoje podatke na zahtev.

### Vrste uvida

| Tip | Opis | Ozbiljnost |
|------|-------------|----------|
| **Odstupanje** | Neuobičajena potrošnja -- znatno veća od tvog istorijskog proseka za kategoriju | Opomena / Upozorenje |
| **Trend** | Trajan porast ili pad potrošnje tokom 3+ meseca | Informacija / Opomena |
| **Pretplata** | Ponavljajuća naplata kojoj se promenila cena ili prilika za objedinjavanje | Informacija |
| **Tempo budžeta** | Na dobrom si putu da premašiš svoj budžet za tekući period | Opomena |
| **Sezonsko** | Otkriveni sezonski obrasci potrošnje (npr. praznični meseci, godišnja obnavljanja) | Informacija |
| **Nova ponavljajuća** | Novootkrivena ponavljajuća naplata koja ranije nije bila označena | Informacija |

![AI uvidi](images/ai-insights.png)
<!-- Screenshot: The insights panel showing several insight cards with severity badges and descriptions -->

Uvidi se generišu ponovo svakog dana. Po korisniku se čuva najviše 50 uvida, a svaki uvid ističe posle 7 dana.

> [!NOTE]
> U režimu [MCP releja](#mcp-relay) uvide generiše tvoj povezani agent umesto provajdera na serveru, pa tvoj agent mora da bude na mreži da bi generisanje uspelo. Dnevni posao u pozadini preskače korisnike samo sa relejom; umesto toga uvide možeš da generišeš na zahtev sa stranice Uvidi, koja prikazuje traku sa statusom releja uživo koja pokazuje da li je tvoj agent povezan.

### Odbacivanje uvida

Klikni na **Odbaci** na bilo kojoj kartici uvida da je ukloniš. Odbačeni uvidi se neće ponovo pojaviti osim ako uključiš **Prikaži odbačene**.

---

## Prognoza

Troškovnik može da projektuje tvoje finansije unapred pomoću AI-ja. Prognoza analizira tvoje istorijske prihode i potrošnju -- potrebno je bar 2 meseca istorije transakcija -- i pravi projekciju mesec po mesec do 12 meseci unapred.

Istorijski prihodi, potrošnja i novčani tok isključuju unose u podešenim kategorijama vrednovanja imovine.

Kao i uvidi, tekst prognoze piše se na tvom izabranom jeziku. U režimu [MCP releja](#mcp-relay) prognozu generiše tvoj povezani agent umesto provajdera na serveru, pa tvoj agent mora da bude na mreži da bi je generisao.

> [!NOTE]
> AI prognoza još nema sopstveni ekran u veb aplikaciji; dostupna je preko API-ja. **Prognoza novčanog toka** na stranici [Obaveze i uplate](bills-and-deposits.md) i na kontrolnoj tabli je zasebna projekcija koja nije AI, napravljena od tvojih zakazanih transakcija.

---

## MCP server

### Šta je MCP?

Model Context Protocol (MCP) omogućava spoljnim AI klijentima, kao što je Claude Desktop, da se povežu sa Troškovnikom i direktno pristupe tvojim finansijskim podacima. Tako možeš da pitaš Claude Desktop o svojim finansijama bez otvaranja Troškovnika u pregledaču.

### Izbor načina autentifikacije

Troškovnik podržava dva načina autentifikacije MCP klijenta. Izaberi prema tome da li je tvoja instalacija Troškovnika dostupna sa javnog interneta.

| Način | Kada ga koristiti | Zahteva javni HTTPS URL? | Podešavanje |
|--------|----------|----------------------------|--------------|
| **OAuth („Add Connector“)** | Javne instalacije | **Da** | Koraci u aplikaciji |
| **Lični pristupni token + lokalni most** | Sopstveni server, pristup samo preko lokalne mreže ili VPN-a | Ne | Ručno uređivanje konfiguracije |

> [!IMPORTANT]
> Ugrađena opcija **Add Connector** u Claude Desktop-u radi samo ako je Troškovnik dostupan preko javnog HTTPS URL-a. Claude Desktop mora da može direktno da pristupi adresi Troškovnika. Odbiće samopotpisane sertifikate i adrese nedostupne sa interneta, poput `http://localhost:3001`, `http://192.168.x.x` ili mDNS imena oblika `*.local`. Za privatnu instalaciju koristi [lični pristupni token i lokalni most](#option-2-personal-access-token--local-bridge).

> [!NOTE]
> **Troškovnik za Windows i macOS:** koristi [lični pristupni token i lokalni most](#option-2-personal-access-token--local-bridge) iz AI klijenta na istom računaru, jer Troškovnik nema javnu adresu. Kao URL Troškovnika koristi adresu koju otvara stavka **Otvori u pregledaču** iz menija ikone Troškovnika.

### Opcija 1 — OAuth (Claude Desktop „Add Connector“)

Ovo je najjednostavniji način kada je tvoja instalacija Troškovnika javno dostupna. Tokeni se izdaju kada daš saglasnost u pregledaču. Claude Desktop ih automatski čuva i obnavlja. Pristup opozivaš za celu aplikaciju.

**Šta ti je potrebno**

- Troškovnik dostupan na javnom HTTPS URL-u, na primer `https://troskovnik.example.com`.
- Promenljiva okruženja `PUBLIC_APP_URL` na serveru postavljena na isti URL. Troškovnik iz nje određuje adresu izdavaoca OAuth tokena, URL MCP resursa i odredišta preusmeravanja nakon saglasnosti. Vrednost mora tačno da odgovara URL-u koji Claude Desktop otvori u pregledaču.
- Aktivna prijava na Troškovnik u pregledaču na računaru na kojem radi Claude Desktop. Postupak davanja saglasnosti koristi tu postojeću prijavu.

**Koraci**

1. U Claude Desktop-u otvori **Settings > Connectors**.
2. Klikni na **Add custom connector** (ili **Add Connector**).
3. Unesi URL Troškovnika `https://troskovnik.example.com` bez putanje na kraju. Konektor sam nalazi MCP i OAuth metapodatke preko putanja `/.well-known/oauth-protected-resource` i `/.well-known/oauth-authorization-server`.
4. Claude Desktop otvara ekran Troškovnika za davanje saglasnosti. U naslovu je adresa na koju se šalje odobrenje, na primer *claude.ai želi pristup tvom nalogu u Troškovniku*. Ispod je naziv koji je aplikacija sama izabrala. Svako može da registruje aplikaciju pod bilo kojim nazivom, pa proveri adresu.
5. Proveri tražene opsege (`troskovnik:read`, `troskovnik:write`) i klikni na **Dozvoli pristup**.
6. Pregledač te vraća u Claude Desktop, koji čuva pristupni token i token za obnavljanje pristupa.

Posle davanja saglasnosti Claude Desktop automatski obnavlja tokene. Pristupni token podrazumevano važi 1 sat, a token za obnavljanje 14 dana. Pristup možeš da opozoveš sa bilo koje strane.

- **Iz Claude Desktop-a:** ukloni konektor u **Settings > Connectors**.
- **Iz Troškovnika:** klikni na **Opozovi** pored aplikacije u **Podešavanja > Povezane aplikacije** (vidi [Povezane aplikacije](settings-and-security.md#connected-apps)). Pristup prestaje odmah. Promena lozinke ili administratorsko isključivanje naloga ili resetovanje lozinke u **Administracija > Upravljanje korisnicima** opoziva pristup svim aplikacijama odjednom.

**Bezbednost**

- Sva odobrenja zaštićena su mehanizmom PKCE (S256). OAuth odbija zastarele načine odobravanja tipa implicit i password.
- Aplikacije se same registruju, pa Troškovnik ne može da potvrdi njihov identitet prema nazivu. Registracija odbija nazive koji se predstavljaju kao Troškovnik ili kriju znakove koji menjaju način čitanja. Aplikacija može da prima odobrenja preko `https`, a preko običnog `http` samo na istom računaru (`localhost`, `127.0.0.1`).
- Token važi za MCP URL tvog Troškovnika. Token izdat za `https://troskovnik.example.com/api/v1/mcp` ne može da se upotrebi na drugoj instalaciji.
- Isključivanje korisnika u **Administracija > Upravljanje korisnicima** odmah poništava sva njegova OAuth odobrenja i tokene, kao i tokene za obnavljanje prijave i lične pristupne tokene.

### Opcija 2 — Lični pristupni token i lokalni most

Koristi ovaj način ako je Troškovnik dostupan samo preko lokalne mreže, VPN-a ili druge privatne veze (na primer, preko Tailscale-a ili Cloudflare Tunnel-a), pa konektor Claude Desktop-a ne može direktno da mu pristupi.

Claude Desktop pokreće lokalni proces koji služi kao most. On se povezuje na privatni URL Troškovnika preko mreže dostupne tvom računaru. Instalacija može da ostane privatna.

**Korak 1 — Napravi lični pristupni token**

1. U Troškovniku idi na **Podešavanja > API pristup**.
2. Klikni na **Napravi token**.
3. Unesi naziv (na primer, `Claude Desktop`), izaberi opsege (**Čitanje**, **Pisanje**) i rok važenja (podrazumevano 90 dana), pa klikni na **Napravi token**. Troškovnik prvo traži da potvrdiš identitet.
4. Kopiraj token. Počinje sa `pat_` i prikazuje se samo jednom.

![Prozor za pravljenje API tokena](images/settings-api-token-dialog.png)

U bazi se čuvaju SHA-256 heševi tokena. Token možeš da opozoveš u bilo kom trenutku na stranici podešavanja. Na istom mestu piše **URL MCP servera** pored dugmeta **Kopiraj**. Isti token možeš da koristiš za REST API u svojim skriptama. Vidi [Lični pristupni tokeni](settings-and-security.md#personal-access-tokens-pats) za detalje, uključujući delove aplikacije kojima tokeni ne mogu da pristupe.

**Korak 2 — Podesi Claude Desktop**

Uredi datoteku `claude_desktop_config.json`. Njena lokacija zavisi od operativnog sistema.

| Sistem | Putanja |
|----|------|
| macOS | `~/Library/Application Support/Claude/claude_desktop_config.json` |
| Windows | `%APPDATA%\\Claude\\claude_desktop_config.json` |
| Linux | `~/.config/Claude/claude_desktop_config.json` |

Dodaj sledeći unos pod `mcpServers`. Paket `mcp-remote` (iz `@modelcontextprotocol`) povezuje standardni ulaz i izlaz lokalnog procesa sa HTTP-om. Lični pristupni token prosleđuje u zaglavlju `Authorization: Bearer`.

```json
{
  "mcpServers": {
    "troskovnik": {
      "command": "npx",
      "args": [
        "-y",
        "mcp-remote",
        "https://troskovnik.lan/api/v1/mcp",
        "--header",
        "Authorization: Bearer pat_your_token_here"
      ]
    }
  }
}
```

Umesto `https://troskovnik.lan/api/v1/mcp` unesi URL Troškovnika kojem tvoj računar može da pristupi preko lokalne mreže, VPN-a ili tunela. Umesto `pat_your_token_here` unesi token koji si napravio.

**Korak 3 — Ponovo pokreni Claude Desktop**

Potpuno zatvori Claude Desktop, pa ga ponovo pokreni. Alati Troškovnika treba da se pojave u biraču alata čim se most poveže.

**Napomene za sopstveni server**

- Ako koristiš samopotpisani TLS sertifikat, možda ćeš morati da dodaš `NODE_EXTRA_CA_CERTS` u blok `env` tog unosa i podesiš ga na putanju do paketa sertifikata svog izdavaoca.
- Lični pristupni tokeni se menjaju ručno. Podrazumevano ističu posle 90 dana. Napravi novi pre isteka ili odaberi drugi rok kada ga praviš, pa ih redovno menjaj.
- Token možeš odmah da opozoveš u **Podešavanja > API pristup**. Claude Desktop ne moraš ponovo da pokreneš. Sledeći zahtev mosta neće proći autentifikaciju i Claude Desktop će prikazati grešku.

### Dostupni MCP alati

Spoljni AI klijenti mogu da koriste sledeće alate preko MCP-a. Za alate koji čitaju potreban je opseg `read`. Za alate koji upisuju promene potreban je opseg `write`, a važe i potvrda i [dnevno ograničenje upisa](#privacy-and-security).

Troškovnik traži od MCP klijenta da prikaže prozor za potvrdu. Ako klijent ne može da ga prikaže ili potvrda izostane, klijent i dalje može da napravi ili izmeni jednu stavku odjednom uz sopstveni zahtev za potvrdu. Za brisanje ili izmenu više stavki koristi veb čet Troškovnika, samu aplikaciju ili klijent koji prikazuje prozor za potvrdu. Ako potvrda istekne, brisanje ili grupna izmena se ne izvršava i zahtev možeš da ponoviš.

| Alat | Opis | Opseg |
|------|-------------|-------|
| `list_transactions` | Pretražuje i sažima transakcije. U grupisanim rezultatima `expenses` odbija povraćaje novca u kategorijama rashoda, a `outgoing` sabira zaduženja. Kupovina od 100 USD i povraćaj od 30 USD daju rashode od 70 USD i odlive od 100 USD. Grupisanje po primaocu razdvaja povezane primaoce i kada transakcije imaju isti opis. Kupovina hartije od vrednosti u podeljenoj stavci izuzeta je iz pregleda kao i samostalna kupovina. Obične uplate iz iste transakcije ostaju u pregledu. Pojedinačni redovi prikazuju transakcije koje odgovaraju nekom od izabranih računa, nekoj od izabranih kategorija i nekom od izabranih primalaca. | read |
| `list_accounts` | Prikazuje račune sa stanjima i neto vrednost | read |
| `list_categories` | Prikazuje stablo kategorija | read |
| `list_payees` | Prikazuje primaoce | read |
| `list_tags` | Prikazuje oznake i broj korišćenja svake oznake | read |
| `list_upcoming_bills` | Prikazuje predstojeće zakazane obaveze i uplate | read |
| `list_capital_gains` | Prikazuje ostvarene kapitalne dobitke | read |
| `list_investment_transactions` | Prikazuje investicione transakcije (kupovine, prodaje, dividende i drugo) | read |
| `list_warranties` | Prikazuje garancije i rokove isteka | read |
| `get_portfolio_summary` | Prikazuje pozicije i učinak portfolija | read |
| `get_budget_status` | Poredi budžet sa stvarnim iznosima za tekući period ili traženi zaključeni mesec. Za zaključene mesece posebno prikazuje iznose evidentirane pri zaključenju. Tada se nije beležilo da li su svi devizni kursevi dostupni, pa puna potrošnja i procenat iskorišćenja budžeta ostaju nepoznati. | read |
| `compare_periods` | Prikazuje apsolutne i procentualne promene između dva perioda, po kategoriji ili primaocu. Za povezane primaoce koristi sačuvane nazive. Redovi sa istim prikazanim nazivom imaju različite vrednosti `groupKey`. Retki primaoci dele ključ `aggregated`. | read |
| `calculate` | Računa nad zadatim vrednostima (procenat, razlika, odnos, zbir, prosek, preračunavanje valuta) | read |
| `generate_report` | Pravi ugrađeni izveštaj (potrošnja po kategoriji ili primaocu, prihodi i rashodi, trendovi, odstupanja, poređenje meseci, istorija neto vrednosti, poreski pregled) | read |
| `lookup_securities` | Traži hartije od vrednosti po nazivu ili simbolu | read |
| `search_help` | Pretražuje ovaj vodič i vraća pronađene odeljke sa linkovima | read |
| `manage_transactions` | Pravi, menja ili briše transakcije, uključujući plaćanja u drugoj valuti, i dodaje ili uklanja njihove oznake | **write** |
| `manage_payees` | Pravi, menja, briše ili spaja primaoce, dodaje ili uklanja njihove alternativne nazive i primenjuje podrazumevanu kategoriju primaoca na njegove transakcije bez kategorije | **write** |
| `manage_tags` | Pravi oznake, menja im naziv ili boju i briše ih | **write** |
| `manage_categories` | Pravi, menja ili briše kategorije i njihova podešavanja, uključujući grupu, izbor **Označi kao**, skraćenicu i stavke poreskih obrazaca | **write** |
| `manage_tax_forms` | Prikazuje poreske obrasce i njihove stavke (čitanje) ili ih pravi, menja i briše (pisanje) | read / **write** |
| `manage_category_tax_lines` | Prikazuje stavke poreskih obrazaca na koje je kategorija dodata, zahtevane oznake i primaoce koji ulaze u obračun (čitanje). Dodaje kategoriju na stavku, menja primerak, zahtevane oznake ili primaoce, ili uklanja kategoriju sa stavke (pisanje). | read / **write** |
| `manage_securities` | Prikazuje aktivne ili deaktivirane hartije od vrednosti (čitanje) ili ih pravi, menja, deaktivira, ponovo aktivira i briše (pisanje) | read / **write** |
| `manage_investment_transactions` | Pravi, menja ili briše investicione transakcije | **write** |
| `manage_transaction_rules` | Prikazuje i testira pravila transakcija (čitanje) ili ih pravi, menja, briše i pokreće (pisanje) | read / **write** |
| `ai_review_requests` | Prikazuje red za AI pregled (čitanje) ili predlaže izmene zahteva u redu (pisanje) | read / **write** |
| `email_receipt_parsers` | Čita podešavanja čitača [računa iz imejla](email-receipts.md) ili čuva nacrt čitača (pisanje) | read / **write** |
| `fetch_bond_series` | Čuva seriju državnih obveznica iz zvaničnog izvora | **write** |
| `enter_bond_series_manually` | Ručno unosi seriju obveznica (samo administratori) | **write** |

### MCP resursi

MCP klijenti mogu da pročitaju i sledeće resurse radi konteksta.

| Resurs | Opis |
|----------|-------------|
| **Spisak računa** | Svi računi sa trenutnim stanjima |
| **Stablo kategorija** | Puna hijerarhija kategorija |
| **Nedavne transakcije** | Sažetak transakcija iz poslednjih 30 dana. Zbirovi prihoda, rashoda i novčanog toka izuzimaju unose u podešenim kategorijama vrednovanja imovine. Ti unosi se i dalje vide na spisku transakcija. |
| **Finansijski pregled** | Neto vrednost, prihodi, rashodi i novčani tok tekućeg meseca. Mesečni iznosi novčanog toka izuzimaju unose u podešenim kategorijama vrednovanja imovine. |

### MCP upiti

Za česte analize dostupni su gotovi šabloni upita.

| Upit | Opis |
|--------|-------------|
| **Finansijski pregled** | Sveobuhvatan pregled stanja finansija |
| **Analiza potrošnje** | Detaljna analiza navika u potrošnji |
| **Pretraga transakcija** | Vođena pretraga transakcija |
| **Provera budžeta** | Stanje budžeta i preporuke |

---

## MCP relej

### Šta je MCP relej?

MCP relej omogućava AI četu u aplikaciji da koristi **tvog MCP agenta i tvoju pretplatu**. Preko [MCP servera](#mcp-server) spoljni klijent može da preuzme tvoje podatke iz Troškovnika. Relej iz veb četa Troškovnika šalje svaki upit tvom agentu (Claude CLI, Codex ili bilo koji MCP klijent). Agent odgovara pomoću alata Troškovnika, a odgovor se prikazuje uživo u četu pregledača.

Koristi ga kada važi nešto od sledećeg.

- Već plaćaš Claude ili Codex pretplatu i želiš da koristiš nju za AI čet, bez dodatnog podešavanja API ključa sa naplatom prema upotrebi u **Podešavanja > AI podešavanja**.
- Centralni AI provajder nije podešen, a želiš da server radi bez API ključa.
- Želiš da odgovor nastane na tvom računaru uz model koji sam izabereš.

> [!NOTE]
> U režimu releja **server ne čuva LLM API ključ**. Troškovnik prosleđuje tekst upita i odgovor tvog agenta, a obrada ide preko tvoje pretplate. Agent pristupa tvojim podacima preko istih MCP alata sa autentifikacijom koje koriste i drugi MCP klijenti.

### Kako radi

Relej povezuje dve veze koje ostaju otvorene. Pregledač čeka odgovor, a tvoj agent čeka upit.

1. Unesi upit u veb čet Troškovnika. Pregledač otvara vezu za prijem odgovora uživo, a upit ulazi u red čekanja za tvoj nalog.
2. Agent redovno poziva alat `get_next_prompt` dok ne dobije upit. Preuzima prvi upit iz reda, uz prethodni razgovor zbog konteksta.
3. Agent koristi uobičajene MCP alate Troškovnika (`list_accounts`, `list_transactions` i druge) i šalje kratke poruke o napretku pozivom `report_progress`.
4. Aktivnost alata i poruke o napretku prikazuju se uživo u veb četu. Vide se iste oznake pretrage i poruke kao kod ugrađenog AI asistenta.
5. Agent šalje konačan odgovor pozivom `post_response`. Odgovor stiže pregledaču koji ga čeka i čuva se kao poruka asistenta.
6. Agent se vraća na `get_next_prompt` i čeka sledeći upit.

Ova tri alata upravljaju radom releja.

| Alat | Smer | Namena |
|------|-----------|---------|
| `get_next_prompt` | Troškovnik → agent | Čeka sledeći upit iz četa. Vraća `{ hasPrompt: false }` ako u predviđenom roku ništa ne stigne. Odmah ga pozovi ponovo da nastaviš da čekaš. Vraća `{ hasPrompt: false, heldElsewhere: true }` ako druga veza sa tvog naloga već obrađuje čet. Tada prekini proveravanje i izađi, a druga veza nastavlja rad. |
| `report_progress` | agent → Troškovnik | Šalje jednu kratku poruku o napretku i prikazuje je uživo u četu. Preporučeno je, ali nije obavezno. |
| `post_response` | agent → Troškovnik | Vraća pregledaču konačan odgovor na preuzeti upit. |

**Vreme čekanja.** Upit čeka do **5 minuta** da ga agent preuzme. Kada ga agent preuzme, pregledač nastavlja da čeka dok agent pokazuje da je aktivan (proverava ima li upita, javlja napredak ili poziva alate). Čekanje se završava posle **3 minuta** bez aktivnosti ili ukupno **20 minuta**. Svaki poziv alata `get_next_prompt` čeka oko 25 sekundi, pa vraća prazan odgovor da bi agent proverio ponovo. Ako agent nije povezan i ne čeka upite kad pošalješ poruku, čet javlja da asistent nije odgovorio.

### Povezivanje asistenta

**Korak 1 — Dodaj relej kao provajdera.** U **Podešavanja > AI podešavanja** klikni na **Dodaj provajdera**, izaberi **MCP relej**, pa klikni na **Dodaj provajdera**. Releju nisu potrebni ključ, model ni URL. Koristi se dok je prvi po prioritetu, odnosno ima najniži broj prioriteta među tvojim provajderima.

![Obrazac za provajdera MCP relej sa komandama za povezivanje agenta](images/ai-relay-provider-form.png)

Komande sa već unetim URL-om tvoje instalacije i dugmad **Kopiraj** nalaze se u tom obrascu i u panelu **Kako se povezati** u četu.

**Korak 2 — Napravi pristupni token.** U **Podešavanja > API pristup** napravi lični pristupni token (počinje sa `pat_` i prikazuje se jednom). Relej koristi isti način autentifikacije ličnim pristupnim tokenom kao i bilo koji MCP klijent. Napravi poseban token za ovog agenta, jer bi deljeni token slao potvrde drugog MCP klijenta u čet. U datom trenutku čet koristi jedan token i samo token koji je preuzeo upit može da vrati odgovor. Dok povezani agent čeka ili obrađuje upit, agent sa drugim tokenom sa tvog naloga ne dobija upite. Drugi agent preuzima čet oko 45 sekundi nakon što prvi prestane da proverava upite. Ako se prvi zaustavio usred obrade, drugi preuzima kad istekne vreme za taj upit (oko 3 minuta).

**Korak 3 — Poveži agenta.**

Preko Claude CLI-ja:

```bash
claude mcp add --transport http troskovnik https://troskovnik.example.com/api/v1/mcp --header "Authorization: Bearer <your-token>"
```

Ponovo pokreni Claude sa automatskim odobrenjem poziva alata Troškovnika:

```bash
claude --allowedTools "mcp__troskovnik__*"
```

Za Codex dodaj sledeće u `~/.codex/config.toml`, postavi promenljivu `TROSKOVNIK_TOKEN` na svoj token, pa pokreni `codex`:

```toml
[mcp_servers.troskovnik]
url = "https://troskovnik.example.com/api/v1/mcp"
bearer_token_env_var = "TROSKOVNIK_TOKEN"
default_tools_approval_mode = "auto"
```

Umesto `https://troskovnik.example.com/api/v1/mcp` unesi URL svoje instalacije.

**Korak 4 — Pokreni petlju agenta.** Prosledi agentu ovo uputstvo da čeka upite iz Troškovnika:

```
Loop forever: call get_next_prompt; if hasPrompt is false, call it again; otherwise handle the request with the Troškovnik tools and call post_response with the answer; then repeat.
```

Kad agent počne da čeka upite, stanje veze u četu prelazi u **MCP agent osluškuje** i agent odgovara na poruke koje šalješ iz veb četa.

![Panel Kako se povezati u četu](images/ai-relay-connect.png)

### Korišćenje četa

Kada se povežeš, koristi čet kao i sa provajderom na serveru. Postavljaj pitanja običnim jezikom, traži grafikone i potvrđuj izmene na kartici za potvrdu u četu. Odgovori dolaze preko tvoje pretplate, a poruke o napretku pokazuju stvarne pozive alata koje agent izvršava.

### Stanje veze

Čet prikazuje stanje veze da znaš da li je agent dostupan.

| Stanje | Značenje |
|-------|---------|
| **MCP agent nije na mreži** | Nijedan agent nije nedavno proverio ima li upita. Pokreni petlju agenta. |
| **MCP agent osluškuje** | Agent je povezan i spreman za upite (trepće zeleno). |
| **MCP agent radi** | Agent trenutno obrađuje upit. |
| **Veza je prekinuta zbog neaktivnosti** | Upit nije stigao 10 minuta, pa je Troškovnik zaustavio petlju agenta. Pokreni je ponovo da nastaviš. |

Ako pošalješ upit dok agent nije na mreži, upit će nakratko čekati u redu. Kada vreme čekanja istekne, čet prikazuje poruku da proveriš da li je agent povezan i čeka upite.

### Ograničenja

- **Agent mora da radi.** Relej radi dok je agent pokrenut i redovno proverava ima li upita. Kada zatvoriš terminal, čet se prekida.
- **Petlja se zaustavlja zbog neaktivnosti.** Posle 10 minuta bez novog upita agent dobija signal da prestane da proverava, kako mu prazni odgovori ne bi punili kontekst. Pokreni petlju ponovo kada želiš da nastaviš.
- **Jedan agent po korisniku.** Upiti ulaze u red za svakog korisnika, redom kojim su poslati. Dobija ih agent koji prvi proveri ima li upita.
- **Vreme za odgovor.** Duža obrada koja koristi više alata mora povremeno da javi napredak i završi se u roku od 20 minuta. Posle tog roka upit ističe.

---

## Praćenje korišćenja

Kartica **Korišćenje** u **Podešavanja > AI podešavanja** prikazuje koliko si koristio AI provajdere tokom poslednjih **7 dana**, **30 dana**, **90 dana** ili za **Sve vreme**. Vidiš ukupan broj zahteva, ulazne i izlazne tokene i **Proc. trošak** kada za provajdera uneseš [cene](#cost-rates). Odeljak **Po provajderu** prikazuje zbir za svakog provajdera, a **Nedavna aktivnost** prikazuje svaki zahtev sa datumom, provajderom, funkcijom, tokenima, trajanjem i procenjenim troškom.

![Kartica Korišćenje na stranici sa AI podešavanjima](images/ai-usage.png)

Relej obično koristi mesečnu pretplatu sa fiksnom cenom, pa broj tokena i troškovi odgovora dobijenih preko releja nisu dostupni.

---

## Privatnost i bezbednost

Troškovnik štiti tvoje finansijske podatke pri korišćenju AI funkcija sledećim merama.

| Mera | Opis |
|---------|-------------|
| **Zbirni podaci kao podrazumevani** | AI podrazumevano dobija zbirne podatke. Pojedinačne transakcije šalju se samo ako ih pitanje traži. |
| **Šifrovani API ključevi** | Sačuvani API ključevi provajdera šifrovani su algoritmom AES-256-GCM, uz zasebnu nasumičnu vrednost za svaki ključ. |
| **Lokalni provajder** | Uz Ollama možeš da pokrećeš modele lokalno, tako da tvoji podaci ostanu na računaru. |
| **Ograničenje učestalosti** | AI prihvata do 10 upita i 5 provera veze u minutu. MCP prihvata do 30 zahteva u minutu. AI i MCP upisi dodatno su ograničeni po korisniku na dnevnom nivou (podrazumevano 50, podesivo preko `MCP_DAILY_WRITE_LIMIT`). |
| **Zaštita od SSRF-a** | Proveravaju se prilagođeni osnovni URL-ovi da bi se sprečilo falsifikovanje zahteva sa servera. Privatne adrese mogu da se koriste samo uz dozvolu administratora. |
| **Zaštita od umetanja instrukcija** | Finansijski podaci odvajaju se od upita da bi se sprečilo umetanje instrukcija kroz podatke. |
| **MCP tokeni sa ograničenim pravima** | Za lične pristupne tokene biraš prava čitanja i pisanja. Možeš da ih opozoveš u svakom trenutku. |
| **Potvrđivanje izmena** | Svaka izmena koju predloži asistent ili MCP klijent prikazuje se za potvrdu pre čuvanja. |
| **Maskirani ključevi** | U svim API odgovorima vide se samo poslednja 4 znaka API ključa. |
