# Kategorije i primaoci

Kategorije i primaoci su organizaciona okosnica tvojih finansijskih podataka. Kategorije razvrstavaju *za šta* je novac potrošen, dok primaoci beleže *kome* je novac otišao ili od koga je stigao.

---

## Kategorije

Kategorije služe za razvrstavanje transakcija po nameni (npr. „Namirnice“, „Kirija“, „Plata“). Čine hijerarhijsko stablo sa nadređenim i podređenim kategorijama.

> [!NOTE]
> Nov nalog nema nijednu kategoriju. Stranica Kategorije tada nudi **Uvezi podrazumevane kategorije** ili **Napravi sopstvene**. Uvoz traži **Država** (Kanada, Ujedinjeno Kraljevstvo i Sjedinjene Američke Države dodaju sopstvene poreske kategorije i kategorije davanja; **Opšte** ne dodaje nijednu) i **Jezik** na kom se prave nazivi, bilo koji od jezika na koje je Troškovnik preveden. Rezultat je običan skup kategorija prihoda i rashoda sa potkategorijama, koje možeš da preimenuješ, prebojiš ili obrišeš kao i svaku drugu. Uvoz je moguć samo dok nemaš nijednu sopstvenu kategoriju.

### Hijerarhija kategorija

Kategorije podržavaju odnose nadređena-podređena radi detaljnog praćenja:

```
Food & Dining (parent)
  |- Groceries (child)
  |- Restaurants (child)
  |- Coffee Shops (child)

Housing (parent)
  |- Rent (child)
  |- Utilities (child)
  |- Maintenance (child)
```

U izveštajima možeš da vidiš zbirove na nivou nadređene kategorije (sve „Food & Dining“) ili da se spustiš do pojedinačnih podređenih (samo „Groceries“). Podređena kategorija se prikazuje kao `Nadređena: Podređena` svuda gde je nadređena važna, na primer u izboru kategorije.

### Upravljanje kategorijama

Idi na **Alati > Kategorije** da otvoriš stranicu za upravljanje kategorijama.

![Stranica Kategorije: zbirovi za sve kategorije, prihode, rashode i kategorije najvišeg nivoa iznad stabla kategorija, svaki red sa ikonom, vrstom, brojem upotreba i radnjama](images/categories-page.png)

Četiri kartice na vrhu broje tvoje **Ukupno kategorija**, **Kategorije prihoda**, **Kategorije rashoda** i kategorije **Najvišeg nivoa**. Ispod njih, **Pretraži kategorije** pronalazi kategoriju po nazivu (potkategorija koja se poklapa povlači i svoju nadređenu, a nadređena koja se poklapa povlači sve svoje potkategorije), a dugmad **Sve**, **Rashodi**, **Prihodi** i **Prenosi** sužavaju spisak po vrsti. Meni **Sve grupe** sužava spisak na [grupe kategorija](#category-groups) koje označiš, ili na **Bez grupe** za kategorije koje nisu ni u jednoj.

Spisak prikazuje ikonu i boju svake kategorije, njen **Naziv**, **Vrstu**, **Broj** (transakcije plus svaka zakazana transakcija, stavka budžeta, pravilo ili drugi zapis koji je koristi, isti zapisi zbog kojih brisanje biva odbijeno) i **Opis**. Pored njih, kolona **Grupa** navodi [grupu](#category-groups) kategorije: običnim tekstom kada kategorija ima sopstvenu, a prigušenim kurzivom (čitač ekrana je čita kao „nasleđeno“) kada preuzima grupu nadređene. Kolona **Porez** pokazuje kako se kategorija računa u poreskim izveštajima, na primer **Odbitak 50%** ili **Oporezivi prihod**, a ostaje prazna za kategoriju koja nije uključena u poreske izveštaje. Klikni zaglavlje kolone da sortiraš po njoj. Kada radiš kao delegat, **Broj** izostavlja osobe i knjiženja zajedničkih troškova, koje ne možeš da vidiš; brisanje se i dalje odbija dok ih koriste zapis. Klikni red da otvoriš [stranicu sa detaljima](#category-detail-page) kategorije; klikni naziv kategorije da umesto toga vidiš njene transakcije (pogledaj [Pregled transakcija kategorije](#viewing-a-categorys-transactions)). **Izmeni** i **Obriši** nalaze se na kraju svakog reda (na telefonu pritisni i zadrži red, ili ga klikni desnim tasterom, da otvoriš njegove radnje).


<a id="grouping-and-columns"></a>

#### Grupisanje i kolone

Iznad spiska, **Grupiši po** prebacuje između **Nijedno** (obično stablo kategorija) i **Grupa kategorija**. Kada je grupisano, spisak postaje po jedan odeljak za svaku grupu po abecednom redu, pa **Bez grupe**, svaki sa brojem kategorija; kategorija stoji pod grupom koju na kraju ima, sopstvenom ili grupom nadređene, a njene potkategorije ostaju ispod nje. Meni **Kolone** pored toga sakriva kolone **Grupa** i **Porez**. Izbor se pamti u ovom pregledaču, a **Podešavanja > Podešavanja > Podrazumevani prikazi** postavlja podrazumevanu vrednost za tvoje ostale pregledače.


<a id="category-groups"></a>

#### Grupe kategorija

Grupa kategorija okuplja kategorije koje zajedno pripadaju (na primer **Domaćinstvo** ili **Posao**) da bi ih izveštaji i budžeti mogli koristiti. Kategorija navodi najviše jednu grupu, a potkategorija koja nema sopstvenu preuzima grupu nadređene. Klikni **Upravljaj grupama** na vrhu stranice Kategorije da otvoriš dijalog sa grupama:

![Dijalog Upravljanje grupama kategorija sa šest grupa, kao što su Dom, Automobil i Dobrobit, svaka sa opisom i brojem kategorija koje je navode](images/categories-groups-dialog.png)

- Spisak prikazuje svaku grupu sa brojem kategorija koje je navode.
- Ukucaj naziv i, po želji, **Opis** čemu grupa služi, pa klikni **Dodaj grupu** da je napraviš. Nazivi grupa su jedinstveni, bez obzira na velika i mala slova; naziv koji je već u upotrebi biva odbijen porukom pored polja. Opis grupe prikazuje se ispod njenog naziva.
- **Izmeni** menja naziv i opis grupe na licu mesta; novi naziv se prikazuje na svakoj kategoriji u grupi. Isprazni opis da ga ukloniš.
- **Obriši** traži da potvrdiš i navodi koliko kategorija će izgubiti grupu. Same kategorije se zadržavaju, kao i njihove transakcije.


<a id="creating-a-category"></a>

#### Pravljenje kategorije

1. Klikni **+ Nova kategorija**
2. Unesi podatke o kategoriji:

| Polje | Opis |
|-------|------|
| **Naziv kategorije** | Naziv kategorije (npr. „Namirnice“) |
| **Nadređena kategorija** | Neobavezna nadređena kategorija za ugnježdavanje; ostavi **Bez nadređene (najviši nivo)** za kategoriju najvišeg nivoa |
| **Vrsta** | **Rashod**, **Prihod** ili **Prenos**. Potkategorija uvek ima vrstu svoje nadređene (**Vrsta je nasleđena od nadređene**) |
| **Automatski znak** | Da li iznos koji uneseš dobija znak kategorije (pogledaj [Automatski znak](#automatic-sign)) |
| **Boja** | Boja za izveštaje i grafikone, izabrana iz palete, ili nijedna. Potkategorija može da **Nasledi od nadređene** |
| **Ikona** | Ikona prikazana pored naziva kategorije, ili **Bez ikone** |
| **Opis (nije obavezno)** | Beleška o tome šta spada u kategoriju |

3. Klikni **Napravi kategoriju**


<a id="colours-and-icons"></a>

#### Boje i ikone

Boja i ikona kategorije prikazuju se u spisku kategorija, na njenoj stranici sa detaljima, u registru transakcija i na grafikonima. Potkategorija bez sopstvene boje ili ikone koristi boju ili ikonu svoje nadređene (spisak kaže **Nasleđeno od nadređene** kada pokažeš na nju), pa možeš da obojiš celu granu bojenjem njene nadređene. U spisku kategorija pri gustini redova **Gusta**, ikona se svodi na obojenu tačku.

Polje **Ikona** otvara birač sa više od 2.000 ikona. Pre nego što išta ukucaš, prikazuje red **Predloženo** sa ikonama koje odgovaraju nazivu kategorije (kategorija **Namirnice** predlaže korpu za kupovinu, **Gorivo** pumpu za gorivo), a zatim skup **Uobičajeno** sa svakodnevnim finansijskim ikonama. Ukucaj u polje za pretragu da pronađeš bilo koju ikonu po onome što prikazuje ili čemu služi: **food**, **pet** ili **insurance**. Dugačak spisak poklapanja staje na prvih 120, pa nastavi da kucaš da ga suziš i pritisni **Enter** da izabereš prvo. Isti birač postavlja ikonu oznake i prilagođenog ili investicionog izveštaja. Predlozi i pretraga razumeju samo engleske reči.

![Birač ikona otvoren za kategoriju pod nazivom Namirnice, sa predloženim ikonama iznad skupa Uobičajeno](images/categories-icon-picker.png)


<a id="editing-a-category"></a>

#### Izmena kategorije

Klikni **Izmeni** u redu kategorije, ili **Izmeni** na njenoj stranici sa detaljima, da promeniš bilo koje od gornjih polja, pa klikni **Ažuriraj kategoriju**. Promena vrste kategorije najvišeg nivoa menja vrstu i svih njenih potkategorija. Vrsta kategorije ne može da se promeni, niti kategorija da se premesti pod nadređenu druge vrste, dok je drži transakcija, zakazana transakcija ili podešavanje (podrazumevana kategorija primaoca, kategorija računa imovine, kategorija kamate zajma) ili neka njena potkategorija i više ne bi odgovarala; Troškovnik to odbija i ništa se ne menja. Kategorija ne može da se premesti pod samu sebe ni pod neku od sopstvenih potkategorija.

Obrazac sadrži i polja ispod boje, ikone i opisa kategorije:

- **Skraćenica** je neobavezan kratak kod, jedinstven među tvojim kategorijama i [skraćenicama primaoca](#payee-abbreviations), koji možeš da ukucaš u brzom unosu umesto punog naziva i u bilo kom izboru kategorije. Ukucaj tačnu skraćenicu (velika i mala slova nisu važna) i ta kategorija se navodi prva, čak i kada njen naziv ne sadrži slova koja si ukucao; birač prikazuje skraćenicu i sitnim sivim slovima pored naziva. Delimična poklapanja skraćenice se ne navode. Ako je već koristi druga kategorija ili primalac, Troškovnik prikazuje tu poruku ispod polja i ne čuva ništa.
- **Grupa kategorija** je spisak sa pretragom tvojih [grupa](#category-groups). Ukucaj naziv koji ne postoji i izaberi **Napravi „naziv“** da odmah dodaš grupu. Potkategorija bez sopstvene grupe preuzima grupu nadređene, a obrazac je navodi ispod polja.
- **Označi kao (budžetiranje i trendovi)** kaže čemu kategorija služi: **Neophodno**, **Po želji** ili **Štednja** za kategoriju rashoda ili prenosa, **Redovan prihod** ili **Neredovan prihod** za kategoriju prihoda. Ostavi prazno da naslediš oznaku nadređene, koju obrazac prikazuje. Promena vrste briše oznaku koja više ne odgovara.
- **Porez** sadrži poreska podešavanja kategorije. Štikliraj **Uključi u poreske izveštaje** da ih koristiš; uklanjanje štikle zasivljuje polja, ali čuva ono što si uneo. **Poreski tretman** nudi samo izbore koji odgovaraju vrsti (na primer Oporezivi prihod za kategoriju prihoda, Odbitak, Poreski kredit ili Plaćeni porez za rashod), a **Procenat** se pojavljuje samo za Odbitak i Poreski kredit. Kada je kategorija u redu poreskog obrasca, tretman se prenosi u red svake stavke, pošto se kategorija može različito tretirati na svakom obrascu; polja za celu kategoriju prikazuju se samo dok nema redova, a novi red kreće od njih. **Redovi poreskog obrasca** navodi svaki red obrasca na kom se kategorija prijavljuje, po jedan red za svaki, a kategorija može biti na više njih, na jednom obrascu ili na više (na primer kamata na hipoteku i u saveznoj i u državnoj prijavi). **Dodaj red poreskog obrasca** dodaje red, a dugme sa korpom na redu ga uklanja. U svakom redu, **Poreski obrazac** pretražuje tvoje obrasce po nazivu obrasca, nazivu reda ili broju reda i pravi novi obrazac od onoga što ukucaš. **Red obrasca** navodi samo redove izabranog obrasca i na isti način može da napravi novi; promena obrasca briše red. **Primerak obrasca** navodi kojem primerku obrasca red pripada, na primer `2` ili `Rental: Main St`. U sledećem redu, **Poreski tretman** i **Procenat** kažu kako se kategorija računa na tom redu: kancelarija kod kuće može biti Odbitak od 50% na tvom poslovnom obrascu, a Informativno na drugom obrascu. **Isto kao kategorija** čini da red sledi tretman same kategorije, naveden pored, pa se menja kada se promeni tretman kategorije. **Samo kad je označeno** ograničava red na transakcije koje nose jednu od oznaka koje izabereš: ako je na redu za medicinske troškove izabrana oznaka Porodica, transakcija Medicinski troškovi računa se na tom redu samo kada je ona, ili njena stavka podele, označena sa Porodica. Ostavi prazno (**Bilo koja transakcija**) da se računa svaka transakcija. **Primaoci koji se računaju** na isti način ograničava red po primaocu: štikliraj primaoce da bi se kategorija na tom redu računala samo za njih, ili izaberi sve pa skini štikle sa nekih da se računaju svi primaoci osim njih (filter primalaca na stranici Transakcije radi isto). Ostavi na **Bilo koji primalac** da se računaju svi. Stavka podele računa se po primaocu svoje transakcije; transakcija bez primaoca izostavlja se kada izabereš primaoce, a zadržava kada neke izostaviš. Red sa i oznakama i primaocima računa transakciju samo kada se poklope oba. Red bez obrasca se ne čuva, a isti obrazac, red i primerak ne mogu se navesti dvaput. U [Poreskom pregledu](reports.md#tax-summary) kategorija na više redova pojavljuje se pod svakim od njih, u odeljku tretmana tog reda i po procentu tog reda, a svaki obrazac i svaki odeljak računaju je jednom.
- Na kategoriji koja ima potkategorije, **Primeni na N potkategorija** kopira poreska podešavanja na sve njih kada sačuvaš, preskačući one čijoj vrsti tretman ne odgovara, a poruka ti kaže koliko ih je promenjeno.

![Dijalog Izmena kategorije za kategoriju Pokloni i donacije: njena skraćenica, grupa kategorija i oznaka Po želji, te odeljak Porez uključen u poreske izveštaje sa redovima poreskog obrasca navedenim kao redovi (ovde jedan, red 34900 Donacije i pokloni obrasca T1 General, čiji je Poreski tretman Poreski kredit sa praznim poljem Procenat u redu ispod obrasca i reda), i Dodaj red poreskog obrasca ispod njih](images/categories-edit-dialog.png)


<a id="deleting-a-category"></a>

#### Brisanje kategorije

Klikni **Obriši** u redu kategorije ili na njenoj stranici sa detaljima. Troškovnik prvo proverava koliko zapisa koristi kategoriju (transakcije, zakazane obaveze i uplate, budžeti, pravila, izveštaji i drugo):

- Ako je ne koristi nijedan, dijalog kaže da kategorija može bezbedno da se obriše.
- Ako je koriste transakcije ili zakazane obaveze i uplate, izaberi kuda idu pod **Prebaci na:** druga kategorija, ili **Ostavi bez kategorije**. Oni se premeštaju i kategorija se briše u jednom koraku. Birač se prikazuje samo kada ima šta da se premesti.
- Ako je kategoriju još nešto koristi, brisanje se odbija i ništa se ne premešta. Dijalog navodi šta je koristi, sa linkom za svaku vrstu: budžeti, pravila, izveštaji, profili e-pošte za račune, odbici od plate, računi zajmova i knjiženja zajedničkih troškova. Promeni ili ukloni ih, pa ponovo obriši kategoriju.

![Dijalog za brisanje kategorije koja je u upotrebi, sa ponudom da se njene transakcije prebace na drugu kategoriju](images/categories-delete-dialog.png)

Kategorija koja još ima potkategorije ne može da se obriše: prvo premesti ili obriši njene potkategorije. Primaoci koji su obrisanu kategoriju koristili kao svoju [podrazumevanu kategoriju](#default-categories) ostaju bez nje. Brisanje ne može da se opozove iz dijaloga.

Ne postoji posebno spajanje kategorija: da spojiš jednu kategoriju u drugu, obriši je i prebaci njene transakcije na kategoriju koju zadržavaš.

### Stranica sa detaljima kategorije

Svaka kategorija ima stranicu sa detaljima, sa istorijom i analitikom. Klikni red na stranici Kategorije da je otvoriš.

![Stranica sa detaljima kategorije: potrošnja ove godine, mesečni prosek, grafikon mesečnih zbirova i osnovne informacije o kategoriji sa primaocima koji je koriste kao podrazumevanu](images/categories-detail.png)

Zaglavlje prikazuje naziv, ikonu i vrstu kategorije (i **Sistemska** za sistemsku kategoriju), sa **Prikaži transakcije**, **Izmeni** i **Obriši**. Naziv je ujedno i prebacivač: klikni ga da filtriraš svoje kategorije i pređeš na drugu bez povratka na spisak. Na telefonu ili tabletu, čim se naziv pomeri iz vidokruga, traka zaglavlja glasi **Kategorije – *naziv kategorije*** sa strelicom koja otvara isti meni. Ispod njega, stranica ima ove kartice:

- **Pregled**: **Potrošeno ove godine** (ili **Primljeno ove godine** za kategoriju prihoda) u poređenju sa istim periodom prošle godine, **Mesečni prosek**, **Prosečna transakcija**, broj **Transakcije** i **Poslednja transakcija**; grafikon mesečnih zbirova; **Najčešći primaoci** u poslednjih 12 meseci ili za sve vreme; raspodela **Potkategorije** sa udelom svake; računi sa kojih je **Plaćeno sa računa**; **Predstojeće zakazano**, obaveze i uplate u kategoriji; **Raspodela po oznakama** potrošnje kategorije po vrednostima [ključa oznake](tags.md#keyvalue-tags) (stavka podele računa se pod sopstvenim oznakama i oznakama svoje transakcije, jednom za svaku vrednost); **Osnovne informacije** o kategoriji (vrsta, nadređena, potkategorije, primaoci, prva i najveća transakcija (najveća se poredi u tvojoj izveštajnoj valuti i prikazuje kao nepoznata kada za valutu nema kursa), primaoci koji je koriste kao podrazumevanu kategoriju); i njena **Sezonalnost**, tipičan trošak svakog meseca u godini kada ima dovoljno istorije.
- **Transakcije**: svaka transakcija u kategoriji, izmenljiva na licu mesta, sa **Otvori u registru** da ih vidiš na stranici Transakcije.
- **Potkategorije** (za kategoriju koja ih ima): svaka potkategorija sa svojim zbirom i brojem transakcija.

Iznosi u drugoj valuti preračunavaju se u tvoju podrazumevanu valutu, a stranica to navodi.

### Pregled transakcija kategorije

Klikni naziv kategorije na stranici Kategorije (ili **Prikaži transakcije** na njenoj stranici sa detaljima) da otvoriš stranicu Transakcije filtriranu na tu kategoriju, tako da možeš da pregledaš svaku transakciju koja joj je dodeljena bez ručnog podešavanja filtera.

### Kategorije prihoda, rashoda i prenosa

Svaka kategorija ima jednu od tri vrste:

- **Kategorije prihoda** -- plata, honorari, prinosi od ulaganja itd.
- **Kategorije rashoda** -- namirnice, kirija, komunalije, zabava itd.
- **Kategorije prenosa** -- čemu je služilo kretanje novca između tvojih sopstvenih računa: uplate u investicije, otplate kreditnih kartica, uplate u štednju i slično.

Prihod i Rashod određuju kako se transakcije računaju u izveštajima (grafikoni prihoda i rashoda). Kategorija prenosa nije ni jedno ni drugo: prenos nije prihod ni potrošnja, pa nikada ne ulazi u te zbirove. Kategorija prenosa ide **samo na prenos**; Troškovnik je ne nudi na običnoj transakciji ni na redu kategorije u podeli i tamo je odbija. Skup **Uvezi podrazumevane kategorije** uključuje kratku grupu **Prenosi** (primenjuje se samo dok nemaš nijednu kategoriju; ništa se ne dodaje postojećem skupu); možeš da je preimenuješ, prebojiš ili obrišeš kao i svaku drugu, a **Napravi sopstvene** radi i za kategorije prenosa. Potkategorija preuzima vrstu svoje nadređene, pa su podređene kategorije kategorije prenosa takođe kategorije prenosa.

Kategorija rashoda je ujedno ono što uzima provizija ili porez na [investicionu transakciju](investments.md#fees-and-taxes), a kategorija prihoda je ono što uzima dividenda, kamata ili druga isplata. Kategorija koju koristi investiciona transakcija zadržava tu vrstu: promeni njenu vrstu tek pošto provizije, poreze ili isplate premestiš na drugo mesto. Brisanje kategorije ostavlja provizije, poreze i isplate koji su je koristili bez kategorije, sa nepromenjenim iznosima; izbor druge kategorije pod **Prebaci na:** premešta ih na nju, pod uslovom da je to kategorija rashoda za provizije i poreze, a kategorija prihoda za isplate (u suprotnom se ništa ne premešta i dijalog kaže zašto). Dijalog ih broji zajedno sa transakcijama koje premešta.

Ništa se ne menja u tvojim postojećim podacima: tvoje kategorije prihoda i rashoda i kategorije koje tvoji prenosi već nose ostaju kakve jesu.
### Automatski znak

Kada je **Automatski znak** uključen, iznos koji ukucaš za transakciju u kategoriji postaje negativan za kategoriju rashoda, a pozitivan za kategoriju prihoda, tako da nikada ne moraš da kucaš znak minus. Isključi ga (**Isključeno**) za kategoriju koja drži novac u oba smera, na primer povraćaje koje vodiš pod istom kategorijom kao i kupovinu; iznos se tada čuva tačno onako kako ga uneseš. Potkategorija može da **Nasledi od nadređene**, a obrazac pokazuje koje stanje nasleđuje.

### Kategorije na prenosima

Prenosi premeštaju novac između tvojih sopstvenih računa, pa se nikada ne računaju kao prihod ili rashod. Prenosu i dalje možeš po želji da dodeliš kategoriju, a to može biti **kategorija prenosa** ili, kao i ranije, kategorija prihoda ili rashoda.

- **Jedna kategorija po prenosu.** Kategorija pripada prenosu kao celini: postavi, promeni ili ukloni je na bilo kojoj strani i obe strane je prate. Prenos na tuđ račun, podeljen sa tobom, čuva po jednu kategoriju za svakog od vas: tvoja izmena utiče samo na tvoju stranu.
- **I red prenosa u podeli može da nosi kategoriju**, u uređivaču podele, isto kao prenos unet samostalno. Pravila za njegov parnjak, red kategorije, ne menjaju se: običan red ili red kategorije u podeli prima samo prihod ili rashod.
- **Gde se prikazuje.** U [Mesečnom i godišnjem pregledu](reports.md#spending-reports) prenos sa kategorijom prenosa pojavljuje se u grupi **Prenosi** pod tom kategorijom, kao odlazni i dolazni red; svaki drugi prenos ostaje u svom redu po računu. Stavka budžeta može da navede kategoriju prenosa (pogledaj [Budžeti](budgets.md#a-budget-line-on-a-transfer-category)). Stranica sa detaljima kategorije i filter na stranici Transakcije tretiraju je kao kategoriju prenosa, a njena stranica sa detaljima prikazuje **Odlivi ove godine**, **Prilivi ove godine** i **Neto ove godine**.
- **Pravila** mogu da postave kategoriju bilo koje vrste na prenos. Podrazumevana kategorija primaoca se nikada ne primenjuje na prenos.

Prenos koji nosi kategoriju prihoda ili rashoda nastavlja da se računa tamo gde se računao i ranije; Troškovnik ne upozorava na to niti to menja.

### Sistemske kategorije

Kategorija označena sa **(Sistemska)** ne može da se izmeni ni obriše; spisak i stranica sa detaljima to naznačavaju. Kategorije koje praviš, i one koje pravi podrazumevani uvoz, obične su kategorije koje možeš slobodno da menjaš.

---

## Primaoci

Primaoci predstavljaju ljude, firme ili subjekte sa kojima posluješ. Svakoj transakciji može se po želji dodeliti primalac.

### Upravljanje primaocima

Idi na **Alati > Primaoci** da otvoriš stranicu za upravljanje primaocima.

![Stranica Primaoci: brojevi svih, aktivnih i neaktivnih primalaca i onih bez podrazumevane kategorije, iznad spiska sa logotipom svakog primaoca, podrazumevanom kategorijom, brojem upotreba i poslednjom upotrebom](images/payees-page.png)

Četiri kartice na vrhu broje tvoje **Ukupno primalaca**, **Aktivni** i **Neaktivni**, i one **Bez kategorije**. Ispod njih:

- **Pretraga primalaca** pronalazi primaoca po nazivu.
- **Status**: **Svi**, **Aktivni** ili **Neaktivni**.
- **Podrazumevana kategorija**: **Svi primaoci**, **Bez podrazumevane kategorije** ili **Transakcije bez kategorije** (primaoci koji imaju transakcije bez kategorije).

Spisak prikazuje logotip svakog primaoca, **Naziv**, **Podrazumevana kategorija**, **Broj** (transakcije plus svaka zakazana transakcija, garancija, pravilo ili drugi zapis koji ga koristi), broj **Aliasi**, datum **Poslednja upotreba**, datum **Kreirano**, **Status** i **Beleške**; koje kolone staju zavisi od širine ekrana. Primalac sa transakcijama bez kategorije prikazuje koliko ih je pored svog naziva. Klikni zaglavlje kolone da sortiraš po njoj. Kada radiš kao delegat, **Broj** izostavlja osobe i knjiženja zajedničkih troškova, koje ne možeš da vidiš; brisanje se i dalje odbija dok ih koriste primaoca. Klikni red da otvoriš [stranicu sa detaljima](#payee-detail-page) primaoca; klikni naziv primaoca da umesto toga vidiš njegove transakcije. Svaki red ima **Spoji**, **Izmeni** i **Obriši** (**Ponovo aktiviraj** umesto **Spoji** za neaktivnog primaoca).

Meni **Održavanje** pored **+ Novi primalac** sadrži alate za grupne radnje: **Automatski spoji primaoce**, **Deaktiviraj nekorišćene**, **Automatski dodeli kategorije**, **Primeni podrazumevane kategorije** i **Podešavanja pretrage primaoca**, svaki opisan u nastavku.


<a id="creating-a-payee"></a>

#### Pravljenje primaoca

1. Klikni **+ Novi primalac**
2. Unesi podatke o primaocu:

| Polje | Opis |
|-------|------|
| **Naziv primaoca** | Naziv primaoca (npr. „Amazon“, „City Hydro“) |
| **Podrazumevana kategorija** | Automatski dodeljena kategorija za nove transakcije sa ovim primaocem |
| **Veb-sajt** | Veb-sajt primaoca (pogledaj [Kontakt podaci primaoca](#payee-contact-details)) |
| **Adresa** | Adresa primaoca |
| **E-pošta** | Adresa e-pošte primaoca |
| **Telefon** | Broj telefona primaoca, sa pozivnim brojem države |
| **Beleške (opciono)** | Neobavezne beleške o primaocu |
| **Skraćenice (opciono)** | Kratki kodovi, razdvojeni zarezima, koji prikazuju primaoca kada se ukucaju (pogledaj [Skraćenice primaoca](#payee-abbreviations)) |
| **Aliasi** | Obrasci sa džokerima za poklapanje naziva uvezenih transakcija (pogledaj [Aliasi primaoca](#payee-aliases)) |

3. Klikni **Kreiraj primaoca**

Aliase možeš da dodaš direktno tokom pravljenja primaoca -- nije potrebno prvo sačuvati primaoca pa ga izmeniti da bi se dodali aliasi.

Primaoci mogu da se prave i direktno pri unosu transakcije -- ako ukucaš naziv koji ne postoji, možeš ga odmah napraviti. Ako naziv koji ukucaš pripada primaocu kog si deaktivirao, Troškovnik nudi da ga **Ponovo aktiviraj** umesto pravljenja duplikata.


<a id="editing-a-payee"></a>

#### Izmena primaoca

Klikni **Izmeni** u redu primaoca, ili na njegovoj stranici sa detaljima, da promeniš naziv, podrazumevanu kategoriju, kontakt podatke, beleške ili aliase, pa klikni **Ažuriraj primaoca**.

![Dijalog Izmena primaoca sa podrazumevanom kategorijom, kontakt podacima, beleškama i aliasima primaoca](images/payees-edit-dialog.png)

Kada postaviš ili promeniš podrazumevanu kategoriju primaoca koji već ima transakcije, **Primeni ovu kategoriju na postojeće transakcije** ti omogućava da izabereš šta se s njima dešava: **Ne menjaj postojeće transakcije**, **Samo transakcije bez kategorije** ili **Sve transakcije** (svaka sa svojim brojem). Prenosi i podeljene transakcije se nikada ne menjaju, a dok je **Zaključaj usaglašene transakcije** uključeno (pogledaj [Podešavanja](settings-and-security.md#preferences)) ne menjaju se ni usaglašene transakcije, kao ni pri [pokretanju pravila](rules.md).


<a id="deleting-a-payee"></a>

#### Brisanje primaoca

Klikni **Obriši** u redu primaoca i potvrdi. Može da se obriše samo primalac koga ništa ne koristi. Ako ga još koristi transakcija, zakazana transakcija, garancija, pravilo, sačuvani izveštaj, predlog AI pregleda na čekanju, red poreskog obrasca kategorije ili drugi zapis, dijalog kaže **Brisanje nije moguće** i navodi svaku vrstu sa brojem i linkom. Za primaoca koji je još u upotrebi, [spoji](#merging-payees) ga sa drugim primaocem ili ga [deaktiviraj](#deactivating-unused-payees) da bi se sakrio sa spiskova primalaca uz očuvanje istorije.

### Stranica sa detaljima primaoca

Svaki primalac ima stranicu sa detaljima, sa istorijom, kontakt podacima i aliasima. Klikni red na stranici Primaoci da je otvoriš.

![Stranica sa detaljima primaoca: potrošnja ove godine, prosečna transakcija, grafikon mesečnih zbirova i ključne informacije o primaocu sa kontakt podacima](images/payees-detail.png)

Zaglavlje prikazuje logotip i naziv primaoca (logotip vodi na njegov veb-sajt), **Neaktivan** za deaktiviranog primaoca, i **Prikaži transakcije**, **Spoji**, **Izmeni** i **Deaktiviraj** (ili **Ponovo aktiviraj**). Naziv je ujedno i prebacivač: klikni ga da filtriraš svoje aktivne primaoce i pređeš na drugog (neaktivni primaoci nisu navedeni). Na telefonu ili tabletu, čim se naziv pomeri iz vidokruga, traka zaglavlja glasi **Primaoci – *naziv primaoca*** sa strelicom koja otvara isti meni. Ispod njega, stranica ima tri kartice:

- **Pregled**: **Potrošeno ove godine** (ili **Primljeno ove godine**) u poređenju sa istim periodom prošle godine, **Prosečna transakcija**, broj **Transakcije**, **Poslednja transakcija**, **Ponavljajuće** terećenje koje Troškovnik otkriva (njegova učestalost i uobičajeni iznos, i da li je cena porasla ili pala) i broj transakcija **Bez kategorije** (klikni ga da im primeniš podrazumevanu kategoriju ili da postaviš jednu); grafikon mesečnih zbirova; **Najveće kategorije** u poslednjih 12 meseci ili za sve vreme; računi sa kojih je **Plaćeno sa računa**; **Obaveze i ponavljajuće uplate**, obrazac otkriven u poslednjih 12 meseci i sledeća zakazana obaveza; **Ključne informacije** o primaocu (podrazumevana kategorija, status, prva, poslednja i najveća transakcija (najveća se poredi u tvojoj izveštajnoj valuti i prikazuje kao nepoznata kada za valutu nema kursa), aliasi, veb-sajt, adresa, telefon, e-pošta i beleške, sa **Potraži kontakt podatke**); i njegova **Sezonalnost**.
- **Transakcije**: svaka transakcija sa primaocem, izmenljiva na licu mesta, sa **Otvori u registru**. Klikni desnim tasterom na transakciju (na telefonu je dugo pritisni) i izaberi **Idi na transakciju u registru** da otvoriš stranicu Transakcije filtriranu na račun te transakcije, sa istaknutom transakcijom.
- **Aliasi**: [aliasi](#payee-aliases) primaoca, za dodavanje ili uklanjanje.

### Skraćenice primaoca

**Skraćenica** je kratak kod koji kucaš da brzo izabereš primaoca, na primer `hd` za Home Depot. Primalac može imati najviše deset, svaka do 20 znakova; unesi ih u polje **Skraćenice** primaoca, razdvojene zarezima (`hd, depot`).

- **U obrascu transakcije**, ukucaj tačnu skraćenicu u polje Primalac (velika i mala slova nisu važna) i taj primalac se navodi prvi i ističe, pa ga pritisak na Enter bira, čak i kada njegov naziv ne sadrži slova koja si ukucao. Birač prikazuje skraćenice primaoca sitnim sivim slovima pored naziva. Delimična poklapanja skraćenice se ne navode.
- **U brzom unosu**, ukucaj skraćenicu kao zasebnu reč: `84.37 hd` je $84.37 u Home Depot. Skraćenica se čita pre primaoca ili kategorije čiji je naziv ista reč, koji se tada nudi među alternativama. Duži naziv koji obuhvata reč i dalje pobeđuje, pa `tim hortons` ostaje Tim Hortons čak i ako je `tim` skraćenica drugog primaoca.

Skraćenice primaoca i [skraćenice kategorije](#editing-a-category) dele jedan spisak: kod može da pripada samo jednom primaocu ili jednoj kategoriji, nikada obema, pa brzi unos nikada ne mora da pogađa šta znači. Ako skraćenicu već koristi drugi primalac ili kategorija, Troškovnik ga imenuje i ne čuva ništa. Kada [spojiš primaoce](#merging-payees), spojeni primalac zadržava sopstvene skraćenice i dobija skraćenice drugog primaoca (do deset).

[Uvoz iz Microsoft Money](importing-from-microsoft-money.md) prenosi skraćenicu svakog primaoca iz programa Money. Ona koju već koristi drugi primalac ili kategorija u Troškovniku, ili koja je duža od 20 znakova, izostavlja se i navodi u beleškama uvoza.

### Logotipi primalaca

Primaoci prikazuju **logotip** brenda pored svog naziva: u spisku primalaca, na stranici sa detaljima, u registru i na garancijama. Troškovnik ga pronalazi preko **veb-sajta** primaoca, preuzimajući ikonu sajta na serveru i čuvajući kopiju, tako da tvoj pregledač nikada ne kontaktira firmu da bi je nacrtao. Primalac bez veb-sajta, ili čiji sajt nema upotrebljivu ikonu, umesto toga prikazuje svoj inicijal.

### Podrazumevane kategorije

Jedna od najmoćnijih funkcija primalaca je **podrazumevana kategorija**. Kada primaocu dodeliš podrazumevanu kategoriju:

1. Sledeći put kada napraviš transakciju za tog primaoca, kategorija se automatski popunjava
2. Ovo štedi vreme i obezbeđuje dosledno razvrstavanje
3. Podrazumevanu vrednost uvek možeš da zameniš za pojedinačne transakcije
4. Tokom [uvoza](importing-transactions.md), podrazumevana kategorija se primenjuje automatski kada se primalac poklopi

Na primer, ako postaviš „Loblaws“ sa podrazumevanom kategorijom „Namirnice“, svaka nova transakcija ka Loblaws biće automatski razvrstana kao Namirnice.

Primalac bez podrazumevane kategorije ne ostaje prazan: nova transakcija za njega počinje sa kategorijom najnovije transakcije tog primaoca, koju možeš da promeniš pre čuvanja. Podrazumevana kategorija, kada je postavljena, uvek ima prednost.

**Održavanje > Primeni podrazumevane kategorije** nadoknađuje prošlost u jednom koraku: razvrstava svaku transakciju bez kategorije podrazumevanom kategorijom njenog primaoca, kod svih primalaca, pošto ti kaže koliko transakcija i primalaca će promeniti. Ručno razvrstane transakcije, prenosi i podeljene transakcije ostaju nepromenjeni.

Da popuniš kategoriju nečim drugim osim primaocem (iznosom, računom, rečju u opisu), koristi pravilo; pogledaj [Oznake i pravila](tags.md#tags-and-rules).

### Kontakt podaci primaoca

Primalac pored naziva može da nosi **veb-sajt**, **adresu**, **e-poštu** i **broj telefona**. Prikazuju se u obrascu primaoca i na njegovoj stranici sa detaljima, a adresa je klikabilna -- otvara se u aplikaciji za mape na tvom uređaju, ili na računaru u servisu mapa koji si izabrao pod **Podešavanja > Podešavanja > Provajder mapa za adrese**.

Brojevi telefona se čuvaju u jednom međunarodnom obliku, pa isti primalac izgleda isto bez obzira u kojoj si ga državi potražio. Broj bez pozivnog broja države biva odbijen uz primer (`+1 206 448 8762`).

Možeš da ih ukucaš sam ili da pustiš Troškovnik da ih pronađe (pogledaj ispod).

### Pretraga primaoca

Umesto da kontakt podatke primaoca kucaš ručno, Troškovnik može da ih potraži za tebe.


<a id="looking-up-a-payee"></a>

#### Pretraga primaoca

Dugmad za pretragu pojavljuju se čim se uključi izvor pretrage (pogledaj [Podešavanje pretrage](#configuring-the-lookup)).

- U obrascu primaoca (i na stranici transakcije kada praviš novog primaoca), klikni **Potraži detalje**. Polja koja popuni navedena su pod **Predlog pretrage** (a ona koja je promenio pod **Zamenjeno pretragom**); **Poništi izmene pretrage** vraća ih. Ništa se ne čuva dok ne sačuvaš obrazac.
- Na stranici sa detaljima primaoca, klikni **Potraži kontakt podatke**. Dijalog **Potvrdi kontakt podatke** prikazuje svaku predloženu vrednost označenu sa **Dodaj** ili **Zameni**, a ništa se ne čuva dok ne klikneš **Sačuvaj**. Kada se naziv poklapa sa više firmi, traži da izabereš onu kojoj plaćaš.

![Dijalog Potvrdi kontakt podatke, koji navodi svaku vrednost koju je pretraga pronašla kao Dodaj ili Zameni](images/payees-contact-lookup.png)

Troškovnik šalje naziv primaoca, zajedno sa svim beleškama, veb-sajtom, adresom, e-poštom i telefonom koje već ima, kako bi pretraga mogla da razlikuje pravu firmu i pravu filijalu. Pretraga koja ne uspe to i kaže, umesto da prijavi da ništa nije pronađeno.

Pretraga može da se pokrene i **automatski** kada praviš novog primaoca -- pogledaj [Automatska pretraga kontakt podataka primaoca](settings-and-security.md#automatic-payee-contact-lookup).


<a id="configuring-the-lookup"></a>

#### Podešavanje pretrage

Pretragu odgovara jedan od dva izvora -- **Google Places** (činjenice iz direktorijuma, bez adrese e-pošte) ili **AI provajder** koji si podesio (može da pronađe adresu e-pošte, košta jedan poziv modela). Isti panel podešavanja možeš da otvoriš sa dva mesta:

- **Alati > Primaoci > Održavanje > Podešavanja pretrage primaoca**
- **Podešavanja > Pretraga primalaca**

![Podešavanja pretrage primaoca otvorena iz menija Održavanje na stranici Primaoci](images/payees-lookup-settings.png)

Prikazuju iste kontrole, pa je svejedno koje koristiš. Puna referenca -- dva izvora, njihovi prekidači, redosled izvora, vezivanje za određenog AI provajdera i prekidač automatske pretrage -- nalazi se na stranici podešavanja: **[Pretraga primalaca](settings-and-security.md#payee-lookup)**.


<a id="setting-up-google-places"></a>

#### Podešavanje usluge Google Places

Google Places odgovara na pretragu primaoca iz Google direktorijuma firmi. Potreban je API ključ iz Google Cloud projekta sa uključenim **Places API (New)**, ograničen **po IP adresi** a ne po HTTP referer-u -- Troškovnik poziva Google sa servera, a ne iz tvog pregledača.

Podešavanje korak po korak, mesečno ograničenje broja zahteva i njegova podrazumevana vrednost od 1.000 zahteva, alternativa `GOOGLE_PLACES_API_KEY` za ceo server i rešavanje problema opisani su na stranici podešavanja:

> **[Podešavanje usluge Google Places](settings-and-security.md#setting-up-google-places)** -- na stranici [Podešavanja i bezbednost](settings-and-security.md).

Kada je ključ sačuvan, panel **Podešavanja pretrage primaoca** prikazuje koliko si ovomesečnih zahteva iskoristio. Kada se ograničenje potroši, pretrage prelaze na tvog AI provajdera ako je uključen; obrazac primaoca to kaže direktno -- *„Ovomesečne Google Places pretrage su potrošene. Povećaj ograničenje u podešavanjima pretrage primaoca ili sačekaj sledeći mesec.“*

### Aliasi primaoca

Aliasi primaoca omogućavaju da više varijanti naziva primaoca preslikaš na jednog kanonskog primaoca. Posebno je korisno za uvezene transakcije, gde banke često dodaju šifre lokacija, referentne brojeve ili druge sufikse nazivima primalaca.


<a id="how-aliases-work"></a>

#### Kako aliasi rade

Kada se transakcija uveze (preko CSV, OFX/QFX ili QIF), Troškovnik razrešava naziv primaoca ovim redosledom:

1. **Tačno poklapanje naziva** -- Ako postoji primalac sa istim nazivom, koristi se on
2. **Poklapanje aliasa** -- Ako se obrazac aliasa primaoca poklapa sa uvezenim nazivom, koristi se kanonski primalac
3. **Pravljenje novog** -- Ako nema poklapanja, pravi se novi primalac

Kada se alias poklopi, transakcija se dodeljuje nadređenom primaocu aliasa i primenjuje se podrazumevana kategorija tog primaoca.


<a id="creating-aliases"></a>

#### Pravljenje aliasa

Aliasima se upravlja u odeljku **Aliasi** obrasca primaoca, ili na kartici **Aliasi** stranice sa detaljima primaoca:

1. Idi na **Alati > Primaoci**
2. Klikni **Izmeni** na primaocu (ili otvori primaoca i izaberi karticu **Aliasi**)
3. U odeljku **Aliasi** ukucaj obrazac i klikni **Dodaj** (ili pritisni Enter)


<a id="wildcard-patterns"></a>

#### Obrasci sa džokerima

Aliasi podržavaju džoker znak `*`, koji se poklapa sa nula ili više znakova. Poklapanje ne razlikuje velika i mala slova.

| Obrazac | Poklapa se sa | Ne poklapa se sa |
|---------|---------------|------------------|
| `STARBUCKS*` | „STARBUCKS“, „STARBUCKS #1234“, „STARBUCKS MAIN ST“ | „MY STARBUCKS“ |
| `*Amazon*` | „Amazon“, „Amazon AWS“, „Pay Amazon“ | -- |
| `SHELL*STATION` | „Shell Fuel Station“, „SHELL GAS STATION #45“ | „Shell“ |
| `Tim Hortons` | „Tim Hortons“ (tačno, bez razlike u velikim i malim slovima) | „Tim Hortons #1234“ |

> [!TIP]
> Podesi aliase za svoje najčešće primaoce pre uvoza transakcija. Na primer, napravi primaoca „Starbucks“ sa aliasom `STARBUCKS*` da obuhvatiš sve Starbucks lokacije u fajlu iz banke.


<a id="managing-aliases"></a>

#### Upravljanje aliasima

- Aliasi se prikazuju abecednim redom ispod polja za unos aliasa
- Klikni **Ukloni** pored bilo kog aliasa da ga obrišeš
- Svaki primalac može imati više aliasa, a jedan alias pripada samo jednom primaocu

### Spajanje primalaca

Ako imaš duplirane primaoce (npr. „Amazon“ i „Amazon.com“), možeš da ih spojiš da bi se sve transakcije objedinile pod jednim primaocem.


<a id="how-to-merge"></a>

#### Kako se spaja

1. Idi na **Alati > Primaoci**
2. Klikni **Spoji** na primaocu koga želiš da eliminišeš (ili **Spoji** na njegovoj stranici sa detaljima)
3. U dijalogu **Spoji primaoca**:
   - Primalac koji se spaja prikazan je pod **Spoji iz (biće obrisan):**, sa brojem transakcija koje će biti premeštene
   - Izaberi primaoca koga zadržavaš pod **Spoji u (ciljni primalac)**
   - Ostavi štiklirano **Dodaj "..." kao alias ciljnom primaocu** (podrazumevano) da se budući uvozi sa starim nazivom poklope sa primaocem koga zadržavaš
   - Dijalog navodi šta će se desiti pod **Ovo će:**
4. Klikni **Spoji primaoca**

![Dijalog Spoji primaoca koji premešta transakcije jednog primaoca na drugog, sa starim nazivom dodatim kao alias](images/payees-merge-dialog.png)


<a id="what-happens-during-a-merge"></a>

#### Šta se dešava tokom spajanja

| Radnja | Detalji |
|--------|---------|
| **Transakcije prebačene** | Sve transakcije izvornog primaoca premeštaju se na ciljnog primaoca |
| **Zakazane transakcije prebačene** | Sve zakazane transakcije izvora premeštaju se na cilj |
| **Aliasi premešteni** | Aliasi izvornog primaoca sada pripadaju ciljnom primaocu |
| **Skraćenice premeštene** | [Skraćenice](#payee-abbreviations) izvornog primaoca dodaju se sopstvenim skraćenicama cilja, do deset |
| **Sve ostalo povezano premešteno** | Garancije, parseri priznanica iz e-pošte, primalac prekomerne uplate zajma i osobe zajedničkih troškova povezani sa izvorom sada upućuju na cilj |
| **Pravila i sačuvani izveštaji preusmereni** | Pravila i uslovi primalaca u [prilagođenim izveštajima](reports.md) koji navode izvor sada navode cilj. Uslov postavljen na **Svi primaoci osim** izvora izbacuje ga sa spiska umesto da sakrije cilj. Premeštene transakcije tada svuda prate cilj: izveštaj koji sakriva cilj sakriva i njih |
| **Alias napravljen** (neobavezno) | Naziv izvornog primaoca dodaje se kao alias ciljnom primaocu |
| **Izvor obrisan** | Sam izvorni primalac se trajno briše; ništa što je upućivalo na njega ne ostaje bez primaoca |

> **Primer:** Imaš „Tim Hortons“ (50 transakcija) i „TIM HORTONS #1234“ (3 transakcije). Spoji „TIM HORTONS #1234“ u „Tim Hortons“ sa štikliranom opcijom aliasa. Rezultat: „Tim Hortons“ sada ima 53 transakcije i alias `TIM HORTONS #1234` koji će uhvatiti buduće uvoze sa tim nazivom.

Može da se spoji samo aktivan primalac; prvo ponovo aktiviraj neaktivnog.

### Automatsko spajanje primalaca

Dok [Spajanje primalaca](#merging-payees) rešava duplikate jedan po jedan, **Automatsko spajanje** je alat za grupnu obradu koji pregleda ceo tvoj spisak primalaca i grupiše varijante naziva koje se nadovezuju jedna na drugu (na primer „Lidl“, „LIDL sp. z o.o.“ i „LIDL WARSZAWA 0421“), tako da ih možeš sve objediniti u jednom prolazu. Primaoci koji samo dele zajedničku reč (kao „Royal Electric“ i „Royal City Nursery“) ostaju razdvojeni.


<a id="running-the-scan"></a>

#### Pokretanje pregleda

1. Na stranici Primaoci izaberi **Održavanje > Automatski spoji primaoce**
2. Podesi kako pregled pronalazi grupe:

| Podešavanje | Opis |
|-------------|------|
| **Minimalna veličina grupe** | Najmanji broj primalaca koji grupa mora da sadrži da bi bila predložena (od 2 do 10, podrazumevano 2) |
| **Prag sličnosti** | Tolerancija na greške u pisanju: smanji ga da se grupišu i bliska poklapanja kao LIDL / LIDI; 100% zahteva tačno poklapanje ključne reči (od 50% do 100%, podrazumevano 85%) |
| **Minimalna dužina ključne reči** | Ključne reči kraće od ove zanemaruju se pri grupisanju (od 2 do 6, podrazumevano 3) |
| **Uključi neaktivne primaoce** | Kada je uključeno, deaktivirani primaoci uključeni su u pregled |
| **Spajaj samo primaoce u istoj kategoriji** | Drži primaoce razdvojene kada im se kategorije razlikuju, na nivou **Kategorija** ili **Potkategorija**, da bi se smanjila pogrešna poklapanja |
| **Zanemari uobičajene reči** | Ne zasniva grupe na opštim rečima (Restoran, Kafić, nazivi država) ni na početnoj reči kojom počinje mnogo različitih primalaca; **Osetljivost na uobičajene reči** određuje koliko varijanti čini reč uobičajenom |

3. Klikni **Pregled grupa** da vidiš predložene grupe

![Dijalog Automatsko spajanje primalaca: preporuka o rezervnoj kopiji, podešavanja pregleda i rezultat Pregleda grupa](images/payees-auto-merge.png)

> [!TIP]
> Automatsko spajanje pravi opsežne izmene kod mnogo primalaca odjednom. Dijalog preporučuje da prvo napraviš rezervnu kopiju, kako bi mogao da se vratiš ako neka grupa spoji više nego što si nameravao.


<a id="reviewing-and-applying-groups"></a>

#### Pregled i primena grupa

Grupe počinju neizabrane, tako da se svakom spajanju prikloniš namerno. Za svaku grupu koju želiš da primeniš:

- Štikliraj **Uključi ovu grupu**
- Izaberi kog primaoca zadržavaš (**Zadrži ovog primaoca**); ostali se spajaju u njega
- Po želji skini štiklu sa pojedinačnih članova koje ne želiš da spojiš (**Uključi u spajanje**)
- Po želji izmeni naziv u **Zadrži kao primaoca** i **Alias za buduće uvoze** (džoker kao `*LIDL*`)
- Izaberi **Podrazumevana kategorija (opciono)** za primaoca koji nastaje
- Po želji štikliraj **Kategorizuj i N postojećih transakcija bez kategorije** da se ta kategorija upiše unazad

Klikni **Spoji N grupa**. Svaka izabrana grupa spaja se u izabranog primaoca tačno kao pojedinačno [spajanje](#what-happens-during-a-merge) (transakcije, zakazane transakcije, aliasi, garancije, parseri priznanica, primaoci prekomerne uplate zajma i osobe zajedničkih troškova svi se premeštaju na njega), pravi se alias i primenjuje se podrazumevana kategorija (i opciono upisivanje unazad). Grupe se spajaju nezavisno, pa ako jedna grupa ne uspe (na primer alias je već u upotrebi), ostale i dalje uspevaju, a ti dobijaš tačnu informaciju šta je bilo u sukobu.

### Deaktiviranje nekorišćenih primalaca

S vremenom možeš da nakupiš primaoce koji više nisu relevantni. Umesto da ih brišeš, možeš da ih deaktiviraš. Deaktivirani primaoci skriveni su iz padajućih lista primalaca, ali ostaju na postojećim transakcijama.


<a id="bulk-deactivation"></a>

#### Grupna deaktivacija

1. Na stranici Primaoci izaberi **Održavanje > Deaktiviraj nekorišćene**
2. Podesi kriterijume:
   - **N transakcija ili manje** -- Uključi primaoce sa ovoliko transakcija ili manje (0-20, podrazumevano 3)
   - **Poslednja upotreba pre više od ...** -- Uključi primaoce koji nisu korišćeni toliko dugo ili nikad (6-120 meseci, podrazumevano 12)
3. Klikni **Pregled nekorišćenih primalaca** da vidiš kandidate
4. Pregledaj spisak, koji prikazuje naziv svakog primaoca, broj transakcija i datum poslednje upotrebe (ili **Nikad korišćen**)
5. Koristi **Izaberi sve** / **Ne izaberi nijedan** ili štikliraj pojedinačne primaoce
6. Klikni **Deaktiviraj N primaoca**

![Dijalog Deaktiviranje nekorišćenih primalaca sa kriterijumima i kandidatima koje je pronašao](images/payees-deactivate-unused.png)

Pojedinačan primalac može da se deaktivira i pomoću **Deaktiviraj** na njegovoj stranici sa detaljima.


<a id="reactivating-a-payee"></a>

#### Ponovna aktivacija primaoca

Da ponovo aktiviraš deaktiviranog primaoca:

1. Postavi filter **Status** na spisku primalaca na **Neaktivni**
2. Klikni **Ponovo aktiviraj** u redu primaoca

Primalac je odmah ponovo aktivan. Možeš i da klikneš **Ponovo aktiviraj** na njegovoj stranici sa detaljima ili da ukucaš njegov naziv u transakciji, gde Troškovnik nudi da ga ponovo aktivira.

### Automatsko dodeljivanje podrazumevanih kategorija

Troškovnik može da analizira istoriju tvojih transakcija da bi predložio podrazumevane kategorije za primaoce.

1. Na stranici Primaoci izaberi **Održavanje > Automatski dodeli kategorije**
2. Podesi kriterijume:
   - **Minimalan broj transakcija** -- Razmatraj samo primaoce sa najmanje toliko transakcija (1-50, podrazumevano 10)
   - **Procenat poklapanja kategorije** -- Kategorija mora biti korišćena u bar toliko procenata transakcija primaoca (50-100%, podrazumevano 75%)
   - **Samo primaoci bez podrazumevane kategorije** -- Podrazumevano uključeno
3. Klikni **Pregled predloga** da vidiš kandidate
4. Svaki predlog prikazuje naziv primaoca, predloženu kategoriju i procenat poklapanja (obojeno: zeleno za 90%+, plavo za 75%+, žuto za manje od 75%)
5. Izaberi predloge koje želiš da primeniš
6. Po želji štikliraj **Kategorizuj i N postojećih transakcija bez kategorije** da se izabrane kategorije primene na transakcije bez kategorije izabranih primalaca; bez toga, kategorija utiče samo na nove transakcije ubuduće
7. Klikni **Primeni na N primaoca**

![Dijalog Automatska dodela podrazumevanih kategorija: njeni kriterijumi i rezultat Pregleda predloga](images/payees-auto-assign.png)

### Automatsko dovršavanje primaoca

Kada ukucaš naziv primaoca u obrascu transakcije, Troškovnik predlaže postojeće primaoce koji se poklapaju sa ukucanim tekstom, prvo one koje najviše i najskorije koristiš. Neaktivni primaoci su izostavljeni. Ovo ubrzava i ujednačava unos podataka.

Kolona **Poslednja upotreba** na spisku primalaca prikazuje datum najnovije transakcije svakog primaoca, što olakšava otkrivanje zastarelih primalaca.

### Podešavanja sortiranja

Podešavanja sortiranja na stranicama Primaoci, Kategorije, Oznake, Valute i Hartije od vrednosti čuvaju se u tvom pregledaču. Izabrana kolona i smer sortiranja ostaju između poseta, pa ne moraš da ponovo sortiraš svaki put kada otvoriš stranicu.
