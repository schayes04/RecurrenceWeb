// Polish copy, written from en-US. Informal "ty", matching the app. Task names,
// schedules and settings use the app's own Polish strings (Localizable.xcstrings).
// In running text the app is aplikacja „Zadania”, so the name isn't read as "tasks".

import type { SiteContent } from './types';
import enUS from './en-US';
import tools from './tools/pl';

const pl: SiteContent = {
  home: {
    meta: {
      title: 'Zadania: cykliczne zadania na iPhone’a, iPada i Maca',
      description: 'Obowiązki domowe, rachunki, leki dla zwierzaka i przeglądy. Aplikacja „Zadania” przypomina o cyklicznych zadaniach i zapamiętuje każde wykonanie. Za darmo.',
    },
    heroAccentBefore: 'Panuj nad każdym ',
    heroAccent: 'cyklicznym zadaniem',
    heroAccentAfter: '',
    intro: 'Obowiązki domowe, rachunki, leki dla zwierzaka i przeglądy w domu. Aplikacja „Zadania” przypomina, kiedy coś trzeba zrobić, i pamięta każde wykonanie.',
    useCasesTitle: 'Jedna aplikacja na wszystko, co się powtarza',
    useCasesIntro: 'Od dnia wywozu śmieci po coroczną wizytę u weterynarza: każde zadanie ma własny harmonogram i historię.',
    historyKicker: 'Historia',
    historyTitle: 'Wiesz dokładnie, kiedy zrobiłeś to ostatnio',
    historyBody: 'Każde wykonanie zapisuje się z datą i opcjonalną notatką, więc widzisz, kiedy wymieniono filtr, co przepisał weterynarz albo ile kosztowała ostatnia naprawa. Pominąłeś tydzień? To też jest zapisane.',
    bullets: [
      'Powtarzanie według kalendarza albo po określonym czasie od ostatniego wykonania',
      'Przypomnienia przed terminem, w dniu terminu i po jego upływie',
      'Widżety na ekran początkowy i ekran blokady',
      'Udostępniaj zadania rodzinie przez iCloud i sprawdzaj, kto co zrobił',
      'Synchronizacja między iPhone’em, iPadem i Makiem',
    ],
    reviewsTitle: 'Doceniana za porządek w codziennych sprawach',
    reviews: [],
    freeTitle: 'Za darmo na start',
    freeBody: 'Śledź do 5 zadań za darmo. Recurrence Premium odblokowuje nieograniczoną liczbę zadań i udostępnianie, w subskrypcji miesięcznej lub rocznej albo jako jednorazowy zakup dożywotni.',
    faqTitle: 'Pytania',
    faq: [
      { q: 'Czym aplikacja „Zadania” różni się od listy rzeczy do zrobienia?', a: 'Lista rzeczy do zrobienia zapomina o zadaniu, gdy je odhaczysz. Aplikacja „Zadania” planuje kolejny raz i zapisuje każde wykonanie z notatkami, więc zawsze wiesz, kiedy coś robiłeś ostatnio.' },
      { q: 'Czy mogę udostępniać zadania rodzinie?', a: 'Tak. Udostępnij dowolne zadanie przez iCloud, a zaproszone osoby też będą mogły je odhaczać. Historia każdego zadania pokazuje, kto i kiedy je wykonał.' },
      { q: 'Co się stanie, jeśli przegapię zadanie?', a: 'Trafia do zaległych i dalej ci przypomina. Dla zadań, które mają po prostu zacząć się od nowa, gdy je zrobisz, wybierz powtarzanie od ostatniego wykonania, żeby przegapione tygodnie się nie piętrzyły.' },
    ],
  },

  features: {
    meta: {
      title: 'Funkcje: harmonogramy, przypomnienia i historia | Zadania',
      description: 'Elastyczne powtarzanie, przypomnienia przed terminem i po nim, pełna historia z notatkami, widżety, udostępnianie przez iCloud i synchronizacja między urządzeniami.',
    },
    h1: 'Wszystko, czego potrzebujesz, by nadążać za tym, co się powtarza',
    intro: 'Aplikacja „Zadania” powstała wokół jednej myśli: cykliczne zadanie nigdy nie jest naprawdę skończone. Wraca, a wtedy warto wiedzieć, kiedy robiłeś je ostatnio.',
    sections: [
      {
        title: 'Powtarzaj według dowolnego harmonogramu',
        body: 'Ustaw powtarzanie w konkretne dni, na przykład w każdy czwartek albo 1. dnia miesiąca, lub po określonym czasie od ostatniego razu, na przykład 6 tygodni po ostatnim strzyżeniu.',
        points: ['Codzienne, tygodniowe, miesięczne i roczne harmonogramy', 'Powtarzanie po określonym czasie od ostatniego wykonania', 'Zablokuj zadanie, żeby nie dało się go odhaczyć przed terminem'],
        screen: 'add',
      },
      {
        title: 'Pełna historia każdej rutyny',
        body: 'Każde wykonanie zapisuje się z datą i opcjonalną notatką. Pominięte też, więc historia pozostaje uczciwa.',
        points: ['Notatki przy każdym wykonaniu', 'Wykonane czy pominięte, wszystko jest zapisane', 'Zobacz, jak często naprawdę wykonujesz zadanie'],
        screen: 'history',
      },
      {
        title: 'Przypomnienia dopasowane do zadania',
        body: 'Dostań powiadomienie kilka dni przed terminem, w dniu terminu albo po nim. Ustaw domyślne wartości raz albo dopasuj każde zadanie.',
        points: ['Przed terminem, w dniu terminu i po nim', 'Powiadomienia ustawiane dla każdego zadania', 'Odhaczaj zadania skrótami Siri'],
        screen: 'home',
      },
      {
        title: 'Twoja lista w jednym spojrzeniu',
        body: 'Widżety pokazują, co jest zaległe, co na dziś i co nadchodzi, prosto na ekranie początkowym lub ekranie blokady.',
        points: ['Widżety na ekran początkowy i ekran blokady', 'Filtruj widżet według jednej kategorii', 'Kategorie, wyszukiwanie i filtry w aplikacji'],
        screen: 'widgets',
      },
    ],
  },

  useCasesHub: {
    meta: {
      title: 'Obowiązki domowe, rachunki, zwierzęta i więcej | Zadania',
      description: 'Pomysły na aplikację „Zadania”: obowiązki domowe, rachunki, leki dla zwierząt, przeglądy domu i auta, rośliny, dbanie o siebie i rodzina, z gotowymi listami.',
    },
    h1: 'Nad czym chcesz zapanować?',
    intro: 'Aplikacja „Zadania” sprawdza się przy wszystkim, co się powtarza. Oto najpopularniejsze sposoby jej używania, każdy z gotową listą na start.',
  },

  useCases: {
    chores: {
      meta: { title: 'Aplikacja do obowiązków domowych | Zadania', description: 'Śmieci, pranie i sprzątanie: aplikacja „Zadania” śledzi cykliczne obowiązki domowe, przypomina o terminach i pokazuje, kiedy coś zrobiono ostatnio.' },
      name: 'Obowiązki domowe',
      blurb: 'Śmieci, pranie, sprzątanie',
      h1: 'Grafik obowiązków, który pamięta, kiedy robiłeś coś ostatnio',
      intro: 'Niektóre obowiązki mają stały dzień, jak wystawianie śmieci w czwartek. Inne trzeba po prostu robić co jakiś czas, jak pranie pościeli. Aplikacja „Zadania” radzi sobie z jednymi i drugimi i prowadzi historię, żeby nikt nie musiał zgadywać.',
      sampleTitle: 'Lista obowiązków na start',
      sample: [
        { name: 'Wynieś śmieci', schedule: 'W każdy czwartek' },
        { name: 'Wypierz pościel', schedule: '1 tydzień po wykonaniu' },
        { name: 'Podlej rośliny', schedule: '1 tydzień po wykonaniu' },
        { name: 'Wymień filtr powietrza', schedule: '3 miesiące po wykonaniu' },
      ],
      points: [
        { title: 'Stałe dni albo elastyczne odstępy', body: 'Śmieci wychodzą w każdy czwartek. Pościel pierze się tydzień po ostatnim razie, kiedykolwiek to było.' },
        { title: 'Podzielcie się pracą', body: 'Udostępnij obowiązki domownikom i sprawdzaj, kto czym się zajął.' },
        { title: 'Bez zaległości po zabieganym tygodniu', body: 'Zadania powtarzane od ostatniego wykonania po prostu zaczynają się od nowa, gdy je zrobisz.' },
      ],
      screen: 'home',
      related: ['family', 'home-maintenance', 'plants'],
    },
    bills: {
      meta: { title: 'Przypomnienia o rachunkach i subskrypcjach | Zadania', description: 'Nie przegap czynszu, spłaty karty ani odnowienia. Aplikacja „Zadania” przypomina przed terminem płatności i zapisuje każdą z nich.' },
      name: 'Rachunki i subskrypcje',
      blurb: 'Czynsz, karta kredytowa, odnowienia',
      h1: 'Przypomnienia przed terminem płatności i historia po nim',
      intro: 'Ustaw każdy rachunek na jego termin i dostań przypomnienie kilka dni wcześniej. Oznacz go jako opłacony i dodaj notatkę, na przykład kwotę lub numer potwierdzenia, żeby łatwo go potem znaleźć.',
      sampleTitle: 'Lista rachunków na start',
      sample: [
        { name: 'Zapłać czynsz', schedule: 'Co miesiąc, 1. dnia' },
        { name: 'Spłać kartę kredytową', schedule: 'Co miesiąc, 20. dnia' },
        { name: 'Przejrzyj subskrypcje', schedule: '3 miesiące po wykonaniu' },
      ],
      points: [
        { title: 'Przypomnienia z wyprzedzeniem', body: 'Wybierz, jak wcześnie chcesz wiedzieć o każdym rachunku.' },
        { title: 'Notatka przy każdej płatności', body: 'Zapisz kwotę lub numer potwierdzenia przy każdym wykonaniu.' },
        { title: 'Odnowienia, o których łatwo zapomnieć', body: 'Roczne odnowienia i kwartalne przeglądy są obok miesięcznych rachunków.' },
      ],
      screen: 'history',
      related: ['family', 'home-maintenance', 'car-maintenance'],
    },
    pets: {
      meta: { title: 'Przypomnienia o lekach i opiece nad zwierzakiem | Zadania', description: 'Pamiętaj o odrobaczaniu, środku na pchły, pielęgnacji i weterynarzu. Aplikacja „Zadania” przypomina na czas i zapisuje każdą dawkę i wizytę z notatkami.' },
      name: 'Zwierzęta',
      blurb: 'Leki, pielęgnacja, weterynarz',
      h1: 'Przypomnienia o opiece nad zwierzakiem i zapis każdej dawki',
      intro: 'Comiesięczne leki, pielęgnacja co kilka tygodni i coroczny przegląd łatwo się mieszają. Aplikacja „Zadania” przypomina o nich i zapisuje każde wykonanie, więc powiesz weterynarzowi dokładnie, kiedy była ostatnia dawka.',
      sampleTitle: 'Lista dla zwierzaka na start',
      sample: [
        { name: 'Lek na robaki sercowe', schedule: 'Co miesiąc, 1. dnia' },
        { name: 'Środek na pchły i kleszcze', schedule: 'Co miesiąc, 15. dnia' },
        { name: 'Pielęgnacja psa', schedule: '6 tygodni po wykonaniu' },
        { name: 'Wizyta u weterynarza', schedule: '1 rok po wykonaniu' },
      ],
      points: [
        { title: 'Wiesz, kiedy była ostatnia dawka', body: 'Historia pokazuje każde wykonanie, więc nic nie podasz podwójnie ani nie pominiesz.' },
        { title: 'Notatki od weterynarza', body: 'Zapisz wagę albo przepisane leki przy każdej wizycie.' },
        { title: 'Wspólne dla domowników', body: 'Kto poda lek, ten go odhacza, a wszyscy to widzą.' },
      ],
      screen: 'history',
      related: ['family', 'chores', 'self-care'],
    },
    'home-maintenance': {
      meta: { title: 'Aplikacja do przeglądów i konserwacji domu | Zadania', description: 'Filtry powietrza i wody, czujniki dymu i prace sezonowe: aplikacja „Zadania” przypomina, gdy czas na przegląd w domu, i prowadzi pełny dziennik.' },
      name: 'Dom i przeglądy',
      blurb: 'Filtry, czujniki dymu, prace sezonowe',
      h1: 'Przypomnienia o pracach w domu, które robisz kilka razy w roku',
      intro: 'Filtry, czujniki dymu i prace sezonowe wracają tak rzadko, że łatwo o nich zapomnieć. Aplikacja „Zadania” liczy od ostatniego razu i mówi, kiedy znów przyszła pora.',
      sampleTitle: 'Lista prac w domu na start',
      sample: [
        { name: 'Wymień filtr powietrza', schedule: '3 miesiące po wykonaniu' },
        { name: 'Wymień filtr wody', schedule: '6 miesięcy po wykonaniu' },
        { name: 'Przetestuj czujniki dymu', schedule: '6 miesięcy po wykonaniu' },
      ],
      points: [
        { title: 'Liczy od ostatniego razu', body: 'Wymieniłeś filtr z opóźnieniem? Kolejne przypomnienie przesuwa się razem z nim.' },
        { title: 'Dziennik domu', body: 'Zapisz rozmiar filtra albo nazwisko fachowca przy każdej pracy.' },
        { title: 'Nic w kalendarzu', body: 'Trzymaj rzadkie prace poza kalendarzem, dopóki nie nadejdzie ich termin.' },
      ],
      screen: 'history',
      related: ['chores', 'car-maintenance', 'bills'],
    },
    'car-maintenance': {
      meta: { title: 'Przypomnienia o serwisie samochodu | Zadania', description: 'Wymiana oleju, ciśnienie w oponach i wycieraczki: aplikacja „Zadania” przypomina, gdy samochód potrzebuje serwisu, i zapisuje przebieg oraz notatki.' },
      name: 'Samochód',
      blurb: 'Olej, opony, wycieraczki',
      h1: 'Przypomnienia o serwisie auta, z przebiegiem w notatkach',
      intro: 'Wymiana oleju, kontrola opon i nowe wycieraczki mają różne terminy. Aplikacja „Zadania” trzyma je w jednym miejscu i pamięta, co zrobiłeś ostatnio.',
      sampleTitle: 'Lista dla samochodu na start',
      sample: [
        { name: 'Wymiana oleju', schedule: '6 miesięcy po wykonaniu' },
        { name: 'Sprawdź ciśnienie w oponach', schedule: '1 miesiąc po wykonaniu' },
        { name: 'Wymień wycieraczki', schedule: '1 rok po wykonaniu' },
        { name: 'Umyj samochód', schedule: '2 tygodnie po wykonaniu' },
      ],
      points: [
        { title: 'Przebieg przy każdym serwisie', body: 'Dodaj stan licznika jako notatkę, gdy wykonujesz zadanie.' },
        { title: 'Wszystkie auta na jednej liście', body: 'Użyj osobnej kategorii dla każdego samochodu.' },
        { title: 'Przypomnienia z wyprzedzeniem', body: 'Dowiedz się o serwisie przed terminem, a nie po nim.' },
      ],
      screen: 'home',
      related: ['home-maintenance', 'bills', 'family'],
    },
    plants: {
      meta: { title: 'Aplikacja przypominająca o podlewaniu roślin | Zadania', description: 'Podlewaj każdą roślinę we własnym rytmie. Aplikacja „Zadania” przypomina, kiedy roślina potrzebuje wody, liczy od ostatniego podlewania i pokazuje, kto podlał.' },
      name: 'Rośliny i ogród',
      blurb: 'Podlewanie, nawożenie, przesadzanie',
      h1: 'Przypomnienia o podlewaniu liczone od ostatniego razu',
      intro: 'Rośliny nie trzymają się kalendarza. Aplikacja „Zadania” przypomina po określonym czasie od ostatniego podlewania, więc spóźnione podlewanie przesuwa też następne.',
      sampleTitle: 'Lista roślin na start',
      sample: [
        { name: 'Podlej rośliny', schedule: '1 tydzień po wykonaniu' },
      ],
      points: [
        { title: 'Od ostatniego podlewania', body: 'Kolejne przypomnienie dla każdej rośliny liczy się od dnia, w którym naprawdę ją podlałeś.' },
        { title: 'Zobacz, kto podlał', body: 'Gdy zadanie z roślinami jest udostępnione, historia pokazuje, kto i kiedy podlał.' },
        { title: 'Notatki dla każdej rośliny', body: 'Zapisuj nawożenie i przesadzanie obok podlewania.' },
      ],
      screen: 'history',
      related: ['chores', 'family', 'home-maintenance'],
    },
    'self-care': {
      meta: { title: 'Przypomnienia o fryzjerze, dentyście i nie tylko | Zadania', description: 'Pamiętaj o fryzjerze, dentyście, nowej szczoteczce i witaminach. Aplikacja „Zadania” przypomina na czas i pamięta, kiedy byłeś ostatnio.' },
      name: 'Dbanie o siebie',
      blurb: 'Fryzjer, dentysta, witaminy',
      h1: 'Przypomnienia o wizytach, które łatwo odkładać',
      intro: 'Fryzjer co sześć tygodni, dentysta dwa razy w roku i nowa szczoteczka co trzy miesiące. Aplikacja „Zadania” pamięta daty za ciebie.',
      sampleTitle: 'Lista dbania o siebie na start',
      sample: [
        { name: 'Strzyżenie', schedule: '6 tygodni po wykonaniu' },
        { name: 'Wymień szczoteczkę do zębów', schedule: '3 miesiące po wykonaniu' },
        { name: 'Wizyta u dentysty', schedule: '6 miesięcy po wykonaniu' },
        { name: 'Weź witaminy', schedule: 'Codziennie' },
      ],
      points: [
        { title: 'Wiesz, kiedy byłeś ostatnio', body: 'Historia w sekundę odpowiada na pytanie „kiedy była moja ostatnia kontrola?”.' },
        { title: 'Codziennie albo dwa razy w roku', body: 'Codzienne nawyki i rzadkie wizyty są na jednej liście.' },
        { title: 'Domyślnie prywatne', body: 'Twoje zadania zostają na twoim koncie iCloud, chyba że je udostępnisz.' },
      ],
      screen: 'home',
      related: ['pets', 'chores', 'bills'],
    },
    family: {
      meta: { title: 'Wspólne zadania i obowiązki dla rodziny | Zadania', description: 'Udostępniaj cykliczne zadania rodzinie przez iCloud. Każdy może je odhaczać, a historia każdego zadania pokazuje, kto i kiedy je wykonał.' },
      name: 'Wspólne zadania rodziny',
      blurb: 'Zobacz, kto to zrobił i kiedy',
      h1: 'Wspólne cykliczne zadania dla całego domu',
      intro: 'Udostępniaj zadania przez iCloud, a każdy zaproszony może je wykonywać. Historia pokazuje, kto czym się zajął, więc koniec z pytaniem „karmiłeś już psa?”.',
      sampleTitle: 'Wspólna lista domowa',
      sample: [
        { name: 'Wynieś śmieci', schedule: 'W każdy czwartek' },
        { name: 'Podlej rośliny', schedule: '1 tydzień po wykonaniu' },
        { name: 'Lek na robaki sercowe', schedule: 'Co miesiąc, 1. dnia' },
      ],
      points: [
        { title: 'Udostępniane przez iCloud', body: 'Zaproś członków rodziny do dowolnego zadania przez udostępnianie iCloud. Potrzebują tylko aplikacji „Zadania” i konta iCloud.' },
        { title: 'Zobacz, kto to zrobił', body: 'Każde wykonanie udostępnionego zadania pokazuje, kto je odhaczył.' },
        { title: 'Przypomnienia dla każdego', body: 'Każdy ustawia przypomnienia, które mu pasują.' },
      ],
      screen: 'history',
      related: ['chores', 'pets', 'plants'],
    },
  },

  // Comparison pages are English drafts until phase 4.
  compareHub: enUS.compareHub,
  compare: enUS.compare,

  support: {
    meta: {
      title: 'Pomoc i wsparcie | Zadania',
      description: 'Pomoc w aplikacji „Zadania”: synchronizacja, udostępnianie, przypomnienia, widżety i Premium. Odpowiedzi na częste pytania i jak się z nami skontaktować.',
    },
    h1: 'Jak możemy pomóc?',
    intro: 'Odpowiedzi na najczęstsze pytania o aplikację „Zadania”.',
    contact: { q: 'Masz inne pytanie?', a: 'Napisz do nas na support@shayesapps.com.' },
    faqTitle: 'Częste pytania',
    faq: [
      { q: 'Moje zadania nie synchronizują się między urządzeniami.', a: 'Aplikacja „Zadania” synchronizuje się przez iCloud. Na każdym urządzeniu sprawdź, czy jesteś zalogowany do iCloud tym samym kontem Apple, masz połączenie z internetem i miejsce w iCloud. Sprawdź też w aplikacji Ustawienia, pod swoim imieniem > iCloud, czy „Zadania” mogą używać iCloud. W aplikacji „Zadania” stan synchronizacji widać w Ustawienia > iCloud. Jeśli nadal nie działa, stuknij tam „Udostępnij raport synchronizacji” i wyślij nam raport.' },
      { q: 'Jak udostępnić komuś zadania?', a: 'Przytrzymaj zadanie na liście i wybierz Udostępnij albo stuknij przycisk udostępniania u góry zadania. Wybierz, kogo zaprosić i czy może wprowadzać zmiany, czy tylko oglądać. Zaproszone osoby potrzebują aplikacji „Zadania” i konta iCloud. Aby przestać udostępniać, otwórz to samo menu, które teraz nazywa się Udostępnianie. Usunięcie udostępnionego zadania usuwa je u wszystkich.' },
      { q: 'Nie dostaję przypomnień.', a: 'Najpierw sprawdź w aplikacji Ustawienia, w sekcji Powiadomienia, czy „Zadania” mogą wysyłać powiadomienia i czy nie wycisza ich tryb skupienia. W aplikacji „Zadania” Ustawienia > Powiadomienia pokazuje, czy zgoda jest włączona. Każde zadanie ma własne przypomnienia w sekcji Powiadomienia podczas edycji: przed terminem, w dniu terminu albo po nim. Ustawienia > Ustawienia domyślne > Powiadomienia określa przypomnienia dla nowych zadań. iOS ogranicza, ile przypomnień aplikacja może zaplanować z wyprzedzeniem, więc otwieraj „Zadania” od czasu do czasu, żeby dalej przychodziły.' },
      { q: 'Jak przywrócić zakup Premium?', a: 'W aplikacji „Zadania” przejdź do Ustawień, stuknij Odkryj na banerze Recurrence Premium, a potem Przywróć na dole ekranu. Upewnij się, że jesteś zalogowany kontem Apple, którym kupiłeś Premium.' },
      { q: 'Czy mogę najpierw wypróbować Premium?', a: 'Tak. Recurrence Premium ma bezpłatny okres próbny, widoczny w App Store przed wykupieniem subskrypcji.' },
      { q: 'Czy Premium działa na wszystkich moich urządzeniach?', a: 'Tak. Jeden zakup odblokowuje Premium na iPhonie, iPadzie i Macu, a w ramach Chmury rodzinnej możesz go udostępnić rodzinie.' },
      { q: 'Jak anulować subskrypcję?', a: 'Subskrypcjami zarządzasz w ustawieniach konta Apple i możesz je anulować w dowolnym momencie, najpóźniej 24 godziny przed kolejnym odnowieniem.' },
    ],
  },

  tools,
  screenAlt: {
    home: 'Lista w aplikacji „Zadania” na iPhonie z zadaniami zaległymi, na dziś i nadchodzącymi',
    history: 'Historia wykonań zadania z datami i notatkami',
    widgets: 'Widżety aplikacji „Zadania” na ekranie początkowym iPhone’a',
    add: 'Edycja zadania powtarzanego 4 tygodnie po ostatnim wykonaniu',
  },

  labels: {
    sampleList: 'Przykładowa lista',
    whatYouGet: 'Dlaczego to działa',
    relatedUseCases: 'Więcej pomysłów',
    allUseCases: 'Wszystkie pomysły',
    comparedOn: 'Porównanie według',
    feature: 'Funkcja',
    whenOtherTitle: 'Kiedy druga aplikacja może być lepsza',
    verdictTitle: 'W skrócie',
    lastChecked: 'Ostatnio sprawdzono',
    lastUpdated: 'Ostatnia aktualizacja',
    faqTitle: 'Pytania',
    readMore: 'Dowiedz się więcej',
    fiveStars: '5 na 5 gwiazdek',
  },
};

export default pl;
