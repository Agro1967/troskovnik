# Pristup u hitnim slučajevima

Pristup u hitnim slučajevima ti omogućava da odrediš jedan ili više kontakata od poverenja koji će automatski dobiti magični link za preuzimanje tvog naloga u Troškovniku ako se duže vreme ne prijaviš. Namenjen je slučajevima nesposobnosti, hospitalizacije ili drugim najtežim scenarijima, kada partner, član porodice ili izvršilac mora da pristupi tvojim finansijskim evidencijama u tvoje ime.

Funkcija je potpuno automatizovana. Kada se podesi, dnevna provera u pozadini prati neaktivnost i, kada se dostigne prag, svakom određenom kontaktu šalje e-poštom link za jednokratnu upotrebu pomoću kog može da postavi novu lozinku na tvom nalogu. Pre odobravanja pristupa dobijaš podsetnik e-poštom, tako da imaš priliku da se prijaviš i vratiš odbrojavanje na početak.

---

## Kako funkcioniše

| Korak | Šta se dešava |
|-------|---------------|
| 1. Uključuješ funkciju | Dodaješ jedan ili više kontakata od poverenja i biraš dva praga: kada počinju podsetnici i kada se odobrava pristup |
| 2. Prestaješ da koristiš Troškovnik | Server beleži vreme tvoje poslednje prijavljene aktivnosti |
| 3. Dostiže se prag za podsetnike | Jednom dnevno dobijaš e-poštu sa upozorenjem da se pristup u hitnim slučajevima približava |
| 4. Dostiže se prag za odobravanje | Svaki kontakt dobija e-poštom magični link za jednokratnu upotrebu; ti više ne dobijaš podsetnike |
| 5. Kontakt koristi link | Postavlja novu lozinku, sve postojeće sesije se opozivaju i kontakt je prijavljen kao ti |
| 6. Funkcija se sama isključuje | Pristup u hitnim slučajevima se isključuje na preuzetom nalogu da se ciklus ne bi ponavljao |

Ako se vratiš pre nego što iko iskoristi link, sledeća dnevna provera poništava linkove i odbrojavanje počinje iznova (pogledaj [Šta se dešava kada se pristup odobri](#what-happens-when-access-is-granted)).

> [!IMPORTANT]
> Pristup u hitnim slučajevima je „prekidač mrtvog čoveka“, a ne upozorenje u realnom vremenu. Osmišljen je da se aktivira tek posle više dana ili nedelja neaktivnosti. Nije pravi alat za stalni zajednički pristup -- za to koristi [Zajednički pristup](shared-access.md).

---

## Preduslovi

> [!NOTE]
> **Troškovnik za Windows i macOS:** Pristup u hitnim slučajevima nije dostupan. Aplikacija ne može da šalje e-poštu, a kontakt ionako ne bi mogao da pristupi Troškovniku na tvom računaru. Zapiši gde se nalaze tvoje rezervne kopije i ključ za oporavak i kako se vraćaju ([Windows](windows.md#backups-and-disaster-recovery), [macOS](macos.md#backups-and-disaster-recovery)), pa to ostavi nekome u koga imaš poverenja.

Pristup u hitnim slučajevima zavisi od dve stvari koje administrator podešava na serveru:

- **Odlazna e-pošta** (env promenljive `SMTP_HOST`, `SMTP_USER` i `SMTP_PASSWORD`). Podsetnici i linkovi za preuzimanje šalju se e-poštom.
- **`ENCRYPTION_KEY`**. Link za preuzimanje svakog kontakta čuva se šifrovan da bi se neuspela isporuka mogla ponoviti istim linkom, a i poruka tvojim kontaktima čuva se šifrovana.

Kada nešto od ovoga nedostaje, stranica Pristup u hitnim slučajevima to navodi na vrhu (**E-pošta nije podešena** ili **Potreban je ključ za šifrovanje**), a kontrole koje bi uključile funkciju -- **Uključi hitni pristup**, dva polja sa brojem dana, **Dodaj kontakt** i dugmad za poruku -- onemogućene su. Funkcija koja je već uključena uvek može da se isključi, čak i na serveru koji je u međuvremenu izgubio podešavanja e-pošte ili ključ.

![Upozorenje koje se prikazuje na stranici Pristup u hitnim slučajevima kada server nema podešenu odlaznu e-poštu](images/emergency-access-email-warning.png)

Funkcija nije dostupna:

- U demo režimu
- Kada pregledaš nalog drugog korisnika preko [Zajedničkog pristupa](shared-access.md) (samo vlasnik naloga može da podesi sopstveni pristup u hitnim slučajevima)

---

## Stranica Pristup u hitnim slučajevima

Otvori **Podešavanja** (ikonica zupčanika sa tvojim imenom u gornjem desnom uglu) i u meniju podešavanja izaberi **Hitni pristup**, ili klikni karticu **Hitni pristup** na stranici Podešavanja. Stranica ima četiri kartice:

- **Podešavanja** -- prekidač za uključivanje i isključivanje i dva praga neaktivnosti
- **Poruka tvojim kontaktima** -- neobavezna šifrovana poruka za tvoje kontakte
- **Kontakti za hitne slučajeve** -- ljudi koji dobijaju link za preuzimanje
- **Status** -- tvoj poslednji pristup, poslednji poslati podsetnik i da li je pristup odobren

![Stranica Pristup u hitnim slučajevima sa karticama Podešavanja, Poruka, Kontakti za hitne slučajeve i Status, sa dodata dva kontakta](images/emergency-access-settings.png)

---

## Uključivanje pristupa u hitnim slučajevima

1. Otvori **Podešavanja > Hitni pristup**
2. Dodaj bar jedan kontakt (pogledaj [Dodavanje kontakata za hitne slučajeve](#adding-emergency-contacts))
3. Uključi **Uključi hitni pristup**
4. Postavi pragove neaktivnosti (pogledaj [ispod](#inactivity-thresholds))
5. Klikni **Sačuvaj podešavanja**

Samo uključivanje funkcije ne šalje nikakvu e-poštu. Podsetnici i odobravanje pristupa aktiviraju se tek kada se pragovi neaktivnosti prekorače. Pristup se nikada ne odobrava dok nemaš nijedan kontakt: ako je spisak prazan, dnevna provera te jednostavno preskače.

---

## Pragovi neaktivnosti

Pristup u hitnim slučajevima koristi dva praga izražena u danima:

| Podešavanje | Podrazumevano | Opseg | Opis |
|-------------|---------------|-------|------|
| **Dana neaktivnosti pre odobravanja pristupa** | 14 | 2--365 | Posle ovoliko dana bez prijavljenog zahteva od tebe, svakom kontaktu se e-poštom šalje link za preuzimanje |
| **Dana neaktivnosti pre podsetnika e-poštom** | 7 | 1--364 | Posle ovoliko dana počinješ da dobijaš upozoravajuću e-poštu jednom dnevno |

Oba praga su celi dani, a prag za podsetnik mora biti strogo manji od praga za odobravanje (obrazac odbija čuvanje koje to krši).

### Šta se računa kao „aktivnost“

Svaki prijavljeni zahtev ka Troškovnik serveru vraća sat na početak -- otvaranje kontrolne table, pregled izveštaja, unos transakcije ili integracija koja koristi jedan od tvojih API tokena. Ne moraš ponovo da se prijavljuješ; otvorena sesija koja se tiho osvežava računa se kao aktivnost.

Kartica **Status** prikazuje **Poslednji pristup** (sa podatkom koliko je prošlo), **Poslednji podsetnik poslat** i **Status odobrenja** (*još nije odobreno* ili datum kada je pristup odobren). Ako nisi bio aktivan otkako je ova funkcija puštena u rad, server koristi vreme tvoje poslednje prijave.

---

## Dodavanje kontakata za hitne slučajeve

1. U kartici **Kontakti za hitne slučajeve** klikni **Dodaj kontakt**
2. Unesi **Ime** i **E-pošta** kontakta
3. Klikni **Dodaj kontakt**

![Dijalog za dodavanje kontakta za hitne slučajeve sa poljima za ime i e-poštu](images/emergency-access-add-contact.png)

Možeš dodati koliko god kontakata želiš, svaki sa drugom adresom e-pošte. Svaki kontakt dobija sopstveni magični link kada se pristup odobri -- pobeđuje kontakt koji prvi iskoristi link, a linkovi ostalih kontakata se automatski poništavaju.

U bilo kom trenutku možeš da **Izmeni** ime ili e-poštu kontakta. Izmena e-pošte poništava svaki link koji je već izdat na staru adresu, pa ne moraš da isključuješ funkciju dok to menjaš.

Kontakt možeš i da **Ukloni** sa spiska. Uklanjanje kontakta poništava i svaki link koji on možda već ima. Kontakt dodat *nakon* odobravanja pristupa dobija sopstveni link pri sledećoj dnevnoj proveri.

> [!TIP]
> Koristi samo ime -- e-pošta se kontaktu obraća po imenu („Zdravo Ana“), pa prezime nije potrebno.

---

## Slobodna poruka

Možeš da napišeš neobaveznu poruku do 4.000 znakova koja će biti uključena u e-poštu o odobrenju i prikazana kontaktu na stranici za preuzimanje čim preuzme nalog. Tipičan sadržaj:

- Gde se nalaze papirna dokumentacija, ključevi sefa ili menadžeri lozinki
- Brojevi računa u institucijama koje nisu u Troškovniku
- Želje u vezi sa sahranom ili uputstva za izvršioce
- Napomena o tome zašto kontakt prima e-poštu

### Dodavanje ili izmena poruke

Poruka je **šifrovana u mirovanju** ključem koji drži server, a za čitanje ili upis poruke potrebna je ponovna provera identiteta. Ovo štiti poruku od nekoga ko je preuzeo već otvorenu Troškovnik sesiju.

1. U kartici **Poruka tvojim kontaktima** klikni **Dodaj poruku** (prvi put) ili **Izmeni poruku**
2. U dijalogu **Potvrdi da si to ti** potvrdi da si to ti:
   - **Korisnici sa lozinkom:** unesi trenutnu lozinku naloga
   - **Korisnici sa dvofaktorskom potvrdom:** unesi šestocifreni kod iz aplikacije za autentifikaciju
   - **Korisnici jedinstvene prijave:** nastavi do provajdera identiteta da se ponovo prijaviš
3. Ukucaj poruku i klikni **Sačuvaj poruku**

![Dijalog Potvrdi da si to ti, koji traži lozinku naloga pre nego što poruka može da se pročita ili izmeni](images/emergency-access-verify.png)

Posle provere, poruka je otključana pet minuta -- u kartici poruke prikazuje se odbrojavanje *Otključano još MM:SS*. Klikni **Zaključaj sada** da je odmah ponovo zaključaš. Kada je zaključana, moraš ponovo da se proveriš da bi je pregledao ili izmenio. Čuvanje prazne poruke uklanja je.

![Uređivač poruke, otključan, sa odbrojavanjem i dugmetom Zaključaj sada](images/emergency-access-message.png)

### Čitanje poruke

Dok je zaključana, kartica poruke prikazuje da li je poruka postavljena, broj njenih znakova i vreme poslednje izmene -- ali sadržaj ostaje skriven dok ne klikneš **Prikaži poruku** i ponovo se ne proveriš.

> [!NOTE]
> Poruka se čuva šifrovana algoritmom AES-256-GCM pod serverskim `ENCRYPTION_KEY`, tako da je sama kopija baze podataka ne otkriva. Server u radu drži ključ i dešifruje poruku kada je uključuje u e-poštu o odobrenju ili ti je prikazuje nakon ponovne provere.

---

## E-pošta sa podsetnikom

Kada pređeš prag za podsetnik, Troškovnik ti šalje e-poštu sa podsetnikom iz svoje dnevne provere, koja se pokreće u 9:00 po serverskom vremenu. E-pošta ti saopštava:

- Koliko dana si neaktivan
- Koliko dana ostaje do odobravanja pristupa
- Koji kontakti će biti obavešteni

Najviše jedan podsetnik se šalje dnevno. Ponovna upotreba Troškovnika vraća brojač na početak i zaustavlja podsetnike.

Ako odlazna e-pošta ili `ENCRYPTION_KEY` nisu podešeni na serveru, podsetnici se ne šalju i pristup se ne odobrava. Stranica Pristup u hitnim slučajevima prikazuje upozorenje kada je to slučaj.

---

## Šta se dešava kada se pristup odobri

Kada se dostigne prag za odobravanje:

1. Za svaki kontakt se generiše link za preuzimanje za jednokratnu upotrebu
2. Svaki kontakt dobija e-poštu pod naslovom „Odobren ti je pristup u hitnim slučajevima Troškovnik nalogu korisnika *[Tvoje ime]*“
3. Link važi **30 dana**
4. Stranica prikazuje crveni baner sledeći put kada se prijaviš: *„Hitni pristup je već odobren“*, sa datumom kada se to dogodilo

**Ako se vratiš pre nego što iko iskoristi link**, sledeća dnevna provera primećuje da si ponovo aktivan: poništava svaki neiskorišćen link, vraća odbrojavanje na početak i šalje ti e-poštu o tome. Link ne može da se iskoristi kada se vratiš unutar praga za odobravanje, čak ni pre nego što se ta provera pokrene. Da bi linkove poništio odmah, obriši stanje odobrenja (pogledaj [Brisanje stanja odobrenja](#clearing-the-granted-state)).

Ako link nije mogao da bude isporučen kontaktu (na primer, e-mail server je kratko bio nedostupan), dnevna provera tom kontaktu šalje isti link ponovo.

---

## Preuzimanje pristupa u hitnim slučajevima (za kontakt)

Ako si primio e-poštu o pristupu u hitnim slučajevima, preuzmi nalog ovim koracima:

1. Otvori link iz e-pošte. Izgleda ovako: `https://your-troskovnik-server/emergency-access/claim?token=...`
2. Stranica te pozdravlja po imenu. Ne ponavlja ime vlasnika naloga niti njegovu poruku dok preuzimanje ne uspe: e-pošta već prikazuje oba, a sam link ne dokazuje ko ga je otvorio
3. Unesi **Nova lozinka** (mora ispunjavati uobičajene zahteve Troškovnika i ne sme se nalaziti u bazi procurelih lozinki [Have I Been Pwned](https://haveibeenpwned.com/))
4. Unesi je ponovo u polje **Potvrdi lozinku** i klikni **Preuzmi pristup u hitnom slučaju**

![Stranica za preuzimanje pristupa u hitnim slučajevima sa pozdravom i poljima za novu lozinku](images/emergency-access-claim.png)

Posle uspešnog preuzimanja:

- Prethodna lozinka vlasnika zamenjuje se tvojom
- Sve postojeće sesije se odjavljuju, a pouzdani uređaji naloga, lični pristupni tokeni i ovlašćenja povezanih AI ili MCP klijenata se opozivaju
- Dvofaktorska potvrda identiteta se isključuje na nalogu (moraš je ponovo uključiti u Podešavanjima ako je želiš)
- Svi srodni magični linkovi za isti nalog se poništavaju -- ti si jedini novi držalac
- Pristup u hitnim slučajevima se automatski isključuje na preuzetom nalogu
- Prijavljen si. Ako je vlasnik naloga napisao poruku, ona se prikazuje sa dugmetom **Nastavi na kontrolnu tablu**; u suprotnom odmah dospevaš na kontrolnu tablu

> [!IMPORTANT]
> **Samo jednom.** Link za preuzimanje može da se iskoristi samo jednom. Osvežavanje stranice posle uspešnog preuzimanja ili otvaranje linka u drugom pregledaču ne uspeva i prikazuje „Ovaj link za pristup u hitnim slučajevima je nevažeći, istekao je ili je već iskorišćen.“

### Ograničenje broja zahteva

Zahtevi sa stranice za preuzimanje (prikaz pregleda i završetak preuzimanja) ograničeni su na 5 pokušaja na 15 minuta po IP adresi, tako da je grubo pretraživanje ispravnih linkova neizvodljivo.

---

## Brisanje stanja odobrenja

Ako se odobrenje aktivira greškom (npr. bio si na odmoru i ignorisao si e-poštu sa podsetnicima), čim se ponovo prijaviš možeš da poništiš sve neiskorišćene linkove za preuzimanje:

1. Otvori **Podešavanja > Hitni pristup**
2. Crveni baner glasi *„Hitni pristup je već odobren“*
3. Klikni **Obriši stanje odobrenja**
4. Potvrdi sa **Obriši** u dijalogu

Brisanje stanja odobrenja:

- Poništava svaki neiskorišćeni magični link za tvoje kontakte
- Vraća oznaku odobrenja i raspored podsetnika na početak, pa sledeći ciklus počinje iznova od tvoje trenutne aktivnosti
- Ostavlja funkciju uključenom (tako da se podsetnici nastavljaju ako ponovo postaneš neaktivan)

Ako želiš da je potpuno isključiš, umesto toga isključi funkciju (pogledaj ispod).

---

## Isključivanje pristupa u hitnim slučajevima

1. Otvori **Podešavanja > Hitni pristup**
2. Isključi **Uključi hitni pristup**
3. Klikni **Sačuvaj podešavanja**

Isključivanje funkcije:

- Odmah zaustavlja dnevnu proveru za tvoj nalog
- Poništava sve neiskorišćene magične linkove
- Čuva spisak kontakata i poruku, pa možeš ponovo da uključiš funkciju bez ponovnog unosa

Da trajno ukloniš poruku ili kontakte, izmeni ih pojedinačno.

---

## Bezbednosne napomene

| Zabrinutost | Zaštita |
|-------------|---------|
| **Curenje poruke iz baze podataka** | Tekst poruke je šifrovan u mirovanju algoritmom AES-256-GCM ključem `ENCRYPTION_KEY` sa servera |
| **Curenje linka za preuzimanje iz baze podataka** | Link radi samo sa svojim nasumičnim tokenom, a baza čuva heš tokena i kopiju šifrovanu pod `ENCRYPTION_KEY` -- nikada token u čitljivom obliku |
| **Grubo pogađanje linkova za preuzimanje** | 256-bitni nasumični tokeni; ograničenje od 5 zahteva na 15 minuta po IP adresi i za pregled i za preuzimanje |
| **Ponovna upotreba linka / replay** | Jednokratna upotreba: preuzimanje troši link i poništava sve srodne linkove istog vlasnika u istoj transakciji baze podataka |
| **Zastareli linkovi nakon povratka vlasnika** | Linkovi prestaju da rade čim vlasnik ponovo postane aktivan, dnevna provera ih poništava, a isključivanje ili brisanje stanja odobrenja poništava ih odmah. Linkovi takođe ističu posle 30 dana |
| **Zastarela sesija koja čita poruku** | Čitanje ili upis poruke zahteva ponovni dokaz identiteta u poslednjih pet minuta |
| **Otmica naloga preko pristupa u hitnim slučajevima** | Pristup se odobrava tek posle podešenog broja *uzastopnih* neaktivnih dana. Svaki prijavljeni zahtev vraća brojač na početak |

---

## Ograničenja

- **Isporuka e-pošte je ključna.** Ako promeniš provajdera e-pošte ili kontakt promeni svoj, e-pošta o odobrenju može tiho da se vrati. Održavaj spisak kontakata ažurnim.
- **Sat je na strani servera.** Otvorena Troškovnik kartica koja tiho osvežava sesiju računa se kao aktivnost -- zatvori karticu ako zaista želiš da tajmer odmiče.
- **Prvo preuzimanje pobeđuje.** Ako imaš više kontakata, oni ne mogu da dele pristup preko ove funkcije -- prvi koji preuzme preuzima nalog, a ostali su zaključani. Koristi [Zajednički pristup](shared-access.md) ako želiš da više ljudi ima stalan pristup.
- **Dvofaktorska potvrda identiteta se isključuje pri preuzimanju.** Novi vlasnik naloga može da je ponovo uključi u Podešavanjima, ali postoji kratak period u kom nalog štiti samo lozinka.
- **Nalozi sa jedinstvenom prijavom postaju nalozi sa lozinkom pri preuzimanju.** Pošto preuzimanje postavlja lozinku, nalog se od tada prijavljuje tom lozinkom. Ako kontakt posle želi da nastavi da koristi jedinstvenu prijavu, administrator bi morao ponovo da poveže nalog.
- **Nije deo rezervne kopije.** Podešavanja pristupa u hitnim slučajevima, kontakti i poruka nisu uključeni u [rezervne kopije](backup-and-restore.md#what-is-backed-up); posle vraćanja na novi server podesi ih ponovo.
