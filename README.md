# MSP Kalkulator

Ein Preiskalkulator für Managed Service Provider, erstellt mit React, TypeScript und Supabase.

## Technologien

- **Vite** + **TypeScript**
- **React** + **React Router**
- **shadcn/ui** + **Tailwind CSS**
- **Supabase** (Datenbank + Auth)

---

## Lokale Entwicklung

### Voraussetzungen

- Node.js (>= 18)
- npm oder bun
- Docker (für lokales Supabase)

### 1. Repository klonen

```sh
git clone <REPO_URL>
cd msp-kalkulator
npm install
```

### 2. Umgebungsvariablen konfigurieren

```sh
cp .env.example .env.local
```

Dann `.env.local` mit den richtigen Werten befüllen (siehe Optionen unten).

### 3. Entwicklungsserver starten

```sh
npm run dev
```

Die App läuft dann auf **http://localhost:8080**.

> **Hinweis:** Im Entwicklungsmodus ist die Authentifizierung automatisch deaktiviert (kein Login nötig).

---

## Supabase konfigurieren

### Option A: Supabase Cloud

Zugangsdaten aus dem Supabase-Dashboard unter **Settings → API**:

```env
VITE_SUPABASE_URL="https://dein-project-id.supabase.co"
VITE_SUPABASE_PUBLISHABLE_KEY="dein-anon-key"
```

### Option B: Lokales Supabase (Docker Compose)

Supabase selbst hosten mit Docker:

```sh
# Supabase Docker Compose herunterladen
git clone https://github.com/supabase/supabase
cd supabase/docker
cp .env.example .env
docker compose up -d
```

Dann in `.env.local`:

```env
VITE_SUPABASE_URL="http://localhost:8000"
VITE_SUPABASE_PUBLISHABLE_KEY="<ANON_KEY aus supabase/docker/.env>"
```

Den `ANON_KEY` findest du in der `.env`-Datei des Supabase Docker-Verzeichnisses.

Studio läuft auf **http://localhost:3000** (Login: `supabase` / `this_password_is_insecure_and_should_be_updated`).

### Option C: Supabase CLI (lokale Entwicklung)

```sh
npm install -g supabase
supabase start
```

Anschließend mit `supabase status` die lokalen Zugangsdaten abrufen:

```env
VITE_SUPABASE_URL="http://localhost:54321"
VITE_SUPABASE_PUBLISHABLE_KEY="<anon key aus supabase status>"
```

---

## Datenbankmigrationen

```sh
# Alle Migrationen auf die lokale DB anwenden
supabase db push

# Neue Migration erstellen
supabase migration new meine-migration
```

---

## Build

```sh
npm run build
```

Die fertigen Dateien liegen in `dist/`.
