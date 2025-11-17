# Supabase Configuration

## Email Authentication Setup

Mene Supabase dashboardiin: https://supabase.com/dashboard/project/jjncylwhfdaaqfhsvpaq

### 1. Auth Settings

Mene: **Authentication > URL Configuration**

Lisää seuraavat URL:t:

**Site URL:**
```
http://localhost:3002
```

**Redirect URLs:**
```
http://localhost:3002/auth/callback
http://localhost:3002/home
```

### 2. Email Templates (Optional)

Mene: **Authentication > Email Templates**

Voit muokata vahvistussähköpostin sisältöä tarpeen mukaan.

### 3. Email Provider Settings

Mene: **Authentication > Providers > Email**

Varmista, että:
- ✅ Enable Email provider on
- ✅ Confirm email on (suositeltu tuotannossa)

**Kehitystä varten:**
- Voit tilapäisesti disabloida "Confirm email" testauksen helpottamiseksi
- Muista laittaa se päälle ennen tuotantoa!

### 4. Disable Email Confirmation (vain kehitykseen)

Jos haluat testata nopeasti ilman sähköpostivahvistusta:

1. Mene: **Authentication > Providers > Email**
2. Poista rasti kohdasta "Confirm email"
3. Tallenna

**HUOM:** Tämä on vain kehitystä varten. Tuotannossa pitää olla "Confirm email" päällä!

## Testing Authentication

1. Avaa selaimessa: http://localhost:3002
2. Klikkaa "Register"
3. Luo uusi käyttäjä
4. Jos email confirmation on päällä, tarkista sähköpostisi
5. Kirjaudu sisään

## Troubleshooting

### "Email not confirmed"
- Tarkista sähköpostisi vahvistusviesti
- TAI disabloi "Confirm email" kehitystä varten

### "Invalid redirect URL"
- Varmista, että redirect URL:t on lisätty Supabaseen
- URL:ien pitää olla täsmälleen samat (http vs https, portti, jne.)

### Can't receive emails
- Tarkista spam-kansio
- Supabase free tier lähettää max 3 sähköpostia/tunti per projekti
- Harkitse email confirmation disablointia kehityksessä
