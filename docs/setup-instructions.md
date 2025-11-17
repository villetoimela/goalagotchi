# Goalagotchi - Asennusohjeet

## 1. Tietokannan alustus

Kopioi ja aja seuraava SQL-koodi Supabase SQL Editorissa:

1. Mene osoitteeseen: https://supabase.com/dashboard/project/jjncylwhfdaaqfhsvpaq/sql
2. Luo uusi query
3. Kopioi koko `database-schema.sql` tiedoston sisältö
4. Aja SQL-koodi painamalla "Run"

## 2. Tarkista että taulut luotiin

Mene Table Editoriin ja varmista, että seuraavat taulut näkyvät:
- profiles
- savings_entries
- monthly_targets
- pet_state
- inventory_items
- store_items

## 3. Käynnistä sovellus

```bash
npm run dev
```

Sovellus käynnistyy osoitteessa: http://localhost:3000

## Testaus

Voit testata seuraavia asioita:
1. Avaa http://localhost:3000 - Pitäisi näkyä aloitussivu
2. Klikkaa "Register" - Pitäisi ohjata rekisteröintisivulle
3. Klikkaa "Login" - Pitäisi ohjata kirjautumissivulle

## Seuraavat askeleet kehityksessä

1. Toteuta autentikointi (login/register sivut)
2. Toteuta onboarding-flow
3. Toteuta säästökirjausten lisäys
4. Toteuta XP/level-logiikka
5. Toteuta lemmikin visualisointi
