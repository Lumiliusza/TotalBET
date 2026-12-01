# Projekt

Aplikacja internetowa z rejestracją i logowaniem użytkowników oraz funkcjami konta i zakładów. Projekt składa się z frontendowej aplikacji React/Vite (`client`) i serwera Express z bazą SQLite (`server`).

## Wymagania

- Node.js i npm
- Git

## Uruchomienie lokalne

1. Zainstaluj zależności frontendu:

   ```powershell
   cd client
   npm install
   npm run dev
   ```

2. W drugim terminalu zainstaluj zależności serwera i uruchom API:

   ```powershell
   cd server
   npm install
   node server.js
   ```

Frontend działa domyślnie pod `http://localhost:5173`, a API pod `http://localhost:5000`.

Serwer wczytuje konfigurację z `server/.env`. Skopiuj `server/.env.example` do `server/.env` i ustaw własny, losowy `SESSION_SECRET`. Plik `.env` oraz lokalna baza danych są ignorowane przez Git i nie należy ich dodawać do repozytorium.

## Zabezpieczenia uwzględnione w aplikacji

- Hasła są zapisywane jako hashe bcrypt (koszt 12), nie jako tekst jawny.
- Zapytania do bazy używają parametrów zamiast łączenia danych użytkownika z SQL.
- Formularze rejestracji i logowania walidują dane, a błędne logowanie zwraca ogólny komunikat.
- Identyfikator sesji jest odnawiany po poprawnym logowaniu; ciasteczko sesyjne ma `HttpOnly` i `SameSite=Lax`.
- Sekrety, lokalna baza danych, zależności i artefakty kompilacji są wykluczone z repozytorium.

Ustawienia ciasteczka i serwera należy dostosować przed wdrożeniem produkcyjnym (HTTPS, `Secure`, bezpieczny sekret i właściwe źródło CORS).

## Git: utworzenie repozytorium i wysłanie zmian

Utwórz puste repozytorium na GitHubie lub innym hostingu Git, a następnie w folderze projektu wykonaj:

```powershell
git init
git add .
git status
git commit -m "Initial commit: aplikacja konta i zakładów"
git branch -M main
git remote add origin https://github.com/<uzytkownik>/<repozytorium>.git
git push -u origin main
```

Wstaw adres swojego repozytorium w miejsce przykładowego URL. Przed każdym commitem sprawdź `git status` i upewnij się, że nie ma tam plików `.env` ani `*.sqlite`. Kolejne zmiany zapisuj w małych commitach z opisami, np. `Dodaj walidację rejestracji` lub `Popraw obsługę błędu logowania`, a następnie wysyłaj poleceniem `git push`.

## Materiały do oddania

W dokumencie PDF lub DOCX umieść:

1. Link do zdalnego repozytorium.
2. Krótki opis wdrożonych funkcji i zabezpieczeń opisanych powyżej.
3. Zrzuty ekranu:
   - rejestracji i logowania, również z widoczną obsługą błędów;
   - lokalnego podglądu tabeli użytkowników z zahaszowanym polem hasła (nie pokazuj haseł ani sekretów);
   - podstawowych funkcji dostępnych po zalogowaniu;
   - historii commitów repozytorium.

Do wykonania zrzutu historii commitów użyj widoku **Source Control** w VS Code albo polecenia `git log --oneline`. Zrzuty ekranu wykonaj lokalnie; nie dodawaj do repozytorium zrzutów zawierających dane osobowe, hasła lub sekrety.
