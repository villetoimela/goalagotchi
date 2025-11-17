# Goalagotchi - Pikaopas

## Projekti on nyt alustettu ja käynnissä!

**Dev-palvelin:** http://localhost:3002

## Mitä on tehty:

✅ Next.js 16 projekti TypeScriptillä
✅ Tailwind CSS konfiguroitu
✅ Supabase yhdistetty
✅ Perus UI-komponentit (Button, Card)
✅ Navigaatio ja layout
✅ Placeholder-sivut kaikille pääominaisuuksille

## Seuraavat askeleet:

### 1. Aja tietokantaskeema Supabasessa

Mene osoitteeseen:
https://supabase.com/dashboard/project/jjncylwhfdaaqfhsvpaq/sql

Kopioi ja aja tiedosto: `docs/database-schema.sql`

### 2. Testaa sovellus

Avaa selaimessa: http://localhost:3002

Näet:
- Etusivu linkeillä Login/Register
- `/login` - Kirjautumislomake
- `/register` - Rekisteröintilomake
- `/home` - Dashboard (vaatii autentikoinnin - ei vielä toiminnassa)
- `/growth` - Kasvukuvaaja-sivu
- `/motivator` - Motivaattori/projektiot
- `/marketplace` - Marketplace

### 3. Seuraavat kehitystehtävät (priorisoitu):

**Vaihe 1: Autentikointi**
- [ ] Kirjautuminen (email + password)
- [ ] Rekisteröinti
- [ ] Uloskirjautuminen
- [ ] Session-hallinta

**Vaihe 2: Onboarding**
- [ ] Onboarding-lomake uusille käyttäjille
- [ ] Profiilin luonti tietokantaan
- [ ] Pet state -inicilisointi

**Vaihe 3: Säästöjen kirjaus**
- [ ] Lomake säästön lisäämiseen
- [ ] Säästöhistorian näyttö
- [ ] XP:n laskenta ja päivitys

**Vaihe 4: Dashboard**
- [ ] Oikeat tiedot tietokannasta
- [ ] Lemmikin visualisointi
- [ ] Progress barit
- [ ] Streak-laskuri

**Vaihe 5: Kaaviot**
- [ ] Recharts-integraatio
- [ ] Säästöhistorian visualisointi
- [ ] Filtterit (viikko/kuukausi/vuosi)

## Hyödyllisiä komentoja:

```bash
# Käynnistä dev-palvelin
npm run dev

# Tarkista tyypit
npm run type-check

# Lint koodi
npm run lint

# Rakenna tuotantoversioon
npm run build
```

## Projektin rakenne:

```
app/
├── (auth)/          - Kirjautuminen ja rekisteröinti
├── (dashboard)/     - Pääsovelluksen sivut
│   ├── home/
│   ├── growth/
│   ├── motivator/
│   └── marketplace/
└── api/             - API-reitit (tulossa)

components/
├── ui/              - Perus UI-komponentit
├── layout/          - Layout-komponentit
└── features/        - Ominaisuuskohtaiset komponentit

lib/
├── supabase/        - Supabase-asiakkaat
├── hooks/           - React hookit
└── utils/           - Apufunktiot (XP-laskenta ym.)
```

## Tietokantarakenne:

- **profiles** - Käyttäjäprofiilit ja asetukset
- **savings_entries** - Säästökirjaukset
- **monthly_targets** - Kuukausitavoitteet
- **pet_state** - Lemmikin tila (level, XP, streak)
- **inventory_items** - Käyttäjän ostokset
- **store_items** - Marketplace-tuotteet

## Tuki:

- Next.js docs: https://nextjs.org/docs
- Supabase docs: https://supabase.com/docs
- Tailwind docs: https://tailwindcss.com/docs
