export const languages = { en: 'English', uk: 'Українська', pl: 'Polski' }
export type Language = keyof typeof languages

export const texts = {
  en: {
    loading: 'Analyzing…', error: 'Could not get a result. Check the API and try again.',
    title: 'Body measurements', language: 'Language', units: 'Units',
    metric: 'cm / kg', cm: 'cm', kg: 'kg', clear: 'Clear all', example: 'Load example',
    search: 'Search and add a measurement', missing: 'No matches', remove: 'Remove',
    score: 'Prediction', female: 'Female', male: 'Male', impact: 'Feature contributions',
    random: 'The score and contributions are randomly generated.', empty: 'Enter a measurement to see the result.',
    invalid: 'Enter a number above zero', refresh: 'Refresh prediction',
    names: ['Height', 'Weight', 'Shoulder breadth', 'Waist circumference', 'Hip circumference', 'Wrist circumference', 'Neck circumference', 'Chest circumference', 'Foot length', 'Upper arm length', 'Thigh circumference', 'Calf circumference'],
    categories: [
      'Confidently female',
      'Likely female',
      'Female-leaning',
      'Androgynous',
      'Male-leaning',
      'Likely male',
      'Confidently male'
    ],
  },
  uk: {
    loading: 'Аналізуємо…', error: 'Не вдалося отримати результат. Перевір підключення до API й повтори спробу.',
    title: 'Виміри тіла', language: 'Мова', units: 'Одиниці вимірювання',
    metric: 'см / кг', cm: 'см', kg: 'кг', clear: 'Очистити', example: 'Заповнити приклад',
    search: 'Знайти й додати вимір', missing: 'Нічого не знайдено', remove: 'Видалити',
    score: 'Прогноз', female: 'Жіноча', male: 'Чоловіча', impact: 'Внесок вимірів',
    random: 'Значення прогнозу та внесків випадкові.', empty: 'Введи хоча б один вимір, щоб побачити результат.',
    invalid: 'Введи число більше нуля', refresh: 'Оновити прогноз',
    names: ['Зріст', 'Маса тіла', 'Ширина плечей', 'Обхват талії', 'Обхват стегон', 'Обхват зап’ястка', 'Обхват шиї', 'Обхват грудей', 'Довжина стопи', 'Довжина плеча', 'Обхват стегна', 'Обхват гомілки'],
    categories: [
      'Однозначно жіночі риси',
      'Імовірно жіночі риси',
      'Переважно жіночі риси',
      'Андрогінні риси',
      'Переважно чоловічі риси',
      'Імовірно чоловічі риси',
      'Однозначно чоловічі риси'
    ],
  },
  pl: {
    loading: 'Trwa analiza…', error: 'Nie udało się uzyskać wyniku. Sprawdź połączenie z API i spróbuj ponownie.',
    title: 'Wymiary ciała', language: 'Język', units: 'Jednostki',
    metric: 'cm / kg', cm: 'cm', kg: 'kg', clear: 'Wyczyść', example: 'Wczytaj przykład',
    search: 'Wyszukaj i dodaj pomiar', missing: 'Brak wyników', remove: 'Usuń',
    score: 'Prognoza', female: 'Kobieta', male: 'Mężczyzna', impact: 'Udział pomiarów',
    random: 'Wynik i udziały pomiarów są losowe.', empty: 'Wprowadź pomiar, aby zobaczyć wynik.',
    invalid: 'Wpisz liczbę większą od zera', refresh: 'Odśwież prognozę',
    names: ['Wzrost', 'Masa ciała', 'Szerokość barków', 'Obwód talii', 'Obwód bioder', 'Obwód nadgarstka', 'Obwód szyi', 'Obwód klatki piersiowej', 'Długość stopy', 'Długość ramienia', 'Obwód uda', 'Obwód łydki'],
    categories: [
      'Zdecydowanie kobiece cechy',
      'Prawdopodobnie kobiece cechy',
      'Przewaga cech kobiecych',
      'Cechy androgyniczne',
      'Przewaga cech męskich',
      'Prawdopodobnie męskie cechy',
      'Zdecydowanie męskie cechy'
    ],
  }
}
