# 🧭 Personal Dashboard

[🇵🇱 Wersja Polska](#-wersja-polska) | [🇬🇧 English Version](#-english-version)

---

## 🇵🇱 Wersja Polska

**Personal Dashboard** to wielozakładkowa aplikacja typu SPA (Single Page Application) zbudowana w czystym JavaScript (Vanilla JS), służąca jako codzienne centrum produktywności — łączące dynamiczne powitanie, pogodę na żywo, listę zadań, szybkie notatki oraz formularz kontaktowy.

### ✨ Aktualne funkcje
* **Dynamiczne powitanie i data:** Automatyczne dostosowanie komunikatu powitalnego do pory dnia (`new Date().getHours()`) wraz z wyświetlaniem aktualnej daty.
* **Nawigacja SPA (Single Page Application):** Płynne przełączanie między zakładkami bez przeładowywania strony z wykorzystaniem atrybutów `data-*` i manipulacji klasami (`classList`).

### 🚧 Planowane moduły (Roadmap)
* **Lista zadań (To-Do List):** Dodawanie, oznaczanie jako ukończone oraz usuwanie zadań z zapisem w `localStorage`.
* **Widget pogodowy:** Pobieranie aktualnej pogody z **Open-Meteo API** przy użyciu `Axios` i `async/await`.
* **Szybkie notatki (Auto-Save):** Automatyczny zapis notatek w `localStorage` przy każdym naciśnięciu klawisza.
* **Formularz kontaktowy:** Walidacja danych po stronie klienta oraz zapis wysłanych wiadomości w `localStorage`.

---

## 🇬🇧 English Version

**Personal Dashboard** is a multi-section Single Page Application (SPA) built with Vanilla JavaScript, designed as a daily productivity hub combining a dynamic greeting, live weather widget, to-do list, auto-saving notes, and a validated contact form.

### ✨ Current Features
* **Dynamic Greeting & Date:** Automatically adjusts the welcome message based on the time of day (`new Date().getHours()`) and displays the current date.
* **SPA Tab Navigation:** Smooth switching between dashboard sections without page reloads using `data-*` attributes and `classList` toggling.

### 🚧 Planned Modules (Roadmap)
* **To-Do List:** Add, complete, and delete tasks with full `localStorage` persistence.
* **Weather Widget:** Fetch real-time weather data from the **Open-Meteo API** using `Axios` and `async/await`.
* **Auto-Save Notes:** Automatically persist note content to `localStorage` on every keystroke.
* **Contact Form:** Client-side input validation and submission storage in `localStorage`.