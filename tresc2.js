/* Część IV–V: Weber (władza) + Blanchard (sytuacyjne kierowanie) */
(function () {
  var A = window.ACADEMY;
  A.deckCount = 18;
  A.parts.push({
    name: 'Część IV — Weber i Blanchard w głąb',
    modules: [
      {
        n: '09',
        title: 'Weber: władza, panowanie i biurokracja',
        lede: 'Trzy typy legitymizacji, cztery cechy biurokracji i etyka odpowiedzialności — bez uproszczeń z podręcznika.',
        md: `Max Weber (1864–1920) pytał nie „kto ma władzę”, a **„dlaczego ludzie są posłuszni”**. Odpowiedź brzmiała: bo wierzą, że władza jest uprawniona. To rozróżnienie jest kluczowe dla każdego, kto zarządza: możesz mieć stanowisko, ale posłuch zależy od tego, czy twoja władza jest w oczach zespołu uprawniona.

## Trzy typy panowania (Herrschaft)
1. **Tradycyjne** — „tak było zawsze”. Uprawnienie z obyczaju, starszeństwa, rodu. W firmie: założyciel, rodzina, staż.
2. **Charyzmatyczne** — uprawnienie z osobowości i wiary w lidera. Działa najszybciej, trwa najkrócej, znika razem z liderem.
3. **Racjonalno-prawne** — uprawnienie z przepisów, procedur i roli. Podstawa nowoczesnej organizacji: słuchasz kierownika, bo ma mandat.

## Biurokracja — nie obelga, mechanizm
Weber opisał biurokrację jako najefektywniejszą formę organizacji, bo czyni ją **przewidywalną i niezależną od nastroju szefa**. Jej cechy: jasny zakres kompetencji, hierarchia, pisemna dokumentacja, reguły stosowane bez wyjątków, zatrudnienie na podstawie kwalifikacji.

Problem zaczyna się, gdy środek staje się celem: procedura, która kiedyś chroniła przed arbitralnością, zaczyna chronić przed odpowiedzialnością.

## Etyka odpowiedzialności
W eseju *Polityka jako zawód i powołanie* Weber rozróżnia dwie etyki: **etykę przekonań** („zrobiłem, co słuszne, skutki nie są moją sprawą”) i **etykę odpowiedzialności** („odpowiadam za skutki swoich decyzji”). Dobry manager działa w drugiej. Nie wystarczy mieć rację — trzeba liczyć konsekwencje.

| Objaw w zespole | Typ panowania | Co zrobić |
| „Zawsze tak robiliśmy” | tradycyjne | pokazać koszt status quo |
| „Idziemy za nim, bo wierzymy” | charyzmatyczne | zamienić wiarę w reguły i cele |
| „Nie wiem, kto tu decyduje” | brak legitymizacji | macierz decyzyjna |
| „Procedura nie pozwala” | biurokracja patologiczna | uprościć regułę, nie obchodzić |

> Władza bez legitymizacji jest tylko możliwością wywierania przykrości. Autorytet to zgoda, której nikt ci nie podpisał.

! Praktyka: w pierwszych 90 dniach nowy manager korzysta z mandatu (typ racjonalno-prawny), ale równolegle musi zbudować autorytet — spójnością decyzji i dotrzymywaniem słowa. Mandat jest dany, autorytet jest wypracowany.`,
        key: [
          'Weber: posłuch wynika z przekonania o uprawnieniu władzy, nie z samego stanowiska.',
          'Trzy typy: tradycyjne, charyzmatyczne, racjonalno-prawne; biurokracja daje przewidywalność.',
          'Etyka odpowiedzialności: liczą się skutki decyzji, nie sama słuszność intencji.'
        ],
        quiz: {
          q: 'Zespół mówi „nie wiem, kto tu decyduje”. Który problem opisuje to zdanie w języku Webera?',
          opts: ['Brak charyzmy lidera', 'Brak legitymizacji i jasnej struktury decyzji', 'Nadmiar procedur', 'Zbyt niskie wynagrodzenia'],
          a: 1,
          why: 'Władza racjonalno-prawna opiera się na jasnym zakresie kompetencji. Gdy go nie ma, żaden typ panowania nie działa przewidywalnie.'
        }
      },
      {
        n: '10',
        title: 'Blanchard: R1–R4 i S1–S4 bez uproszczeń',
        lede: 'Dokładna diagnoza gotowości, dopasowanie stylu i cztery błędy, które psują model w praktyce.',
        md: `Paul Hersey i Ken Blanchard opisali przywództwo sytuacyjne w latach 70., a Blanchard rozwijał model później jako SLII. Rdzeń jest prosty: **nie ma jednego dobrego stylu kierowania — jest styl dopasowany do gotowości osoby w konkretnym zadaniu**.

## Gotowość: kompetencja × zaangażowanie
| Poziom | Kompetencja | Zaangażowanie | Typowy obraz |
| R1 | niska | wysokie | nowy, chętny, nie wie jak |
| R2 | niska/średnia | niskie | pierwszy entuzjazm opadł |
| R3 | średnia/wysoka | zmienne | potrafi, brakuje pewności |
| R4 | wysoka | wysokie | samodzielny i zmotywowany |

## Style: dyrektywa × wsparcie
| Styl | Dyrektywa | Wsparcie | Do kogo |
| S1 instruujący | wysoka | niska | R1 |
| S2 konsultujący | wysoka | wysoka | R2 |
| S3 wspierający | niska | wysoka | R3 |
| S4 delegujący | niska | niska | R4 |

## Cztery błędy, które psują model
1. **Diagnoza osoby, nie zadania.** Ten sam pracownik jest R1 w przetargach i R4 w obsłudze.
2. **Przeskok z S1 do S4.** „Dałem mu swobodę” bez sprawdzenia gotowości to nie zaufanie, a zaniedbanie.
3. **Traktowanie R2 jak R1.** Osoba w R2 nie potrzebuje więcej instrukcji, a więcej sensu i uznania postępu.
4. **Styl jako etykieta.** „Jestem delegującym liderem” — a przy nowym zadaniu delegowanie jest błędem.

## Jak diagnozować w praktyce
Trzy pytania: jak sam ocenia swoją pewność (1–5), czy umie uzasadnić decyzję w tym zadaniu, czy sam wraca do tematu bez przypominania. Odpowiedzi dają poziom gotowości szybciej niż jakikolwiek test.

> Model Blancharda nie mówi, jakim masz być liderem. Mówi, jakim być w tym tygodniu, przy tym zadaniu, z tym człowiekiem.

! Ważne: gotowość zmienia się w czasie i pod wpływem stresu. Osoba w R4 po awarii może wrócić do R3 na dwa tygodnie — i wtedy potrzebuje wsparcia, nie kolejnego zadania.`,
        key: [
          'Gotowość = kompetencja × zaangażowanie, liczona dla zadania, nie dla osoby.',
          'R1→S1, R2→S2, R3→S3, R4→S4 — dopasowanie jest sednem modelu.',
          'Cztery błędy: diagnoza osoby, przeskok do S4, R2 jak R1, styl jako etykieta.'
        ],
        quiz: {
          q: 'Pracownik w R2 dostaje mniej instrukcji, bo „już się wdrożył”. Co się stanie?',
          opts: ['Zwiększy samodzielność', 'Spadnie zaangażowanie — R2 potrzebuje więcej wsparcia i sensu, nie mniej kontaktu', 'Nic', 'Poprosi o awans'],
          a: 1,
          why: 'R2 to moment spadku entuzjazmu przy niskiej jeszcze kompetencji. Odpuszczenie wsparcia w tym punkcie jest najczęstszą przyczyną odejść we wdrożeniu.'
        }
      },
      {
        n: '11',
        title: 'Weber × Blanchard: mandat, autorytet, styl',
        lede: 'Jak typ legitymizacji wpływa na to, który styl kierowania jest wiarygodny w twoim zespole.',
        md: `Modele Webera i Blancharda opisują różne warstwy: pierwszy mówi, **skąd bierze się posłuch**, drugi — **ile dyrektywy i wsparcia dać**. W praktyce są sprzężone: ten sam styl działa inaczej, w zależności od źródła twojej władzy.

## Macierz: źródło władzy × styl
| Źródło władzy | S1 instruujący | S3 wspierający | S4 delegujący |
| Racjonalno-prawne (rola) | działa, bo masz mandat | działa, ale bywa puste | działa, jeśli macie reguły |
| Tradycyjne (staż, obyczaj) | działa krótko | działa dobrze | rzadko wiarygodne |
| Charyzmatyczne (osoba) | działa szybko | działa bardzo dobrze | zawodzi przy twojej nieobecności |
| Wypracowany autorytet | działa najskuteczniej | działa naturalnie | działa trwale |

## Trzy wnioski
1. **Nowy manager bez autorytetu nie może zacząć od S4.** Delegowanie bez zaufania jest odbierane jako unikanie odpowiedzialności.
2. **Lider charyzmatyczny musi uważać z S1.** Zespół wykona polecenie, bo wierzy w ciebie, a nie w sens — i przestanie, gdy ciebie zabraknie.
3. **Biurokracja wymusza S1 w obszarach regulowanych.** Nie da się delegować tego, co podlega procedurze — i trzeba to powiedzieć wprost.

## Kolejność budowania
Weber mówi: mandat masz od pierwszego dnia. Blanchard mówi: styl dobierasz od pierwszego dnia. Ale autorytet buduje się miesiącami — przez spójność, dotrzymywanie słowa i kompetencję, którą widać. Dlatego pierwsze 90 dni to zwykle S1 i S2, nawet jeśli zespół jest doświadczony: ludzie muszą zobaczyć, że twoje decyzje są przewidywalne.

> Mandat daje ci prawo do S1. Autorytet daje ci prawo do S4.

! Częsty błąd: lider z silnym mandatem i słabym autorytetem próbuje S4, żeby „nie być micromanagerem”. Efekt jest odwrotny — zespół czuje brak oparcia.`,
        key: [
          'Ten sam styl działa inaczej w zależności od źródła władzy.',
          'Bez autorytetu nie zaczynaj od S4 — delegowanie bez zaufania czyta się jak unikanie.',
          'Pierwsze 90 dni to zwykle S1/S2, żeby decyzje stały się przewidywalne.'
        ],
        quiz: {
          q: 'Nowy kierownik chce od razu delegować (S4), żeby nie być micromanagerem. Jaki będzie efekt?',
          opts: ['Zespół doceni zaufanie i przyspieszy', 'Zespół odbierze to jako brak oparcia i unikanie odpowiedzialności', 'Nic się nie zmieni', 'Zespół sam wprowadzi procedury'],
          a: 1,
          why: 'Bez wypracowanego autorytetu delegowanie nie jest czytane jako zaufanie. Najpierw przewidywalność decyzji, potem swoboda.'
        }
      },
      {
        n: '12',
        title: 'Kultura odpowiedzialności',
        lede: 'Jak rozliczać bez karania i budować zespół, który sam zgłasza problemy.',
        md: `Kultura odpowiedzialności nie polega na tym, że ludzie boją się konsekwencji. Polega na tym, że **problemy pojawiają się wcześniej, niż stają się katastrofą**. To różnica między organizacją, która się uczy, a taką, która się ukrywa.

## Trzy warunki
1. **Jasność.** Każde zadanie ma wynik, termin i osobę. Bez tego rozliczanie jest niesprawiedliwe, bo nie ma czego rozliczać.
2. **Bezpieczeństwo.** Zgłoszenie błędu nie kończy kariery. Reakcja lidera na pierwszy błąd ustala normę na lata.
3. **Konsekwencja.** Brak reakcji na brak wyniku niszczy kulturę szybciej niż surowość.

## Rozmowa rozliczająca w czterech zdaniach
1. Fakt: „termin minął trzy dni, zadanie nie jest gotowe”.
2. Wpływ: „przez to wstrzymana jest dostawa do klienta”.
3. Pytanie: „co stanęło na drodze?”.
4. Ustalenie: „co robimy, żeby do piątku było gotowe, i czego potrzebujesz ode mnie?”.

To nie jest miękka rozmowa. To rozmowa, w której odpowiedzialność zostaje na swoim miejscu, a wina nie jest tematem.

## Czego unikać
- **Rozmycia**: „wszyscy musimy się bardziej starać” — nie ma adresata.
- **Kary bez rozmowy**: odbiera informację, nie zmienia zachowania.
- **Zaskoczenia na ocenie rocznej**: jeśli problem pojawia się pierwszy raz w grudniu, to błąd lidera, nie pracownika.

| Kultura | Objaw | Koszt |
| Odpowiedzialności | problemy zgłaszane wcześnie | niższy, bo korekta jest tania |
| Unikania | problemy wychodzą po fakcie | wysoki: kryzys + utrata zaufania |
| Karania | nikt nie zgłasza nic | najwyższy: brak informacji zwrotnej |

> Zespół nie ukrywa problemów dlatego, że jest zły. Ukrywa je dlatego, że zgłoszenie kosztuje więcej niż przemilczenie.

! Praktyka na tydzień: na najbliższym spotkaniu zapytaj „co w tym tygodniu nie poszło i czego się z tego uczymy?” i zareaguj bez oceny. Jedna taka rozmowa zmienia normę bardziej niż kwartalne prezentacje o wartościach.`,
        key: [
          'Trzy warunki: jasność zadań, bezpieczeństwo zgłaszania, konsekwencja w rozliczaniu.',
          'Rozliczanie w czterech zdaniach: fakt, wpływ, pytanie o przeszkodę, ustalenie.',
          'Problemy zgłaszane wcześnie są tanie; ukrywane są drogie.'
        ],
        quiz: {
          q: 'Co jest pierwszym warunkiem rozliczania zespołu?',
          opts: ['System kar', 'Jasno określony wynik, termin i osoba odpowiedzialna', 'Comiesięczne raporty', 'Spotkania tygodniowe'],
          a: 1,
          why: 'Bez jasności nie ma czego rozliczać, a rozmowa zamienia się w ocenę osoby. To najczęstsze źródło poczucia niesprawiedliwości w zespołach.'
        }
      }
    ]
  });
})();

/* --- figury merytoryczne dopięte do modułów --- */
(function () {
  var A = window.ACADEMY;
  var MAP = {
    '09': ['img/zarz-weber.svg', 'Trzy źródła legitymizacji władzy.'],
    '10': ['img/zarz-blanchard.svg', 'Style kierowania a poziomy gotowości.'],
    '12': ['img/zarz-90.svg', 'Pierwsze 90 dni nowego lidera.'],
  };
  A.parts.forEach(function (p) { p.modules.forEach(function (m) {
    var e = MAP[m.n]; if (!e) return;
    m.blocks = (m.blocks || []).concat([{ t: 'img', src: e[0], alt: e[1], cap: e[1] }]);
  }); });
})();
