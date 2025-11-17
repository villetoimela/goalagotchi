# Authentication Guide

## Toteutetut ominaisuudet

✅ **Kirjautuminen** (`/login`)
- Email + salasana validointi
- Virheilmoitukset
- Loading-tila
- Automaattinen ohjaus `/home` sivulle onnistuneen kirjautumisen jälkeen

✅ **Rekisteröinti** (`/register`)
- Email + salasana validointi
- Salasanan vahvistus (match check)
- Min. 6 merkkiä salasanalle
- Virheilmoitukset
- Loading-tila

✅ **Uloskirjautuminen**
- Logout-nappi headerissa
- Ohjaa takaisin etusivulle

✅ **Käyttäjän tila**
- Näyttää kirjautuneen käyttäjän emailin headerissa
- Real-time päivitys autentikoinnin muuttuessa

✅ **Middleware**
- Suojaa dashboard-sivut automaattisesti
- Ohjaa kirjautumattoman käyttäjän `/login` sivulle

## Käyttö

### Testaa autentikointi

1. **Konfiguroi Supabase** (tärkeä!)
   ```
   Seuraa ohjeita: docs/supabase-configuration.md
   ```

2. **Avaa sovellus**
   ```
   http://localhost:3002
   ```

3. **Luo uusi käyttäjä**
   - Klikkaa "Register"
   - Täytä email ja salasana
   - Klikkaa "Create account"
   - Jos email confirmation on päällä, tarkista sähköposti

4. **Kirjaudu sisään**
   - Mene `/login`
   - Kirjaudu luomillasi tunnuksilla
   - Sinut ohjataan `/home` sivulle

5. **Kirjaudu ulos**
   - Klikkaa "Logout" nappia headerissa
   - Sinut ohjataan etusivulle

## Arkkitehtuuri

### Server Actions (`app/(auth)/actions.ts`)
- `login()` - Kirjautuminen
- `signup()` - Rekisteröinti
- `logout()` - Uloskirjautuminen

### Client Components
- `app/(auth)/login/page.tsx` - Kirjautumislomake
- `app/(auth)/register/page.tsx` - Rekisteröintilomake
- `components/layout/header.tsx` - Navigaatio + käyttäjätiedot

### Middleware (`middleware.ts`)
- Tarkistaa autentikoinnin
- Ohjaa suojatut sivut
- Käyttää Supabase session managementia

## Seuraavat askeleet

Nyt kun autentikointi toimii, voidaan toteuttaa:

1. **Onboarding** - Uuden käyttäjän aloituslomake
   - Säästötavoitteet
   - Lemmikin nimi
   - Profiilitiedot

2. **Dashboard** - Tee oikeat tiedot tietokannasta
   - Hae käyttäjän profiili
   - Näytä lemmikin tila
   - Näytä säästöt

3. **Säästöjen lisäys** - Lomake säästöjen kirjaamiseen

## Turvallisuus

- ✅ Row Level Security (RLS) käytössä tietokannassa
- ✅ Salasana validointi (min 6 merkkiä)
- ✅ Server-side autentikointi
- ✅ Secure session management
- ✅ HTTPS pakollinen tuotannossa (Vercel hoitaa)

## Tiedossa olevat rajoitukset

- Email confirmation saattaa olla päällä (hidas kehityksessä)
  → Voi disabloida Supabase dashboardista
- Ei salasanan palautusta vielä (tulossa myöhemmin)
- Ei 2FA:ta (tulossa myöhemmin)
