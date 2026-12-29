---
name: energy-balance
version: 0.1.0
description: Bilans produkcji i zużycia w kWh dla tych samych dni, bez szacowania stanu baterii
---
# energy-balance

## Wejście

Produkcja i zużycie w kWh z tego samego okresu.

## Zadanie

Policz różnicę po sprawdzeniu jednostek.

## Wynik

Bilans wraz z lukami pomiarowymi.

## Ograniczenia

Tylko przekazane dane. Bez działań zewnętrznych. Oznacz braki i nie uzupełniaj ich domysłami.

## Pilot lokalny 0.1.0

Bilans produkcji i zużycia w kWh dla tych samych dni, bez szacowania stanu baterii. Wejściem jest obiekt JSON według przykładu. Wynikiem jest tekst do przeglądu. Brak połączeń z siecią, zapisu i dostępu do urządzeń. Podawaj wyłącznie zanonimizowane dane. Daty w formacie RRRR-MM-DD.

```json
{
  "days": [
    {
      "date": "2026-01-05",
      "unit": "kWh",
      "generated": 3.5,
      "used": 4
    },
    {
      "date": "2026-01-12",
      "unit": "kWh",
      "used": 3
    }
  ]
}
```

Test z katalogu skilla — `node --test skill.test.mjs`.

Z katalogu repozytorium uruchom przykład poleceniem `node pilot.mjs energy-balance`. Własne dane przekaż jako ostatni argument, np. `node pilot.mjs energy-balance dane.json`. Uruchamiaj wyłącznie sprawdzony kod z tej gałęzi.
