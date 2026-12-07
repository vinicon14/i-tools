import type { Faq } from "@/components/site/ToolLayout";
import type { LanguageCode } from "./i18n";

export type AgeCopy = {
  seoTitle: string;
  seoDescription: string;
  context: string;
  intro: string;
  aboutHeading: (name: string) => string;
  modeLabel: string;
  modeAge: string;
  modeDiff: string;
  birth: string;
  asOf: string;
  asOfHint: string;
  start: string;
  end: string;
  calculate: string;
  result: string;
  totalDays: string;
  reference: (date: string) => string;
  reverseNote: string;
  errors: { missing: string; invalid: string; futureBirth: string };
  formatSpan: (years: number, months: number, days: number) => string;
  faq: Faq[];
};

function triple(years: string, months: string, days: string, conjunction: string): string {
  return `${years}, ${months} ${conjunction} ${days}`;
}

function unit(n: number, one: string, many: string): string {
  return `${n} ${n === 1 ? one : many}`;
}

function frenchUnit(n: number, one: string, many: string): string {
  return `${n} ${n > 1 ? many : one}`;
}

function western(
  years: number,
  months: number,
  days: number,
  labels: { year: [string, string]; month: [string, string]; day: [string, string] },
  conjunction: string,
  formatUnit: (n: number, one: string, many: string) => string = unit,
): string {
  return triple(
    formatUnit(years, labels.year[0], labels.year[1]),
    formatUnit(months, labels.month[0], labels.month[1]),
    formatUnit(days, labels.day[0], labels.day[1]),
    conjunction,
  );
}

/** Polish: 1 uses the singular; 2–4 (except 12–14) use the few form. */
function polish(n: number, one: string, few: string, many: string): string {
  const n10 = n % 10;
  const n100 = n % 100;
  const word = n === 1 ? one : n10 >= 2 && n10 <= 4 && (n100 < 10 || n100 >= 20) ? few : many;
  return `${n} ${word}`;
}

/** Russian and Ukrainian: 1, 21, 31… use the singular, except 11. */
function slavic(n: number, one: string, few: string, many: string): string {
  const n10 = n % 10;
  const n100 = n % 100;
  const word =
    n10 === 1 && n100 !== 11 ? one : n10 >= 2 && n10 <= 4 && (n100 < 12 || n100 > 14) ? few : many;
  return `${n} ${word}`;
}

function arabic(n: number, one: string, two: string, many: string): string {
  if (n === 1) return `1 ${one}`;
  if (n === 2) return `2 ${two}`;
  return `${n} ${many}`;
}

function cjk(years: number, months: number, days: number, y: string, m: string, d: string): string {
  return `${years}${y}${months}${m}${days}${d}`;
}

export const ageTranslations: Record<LanguageCode, AgeCopy> = {
  pt: {
    seoTitle: "Calculadora de idade e diferença entre datas — i-Tools",
    seoDescription:
      "Calcule a idade exata em anos, meses e dias, ou o intervalo entre duas datas. Grátis no navegador, sem cadastro e sem enviar suas datas.",
    context:
      "A idade exata conta anos, meses e dias de calendário entre o nascimento e hoje, ou até outra data escolhida. Meses têm quantidades diferentes de dias e fevereiro muda nos anos bissextos; o cálculo segue o calendário, sem tratar todo mês como 30 dias. A diferença entre datas também mostra o total de dias corridos. As datas ficam no seu navegador e não são armazenadas.",
    intro: "Veja a idade exata ou quantos anos, meses e dias separam duas datas.",
    aboutHeading: (name) => `Sobre ${name}`,
    modeLabel: "Cálculo",
    modeAge: "Idade exata",
    modeDiff: "Diferença entre datas",
    birth: "Data de nascimento",
    asOf: "Calcular até",
    asOfHint: "Deixe em branco para usar a data de hoje neste aparelho.",
    start: "Data inicial",
    end: "Data final",
    calculate: "Calcular",
    result: "Resultado",
    totalDays: "Total de dias",
    reference: (date) => `Data de referência: ${date}`,
    reverseNote: "A data final é anterior à inicial. O intervalo abaixo vale nos dois sentidos.",
    errors: {
      missing: "Preencha as datas pedidas.",
      invalid: "Informe uma data válida. Dias que não existem, como 31 de abril, não são aceitos.",
      futureBirth: "A data de nascimento não pode ser posterior à data de referência.",
    },
    formatSpan: (years, months, days) =>
      western(
        years,
        months,
        days,
        { year: ["ano", "anos"], month: ["mês", "meses"], day: ["dia", "dias"] },
        "e",
      ),
    faq: [
      {
        q: "Como a idade exata é calculada?",
        a: "A idade conta anos, meses e dias de calendário desde o nascimento até hoje ou até a data escolhida. Meses mais curtos e o dia 29 de fevereiro entram na conta; o cálculo não trata todo mês como 30 dias.",
      },
      {
        q: "Posso calcular a idade em uma data que não é hoje?",
        a: "Sim. No modo idade, preencha o campo “Calcular até”. Se ele ficar vazio, a referência é a data de hoje no seu aparelho.",
      },
      {
        q: "O que é o total de dias?",
        a: "É a quantidade de dias entre as duas datas. De 1º a 31 de janeiro, por exemplo, o total é 30 dias.",
      },
      {
        q: "Minhas datas são enviadas para algum servidor?",
        a: "Não. O cálculo acontece no seu navegador. O i-Tools não armazena as datas informadas.",
      },
    ],
  },
  en: {
    seoTitle: "Age calculator and date difference — i-Tools",
    seoDescription:
      "Calculate exact age in years, months and days, or the span between two dates. Free in the browser, with no account and no dates uploaded.",
    context:
      "Exact age counts calendar years, months and days from a birth date to today or to another date you choose. Months have different lengths and February changes in leap years; the calculation follows the calendar instead of treating every month as 30 days. The difference between two dates also shows the total number of days. Dates stay in your browser and are not stored.",
    intro: "See an exact age, or how many years, months and days separate two dates.",
    aboutHeading: (name) => `About ${name}`,
    modeLabel: "Calculation",
    modeAge: "Exact age",
    modeDiff: "Difference between dates",
    birth: "Date of birth",
    asOf: "Calculate until",
    asOfHint: "Leave blank to use today's date on this device.",
    start: "Start date",
    end: "End date",
    calculate: "Calculate",
    result: "Result",
    totalDays: "Total days",
    reference: (date) => `Reference date: ${date}`,
    reverseNote: "The end date is before the start date. The span below is the same either way.",
    errors: {
      missing: "Fill in the required dates.",
      invalid: "Enter a valid date. Days that do not exist, such as April 31, are not accepted.",
      futureBirth: "The date of birth cannot be later than the reference date.",
    },
    formatSpan: (years, months, days) =>
      western(
        years,
        months,
        days,
        { year: ["year", "years"], month: ["month", "months"], day: ["day", "days"] },
        "and",
      ),
    faq: [
      {
        q: "How is exact age calculated?",
        a: "Age counts calendar years, months and days from the birth date to today or to the date you choose. Shorter months and February 29 are included; the calculation does not treat every month as 30 days.",
      },
      {
        q: "Can I calculate age on a date other than today?",
        a: "Yes. In age mode, fill in “Calculate until”. If you leave it blank, the reference is today's date on your device.",
      },
      {
        q: "What is the total number of days?",
        a: "It is the number of days between the two dates. From January 1 through January 31, for example, the total is 30 days.",
      },
      {
        q: "Are my dates sent to a server?",
        a: "No. The calculation runs in your browser. i-Tools does not store the dates you enter.",
      },
    ],
  },
  es: {
    seoTitle: "Calculadora de edad y diferencia entre fechas — i-Tools",
    seoDescription:
      "Calcule la edad exacta en años, meses y días, o el intervalo entre dos fechas. Gratis en el navegador, sin registro y sin enviar sus fechas.",
    context:
      "La edad exacta cuenta años, meses y días de calendario desde el nacimiento hasta hoy o hasta otra fecha. Los meses tienen distinta cantidad de días y febrero cambia en los años bisiestos; el cálculo sigue el calendario, sin tratar cada mes como 30 días. La diferencia entre fechas también muestra el total de días. Las fechas permanecen en su navegador y no se almacenan.",
    intro: "Vea la edad exacta o cuántos años, meses y días separan dos fechas.",
    aboutHeading: (name) => `Acerca de ${name}`,
    modeLabel: "Cálculo",
    modeAge: "Edad exacta",
    modeDiff: "Diferencia entre fechas",
    birth: "Fecha de nacimiento",
    asOf: "Calcular hasta",
    asOfHint: "Déjelo vacío para usar la fecha de hoy en este dispositivo.",
    start: "Fecha inicial",
    end: "Fecha final",
    calculate: "Calcular",
    result: "Resultado",
    totalDays: "Total de días",
    reference: (date) => `Fecha de referencia: ${date}`,
    reverseNote:
      "La fecha final es anterior a la inicial. El intervalo de abajo vale en ambos sentidos.",
    errors: {
      missing: "Complete las fechas solicitadas.",
      invalid: "Indique una fecha válida. No se aceptan días que no existen, como el 31 de abril.",
      futureBirth: "La fecha de nacimiento no puede ser posterior a la fecha de referencia.",
    },
    formatSpan: (years, months, days) =>
      western(
        years,
        months,
        days,
        { year: ["año", "años"], month: ["mes", "meses"], day: ["día", "días"] },
        "y",
      ),
    faq: [
      {
        q: "¿Cómo se calcula la edad exacta?",
        a: "La edad cuenta años, meses y días de calendario desde el nacimiento hasta hoy o hasta la fecha elegida. Los meses más cortos y el 29 de febrero entran en la cuenta; el cálculo no trata cada mes como 30 días.",
      },
      {
        q: "¿Puedo calcular la edad en una fecha que no sea hoy?",
        a: "Sí. En el modo edad, complete “Calcular hasta”. Si lo deja vacío, la referencia es la fecha de hoy en su dispositivo.",
      },
      {
        q: "¿Qué es el total de días?",
        a: "Es la cantidad de días entre las dos fechas. Del 1 al 31 de enero, por ejemplo, el total es 30 días.",
      },
      {
        q: "¿Mis fechas se envían a algún servidor?",
        a: "No. El cálculo se hace en su navegador. i-Tools no almacena las fechas indicadas.",
      },
    ],
  },
  fr: {
    seoTitle: "Calculateur d'âge et écart entre deux dates — i-Tools",
    seoDescription:
      "Calculez l'âge exact en années, mois et jours, ou l'intervalle entre deux dates. Gratuit dans le navigateur, sans compte et sans envoi de vos dates.",
    context:
      "L'âge exact compte les années, mois et jours du calendrier entre la naissance et aujourd'hui, ou jusqu'à une autre date. Les mois n'ont pas le même nombre de jours et février change les années bissextiles ; le calcul suit le calendrier, sans compter 30 jours par mois. L'écart entre deux dates indique aussi le nombre total de jours. Les dates restent dans votre navigateur et ne sont pas enregistrées.",
    intro: "Voyez l'âge exact ou le nombre d'années, de mois et de jours entre deux dates.",
    aboutHeading: (name) => `À propos de ${name}`,
    modeLabel: "Calcul",
    modeAge: "Âge exact",
    modeDiff: "Écart entre deux dates",
    birth: "Date de naissance",
    asOf: "Calculer jusqu'au",
    asOfHint: "Laissez vide pour utiliser la date du jour sur cet appareil.",
    start: "Date de début",
    end: "Date de fin",
    calculate: "Calculer",
    result: "Résultat",
    totalDays: "Nombre total de jours",
    reference: (date) => `Date de référence : ${date}`,
    reverseNote:
      "La date de fin est antérieure à la date de début. L'intervalle ci-dessous est le même dans les deux sens.",
    errors: {
      missing: "Renseignez les dates demandées.",
      invalid:
        "Indiquez une date valide. Les jours inexistants, comme le 31 avril, ne sont pas acceptés.",
      futureBirth: "La date de naissance ne peut pas être postérieure à la date de référence.",
    },
    formatSpan: (years, months, days) =>
      western(
        years,
        months,
        days,
        { year: ["an", "ans"], month: ["mois", "mois"], day: ["jour", "jours"] },
        "et",
        frenchUnit,
      ),
    faq: [
      {
        q: "Comment l'âge exact est-il calculé ?",
        a: "L'âge compte les années, mois et jours du calendrier depuis la naissance jusqu'à aujourd'hui ou jusqu'à la date choisie. Les mois plus courts et le 29 février sont pris en compte ; le calcul ne traite pas chaque mois comme 30 jours.",
      },
      {
        q: "Puis-je calculer l'âge à une autre date qu'aujourd'hui ?",
        a: "Oui. En mode âge, remplissez « Calculer jusqu'au ». S'il reste vide, la référence est la date du jour sur votre appareil.",
      },
      {
        q: "Qu'est-ce que le nombre total de jours ?",
        a: "C'est le nombre de jours entre les deux dates. Du 1er au 31 janvier, par exemple, le total est de 30 jours.",
      },
      {
        q: "Mes dates sont-elles envoyées à un serveur ?",
        a: "Non. Le calcul se fait dans votre navigateur. i-Tools n'enregistre pas les dates saisies.",
      },
    ],
  },
  de: {
    seoTitle: "Altersrechner und Datumsunterschied — i-Tools",
    seoDescription:
      "Berechnen Sie das genaue Alter in Jahren, Monaten und Tagen oder den Abstand zweier Daten. Kostenlos im Browser, ohne Konto und ohne Upload.",
    context:
      "Das genaue Alter zählt Kalenderjahre, Monate und Tage vom Geburtstag bis heute oder bis zu einem anderen Datum. Monate sind unterschiedlich lang und der Februar ändert sich in Schaltjahren; die Rechnung folgt dem Kalender und setzt nicht jeden Monat mit 30 Tagen an. Der Unterschied zweier Daten zeigt außerdem die Gesamtzahl der Tage. Die Daten bleiben im Browser und werden nicht gespeichert.",
    intro:
      "Sehen Sie das genaue Alter oder wie viele Jahre, Monate und Tage zwischen zwei Daten liegen.",
    aboutHeading: (name) => `Über ${name}`,
    modeLabel: "Berechnung",
    modeAge: "Genaues Alter",
    modeDiff: "Unterschied zwischen Daten",
    birth: "Geburtsdatum",
    asOf: "Berechnen bis",
    asOfHint: "Leer lassen, um das heutige Datum auf diesem Gerät zu verwenden.",
    start: "Startdatum",
    end: "Enddatum",
    calculate: "Berechnen",
    result: "Ergebnis",
    totalDays: "Tage insgesamt",
    reference: (date) => `Bezugsdatum: ${date}`,
    reverseNote:
      "Das Enddatum liegt vor dem Startdatum. Der Abstand unten gilt in beide Richtungen.",
    errors: {
      missing: "Füllen Sie die benötigten Daten aus.",
      invalid:
        "Geben Sie ein gültiges Datum ein. Tage, die es nicht gibt, wie der 31. April, werden nicht akzeptiert.",
      futureBirth: "Das Geburtsdatum darf nicht nach dem Bezugsdatum liegen.",
    },
    formatSpan: (years, months, days) =>
      western(
        years,
        months,
        days,
        { year: ["Jahr", "Jahre"], month: ["Monat", "Monate"], day: ["Tag", "Tage"] },
        "und",
      ),
    faq: [
      {
        q: "Wie wird das genaue Alter berechnet?",
        a: "Das Alter zählt Kalenderjahre, Monate und Tage vom Geburtstag bis heute oder bis zum gewählten Datum. Kürzere Monate und der 29. Februar werden berücksichtigt; die Rechnung behandelt nicht jeden Monat als 30 Tage.",
      },
      {
        q: "Kann ich das Alter an einem anderen Tag als heute berechnen?",
        a: "Ja. Im Altersmodus füllen Sie „Berechnen bis“ aus. Bleibt das Feld leer, ist der Bezug das heutige Datum auf Ihrem Gerät.",
      },
      {
        q: "Was bedeutet die Gesamtzahl der Tage?",
        a: "Das ist die Anzahl der Tage zwischen den beiden Daten. Vom 1. bis zum 31. Januar sind es zum Beispiel 30 Tage.",
      },
      {
        q: "Werden meine Daten an einen Server gesendet?",
        a: "Nein. Die Berechnung läuft in Ihrem Browser. i-Tools speichert die eingegebenen Daten nicht.",
      },
    ],
  },
  it: {
    seoTitle: "Calcolatore di età e differenza tra date — i-Tools",
    seoDescription:
      "Calcola l'età esatta in anni, mesi e giorni, o l'intervallo tra due date. Gratis nel browser, senza account e senza inviare le date.",
    context:
      "L'età esatta conta anni, mesi e giorni di calendario dalla nascita a oggi o a un'altra data. I mesi hanno lunghezze diverse e febbraio cambia negli anni bisestili; il calcolo segue il calendario, senza considerare ogni mese di 30 giorni. La differenza tra date indica anche il totale dei giorni. Le date restano nel browser e non vengono memorizzate.",
    intro: "Vedi l'età esatta o quanti anni, mesi e giorni separano due date.",
    aboutHeading: (name) => `Informazioni su ${name}`,
    modeLabel: "Calcolo",
    modeAge: "Età esatta",
    modeDiff: "Differenza tra date",
    birth: "Data di nascita",
    asOf: "Calcola fino al",
    asOfHint: "Lascia vuoto per usare la data di oggi su questo dispositivo.",
    start: "Data iniziale",
    end: "Data finale",
    calculate: "Calcola",
    result: "Risultato",
    totalDays: "Totale giorni",
    reference: (date) => `Data di riferimento: ${date}`,
    reverseNote:
      "La data finale è precedente a quella iniziale. L'intervallo sotto vale in entrambi i sensi.",
    errors: {
      missing: "Compila le date richieste.",
      invalid:
        "Indica una data valida. I giorni inesistenti, come il 31 aprile, non sono accettati.",
      futureBirth: "La data di nascita non può essere successiva alla data di riferimento.",
    },
    formatSpan: (years, months, days) =>
      western(
        years,
        months,
        days,
        { year: ["anno", "anni"], month: ["mese", "mesi"], day: ["giorno", "giorni"] },
        "e",
      ),
    faq: [
      {
        q: "Come viene calcolata l'età esatta?",
        a: "L'età conta anni, mesi e giorni di calendario dalla nascita a oggi o alla data scelta. I mesi più corti e il 29 febbraio rientrano nel conto; il calcolo non tratta ogni mese come 30 giorni.",
      },
      {
        q: "Posso calcolare l'età in una data diversa da oggi?",
        a: "Sì. Nella modalità età, compila “Calcola fino al”. Se resta vuoto, il riferimento è la data di oggi sul tuo dispositivo.",
      },
      {
        q: "Che cos'è il totale dei giorni?",
        a: "È il numero di giorni tra le due date. Dal 1° al 31 gennaio, per esempio, il totale è di 30 giorni.",
      },
      {
        q: "Le mie date vengono inviate a un server?",
        a: "No. Il calcolo avviene nel browser. i-Tools non memorizza le date inserite.",
      },
    ],
  },
  nl: {
    seoTitle: "Leeftijdscalculator en datumverschil — i-Tools",
    seoDescription:
      "Bereken de exacte leeftijd in jaren, maanden en dagen, of het verschil tussen twee datums. Gratis in de browser, zonder account en zonder upload.",
    context:
      "De exacte leeftijd telt kalenderjaren, maanden en dagen van de geboortedatum tot vandaag of tot een andere datum. Maanden hebben verschillende lengtes en februari verandert in schrikkeljaren; de berekening volgt de kalender en rekent niet elke maand als 30 dagen. Het verschil tussen twee datums toont ook het totale aantal dagen. Datums blijven in je browser en worden niet opgeslagen.",
    intro: "Bekijk de exacte leeftijd of hoeveel jaar, maanden en dagen tussen twee datums liggen.",
    aboutHeading: (name) => `Over ${name}`,
    modeLabel: "Berekening",
    modeAge: "Exacte leeftijd",
    modeDiff: "Verschil tussen datums",
    birth: "Geboortedatum",
    asOf: "Berekenen tot",
    asOfHint: "Laat leeg om de datum van vandaag op dit apparaat te gebruiken.",
    start: "Startdatum",
    end: "Einddatum",
    calculate: "Berekenen",
    result: "Resultaat",
    totalDays: "Totaal aantal dagen",
    reference: (date) => `Referentiedatum: ${date}`,
    reverseNote:
      "De einddatum ligt vóór de startdatum. Het verschil hieronder geldt in beide richtingen.",
    errors: {
      missing: "Vul de gevraagde datums in.",
      invalid:
        "Vul een geldige datum in. Dagen die niet bestaan, zoals 31 april, worden niet geaccepteerd.",
      futureBirth: "De geboortedatum mag niet later zijn dan de referentiedatum.",
    },
    formatSpan: (years, months, days) =>
      western(
        years,
        months,
        days,
        { year: ["jaar", "jaar"], month: ["maand", "maanden"], day: ["dag", "dagen"] },
        "en",
      ),
    faq: [
      {
        q: "Hoe wordt de exacte leeftijd berekend?",
        a: "De leeftijd telt kalenderjaren, maanden en dagen vanaf de geboortedatum tot vandaag of tot de gekozen datum. Kortere maanden en 29 februari tellen mee; de berekening behandelt niet elke maand als 30 dagen.",
      },
      {
        q: "Kan ik de leeftijd op een andere datum dan vandaag berekenen?",
        a: "Ja. Vul in de leeftijdsmodus “Berekenen tot” in. Als het veld leeg blijft, is de referentie de datum van vandaag op je apparaat.",
      },
      {
        q: "Wat is het totale aantal dagen?",
        a: "Dat is het aantal dagen tussen de twee datums. Van 1 tot en met 31 januari is het totaal bijvoorbeeld 30 dagen.",
      },
      {
        q: "Worden mijn datums naar een server gestuurd?",
        a: "Nee. De berekening gebeurt in je browser. i-Tools slaat de ingevulde datums niet op.",
      },
    ],
  },
  pl: {
    seoTitle: "Kalkulator wieku i różnicy dat — i-Tools",
    seoDescription:
      "Oblicz dokładny wiek w latach, miesiącach i dniach albo odstęp między dwiema datami. Za darmo w przeglądarce, bez konta i bez wysyłania dat.",
    context:
      "Dokładny wiek liczy lata, miesiące i dni kalendarzowe od urodzenia do dziś albo do innej daty. Miesiące mają różną liczbę dni, a luty zmienia się w latach przestępnych; obliczenie trzyma się kalendarza i nie przyjmuje 30 dni w każdym miesiącu. Różnica dat pokazuje też łączną liczbę dni. Daty zostają w przeglądarce i nie są zapisywane.",
    intro: "Sprawdź dokładny wiek albo ile lat, miesięcy i dni dzieli dwie daty.",
    aboutHeading: (name) => `O narzędziu ${name}`,
    modeLabel: "Obliczenie",
    modeAge: "Dokładny wiek",
    modeDiff: "Różnica między datami",
    birth: "Data urodzenia",
    asOf: "Oblicz do",
    asOfHint: "Pozostaw puste, aby użyć dzisiejszej daty na tym urządzeniu.",
    start: "Data początkowa",
    end: "Data końcowa",
    calculate: "Oblicz",
    result: "Wynik",
    totalDays: "Łącznie dni",
    reference: (date) => `Data odniesienia: ${date}`,
    reverseNote:
      "Data końcowa jest wcześniejsza od początkowej. Przedział poniżej jest taki sam w obie strony.",
    errors: {
      missing: "Uzupełnij wymagane daty.",
      invalid:
        "Podaj prawidłową datę. Dni, które nie istnieją, na przykład 31 kwietnia, nie są przyjmowane.",
      futureBirth: "Data urodzenia nie może być późniejsza niż data odniesienia.",
    },
    formatSpan: (years, months, days) =>
      triple(
        polish(years, "rok", "lata", "lat"),
        polish(months, "miesiąc", "miesiące", "miesięcy"),
        polish(days, "dzień", "dni", "dni"),
        "i",
      ),
    faq: [
      {
        q: "Jak liczony jest dokładny wiek?",
        a: "Wiek liczy lata, miesiące i dni kalendarzowe od urodzenia do dziś albo do wybranej daty. Krótsze miesiące i 29 lutego są uwzględniane; obliczenie nie traktuje każdego miesiąca jako 30 dni.",
      },
      {
        q: "Czy mogę obliczyć wiek na inną datę niż dziś?",
        a: "Tak. W trybie wieku wypełnij pole „Oblicz do”. Jeśli zostanie puste, odniesieniem jest dzisiejsza data na Twoim urządzeniu.",
      },
      {
        q: "Czym jest łączna liczba dni?",
        a: "To liczba dni między dwiema datami. Od 1 do 31 stycznia łączna liczba wynosi na przykład 30 dni.",
      },
      {
        q: "Czy moje daty są wysyłane na serwer?",
        a: "Nie. Obliczenie odbywa się w przeglądarce. i-Tools nie zapisuje podanych dat.",
      },
    ],
  },
  ru: {
    seoTitle: "Калькулятор возраста и разницы дат — i-Tools",
    seoDescription:
      "Рассчитайте точный возраст в годах, месяцах и днях или интервал между двумя датами. Бесплатно в браузере, без регистрации и без отправки дат.",
    context:
      "Точный возраст считает календарные годы, месяцы и дни от даты рождения до сегодняшнего дня или до другой даты. В месяцах разное число дней, а февраль меняется в високосные годы; расчёт следует календарю и не считает каждый месяц как 30 дней. Разница дат также показывает общее число дней. Даты остаются в браузере и не сохраняются.",
    intro: "Узнайте точный возраст или сколько лет, месяцев и дней разделяют две даты.",
    aboutHeading: (name) => `Об инструменте «${name}»`,
    modeLabel: "Расчёт",
    modeAge: "Точный возраст",
    modeDiff: "Разница между датами",
    birth: "Дата рождения",
    asOf: "Считать до",
    asOfHint: "Оставьте пустым, чтобы использовать сегодняшнюю дату на этом устройстве.",
    start: "Начальная дата",
    end: "Конечная дата",
    calculate: "Рассчитать",
    result: "Результат",
    totalDays: "Всего дней",
    reference: (date) => `Дата отсчёта: ${date}`,
    reverseNote: "Конечная дата раньше начальной. Интервал ниже одинаков в обе стороны.",
    errors: {
      missing: "Заполните нужные даты.",
      invalid: "Укажите корректную дату. Несуществующие дни, например 31 апреля, не принимаются.",
      futureBirth: "Дата рождения не может быть позже даты отсчёта.",
    },
    formatSpan: (years, months, days) =>
      triple(
        slavic(years, "год", "года", "лет"),
        slavic(months, "месяц", "месяца", "месяцев"),
        slavic(days, "день", "дня", "дней"),
        "и",
      ),
    faq: [
      {
        q: "Как считается точный возраст?",
        a: "Возраст считает календарные годы, месяцы и дни от даты рождения до сегодняшнего дня или до выбранной даты. Более короткие месяцы и 29 февраля учитываются; расчёт не считает каждый месяц как 30 дней.",
      },
      {
        q: "Можно ли посчитать возраст на дату, отличную от сегодняшней?",
        a: "Да. В режиме возраста заполните поле «Считать до». Если оставить его пустым, отсчёт идёт от сегодняшней даты на вашем устройстве.",
      },
      {
        q: "Что такое общее число дней?",
        a: "Это количество дней между двумя датами. С 1 по 31 января, например, получается 30 дней.",
      },
      {
        q: "Мои даты отправляются на сервер?",
        a: "Нет. Расчёт выполняется в браузере. i-Tools не сохраняет введённые даты.",
      },
    ],
  },
  uk: {
    seoTitle: "Калькулятор віку та різниці дат — i-Tools",
    seoDescription:
      "Обчисліть точний вік у роках, місяцях і днях або інтервал між двома датами. Безкоштовно в браузері, без облікового запису і без надсилання дат.",
    context:
      "Точний вік рахує календарні роки, місяці й дні від дати народження до сьогодні або до іншої дати. У місяцях різна кількість днів, а лютий змінюється у високосні роки; розрахунок іде за календарем і не вважає кожен місяць за 30 днів. Різниця дат також показує загальну кількість днів. Дати лишаються в браузері й не зберігаються.",
    intro: "Дізнайтеся точний вік або скільки років, місяців і днів відділяє дві дати.",
    aboutHeading: (name) => `Про інструмент «${name}»`,
    modeLabel: "Розрахунок",
    modeAge: "Точний вік",
    modeDiff: "Різниця між датами",
    birth: "Дата народження",
    asOf: "Рахувати до",
    asOfHint: "Залиште порожнім, щоб використати сьогоднішню дату на цьому пристрої.",
    start: "Початкова дата",
    end: "Кінцева дата",
    calculate: "Обчислити",
    result: "Результат",
    totalDays: "Усього днів",
    reference: (date) => `Дата відліку: ${date}`,
    reverseNote: "Кінцева дата раніша за початкову. Інтервал нижче однаковий в обидва боки.",
    errors: {
      missing: "Заповніть потрібні дати.",
      invalid: "Вкажіть коректну дату. Неіснуючі дні, наприклад 31 квітня, не приймаються.",
      futureBirth: "Дата народження не може бути пізнішою за дату відліку.",
    },
    formatSpan: (years, months, days) =>
      triple(
        slavic(years, "рік", "роки", "років"),
        slavic(months, "місяць", "місяці", "місяців"),
        slavic(days, "день", "дні", "днів"),
        "і",
      ),
    faq: [
      {
        q: "Як рахується точний вік?",
        a: "Вік рахує календарні роки, місяці й дні від дати народження до сьогодні або до вибраної дати. Коротші місяці та 29 лютого враховуються; розрахунок не вважає кожен місяць за 30 днів.",
      },
      {
        q: "Чи можна порахувати вік на дату, відмінну від сьогодні?",
        a: "Так. У режимі віку заповніть поле «Рахувати до». Якщо лишити його порожнім, відлік іде від сьогоднішньої дати на вашому пристрої.",
      },
      {
        q: "Що таке загальна кількість днів?",
        a: "Це кількість днів між двома датами. З 1 до 31 січня, наприклад, виходить 30 днів.",
      },
      {
        q: "Чи надсилаються мої дати на сервер?",
        a: "Ні. Розрахунок виконується в браузері. i-Tools не зберігає введені дати.",
      },
    ],
  },
  tr: {
    seoTitle: "Yaş hesaplayıcı ve tarih farkı — i-Tools",
    seoDescription:
      "Tam yaşı yıl, ay ve gün olarak veya iki tarih arasındaki süreyi hesaplayın. Tarayıcıda ücretsizdir; hesap gerekmez ve tarihler gönderilmez.",
    context:
      "Tam yaş, doğum tarihinden bugüne veya seçtiğiniz başka bir tarihe kadar takvim yılı, ayı ve gününü sayar. Ayların gün sayısı farklıdır ve şubat artık yıllarda değişir; hesap takvimi izler, her ayı 30 gün saymaz. İki tarih arasındaki fark toplam gün sayısını da gösterir. Tarihler tarayıcınızda kalır ve saklanmaz.",
    intro: "Tam yaşı veya iki tarihi ayıran yıl, ay ve gün sayısını görün.",
    aboutHeading: (name) => `${name} hakkında`,
    modeLabel: "Hesap",
    modeAge: "Tam yaş",
    modeDiff: "Tarihler arasındaki fark",
    birth: "Doğum tarihi",
    asOf: "Şu tarihe kadar",
    asOfHint: "Bu cihazdaki bugünün tarihini kullanmak için boş bırakın.",
    start: "Başlangıç tarihi",
    end: "Bitiş tarihi",
    calculate: "Hesapla",
    result: "Sonuç",
    totalDays: "Toplam gün",
    reference: (date) => `Referans tarihi: ${date}`,
    reverseNote: "Bitiş tarihi başlangıçtan önce. Aşağıdaki aralık iki yönde de aynıdır.",
    errors: {
      missing: "İstenen tarihleri doldurun.",
      invalid: "Geçerli bir tarih girin. 31 Nisan gibi olmayan günler kabul edilmez.",
      futureBirth: "Doğum tarihi, referans tarihinden sonra olamaz.",
    },
    formatSpan: (years, months, days) =>
      triple(`${years} yıl`, `${months} ay`, `${days} gün`, "ve"),
    faq: [
      {
        q: "Tam yaş nasıl hesaplanır?",
        a: "Yaş, doğum tarihinden bugüne veya seçilen tarihe kadar takvim yılı, ayı ve gününü sayar. Daha kısa aylar ve 29 Şubat hesaba katılır; hesap her ayı 30 gün saymaz.",
      },
      {
        q: "Yaşı bugünden farklı bir tarihte hesaplayabilir miyim?",
        a: "Evet. Yaş modunda “Şu tarihe kadar” alanını doldurun. Boş bırakırsanız referans, cihazınızdaki bugünün tarihidir.",
      },
      {
        q: "Toplam gün nedir?",
        a: "İki tarih arasındaki gün sayısıdır. Örneğin 1 Ocak ile 31 Ocak arasında toplam 30 gün vardır.",
      },
      {
        q: "Tarihlerim bir sunucuya gönderiliyor mu?",
        a: "Hayır. Hesap tarayıcınızda yapılır. i-Tools girilen tarihleri saklamaz.",
      },
    ],
  },
  ar: {
    seoTitle: "حاسبة العمر والفرق بين تاريخين — i-Tools",
    seoDescription:
      "احسب العمر الدقيق بالسنوات والأشهر والأيام، أو المدة بين تاريخين. مجانًا في المتصفح، دون حساب ودون إرسال التواريخ.",
    context:
      "العمر الدقيق يعد سنوات وأشهر وأيام التقويم من تاريخ الميلاد حتى اليوم أو حتى تاريخ آخر تختاره. تختلف أطوال الأشهر ويتغير فبراير في السنوات الكبيسة؛ والحساب يتبع التقويم ولا يعتبر كل شهر 30 يومًا. فرق التاريخين يعرض أيضًا إجمالي الأيام. تبقى التواريخ في متصفحك ولا تُخزَّن.",
    intro: "اعرف العمر الدقيق أو عدد السنوات والأشهر والأيام بين تاريخين.",
    aboutHeading: (name) => `حول ${name}`,
    modeLabel: "الحساب",
    modeAge: "العمر الدقيق",
    modeDiff: "الفرق بين تاريخين",
    birth: "تاريخ الميلاد",
    asOf: "احسب حتى",
    asOfHint: "اتركه فارغًا لاستخدام تاريخ اليوم على هذا الجهاز.",
    start: "تاريخ البداية",
    end: "تاريخ النهاية",
    calculate: "احسب",
    result: "النتيجة",
    totalDays: "إجمالي الأيام",
    reference: (date) => `تاريخ المرجع: ${date}`,
    reverseNote: "تاريخ النهاية أسبق من تاريخ البداية. المدة أدناه واحدة في الاتجاهين.",
    errors: {
      missing: "أدخل التواريخ المطلوبة.",
      invalid: "أدخل تاريخًا صالحًا. الأيام غير الموجودة، مثل 31 أبريل، غير مقبولة.",
      futureBirth: "لا يمكن أن يكون تاريخ الميلاد بعد تاريخ المرجع.",
    },
    formatSpan: (years, months, days) =>
      `${arabic(years, "سنة", "سنتان", "سنوات")}، ${arabic(months, "شهر", "شهران", "أشهر")} و ${arabic(days, "يوم", "يومان", "أيام")}`,
    faq: [
      {
        q: "كيف يُحسب العمر الدقيق؟",
        a: "يعد العمر سنوات وأشهر وأيام التقويم من تاريخ الميلاد حتى اليوم أو حتى التاريخ الذي تختاره. تدخل الأشهر الأقصر ويوم 29 فبراير في الحساب؛ ولا يُعامل كل شهر على أنه 30 يومًا.",
      },
      {
        q: "هل يمكن حساب العمر في تاريخ غير اليوم؟",
        a: "نعم. في وضع العمر، املأ حقل «احسب حتى». إذا تركته فارغًا، يكون المرجع هو تاريخ اليوم على جهازك.",
      },
      {
        q: "ما هو إجمالي الأيام؟",
        a: "هو عدد الأيام بين التاريخين. من 1 إلى 31 يناير، على سبيل المثال، الإجمالي 30 يومًا.",
      },
      {
        q: "هل تُرسل تواريخي إلى خادم؟",
        a: "لا. يجري الحساب في متصفحك. لا يخزّن i-Tools التواريخ التي تدخلها.",
      },
    ],
  },
  hi: {
    seoTitle: "आयु कैलकुलेटर और तारीखों का अंतर — i-Tools",
    seoDescription:
      "सटीक आयु वर्षों, महीनों और दिनों में निकालें, या दो तारीखों के बीच का अंतर। ब्राउज़र में मुफ्त, बिना खाते और बिना तारीखें भेजे।",
    context:
      "सटीक आयु जन्म तिथि से आज तक या आपकी चुनी तारीख तक कैलेंडर के वर्ष, महीने और दिन गिनती है। महीनों में दिनों की संख्या अलग होती है और लीप वर्ष में फरवरी बदलता है; गणना कैलेंडर के अनुसार होती है, हर महीने को 30 दिन नहीं मानती। दो तारीखों का अंतर कुल दिनों की संख्या भी दिखाता है। तारीखें आपके ब्राउज़र में रहती हैं और सहेजी नहीं जातीं।",
    intro: "सटीक आयु देखें, या दो तारीखों के बीच कितने वर्ष, महीने और दिन हैं।",
    aboutHeading: (name) => `${name} के बारे में`,
    modeLabel: "गणना",
    modeAge: "सटीक आयु",
    modeDiff: "तारीखों का अंतर",
    birth: "जन्म तिथि",
    asOf: "इस तारीख तक",
    asOfHint: "इस डिवाइस की आज की तारीख के लिए खाली छोड़ें।",
    start: "आरंभ तिथि",
    end: "अंतिम तिथि",
    calculate: "गणना करें",
    result: "परिणाम",
    totalDays: "कुल दिन",
    reference: (date) => `संदर्भ तिथि: ${date}`,
    reverseNote: "अंतिम तिथि आरंभ तिथि से पहले है। नीचे का अंतर दोनों दिशाओं में समान है।",
    errors: {
      missing: "माँगी गई तारीखें भरें।",
      invalid: "मान्य तारीख लिखें। 31 अप्रैल जैसी न होने वाली तारीख स्वीकार नहीं होती।",
      futureBirth: "जन्म तिथि संदर्भ तिथि के बाद की नहीं हो सकती।",
    },
    formatSpan: (years, months, days) =>
      triple(`${years} वर्ष`, unit(months, "महीना", "महीने"), `${days} दिन`, "और"),
    faq: [
      {
        q: "सटीक आयु कैसे गिनी जाती है?",
        a: "आयु जन्म तिथि से आज या चुनी हुई तारीख तक कैलेंडर के वर्ष, महीने और दिन गिनती है। छोटे महीने और 29 फरवरी शामिल होते हैं; गणना हर महीने को 30 दिन नहीं मानती।",
      },
      {
        q: "क्या मैं आज के अलावा किसी और तारीख पर आयु निकाल सकता हूँ?",
        a: "हाँ। आयु मोड में “इस तारीख तक” भरें। खाली छोड़ने पर संदर्भ इस डिवाइस की आज की तारीख होती है।",
      },
      {
        q: "कुल दिन क्या है?",
        a: "यह दो तारीखों के बीच दिनों की संख्या है। उदाहरण के लिए 1 जनवरी से 31 जनवरी तक कुल 30 दिन होते हैं।",
      },
      {
        q: "क्या मेरी तारीखें किसी सर्वर पर भेजी जाती हैं?",
        a: "नहीं। गणना आपके ब्राउज़र में होती है। i-Tools दर्ज तारीखें सहेजता नहीं है।",
      },
    ],
  },
  id: {
    seoTitle: "Kalkulator usia dan selisih tanggal — i-Tools",
    seoDescription:
      "Hitung usia pasti dalam tahun, bulan, dan hari, atau jarak antara dua tanggal. Gratis di browser, tanpa akun dan tanpa mengirim tanggal.",
    context:
      "Usia pasti menghitung tahun, bulan, dan hari kalender dari tanggal lahir sampai hari ini atau tanggal lain yang Anda pilih. Jumlah hari tiap bulan berbeda dan Februari berubah pada tahun kabisat; perhitungan mengikuti kalender, bukan menganggap setiap bulan 30 hari. Selisih dua tanggal juga menampilkan jumlah hari. Tanggal tetap di browser Anda dan tidak disimpan.",
    intro: "Lihat usia pasti atau berapa tahun, bulan, dan hari yang memisahkan dua tanggal.",
    aboutHeading: (name) => `Tentang ${name}`,
    modeLabel: "Perhitungan",
    modeAge: "Usia pasti",
    modeDiff: "Selisih dua tanggal",
    birth: "Tanggal lahir",
    asOf: "Hitung sampai",
    asOfHint: "Kosongkan untuk memakai tanggal hari ini di perangkat ini.",
    start: "Tanggal awal",
    end: "Tanggal akhir",
    calculate: "Hitung",
    result: "Hasil",
    totalDays: "Total hari",
    reference: (date) => `Tanggal acuan: ${date}`,
    reverseNote:
      "Tanggal akhir lebih awal daripada tanggal awal. Selisih di bawah sama untuk kedua arah.",
    errors: {
      missing: "Isi tanggal yang diminta.",
      invalid:
        "Masukkan tanggal yang valid. Hari yang tidak ada, seperti 31 April, tidak diterima.",
      futureBirth: "Tanggal lahir tidak boleh sesudah tanggal acuan.",
    },
    formatSpan: (years, months, days) =>
      triple(`${years} tahun`, `${months} bulan`, `${days} hari`, "dan"),
    faq: [
      {
        q: "Bagaimana usia pasti dihitung?",
        a: "Usia menghitung tahun, bulan, dan hari kalender dari tanggal lahir sampai hari ini atau sampai tanggal yang dipilih. Bulan yang lebih pendek dan 29 Februari ikut dihitung; perhitungan tidak menganggap setiap bulan 30 hari.",
      },
      {
        q: "Bisakah saya menghitung usia pada tanggal selain hari ini?",
        a: "Ya. Pada mode usia, isi “Hitung sampai”. Jika dikosongkan, acuannya adalah tanggal hari ini di perangkat Anda.",
      },
      {
        q: "Apa itu total hari?",
        a: "Itu jumlah hari di antara dua tanggal. Dari 1 sampai 31 Januari, misalnya, totalnya 30 hari.",
      },
      {
        q: "Apakah tanggal saya dikirim ke server?",
        a: "Tidak. Perhitungan berjalan di browser Anda. i-Tools tidak menyimpan tanggal yang dimasukkan.",
      },
    ],
  },
  ja: {
    seoTitle: "年齢計算機と日付の差 — i-Tools",
    seoDescription:
      "満年齢を年・月・日で計算するか、2つの日付の間隔を求めます。ブラウザで無料。登録不要で、日付は送信しません。",
    context:
      "満年齢は、生年月日から今日まで、または指定した日付までの暦の年・月・日を数えます。月の日数は異なり、うるう年の2月も反映します。すべての月を30日とはみなしません。2つの日付の差では、通算日数も表示します。日付はブラウザ内だけで計算し、保存しません。",
    intro: "満年齢、または2つの日付をへだてる年・月・日を表示します。",
    aboutHeading: (name) => `${name}について`,
    modeLabel: "計算",
    modeAge: "満年齢",
    modeDiff: "日付の差",
    birth: "生年月日",
    asOf: "この日まで",
    asOfHint: "空欄にすると、この端末の今日の日付を使います。",
    start: "開始日",
    end: "終了日",
    calculate: "計算する",
    result: "結果",
    totalDays: "通算日数",
    reference: (date) => `基準日: ${date}`,
    reverseNote: "終了日が開始日より前です。下の間隔はどちらの向きでも同じです。",
    errors: {
      missing: "必要な日付を入力してください。",
      invalid: "実在する日付を入力してください。4月31日のような日付は使えません。",
      futureBirth: "生年月日を基準日より後にはできません。",
    },
    formatSpan: (years, months, days) => cjk(years, months, days, "年", "か月", "日"),
    faq: [
      {
        q: "満年齢はどう計算しますか？",
        a: "生年月日から今日まで、または選んだ日付までの暦の年・月・日を数えます。日数の少ない月や2月29日も反映し、毎月を30日とはみなしません。",
      },
      {
        q: "今日以外の日付で年齢を計算できますか？",
        a: "できます。年齢モードで「この日まで」を入力してください。空欄のときは、この端末の今日の日付が基準です。",
      },
      {
        q: "通算日数とは何ですか？",
        a: "2つの日付のあいだの日数です。たとえば1月1日から1月31日までは30日です。",
      },
      {
        q: "入力した日付はサーバーに送られますか？",
        a: "送られません。計算はブラウザの中で行われ、i-Toolsは入力された日付を保存しません。",
      },
    ],
  },
  ko: {
    seoTitle: "나이 계산기와 날짜 차이 — i-Tools",
    seoDescription:
      "정확한 나이를 년, 개월, 일로 계산하거나 두 날짜의 간격을 구합니다. 브라우저에서 무료이며, 가입 없이 날짜를 보내지 않습니다.",
    context:
      "정확한 나이는 생년월일부터 오늘 또는 선택한 날짜까지 달력의 년, 개월, 일을 셉니다. 달마다 일수가 다르고 윤년의 2월도 반영합니다. 모든 달을 30일로 보지 않습니다. 두 날짜의 차이에는 총 일수도 함께 나옵니다. 날짜는 브라우저 안에만 있으며 저장하지 않습니다.",
    intro: "정확한 나이, 또는 두 날짜 사이의 년, 개월, 일을 확인합니다.",
    aboutHeading: (name) => `${name} 안내`,
    modeLabel: "계산",
    modeAge: "정확한 나이",
    modeDiff: "날짜 차이",
    birth: "생년월일",
    asOf: "이 날짜까지",
    asOfHint: "비워 두면 이 기기의 오늘 날짜를 사용합니다.",
    start: "시작 날짜",
    end: "끝 날짜",
    calculate: "계산",
    result: "결과",
    totalDays: "총 일수",
    reference: (date) => `기준 날짜: ${date}`,
    reverseNote: "끝 날짜가 시작 날짜보다 앞섭니다. 아래 간격은 어느 쪽이든 같습니다.",
    errors: {
      missing: "필요한 날짜를 입력하세요.",
      invalid: "있는 날짜를 입력하세요. 4월 31일처럼 없는 날은 받을 수 없습니다.",
      futureBirth: "생년월일은 기준 날짜보다 뒤일 수 없습니다.",
    },
    formatSpan: (years, months, days) => `${years}년 ${months}개월 ${days}일`,
    faq: [
      {
        q: "정확한 나이는 어떻게 계산하나요?",
        a: "생년월일부터 오늘 또는 고른 날짜까지 달력의 년, 개월, 일을 셉니다. 짧은 달과 2월 29일도 반영하며, 모든 달을 30일로 보지 않습니다.",
      },
      {
        q: "오늘이 아닌 날짜의 나이를 계산할 수 있나요?",
        a: "가능합니다. 나이 모드에서 “이 날짜까지”를 입력하세요. 비워 두면 이 기기의 오늘 날짜가 기준입니다.",
      },
      {
        q: "총 일수는 무엇인가요?",
        a: "두 날짜 사이의 날수입니다. 예를 들어 1월 1일부터 1월 31일까지는 30일입니다.",
      },
      {
        q: "입력한 날짜가 서버로 전송되나요?",
        a: "전송되지 않습니다. 계산은 브라우저에서 이루어지며, i-Tools는 입력한 날짜를 저장하지 않습니다.",
      },
    ],
  },
  zh: {
    seoTitle: "年龄计算器与日期差 — i-Tools",
    seoDescription:
      "按年、月、日计算确切年龄，或计算两个日期之间的间隔。在浏览器中免费使用，无需注册，也不会上传日期。",
    context:
      "确切年龄按日历计算从出生日期到今天或到您选择的日期之间的年、月、日。各月天数不同，闰年的二月也会计入；计算遵循日历，不会把每个月都当成 30 天。两个日期的间隔还会显示总天数。日期只在您的浏览器中处理，不会被保存。",
    intro: "查看确切年龄，或两个日期相隔的年、月、日。",
    aboutHeading: (name) => `关于${name}`,
    modeLabel: "计算",
    modeAge: "确切年龄",
    modeDiff: "日期间隔",
    birth: "出生日期",
    asOf: "计算到",
    asOfHint: "留空则使用这台设备上的今天。",
    start: "开始日期",
    end: "结束日期",
    calculate: "计算",
    result: "结果",
    totalDays: "总天数",
    reference: (date) => `参考日期：${date}`,
    reverseNote: "结束日期早于开始日期。下面的间隔在两个方向上相同。",
    errors: {
      missing: "请填写所需日期。",
      invalid: "请输入真实存在的日期。4月31日这类日期不会被接受。",
      futureBirth: "出生日期不能晚于参考日期。",
    },
    formatSpan: (years, months, days) => cjk(years, months, days, "年", "个月", "天"),
    faq: [
      {
        q: "确切年龄如何计算？",
        a: "年龄按日历计算从出生日期到今天或到所选日期的年、月、日。较短的月份和2月29日都会计入，不会把每个月都当成30天。",
      },
      {
        q: "可以计算今天以外某一天的年龄吗？",
        a: "可以。在年龄模式中填写“计算到”。如果留空，参考日期是这台设备上的今天。",
      },
      {
        q: "总天数是什么？",
        a: "它是两个日期之间的天数。例如从1月1日到1月31日，总天数是30天。",
      },
      {
        q: "我的日期会发送到服务器吗？",
        a: "不会。计算在您的浏览器中完成。i-Tools 不会保存您输入的日期。",
      },
    ],
  },
  vi: {
    seoTitle: "Máy tính tuổi và khoảng cách ngày — i-Tools",
    seoDescription:
      "Tính tuổi chính xác theo năm, tháng và ngày, hoặc khoảng cách giữa hai ngày. Miễn phí trên trình duyệt, không cần tài khoản và không gửi ngày đi.",
    context:
      "Tuổi chính xác đếm năm, tháng và ngày theo lịch từ ngày sinh đến hôm nay hoặc đến một ngày bạn chọn. Mỗi tháng có số ngày khác nhau và tháng hai đổi trong năm nhuận; phép tính theo lịch, không coi mọi tháng là 30 ngày. Khoảng cách giữa hai ngày cũng cho tổng số ngày. Ngày tháng ở lại trên trình duyệt và không được lưu.",
    intro: "Xem tuổi chính xác hoặc số năm, tháng và ngày giữa hai ngày.",
    aboutHeading: (name) => `Về ${name}`,
    modeLabel: "Phép tính",
    modeAge: "Tuổi chính xác",
    modeDiff: "Khoảng cách giữa hai ngày",
    birth: "Ngày sinh",
    asOf: "Tính đến",
    asOfHint: "Để trống để dùng ngày hôm nay trên thiết bị này.",
    start: "Ngày bắt đầu",
    end: "Ngày kết thúc",
    calculate: "Tính",
    result: "Kết quả",
    totalDays: "Tổng số ngày",
    reference: (date) => `Ngày tham chiếu: ${date}`,
    reverseNote:
      "Ngày kết thúc sớm hơn ngày bắt đầu. Khoảng cách bên dưới giống nhau theo cả hai chiều.",
    errors: {
      missing: "Điền các ngày được yêu cầu.",
      invalid:
        "Nhập một ngày hợp lệ. Những ngày không tồn tại, như 31 tháng 4, không được chấp nhận.",
      futureBirth: "Ngày sinh không thể muộn hơn ngày tham chiếu.",
    },
    formatSpan: (years, months, days) =>
      triple(`${years} năm`, `${months} tháng`, `${days} ngày`, "và"),
    faq: [
      {
        q: "Tuổi chính xác được tính thế nào?",
        a: "Tuổi đếm năm, tháng và ngày theo lịch từ ngày sinh đến hôm nay hoặc đến ngày đã chọn. Các tháng ngắn hơn và ngày 29 tháng 2 được tính; phép tính không coi mọi tháng là 30 ngày.",
      },
      {
        q: "Tôi có thể tính tuổi vào một ngày khác hôm nay không?",
        a: "Có. Ở chế độ tuổi, điền “Tính đến”. Nếu để trống, ngày tham chiếu là hôm nay trên thiết bị của bạn.",
      },
      {
        q: "Tổng số ngày là gì?",
        a: "Đó là số ngày giữa hai ngày. Từ ngày 1 đến ngày 31 tháng 1, chẳng hạn, tổng là 30 ngày.",
      },
      {
        q: "Ngày tôi nhập có được gửi lên máy chủ không?",
        a: "Không. Phép tính chạy trên trình duyệt. i-Tools không lưu các ngày đã nhập.",
      },
    ],
  },
};

export function getAgeTranslations(lang: LanguageCode): AgeCopy {
  return ageTranslations[lang] ?? ageTranslations.pt;
}
