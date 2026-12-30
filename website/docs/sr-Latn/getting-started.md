# Početak rada

Ovaj vodič te vodi kroz postavljanje aplikacije Troškovnik i uređivanje tvojih finansijskih podataka.

---

## Preduslovi

Pre instalacije aplikacije Troškovnik proveri da imaš:

- **Docker** i **Docker Compose** instalirane na serveru
- Najmanje 1 GB slobodne RAM memorije
- Savremen veb pregledač (Chrome, Firefox, Safari ili Edge)

> [!TIP]
> **Želiš samo Troškovnik na jednom računaru (PC ili Mac)?** [Troškovnik za Windows](windows.md) i [Troškovnik za macOS](macos.md) su jedno preuzimanje sa svim uključenim: bez Dockera, bez servera i bez podešavanja. Ne mogu se otvoriti sa interneta, zato prvo pročitaj šta ne mogu da urade ([Windows](windows.md#what-the-windows-app-cannot-do), [macOS](macos.md#what-the-mac-app-cannot-do)).

---

## Instalacija

### Korišćenje Docker Compose-a (preporučeno)

1. Kloniraj repozitorijum (ili preuzmi iz njega `docker-compose.prod.yml` i `.env.example`):

```bash
git clone https://github.com/Agro1967/troskovnik.git
cd troskovnik
```

2. Napravi svoj `.env` fajl kopiranjem priloženog primera:

```bash
cp .env.example .env
```

Repozitorijum sadrži `.env.example` koji dokumentuje **svako** podešavanje koje
Troškovnik podržava, grupisano po odeljcima, sa podrazumevanim vrednostima i
objašnjenjima u komentarima. Sve što ti ne treba možeš ostaviti pod komentarom --
ne moraš da tražiš podešavanja na drugim mestima. Odeljci su:

| Odeljak | Šta obuhvata |
|---------|----------------|
| Database | PostgreSQL veza, TLS i opcione uloge za bezbednost na nivou reda (Row-Level Security) |
| Application | `JWT_SECRET`, `ENCRYPTION_KEY` i opšta podešavanja aplikacije |
| URLs & Ports | Mapiranje portova domaćina i javna adresa aplikacije (`PUBLIC_APP_URL`) |
| Authentication | Prekidači za lokalnu prijavu i registraciju |
| OIDC / OpenID Connect | Podešavanje provajdera jedinstvene prijave (opciono) |
| Bank Sync Diagnostics | Dodatno beleženje za vezu sa otvorenim bankarstvom (opciono) |
| Email Notifications | Podešavanja SMTP servera (opciono) |
| Demo Mode | Ograničenja demo režima i dnevno vraćanje na početno stanje (opciono) |
| MCP / OAuth Debug Logging | Dodatna dijagnostika za MCP i OAuth (opciono) |
| AI Integration | Podešavanja za Anthropic, OpenAI i Ollama (opciono), uključujući podešavanja za **primanje računa e-poštom**: ograničenja provere sandučeta, spisak dozvoljenih privatnih hostova i prijavu preko Google / Microsoft 365 naloga (vidi [Računi iz e-pošte](email-receipts.md)) |
| Attachments | Skladište priloga uz transakcije: baza podataka, lokalni fajl sistem ili S3 |
| Backup | Direktorijum za rezervne kopije, raspored i kopije van lokacije |
| Quote Providers | Izvori cena i kotacija investicija |
| Exchange Rate Providers | Odakle dolaze kursevi |
| Update Checks | Obaveštenja o novim verzijama |
| Microsoft Money (.mny) Import | Najveći Money fajl koji se može otpremiti (vidi [Uvoz iz programa Microsoft Money](importing-from-microsoft-money.md#self-hosting-failures)) |
| Frontend | Samo za lokalni razvoj |

Pre pokretanja podesi bar `JWT_SECRET`, `ENCRYPTION_KEY` i lozinku baze podataka:

```bash
# Required -- both ship empty, and the server will not start until they are set
JWT_SECRET=your-secret-key-minimum-32-characters-long
ENCRYPTION_KEY=your-encryption-key-minimum-32-characters

# Database (the example file's values)
POSTGRES_DB=troskovnik
POSTGRES_USER=troskovnik_user
POSTGRES_PASSWORD=your-database-password
```

> [!IMPORTANT]
> Oba ključa moraju imati najmanje 32 znaka, a server odbija da se pokrene
> ako nijedan od njih nije postavljen. Generiši ih pomoću `openssl rand -base64 32` i
> `openssl rand -hex 32`. Objavljeni primer vrednosti ili očigledno otkucan
> `JWT_SECRET` se i dalje pokreće, ali se beleži kao upozorenje i prikazuje
> administratorima dok ga ne zameniš.

> [!CAUTION]
> **Postavi `ENCRYPTION_KEY`, čuvaj ga na sigurnom i nikada ga ne menjaj.** Njime se šifruje
> ono što Troškovnik čuva u bazi podataka: API ključevi AI provajdera, podaci za
> pristup u hitnim slučajevima, ključ kojim se šifruju tvoje automatske rezervne kopije
> i ključevi za potpisivanje push obaveštenja u pregledaču i OIDC-a. Ako ga kasnije
> promeniš ili izgubiš, ništa se ne šifruje ponovo -- ono što je već sačuvano postaje
> nečitljivo, a automatske rezervne kopije se zaustavljaju dok se svaki korisnik
> ponovo ne prijavi. Čuvaj ga tamo gde čuvaš ostale tajne instalacije i napravi
> njegovu rezervnu kopiju.
> ([Rezervne kopije i vraćanje](backup-and-restore.md#passwords-keys-and-what-you-must-not-lose)
> daje potpunu sliku onoga što od njega zavisi.)
>
> Nadograđuješ sa verzije u kojoj se ovo podešavanje zvalo `AI_ENCRYPTION_KEY`?
> Staro ime se i dalje prihvata (i ima prednost ako su postavljena oba), tako da
> postojeća instalacija nastavlja da radi bez izmena. Postavi `ENCRYPTION_KEY` na
> **istu** vrednost ako želiš da pređeš na novo ime.

Isto tako, kasnija promena `JWT_SECRET` odjavljuje sve, prekida rad kodova
autentifikatora (dvofaktorska provera) i zaboravlja pouzdane uređaje.

Ako Troškovnik otvaraš preko običnog HTTP-a, kao u adresi `http://localhost:3001`
koja se koristi u nastavku, postavi i:

```bash
# Required when Troškovnik is reached over http:// rather than https://
DISABLE_HTTPS_HEADERS=true
```

> [!IMPORTANT]
> `DISABLE_HTTPS_HEADERS` je u `docker-compose.prod.yml` podrazumevano `false`, pa
> Troškovnik šalje bezbednosna zaglavlja i `Secure` kolačiće koji rade samo preko HTTPS-a.
> Preko običnog HTTP-a to prikazuje baner **Potreban je HTTPS**, a kada Troškovniku
> pristupaš preko bilo čega osim `localhost`, pregledač neće čuvati kolačiće za
> prijavu, pa se ne možeš prijaviti. Postavljanjem na `true` uklanjaju se zaglavlja
> samo za HTTPS (HSTS i COOP) i oznaka `Secure` na kolačićima
> ([Instalacije preko običnog HTTP-a](settings-and-security.md#plain-http-deployments)).
> Ukloni ga ponovo čim se Troškovnik služi preko HTTPS-a.
>
> Pokretanje Troškovnika iza reverznog proksija koji služi HTTPS, kao što je
> [Traefik](https://traefik.io/traefik/), preporučeni je način rada, ali
> njegovo podešavanje izlazi iz okvira ove dokumentacije.

3. Pokreni aplikaciju pomoću unapred izgrađenih slika:

```bash
docker compose -f docker-compose.prod.yml up -d
```

Opcija `-f` je obavezna: repozitorijum nema podrazumevani Compose fajl. Da bi se
slike izgradile iz izvornog koda (za razvoj), koristi `docker-compose.dev.yml`.

4. Otvori Troškovnik na adresi `http://localhost:3001` (podešavanja `FRONTEND_PORT` i
   `PUBLIC_APP_URL` u `.env`). Ako mu pristupaš preko reverznog proksija
   ili drugog imena hosta, postavi `PUBLIC_APP_URL` na tu adresu. Preko `http://`
   mora biti postavljeno `DISABLE_HTTPS_HEADERS=true` (korak 2).

### Korišćenje Kubernetesa (Helm)

Helm čartovi se nalaze u direktorijumu `helm/` za Kubernetes instalacije. Za detaljne opcije podešavanja pogledaj Helm README.

### Na Windowsu (instalacioni program)

Preuzmi `Troskovnik-Setup-<version>.exe` iz [najnovijeg izdanja](https://github.com/Agro1967/troskovnik/releases/latest) i pokreni ga. Sve što Troškovniku treba je unutra, uključujući njegovu bazu podataka, a instalira se za tvoj Windows nalog bez administratorskih prava. [Troškovnik za Windows](windows.md) opisuje instalaciju, ažuriranja, rezervne kopije i funkcije koje instalacija na jednom računaru ne može da ponudi.

### Na Macu (aplikacija)

Preuzmi `Troskovnik-<version>-arm64.dmg` iz [najnovijeg izdanja](https://github.com/Agro1967/troskovnik/releases/latest), otvori ga i prevuci Troškovnik na Applications. Potreban je M1 čip ili noviji i macOS 13 ili noviji. Sve što Troškovniku treba je unutra, uključujući njegovu bazu podataka. macOS odbija prvo pokretanje dok to ne dozvoliš: [Troškovnik za macOS](macos.md) pokazuje kako, i opisuje ažuriranja, rezervne kopije i funkcije koje instalacija na jednom Macu ne može da ponudi.

---

## Ažuriranje Docker slika

Troškovnik objavljuje unapred izgrađene slike u GitHub Container Registry
(`ghcr.io/agro1967/troskovnik-backend` i `ghcr.io/agro1967/troskovnik-frontend`). Da
bi ažurirao, preuzmi nove slike i ponovo napravi kontejnere:

```bash
docker compose -f docker-compose.prod.yml pull
docker compose -f docker-compose.prod.yml up -d
```

Koristi onaj compose fajl kojim si pokrenuo Troškovnik. `up -d` ponovo pravi samo
servise čija se slika promenila, a tvoji podaci ostaju u `postgres` volumenu.

- **Migracije baze podataka se pokreću automatski.** Backend primenjuje sve
  migracije na čekanju svaki put kad se pokrene, pa nema posebnog koraka nadogradnje.
- **Prvo napravi rezervnu kopiju.** Napravi rezervnu kopiju pre ažuriranja (vidi
  [Rezervne kopije i vraćanje](backup-and-restore.md)), naročito kad preskačeš više verzija.
- **Fiksirane oznake.** Ako fiksiraš oznaku slike umesto `latest`, izmeni oznaku u
  svom compose fajlu pre pokretanja `pull`.
- **Čišćenje.** Pokreni `docker image prune` da ukloniš stare, neiskorišćene slike.

---

## Prvo podešavanje

### Registracija

Kad prvi put otvoriš Troškovnik, vidiš stranicu za prijavu.

![Stranica za prijavu](images/login-page.png)

1. Klikni **napravi novi nalog** ispod naslova
2. Unesi **Adresa e-pošte**, **Ime**, **Prezime**, **Lozinka** i **Potvrda lozinke**. Lozinka mora imati najmanje 12 znakova i sadržati veliko slovo, malo slovo, broj i poseban znak
3. Klikni **Napravi nalog**

![Napravi svoj nalog](images/registration-page.png)

> [!IMPORTANT]
> **Prvi nalog registrovan na novom serveru postaje njegov administrator.**
> Registruj svoj nalog pre nego što adresu podeliš sa bilo kim. Administrator
> vidi dodatni meni **Administracija** (vidi [Podešavanja i bezbednost](settings-and-security.md)).

Šta sledi zavisi od toga kako je server podešen:

- **Potvrda e-pošte.** Kad server može da šalje e-poštu (SMTP je podešen), svaki nalog posle prvog dobija vezu za potvrdu umesto da bude prijavljen. Ekran **Proveri e-poštu** nudi **Ponovo pošalji poruku za potvrdu**; klikni vezu iz poruke, pa se prijavi.
- **Jedinstvena prijava.** Kad je OIDC podešen, stranica nudi i **Registruj se putem SSO**, a administrator može potpuno da isključi lokalnu registraciju, u kom slučaju se veza ne prikazuje.

Kad se tvoj nalog napravi, pre kontrolne table slede dva kratka ekrana:

1. **Zaštiti nalog** nudi podešavanje dvofaktorske autentifikacije: ponovo unesi lozinku, skeniraj QR kod aplikacijom za autentifikaciju i unesi njen šestocifreni kod. Klikni **Preskoči za sada** da to uradiš kasnije u **Podešavanja > Bezbednost**. Ako administrator zahteva dvofaktorsku autentifikaciju, dugme za preskakanje ne postoji.

   ![Zaštiti nalog: opciono podešavanje dvofaktorske autentifikacije posle registracije](images/getting-started-secure-account.png)

2. **Podesi željene opcije** traži **Jezik** interfejsa i tvoju **Podrazumevana valuta**. Klikni **Nastavi** da ih sačuvaš, ili **Preskoči za sada** da zadržiš podrazumevane vrednosti. Oba se mogu promeniti kasnije u Podešavanjima.

   ![Podesi željene opcije: jezik i podrazumevana valuta](images/getting-started-preferences.png)

Zatim stižeš na kontrolnu tablu. Dok je ne odbaciš, kartica **Početak rada** na vrhu vodi do prvih stvari koje treba podesiti -- tvoja podešavanja, tvoje kategorije, tvoj prvi račun i uvoz -- a **Pokreni obilazak Početak rada** pokreće kratak vođeni uvod u aplikaciju. **Pogledaj sve obilaske u Podešavanjima** otvara **Podešavanja > Vođene ture**, gde su navedeni svi vođeni obilasci i gde se svaki može pokrenuti u bilo kom trenutku.

![Kartica Početak rada na kontrolnoj tabli](images/getting-started-dashboard-card.png)

### Podešavanje matične valute

Tvoja podrazumevana valuta je osnovna valuta koja se koristi za izveštaje i obračun neto vrednosti. Ako si je preskočio pri registraciji ili želiš da je promeniš, klikni **Podešavanja** (ikona zupčanika sa tvojim imenom u gornjem desnom uglu), pa izaberi **Podrazumevana valuta** u odeljku **Podešavanja > Jezik i region**. Isti odeljak sadrži jezik, temu, formate datuma i brojeva i vremensku zonu.

![Podešavanja: odeljak Podešavanja sa podrazumevanom valutom](images/settings-page.png)

### Podešavanje kategorija

Novi nalog počinje bez kategorija. Otvori **Alati > Kategorije** i klikni **Uvezi podrazumevane kategorije** da počneš od gotovog skupa kategorija prihoda i rashoda: izaberi svoju **Država** da dobiješ i njene kategorije poreza i davanja, kao i **Jezik** na kom se nazivi prave. Ili klikni **Napravi sopstvene** da sam napraviš spisak. Pojedinosti vidi u [Kategorije i primaoci](categories-and-payees.md).

Ako ćeš uvoziti iz programa Quicken ili Microsoft Money, ovo možeš preskočiti: uvoz pravi kategorije koje tvoj fajl koristi.

---

## Pravljenje prvog računa

1. Idi na **Računi** u gornjoj navigacionoj traci
2. Klikni **+ Novi račun**
3. Popuni podatke o računu:
   - **Naziv računa** -- Opisni naziv (npr. "Glavni tekući račun")
   - **Vrsta računa** -- Tekući račun, Štedni račun, Kreditna kartica, Investicioni, Kredit, Kreditna linija, Hipoteka, Imovina, Gotovina, Kripto novčanik ili Ostalo (pojedinosti vidi u [Računi](accounts.md))
   - **Valuta** -- Valuta u kojoj račun posluje
   - **Početni saldo** -- Saldo od kog račun počinje, pre bilo koje transakcije koju uneseš ili uvezeš
   - Opcioni podaci: broj računa, **Institucija**, kreditni limit, kamatna stopa, naknada za konverziju strane valute i opis, kao i **Dodaj u omiljene** i **Izuzmi iz neto vrednosti**. Neke vrste traže više podataka, na primer datume izvoda kreditne kartice ili uslove kredita
4. Klikni **Napravi račun**

![Obrazac za novi račun](images/getting-started-new-account.png)

Račun vrste **Investicioni** se podrazumevano pravi kao povezani par: gotovinski račun za novac koji ulazi i izlazi, i brokerski račun za hartije od vrednosti (vidi [Investicije](investments.md)).

Ako već imaš istoriju u drugom programu ili u preuzimanjima iz svoje banke, račune možeš napraviti u okviru uvoza -- vidi [Uvoz transakcija](importing-transactions.md).

---

## Kretanje kroz aplikaciju

Traka na vrhu svake stranice daje pristup svim glavnim funkcijama. Klikni logo aplikacije Troškovnik da se vratiš na kontrolnu tablu.

![Navigaciona traka](images/navigation-bar.png)

### Glavna navigacija

| Stavka menija | Opis |
|-----------|-------------|
| **Transakcije** | Pregled, pretraga i upravljanje svim transakcijama |
| **Obaveze i uplate** | Upravljanje zakazanim i ponavljajućim transakcijama |
| **Investicije** | Praćenje tvog investicionog portfolija |
| **Računi** | Upravljanje računima i pregled salda |
| **Budžeti** | Planiranje i praćenje potrošnje u odnosu na budžete |
| **Izveštaji** | Pristup ugrađenim i prilagođenim izveštajima |
| **AI** | Meni sa stavkama **Uvidi**, **AI asistent** i **AI sanduče za pregled** (vidi [AI](ai.md)) |

### Meni Alati

Klikni padajući meni **Alati** za dodatne funkcije:

| Alat | Opis |
|------|-------------|
| **Primaoci** | Upravljanje zapisima o primaocima, aliasima i podrazumevanim kategorijama |
| **Kategorije** | Upravljanje kategorijama prihoda i rashoda |
| **Hartije od vrednosti** | Upravljanje investicionim hartijama od vrednosti |
| **Valute** | Pregled valuta i kurseva i upravljanje njima |
| **Ustanove** | Banke i brokerske kuće kojima tvoji računi pripadaju |
| **Oznake** | Upravljanje oznakama transakcija za fleksibilno označavanje |
| **Garancije** | Praćenje garancija, njihovih računa i reklamacija (vidi [Garancije](warranties.md)) |
| **Porezi** | Poreski obrasci i linije, pravila odbitaka od plate sa godišnjim maksimumima i penzioni planovi sa godišnjim limitima. Vidi [Porezi](taxes.md) |
| **Pravila** | Automatsko popunjavanje kategorija, primalaca i oznaka kad se transakcija pravi ili uvozi. Vidi [Pravila](rules.md) |
| **Potvrde iz e-pošte** | Pretvaranje potvrda porudžbina iz sandučeta u transakcije sa stavkama (vidi [Računi iz e-pošte](email-receipts.md)) |
| **Uvoz transakcija** | Uvoz CSV, OFX/QFX i QIF fajlova ili celog Microsoft Money fajla |

![Meni Alati](images/tools-dropdown.png)

### Meni Administracija

Administrator instance vidi i meni **Administracija** sa stavkama **Upravljanje korisnicima**, **Podešavanja obaveštenja** i **Rezervne kopije** (vidi [Podešavanja i bezbednost](settings-and-security.md)).

### Dugmad u zaglavlju

Desna strana trake sadrži:

- **Pretraga** -- Lupa (polje **Pretraži ili idi na** u stilovima Folio i Pebble) otvara paletu komandi (vidi [Pretraga vodiča](#searching-the-guide)) za pronalaženje računa, primaoca, kategorije, obaveze, hartije od vrednosti, izveštaja, podešavanja ili transakcije sa bilo kog mesta; isto polje se otvara i prečicom **Ctrl+K** (**Cmd+K** na Macu)
- **Istorija radnji** -- Tvoje skorašnje izmene, sa opcijama **Opozovi** i **Ponovi**
- **Obaveštenja** -- Zvonce, sa brojem nepročitanih obaveštenja
- **Pomoć** -- Ikona **?**: pomoć za stranicu na kojoj si, pretraga vodiča, prečice na tastaturi, obilazak, šta je novo i veze za prijavu problema ili pokretanje diskusije na GitHubu
- **Podešavanja** -- Ikona zupčanika sa tvojim imenom: željene opcije, bezbednost, dvofaktorska autentifikacija, pouzdani uređaji, deljenje, rezervne kopije i drugo
- **Odjava** -- Odjavljivanje iz aplikacije

Na telefonu ili tabletu, umesto menija je traka na dnu ekrana. Ona sadrži do tri kartice po tvom izboru (Početna, Transakcije i Računi ako ih ne promeniš u [Podešavanjima](settings-and-security.md#preferences)), dugme **+** i **Više**, koje otvara fioku sa svim ostalim, uključujući Pomoć, Podešavanja i Odjavu. Dugme **+** radi glavnu radnju same stranice: na Računima otvara novi račun, na Primaocima novog primaoca, na Obavezama i uplatama novu zakazanu transakciju, i tako redom za Kategorije, Oznake, Budžete, Hartije od vrednosti, Valute, Ustanove, Pravila, Garancije, Odbitke od plate i Podeljene troškove (nova grupa ili nova osoba na kartici Osobe). Na Investicijama pita da li želiš investicionu ili gotovinsku transakciju, a na Izveštajima da li želiš standardni ili investicioni izveštaj. Svuda drugde otvara novu transakciju. Pošto je dugme **+** uvek tu, Računi, Transakcije, Obaveze i uplate, Investicije, Izveštaji i Budžeti na telefonu ili tabletu ne ponavljaju svoje dugme **Novo** pri vrhu stranice. Dok listaš, naslov stranice se premešta u zaglavlje na vrhu.

Na računaru, kad naslov stranice izađe iz vidokruga pri listanju, preko vrha stranice se spusti traka sa nazivom odeljka i istim dugmetom **+** u obojenom krugu, pa možeš da dodaš račun, obavezu, budžet, primaoca i slično bez vraćanja na vrh. Kad dugme **Novo** na stranici nudi izbor (Investicije, Izveštaji), **+** otvara iste izbore. Traka se uklanja kad se vratiš na vrh. Transakcije sužene na jedan račun i Investicije prikazuju bogatiju verziju ove trake; vidi [Transakcije](transactions.md) i [Investicije](investments.md).

![Traka odeljka Računi prikačena na vrh stranice dok se lista naniže, sa dugmetom +](images/page-floating-bar.png)

### Pomoć u aplikaciji

Većina stranica ima ikonu **?** pored naslova. Klikni je i odgovarajući deo ovog vodiča se otvara u **panelu pomoći** na desnoj ivici prozora, a stranica na kojoj si ostaje pored njega. Na telefonu je panel list koji se izvlači sa dna.

Zaglavlje panela ima ove kontrole:

| Kontrola | Šta radi |
|---------|--------------|
| **Nazad** i **Napred** | Kretanje kroz stranice vodiča koje si otvorio u panelu, kao u pregledaču |
| **Otvori na troskovnik.local** | Otvara istu stranicu i odeljak na veb sajtu, u novoj kartici |
| **Zakači** | Drži panel otvoren dok prelaziš na druge stranice aplikacije Troškovnik, pa možeš da pratiš vodič dok radiš. Nezakačen panel se zatvara kad pređeš na drugu stranicu |
| **Pretraga** | Otvara dijalog pretrage opisan u nastavku |
| **Proširi** | Popunjava prozor radi lakšeg čitanja; isto dugme ga ponovo smanjuje |
| **Zatvori** | Zatvara panel. **Esc** radi isto, ili prvo smanjuje prošireni panel |

Ispod zaglavlja, **Na ovoj stranici** navodi odeljke stranice vodiča koju čitaš, a veze ka drugim stranicama vodiča otvaraju se unutar panela. Panel deli ivicu prozora sa AI asistentom, pa otvaranje jednog zatvara drugi. Na računaru povuci levu ivicu panela da ga proširiš ili suziš (ili fokusiraj ivicu i koristi tastere sa strelicama **Levo** i **Desno**, **Home** i **End**); Troškovnik pamti širinu u ovom pregledaču. Podnožje navodi verziju vodiča koja je upakovana uz ovu instancu i upućuje te na troskovnik.local za najnoviju.

Stranica sa odgovarajućim vođenim obilaskom prikazuje **Prikaži mi** ispod zaglavlja panela, što zatvara panel i pokreće obilazak; obilazak koji vodi kroz stranicu završava se sa **Pročitaj ceo vodič**, što ovde otvara tu stranicu.

### Meni Pomoć u zaglavlju

Klikni ikonu **?** u zaglavlju da otvoriš meni Pomoć:

- **Pomoć za ovu stranicu** -- ista stranica koju otvara **?** pored naslova, kad je stranica ima
- **Pretraži pomoć** -- otvara dijalog pretrage opisan u nastavku
- **Prečice na tastaturi** -- brz pregled za pretragu, opozivanje/ponavljanje i zatvaranje dijaloga ili panela
- **Pokreni obilazak** -- pokreće vođeni obilazak za stranicu na kojoj si, ili uvodni obilazak na stranici koja ga nema
- **Šta je novo** -- beleške o izdanju za ovu verziju
- **Prijavi problem** i **Diskusije** -- GitHub veze koje se nalaze i u **Podešavanja > Pomoć i podrška**

Na telefonu su ove iste stavke u navigacionoj fioci umesto u zaglavlju.

### Pretraga vodiča

Pritisni **Ctrl+K** (**Cmd+K** na Macu) bilo gde da otvoriš paletu komandi: jedno polje za pretragu preko tvojih računa, primalaca, kategorija, obaveza, hartija od vrednosti, izveštaja, podešavanja, transakcija i ovog vodiča. Koristi tastere sa strelicama **Gore** i **Dole** za kretanje kroz rezultate, **Enter** da otvoriš jedan, a **Tab** da skočiš na radnje, kao što je pokretanje nove transakcije za primaoca koga si tražio (**Ctrl+Enter**, ili **Cmd+Enter** na Macu). **Esc** je zatvara.

![Paleta komandi prikazuje primaoce, obaveze i transakcije za jednu pretragu](images/command-palette.png)

Ukucaj samo **?** bilo gde gde već ne kucaš u neko polje da pretražiš samo vodič, bez napuštanja ekrana na kom si. Odeljci sa stranice koju gledaš rangiraju se prvi, pa prečica ? na primer na stranici Budžeti navodi odeljke o budžetima pre svega ostalog; kucaj da pretražiš i sve ostalo. Koristi tastere sa strelicama **Gore** i **Dole** za kretanje kroz rezultate i **Enter** da otvoriš jedan u panelu pomoći, ili **Esc** da zatvoriš pretragu bez otvaranja ičega. Isti dijalog se otvara i dugmetom **Pretraga** u samom panelu pomoći.

Nekoliko stvari koje treba znati:

- **Vodič dolazi uz tvoj Troškovnik.** Panel prikazuje vodič za verziju koju koristiš, uključujući snimke ekrana, pa radi bez internet veze. Svaki snimak ekrana odgovara svetloj ili tamnoj temi u kojoj je Troškovnik i menja se kad promeniš temu. Ispod svakog, **Prikaži snimak ekrana na troskovnik.local** otvara istu sliku na ovom sajtu.
- **Ctrl-klik, Cmd-klik ili klik srednjim tasterom na ikonu ?** otvara stranicu na troskovnik.local u novoj kartici umesto u panelu. Ako se vodič ne može učitati, ikona to radi i na običan klik.
- **Vodič je na engleskom**, bez obzira na jezik koji je podešen u aplikaciji Troškovnik. Na drugom jeziku panel to navodi pri vrhu; dugmad i oznake oko njega su prevedeni.
- **Podešavanja > Pomoć i podrška** ima stavku **Dokumentacija** koja otvara panel na početku vodiča.

---

## Instaliranje kao progresivna veb aplikacija

Troškovnik je **progresivna veb aplikacija (PWA)**, što znači da se može instalirati direktno iz pregledača i pokretati kao izvorna aplikacija -- bez prodavnice aplikacija.

### Šta dobijaš

- **Samostalan prozor** -- Troškovnik se otvara u sopstvenom prozoru bez kartica pregledača, adresne trake i drugih elemenata pregledača, što daje osećaj izvorne aplikacije
- **Ikona na početnom ekranu / u pokretaču aplikacija** -- Pokreni Troškovnik jednim dodirom ili klikom, kao bilo koju drugu instaliranu aplikaciju
- **Brže pokretanje** -- Statički resursi (JavaScript, stilovi, fontovi, slike) keširaju se lokalno pomoću servisnog radnika (service worker), pa se okvir aplikacije brzo učitava pri narednim posetama
- **Radi na svakom savremenom uređaju** -- Računar (Windows, macOS, Linux) i mobilni uređaji (Android, iOS / iPadOS)

> **Napomena:** PWA kešira samu aplikaciju, ali tvojim finansijskim podacima i dalje treba mrežna veza sa tvojim Troškovnik serverom. PWA ne pruža potpuno vanmrežni pristup transakcijama, računima ili izveštajima.

### Pre instalacije

> [!NOTE]
> **Troškovnik za Windows i macOS:** aplikacija već ima sopstveni prozor. Da instaliraš Troškovnik kao aplikaciju pregledača na istom računaru, izaberi **Open in browser** u meniju ikone Troškovnika i instaliraj ga odatle; `http://127.0.0.1` se računa kao lokalna adresa, pa ga pregledač nudi. Telefoni i drugi uređaji moraju prvo da budu pušteni ([Windows](windows.md#using-troskovnik-on-other-devices), [macOS](macos.md#using-troskovnik-on-other-devices)).

- Troškovniku se mora pristupati preko **HTTPS-a** (ili preko `http://localhost` za lokalni razvoj). Pregledači ne nude instalaciju na običnim HTTP adresama.
- Koristi savremen pregledač koji podržava PWA (Chrome, Edge, Safari, Firefox, Brave, Opera ili Samsung Internet).

### Instaliranje na računaru (Chrome, Edge, Brave)

1. Otvori Troškovnik u pregledaču i prijavi se
2. Potraži **ikonu za instalaciju** u adresnoj traci (mala ikona monitora ili računara, često sa desne strane)
3. Klikni ikonu, pa klikni **Install**
4. Troškovnik će se otvoriti u sopstvenom prozoru, a ikona će biti dodata na spisak aplikacija, u Start meni ili na Dock

Alternativno, otvori meni pregledača (tri tačke) i izaberi **Install Troškovnik...** ili **Apps > Install this site as an app**.

### Instaliranje na Androidu (Chrome, Edge, Samsung Internet)

1. Otvori Troškovnik u mobilnom pregledaču i prijavi se
2. Dodirni **dugme menija** (tri tačke u gornjem desnom uglu)
3. Dodirni **Install app** ili **Add to Home screen**
4. Potvrdi dodirom na **Install**
5. Ikona aplikacije Troškovnik pojaviće se na početnom ekranu i u fioci aplikacija

### Instaliranje na iPhoneu ili iPadu (Safari)

Safari ne prikazuje automatski zahtev za instalaciju, pa Troškovnik moraš da dodaš iz menija Share:

1. Otvori Troškovnik u **Safariju** (drugi iOS pregledači ne podržavaju instalaciju PWA)
2. Dodirni dugme **Share** (kvadrat sa strelicom nagore) na dnu ekrana
3. Pomeri se naniže i dodirni **Add to Home Screen**
4. Po želji izmeni naziv, pa dodirni **Add**
5. Ikona aplikacije Troškovnik pojaviće se na početnom ekranu

### Instaliranje na Firefoxu za Android

1. Otvori Troškovnik u Firefoxu i prijavi se
2. Dodirni **dugme menija** (tri tačke)
3. Dodirni **Install** ili **Add to Home screen**
4. Potvrdi instalaciju

### Deljenje fajlova u Troškovnik

Kad se instalira, Troškovnik se pojavljuje u listu za deljenje operativnog sistema na Androidu i u Chromium pregledačima na računaru (Safari na iPhoneu i iPadu to ne podržava). Podeli račun ili preuzimanje iz banke sa Troškovnikom i ekran **Podeljeno sa Troškovnik-om** navodi svaki primljeni fajl, uz razlog pored svakog koji ne može da se koristi, i nudi šta da uradiš sa njima:

- **Priloži novoj transakciji** -- za slike i PDF fajlove
- **Uvezi kao izvod** -- za CSV, OFX, QFX i QIF fajlove; ovo otvara čarobnjak za uvoz sa već učitanim fajlovima (vidi [Uvoz transakcija](importing-transactions.md#sharing-files-from-another-app))
- **Pošalji AI asistentu** -- kad je AI provajder podešen
- **Odbaci**

Ništa se ne čuva dok ne izabereš. Podeljeni fajlovi čekaju na uređaju jedan sat, a Troškovnik mora biti otvoren na uređaju bar jednom pre nego što mu lista za deljenje može predati fajlove.

### Deinstaliranje

Da ukloniš instaliranu PWA:

- **Računar** -- Otvori instalirani prozor aplikacije Troškovnik, klikni meni sa tri tačke u njemu i izaberi **Uninstall Troškovnik...**. Na Windowsu i macOS-u možeš i da deinstaliraš iz uobičajenog spiska aplikacija operativnog sistema.
- **Android** -- Dugo pritisni ikonu aplikacije Troškovnik i dodirni **Uninstall** (ili je prevuci u zonu za deinstalaciju)
- **iOS / iPadOS** -- Dugo pritisni ikonu aplikacije Troškovnik na početnom ekranu i dodirni **Remove App > Delete App**

### Rešavanje problema

- **Ne vidim opciju za instalaciju.** Proveri da Troškovniku pristupaš preko HTTPS-a, da koristiš podržan pregledač i da je sajt potpuno učitan. Neki pregledači traže kratku interakciju sa stranicom pre nego što ponude instalaciju.
- **Aplikacija posle ažuriranja prikazuje zastareli sadržaj.** Zatvori i ponovo otvori instalirani prozor da servisni radnik preuzme novu verziju. Na računaru možeš i da desnim klikom na ikonu aplikacije izabereš ponovno učitavanje.
- **Želim ponovo da instaliram posle deinstalacije.** Obriši keš sajta i podatke servisnog radnika u pregledaču, pa ponovo poseti Troškovnik da bi se opet pojavio zahtev za instalaciju.

---

## Sledeći koraci

Kad imaš instaliran Troškovnik i napravljen prvi račun, evo preporučenih sledećih koraka:

1. **Prelaziš sa programa Microsoft Money?** Prati detaljan vodič [Uvoz iz programa Microsoft Money](importing-from-microsoft-money.md) -- Troškovnik direktno čita tvoj `.mny` fajl
2. **Prelaziš sa programa Quicken?** Prati detaljan vodič [Uvoz iz programa Quicken](importing-from-quicken.md)
3. **Podesi svoje kategorije** -- Prilagodi podrazumevane kategorije u [Kategorije i primaoci](categories-and-payees.md)
4. **Dodaj svoje račune** -- Napravi sve svoje finansijske račune u [Računi](accounts.md)
5. **Zakaži ponavljajuće transakcije** -- Podesi svoje obaveze i redovne uplate u [Obaveze i uplate](bills-and-deposits.md)
6. **Istraži izveštaje** -- Pogledaj odeljak [Izveštaji](reports.md) da vidiš koji su uvidi dostupni
7. **Uvezi iz svoje banke** -- Unesi CSV, OFX/QFX ili QIF preuzimanja pomoću [Uvoz transakcija](importing-transactions.md)
8. **Zaštiti svoj nalog** -- Podesi dvofaktorsku autentifikaciju i pregledaj ostale opcije u [Podešavanja i bezbednost](settings-and-security.md)
