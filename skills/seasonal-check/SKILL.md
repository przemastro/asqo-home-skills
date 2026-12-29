---
name: seasonal-check
version: 0.1.0
description: Prace zaległe i zaplanowane na 30 dni od wskazanej daty
---
# seasonal-check

## Wejście

Terminy prac i ostatnie przeglądy domku.

## Zadanie

Ułóż czynności według terminu.

## Wynik

Lista prac na najbliższy miesiąc.

## Ograniczenia

Tylko przekazane dane. Bez działań zewnętrznych. Oznacz braki i nie uzupełniaj ich domysłami.

## Pilot lokalny 0.1.0

Prace zaległe i zaplanowane na 30 dni od wskazanej daty. Wejściem jest obiekt JSON według przykładu. Wynikiem jest tekst do przeglądu. Brak połączeń z siecią, zapisu i dostępu do urządzeń. Podawaj wyłącznie zanonimizowane dane. Daty w formacie RRRR-MM-DD.

```json
{
  "today": "2026-01-05",
  "tasks": [
    {
      "name": "Przegląd domku",
      "due": "2026-01-12",
      "last": "2025-12-01"
    }
  ]
}
```

Test z katalogu skilla — `node --test skill.test.mjs`.

Z katalogu repozytorium uruchom przykład poleceniem `node pilot.mjs seasonal-check`. Własne dane przekaż jako ostatni argument, np. `node pilot.mjs seasonal-check dane.json`. Uruchamiaj wyłącznie sprawdzony kod z tej gałęzi.
