window.ACADEMY = {
  id: 'zarzadzanie',
  icon: '◆',
  kicker: 'Zarządzanie',
  title: 'Akademia Zarządzania',
  subtitle: 'Dwa filary: Weber — skąd naprawdę bierze się posłuch w organizacji, i Blanchard — jak dopasować styl kierowania do poziomu gotowości człowieka. Plus praktyka: informacja zwrotna, delegowanie, rozmowy 1:1 i plan rozwoju lidera.',
  chips: ['Weber', 'Blanchard SLII', 'Feedback', 'Delegowanie'],
  stats: [{ b: '8', l: 'modułów' }, { b: '4', l: 'style kierowania' }, { b: '3', l: 'typy władzy' }],
  intro: [
    { t: 'p', v: 'Zarządzanie zaczyna się od pytania, na które większość świeżych managerów nie ma odpowiedzi: dlaczego ludzie mieliby robić to, co mówię? Weber odpowiada na to pytanie od strony źródła władzy. Blanchard od strony codziennej decyzji: ile wsparcia i ile dyrektywy dać konkretnemu człowiekowi w konkretnym zadaniu.' },
    { t: 'p', v: 'Ten kurs nie jest o teoriach dla teorii. Każdy moduł kończy się narzędziem, które można zastosować w poniedziałek rano.' }
  ],
  parts: [
    {
      name: 'Część I — Rola i władza',
      modules: [
        {
          n: '01',
          title: 'Awans to zmiana zawodu, nie nagroda',
          lede: 'Najlepszy sprzedawca rzadko jest najlepszym managerem. Co dokładnie się zmienia w dniu awansu.',
          blocks: [
            { t: 'p', v: 'W dniu awansu zmienia się nie tylko stanowisko, ale kryterium sukcesu. Sprzedawca jest oceniany za własny wynik. Manager za wynik zespołu, który powstaje z pracy innych ludzi. To dwie różne kompetencje i nie wynikają jedna z drugiej.' },
            { t: 'h', v: 'Trzy zadania managera' },
            { t: 'tiles', items: [
              { big: 'Cel', lbl: 'Ustalić, co ma być osiągnięte — i upewnić się, że zespół to rozumie tak samo' },
              { big: 'Ludzie', lbl: 'Dobrać, rozwijać, rozliczać, usuwać przeszkody' },
              { big: 'System', lbl: 'Proces, dane, narzędzia — żeby wynik nie zależał od heroizmu' }
            ] },
            { t: 'p', v: 'Najczęstszy błąd nowego managera: robi dalej swoją starą pracę, bo tam czuje się kompetentny. Bierze najtrudniejsze telefony, domyka największe deale, a zespół czeka na decyzje. Po kwartale wyniki stoją, a manager jest zmęczony bardziej niż przed awansem.' },
            { t: 'psy', v: '<b>Efekt kompetencji:</b> ludzie wracają do zadań, w których czują się pewnie, zwłaszcza pod presją. Dlatego nowy manager musi świadomie zaplanować, ile czasu spędza w roli wykonawcy, a ile w roli kierownika — i zwykle jest to 20/80, nie odwrotnie.' },
            { t: 'warn', v: '<b>„Ja to zrobię szybciej” jest prawdą i pułapką.</b> Owszem, zrobisz szybciej. Ale jeśli zawsze robisz sam, zespół nigdy nie nabierze kompetencji, a ty nigdy nie wyjdziesz z wąskiego gardła.' },
            { t: 'quote', v: 'Manager nie jest lepszym sprzedawcą. Jest osobą, która sprawia, że pięciu sprzedawców robi to lepiej, niż zrobiliby to bez niego.' }
          ],
          key: [
            'Awans zmienia kryterium sukcesu z własnego wyniku na wynik zespołu.',
            'Trzy zadania: cel, ludzie, system.',
            'Powrót do roli wykonawcy pod presją to najczęstsza pułapka nowego managera.'
          ],
          quiz: {
            q: 'Nowy manager spędza 70% czasu na własnych dealach. Jaki będzie skutek po kwartale?',
            opts: ['Wyniki zespołu wzrosną', 'Zespół będzie zależny od niego, a wyniki staną', 'Nic się nie zmieni', 'Zespół się zmotywuje'],
            a: 1,
            why: 'Zespół nie rozwija kompetencji, decyzje czekają, a manager jest wąskim gardłem. Własne deale ratują wynik krótkoterminowo i blokują go w kolejnych kwartałach.'
          }
        },
        {
          n: '02',
          title: 'Weber: skąd bierze się posłuch',
          lede: 'Trzy źródła władzy, dwa różne autorytety i dlaczego sama nominacja nie wystarcza.',
          blocks: [
            { t: 'p', v: 'Max Weber opisał, w jaki sposób ludzie uzasadniają sobie posłuszeństwo. Wyróżnił trzy typy panowania — i każde z nich działa inaczej, ma inne koszty i inne granice.' },
            { t: 'h', v: 'Trzy typy' },
            { t: 'tbl', head: ['Typ', 'Na czym się opiera', 'W organizacji'], rows: [
              ['Tradycyjne', 'na zwyczaju, „tak zawsze było”', 'firma rodzinna, staż pracy, hierarchia z tradycji'],
              ['Charyzmatyczne', 'na osobowości lidera i wierze w niego', 'wizjoner, założyciel, lider po wynikach'],
              ['Racjonalno-prawne', 'na przepisach, procedurach i roli', 'struktura, zakres obowiązków, system ocen']
            ] },
            { t: 'p', v: 'Współczesna organizacja opiera się głównie na trzecim typie: słuchasz kierownika, bo ma rolę i mandat, nie bo jest sympatyczny. To dobra wiadomość dla nowego managera: na start wystarczy mandat. Zła wiadomość: mandat daje posłuch formalny, nie wpływa na to, czy ludzie chcą.' },
            { t: 'h', v: 'Władza z roli vs autorytet' },
            { t: 'ul', v: [
              '<b>Władza</b> — możesz wydać polecenie i wyciągnąć konsekwencje. Działa natychmiast, kosztuje relację.',
              '<b>Autorytet</b> — ludzie wykonują polecenie, bo ufają twojej ocenie. Buduje się miesiącami, działa bez nadzoru.',
              '<b>Charyzma</b> — działa najszybciej i najkrócej; znika razem z tobą, jeśli nie zostanie zamieniona w system.'
            ] },
            { t: 'psy', v: 'Weber opisał też biurokrację — i nie było to dla niego pojęcie negatywne. Reguły, zakresy i procedury są tym, co czyni organizację przewidywalną i niezależną od nastroju szefa. Problem zaczyna się, gdy procedura staje się celem samym w sobie.' },
            { t: 'warn', v: '<b>Nie buduj zespołu na charyzmie.</b> Jeśli zespół idzie za tobą, bo jesteś charyzmatyczny, to nie pójdzie, gdy będziesz miał słabszy kwartał. Charyzmę trzeba zamienić w reguły: jasne cele, uczciwe zasady, przewidywalne decyzje.' },
            { t: 'p', v: 'Praktyczny wniosek: na początku korzystasz z mandatu, ale równolegle budujesz autorytet — przez dotrzymywanie słowa, spójność decyzji i kompetencję, którą widać. Mandat jest dany. Autorytet trzeba zapracować.' }
          ],
          key: [
            'Trzy typy panowania: tradycyjne, charyzmatyczne, racjonalno-prawne.',
            'Współczesna firma stoi na roli i procedurze — mandat jest dany, autorytet nie.',
            'Charyzmę trzeba zamienić w reguły, inaczej znika z tobą.'
          ],
          quiz: {
            q: 'Nowy kierownik wydaje polecenie, zespół wykonuje je opornie. Co jest najprawdopodobniej brakujące?',
            opts: ['Mandat formalny', 'Autorytet — zaufanie do jego oceny', 'Charyzma', 'Procedura'],
            a: 1,
            why: 'Mandat ma, skoro jest kierownikiem. Opór przy wykonaniu oznacza brak zaufania do jego kompetencji i spójności, czyli brak autorytetu, który buduje się miesiącami.'
          }
        }
      ]
    },
    {
      name: 'Część II — Blanchard: styl do sytuacji',
      modules: [
        {
          n: '03',
          title: 'Cztery poziomy gotowości (R1–R4)',
          lede: 'Gotowość nie jest cechą człowieka. Jest stanem wobec konkretnego zadania.',
          blocks: [
            { t: 'p', v: 'Model przywództwa sytuacyjnego Blancharda opiera się na prostym spostrzeżeniu: ten sam pracownik potrzebuje innego prowadzenia przy różnych zadaniach. Doświadczony handlowiec może być pewny siebie w rozmowach z małymi firmami i zupełnie zagubiony w przetargach publicznych.' },
            { t: 'h', v: 'Dwa wymiary gotowości' },
            { t: 'ul', v: [
              '<b>Kompetencja</b> — wiedza i umiejętności do zadania',
              '<b>Zaangażowanie</b> — motywacja, pewność siebie, chęć wzięcia odpowiedzialności'
            ] },
            { t: 'tbl', head: ['Poziom', 'Kompetencja', 'Zaangażowanie', 'Jak wygląda'], rows: [
              ['<b>R1</b>', 'niska', 'wysokie', 'nowy, chętny, nie wie jak'],
              ['<b>R2</b>', 'niska/średnia', 'niskie', 'wie już, że to trudne — entuzjazm spadł'],
              ['<b>R3</b>', 'średnia/wysoka', 'zmienne', 'potrafi, ale brakuje pewności'],
              ['<b>R4</b>', 'wysoka', 'wysokie', 'potrafi i chce, robi samodzielnie']
            ] },
            { t: 'psy', v: '<b>Dlaczego R2 jest krytyczne:</b> to moment, w którym większość ludzi odchodzi. Po pierwszych tygodniach entuzjazm spada, kompetencja jeszcze nie wzrosła, a manager często odpuszcza wsparcie — bo „przecież już się wdrożył”. To najczęstszy błąd w onboardingu.' },
            { t: 'warn', v: '<b>Gotowość jest lokalna.</b> Ten sam człowiek w jednym zadaniu jest R4, w innym R1. Oceniaj per zadanie, nie per osoba. Etykieta „on jest słaby” jest zawsze nieprawdą — jest nieprawdą o zadaniu, nie o człowieku.' }
          ],
          key: [
            'Gotowość = kompetencja × zaangażowanie, liczona dla konkretnego zadania.',
            'R2 to najważniejszy moment: entuzjazm spadł, kompetencja jeszcze nie wzrosła.',
            'Nie oceniaj ludzi globalnie — oceniaj gotowość do zadania.'
          ],
          quiz: {
            q: 'Pracownik po miesiącu pracy mówi: „myślałem, że będzie łatwiej”. Który poziom gotowości?',
            opts: ['R1', 'R2', 'R3', 'R4'],
            a: 1,
            why: 'To klasyczne R2: pierwszy entuzjazm opadł, kompetencja jeszcze nie wystarcza. Potrzebuje więcej wsparcia i struktury, nie mniej.'
          }
        },
        {
          n: '04',
          title: 'Cztery style kierowania (S1–S4)',
          lede: 'Ile dyrektywy, ile wsparcia — i jak to wygląda w codziennych zdaniach.',
          blocks: [
            { t: 'p', v: 'Styl kierowania opisuje się dwiema osiami: ilością <b>dyrektywy</b> (mówisz co i jak) oraz ilością <b>wsparcia</b> (słuchasz, wzmacniasz, pytasz). Cztery kombinacje dają cztery style.' },
            { t: 'tbl', head: ['Styl', 'Dyrektywa', 'Wsparcie', 'Do kogo'], rows: [
              ['<b>S1</b> Instruujący', 'wysoka', 'niska', 'R1 — nowy w zadaniu'],
              ['<b>S2</b> Konsultujący (coaching)', 'wysoka', 'wysoka', 'R2 — entuzjazm spadł'],
              ['<b>S3</b> Wspierający', 'niska', 'wysoka', 'R3 — potrafi, brak pewności'],
              ['<b>S4</b> Delegujący', 'niska', 'niska', 'R4 — samodzielny']
            ] },
            { t: 'h', v: 'Jak to brzmi' },
            { t: 'ul', v: [
              '<b>S1:</b> „Zrobisz to tak: najpierw telefon do księgowości, potem mail z trzema wariantami. Pokaż mi szkic przed wysłaniem.”',
              '<b>S2:</b> „Co już wiesz o tym kliencie? Jak myślisz, od czego zacząć? Ja bym zaczął od kosztu bezczynności — spróbuj tak, a potem omówimy.”',
              '<b>S3:</b> „Masz już trzy udane rozmowy. Co ci dało pewność w poprzedniej? Chcesz, żebym był na następnej, czy wolisz sam i omówimy?”',
              '<b>S4:</b> „To twoje zadanie. Raportuj wynik w piątek, w środku tygodnia nie potrzebuję nic.”'
            ] },
            { t: 'warn', v: '<b>Najczęstszy błąd: S1 do wszystkich.</b> Instruowanie doświadczonego pracownika odbiera mu autonomię i demotywuje. Drugi najczęstszy: S4 do nowego — delegowanie bez kompetencji kończy się porażką i utratą zaufania obu stron.' },
            { t: 'quote', v: 'Styl nie jest wyrazem charakteru managera. Jest odpowiedzią na stan drugiego człowieka w konkretnym zadaniu.' }
          ],
          key: [
            'Dwie osie: dyrektywa i wsparcie. Cztery style: S1–S4.',
            'S1 do doświadczonego odbiera autonomię, S4 do nowego kończy się porażką.',
            'Styl to odpowiedź na gotowość, nie cecha charakteru.'
          ],
          quiz: {
            q: 'Doświadczony handlowiec, świetne wyniki, ale mówi „nie jestem pewien, czy dam radę w tym przetargu”. Który styl?',
            opts: ['S1', 'S2', 'S3', 'S4'],
            a: 2,
            why: 'Kompetencja wysoka, pewność niska — to R3, więc styl wspierający: mało dyrektywy, dużo wsparcia i wzmocnienia.'
          }
        },
        {
          n: '05',
          title: 'Dopasowanie i nadzór',
          lede: 'Macierz gotowości i stylu oraz dwa koszty: nadzór nadmierny i zbyt wczesne puszczenie.',
          blocks: [
            { t: 'p', v: 'Model jest użyteczny tylko wtedy, gdy łączysz diagnozę z ruchem. Poniżej macierz decyzyjna — wystarczy znaleźć poziom gotowości i przejść do właściwej kolumny.' },
            { t: 'tbl', head: ['Gotowość', 'Styl', 'Twoje główne zadanie'], rows: [
              ['R1', 'S1', 'dać strukturę i pokazać wzorzec'],
              ['R2', 'S2', 'wyjaśniać sens i chwalić postęp'],
              ['R3', 'S3', 'słuchać i oddawać decyzje'],
              ['R4', 'S4', 'ustalić wynik i termin, nie wchodzić w metodę']
            ] },
            { t: 'h', v: 'Dwa koszty' },
            { t: 'p', v: '<b>Nadzór nadmierny</b> (S1/S2 do R3/R4) daje pozorną kontrolę i realną demotywację. Objaw: pracownik przestaje proponować, czeka na polecenia, wykonuje minimum. <b>Zbyt wczesne puszczenie</b> (S3/S4 do R1/R2) daje szybkie poczucie wolności i równie szybką porażkę. Objaw: błędy, których nikt nie wychwycił, i spadek pewności siebie.' },
            { t: 'h', v: 'Jak diagnozować gotowość w praktyce' },
            { t: 'ol', v: [
              'zadaj pytanie o zadanie, nie o osobę: „jak ci idzie z przetargami?”',
              'zapytaj o pewność: „na ile jesteś pewien, że to zadziała — w skali 1–5?”',
              'sprawdź kompetencję konkretem: poproś o krótkie uzasadnienie decyzji',
              'obserwuj zaangażowanie: czy sam wraca do tematu, czy czeka na przypomnienie'
            ] },
            { t: 'psy', v: '<b>Efekt przypisania:</b> kiedy raz nazwiemy kogoś „słabym”, zaczynamy widzieć tylko potwierdzenia. Model Blancharda chroni przed tym, bo każe pytać o zadanie — a nie o człowieka.' },
            { t: 'warn', v: '<b>Nie zmieniaj stylu w trakcie jednego zadania.</b> Jeśli zacząłeś w S1 i po tygodniu przechodzisz w S4 bez sprawdzenia gotowości, pracownik odbiera to jako brak zainteresowania, nie jako zaufanie.' }
          ],
          key: [
            'Macierz: R1→S1, R2→S2, R3→S3, R4→S4.',
            'Nadzór nadmierny demotywuje, zbyt wczesne puszczenie prowadzi do błędów.',
            'Diagnozuj gotowość pytaniem o zadanie, nie oceną osoby.'
          ],
          quiz: {
            q: 'Pracownik R3 dostaje szczegółowe instrukcje co godzinę. Co się stanie?',
            opts: ['Zwiększy samodzielność', 'Wycofa się z podejmowania decyzji', 'Zwiększy kompetencje', 'Nic'],
            a: 1,
            why: 'R3 potrzebuje wsparcia i oddania decyzji. Szczegółowe instrukcje odbierają mu pewność i uczą czekania na polecenia.'
          }
        }
      ]
    },
    {
      name: 'Część III — Praktyka lidera',
      modules: [
        {
          n: '06',
          title: 'Feedback SBI i rozmowa 1:1',
          lede: 'Jak mówić o zachowaniu, żeby nie oceniać człowieka — i jak prowadzić rozmowę, która nie jest raportem.',
          blocks: [
            { t: 'p', v: 'Najczęstszy błąd w informacji zwrotnej to ocena osoby zamiast opisania zachowania: „jesteś nieuważny” zamiast „w trzech mailach zabrakło ceny”. Ocena wywołuje obronę, opis zachowania umożliwia zmianę.' },
            { t: 'h', v: 'Model SBI' },
            { t: 'tbl', head: ['Element', 'Co mówisz', 'Przykład'], rows: [
              ['<b>S</b>ytuacja', 'kiedy i gdzie', '„na wczorajszej rozmowie z klientem z Radomia”'],
              ['<b>B</b>ehawior', 'co dokładnie zrobił', '„przerwałeś mu w połowie pytania o budżet”'],
              ['<b>I</b>mpact', 'jaki to miało skutek', '„klient zamilkł i wrócił do tematu po dwóch minutach”']
            ] },
            { t: 'p', v: 'Dopiero po SBI zadajesz pytanie: „jak to widzisz?”. Być może miał powód — klient mówił 40 sekund bez oddechu. Feedback nie jest wyrokiem, jest informacją, którą trzeba skonfrontować z jego perspektywą.' },
            { t: 'h', v: 'Rozmowa 1:1, która nie jest raportem' },
            { t: 'ul', v: [
              'stały termin, 30 minut, raz w tygodniu lub co dwa — nie „jak będzie czas”',
              'pierwsze pytanie do pracownika, nie do siebie: „co cię teraz blokuje?”',
              'osobno: wyniki (liczby) i rozwój (kompetencje) — nie mieszaj w jednym worku',
              'jedna decyzja i jeden konkret na kolejny tydzień, zapisane',
              'zamknięcie: co ja mam zrobić, żeby ci było łatwiej'
            ] },
            { t: 'quote', v: 'Pracownik nie odchodzi z powodu trudnej rozmowy. Odchodzi z powodu braku rozmów.' },
            { t: 'warn', v: '<b>Nie chwal ogólnie.</b> „Dobra robota” jest miłe i bezużyteczne. „Wczorajsza rozmowa z klientem z Radomia: zamknąłeś temat w 12 minut, bo zapytałeś o koszt bezczynności” uczy, co powtórzyć.' }
          ],
          key: [
            'SBI: sytuacja, behawior, wpływ — potem pytanie o jego perspektywę.',
            '1:1 ma stały termin i zaczyna się od pytania do pracownika.',
            'Konkretne uznanie uczy powtarzalności, ogólne nic nie wnosi.'
          ],
          quiz: {
            q: 'Który feedback jest zgodny z modelem SBI?',
            opts: ['„Jesteś za mało dokładny”', '„W ofercie dla Radomia (S) była stara cena (B), klient zapytał, która obowiązuje (I)”', '„Musisz się bardziej starać”', '„Wszyscy widzą, że masz problem z ofertami”'],
            a: 1,
            why: 'Tylko ta wypowiedź opisuje sytuację, konkretne zachowanie i jego skutek — bez oceny osoby i bez ogólników.'
          }
        },
        {
          n: '07',
          title: 'Delegowanie i rozliczanie',
          lede: 'Delegowanie to nie „oddanie zadania”. To przekazanie odpowiedzialności z jasnym wynikiem i granicami.',
          blocks: [
            { t: 'p', v: 'Delegowanie zawodzi z dwóch powodów: manager oddaje zadanie bez wyniku („zrób coś z tymi leadami”), albo oddaje wynik bez granic („przejmij obsługę klientów”). W obu przypadkach odpowiedzialność jest rozmyta.' },
            { t: 'h', v: 'Pięć elementów delegowania' },
            { t: 'ol', v: [
              '<b>Wynik</b> — co konkretnie ma być gotowe i jak to zmierzymy',
              '<b>Termin</b> — data, nie „wkrótce”',
              '<b>Granice</b> — co może decydować sam, a co wymaga konsultacji',
              '<b>Zasoby</b> — czas, budżet, dostęp do osób i danych',
              '<b>Punkty kontrolne</b> — kiedy sprawdzamy postęp i w jakiej formie'
            ] },
            { t: 'h', v: 'Trzy poziomy delegowania' },
            { t: 'tbl', head: ['Poziom', 'Co przekazujesz', 'Kiedy'], rows: [
              ['Wykonanie', 'zadanie z metodą', 'R1/R2 — uczyć przez powtarzanie'],
              ['Zadanie', 'wynik i granice, metoda jego', 'R3 — budować pewność'],
              ['Obszar', 'odpowiedzialność i cele, decyzje jego', 'R4 — rozwijać następcę']
            ] },
            { t: 'warn', v: '<b>Delegowanie nie zwalnia z odpowiedzialności.</b> Jeśli pracownik zawiedzie, odpowiedzialność zostaje na tobie. Dlatego punkty kontrolne są częścią delegowania, a nie brakiem zaufania.' },
            { t: 'p', v: 'Rozliczanie bez awantury: rozmawiaj o wyniku i o przeszkodzie, nie o winie. „Termin minął o trzy dni — co stanęło na drodze i czego potrzebujesz, żeby dowieźć do piątku?” To pytanie utrzymuje odpowiedzialność i nie zamyka pracownika w obronie.' }
          ],
          key: [
            'Delegowanie ma pięć elementów: wynik, termin, granice, zasoby, punkty kontrolne.',
            'Trzy poziomy: wykonanie, zadanie, obszar — dobierane do gotowości.',
            'Rozliczaj wynik i przeszkodę, nie winę.'
          ],
          quiz: {
            q: 'Co najczęściej brakuje w delegowaniu?',
            opts: ['Zaufania', 'Jasno określonego wyniku i granic decyzji', 'Narzędzi', 'Motywacji'],
            a: 1,
            why: 'Bez wyniku i granic pracownik nie wie, kiedy skończył i co wolno mu zdecydować. Zaufanie jest konsekwencją jasności, nie jej zamiennikiem.'
          }
        },
        {
          n: '08',
          title: 'Plan rozwoju lidera na 90 dni',
          lede: 'Konkretny plan pierwszego kwartału: co zbudować, co zmierzyć i czego nie robić.',
          blocks: [
            { t: 'p', v: 'Nowy lider ma zwykle trzy miesiące, żeby zbudować zaufanie, zanim zespół uzna, że „nowy i tak nic nie zmieni”. Poniżej plan podzielony na trzy bloki po 30 dni.' },
            { t: 'tbl', head: ['Okres', 'Cel', 'Konkretne działania'], rows: [
              ['Dni 1–30', 'poznać i nie psuć', 'rozmowy 1:1 z każdą osobą, obserwacja pracy, zero zmian strukturalnych'],
              ['Dni 31–60', 'uporządkować', 'jeden wspólny cel i jedna miara, jasne zasady raportowania, usunięcie dwóch przeszkód'],
              ['Dni 61–90', 'rozwijać', 'diagnoza gotowości per zadanie, dobór stylów, pierwsze delegowanie obszaru']
            ] },
            { t: 'h', v: 'Czego nie robić w pierwszych 90 dniach' },
            { t: 'ul', v: [
              'nie zmieniaj struktury zespołu, zanim nie zrozumiesz, kto co realnie robi',
              'nie oceniaj ludzi na podstawie opinii poprzednika — sprawdź sam',
              'nie wprowadzaj nowych narzędzi w pierwszym miesiącu',
              'nie obiecuj awansów i podwyżek, których nie kontrolujesz'
            ] },
            { t: 'h', v: 'Twoje własne mierniki jako lidera' },
            { t: 'tbl', head: ['Miernik', 'Dlaczego'], rows: [
              ['liczba rozmów 1:1 zrealizowanych', 'najprostszy wskaźnik obecności'],
              ['rotacja w zespole', 'koszt złego zarządzania'],
              ['wynik zespołu vs cel', 'kryterium twojej pracy'],
              ['liczba decyzji podjętych przez zespół bez ciebie', 'miara realnego delegowania']
            ] },
            { t: 'quote', v: 'Dobry manager poznaje się nie po tym, jak zespół działa, gdy jest obecny, ale jak działa, gdy go nie ma.' },
            { t: 'p', v: 'Ostatnia rzecz, często pomijana: zadbaj o własne źródło informacji zwrotnej. Znajdź jedną osobę (przełożony, mentor, inny manager), która powie ci prawdę o tym, jak cię odbierają. Bez tego jedynym źródłem informacji o twoim zarządzaniu będą ludzie, którzy boją się mówić.' }
          ],
          key: [
            'Trzy bloki: poznaj (30 dni), uporządkuj (30 dni), rozwijaj (30 dni).',
            'W pierwszych 90 dniach nie zmieniaj struktury ani narzędzi.',
            'Mierz obecność, rotację, wynik i liczbę decyzji podjętych bez ciebie.'
          ],
          quiz: {
            q: 'Najlepsza miara realnego delegowania?',
            opts: ['Liczba zadań przekazanych pracownikom', 'Liczba decyzji podjętych przez zespół bez ciebie', 'Liczba raportów', 'Liczba spotkań'],
            a: 1,
            why: 'Przekazane zadania nie znaczą przekazanej odpowiedzialności. Dopiero decyzje podejmowane samodzielnie pokazują, że zespół naprawdę działa bez ciebie.'
          }
        }
      ]
    }
  ]
};
