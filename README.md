# Bewerbungs-App

Self-hosted Bewerbungsverwaltung mit mehrsprachigen Lebenslaeufen, Anschreiben-Editor, Status-Tracking und DSGVO-Compliance.

## Features

- **Mehrsprachige CVs** – JSON Resume Standard, beliebig viele Sprachen
- **Bewerbungs-Tracker** – Status-Timeline von Bewerbung bis Zusage/Absage
- **Anschreiben-Editor** – Tiptap Rich-Text-Editor mit DIN 5008 Drucklayout
- **Anhaenge** – Zeugnisse, Zertifikate pro Bewerbung hochladen
- **PDF-Generierung** – Server-seitig via Playwright
- **Teilen** – Oeffentliche Links fuer einzelne Bewerbungen
- **Dark Mode** – System- oder manuell umschaltbar
- **DSGVO-konform** – Datenexport (Art. 20), Account-Loeschung (Art. 17), Datenschutzerklaerung
- **Papierkorb** – Soft-Delete mit Wiederherstellung
- **Self-hosted** – Docker auf eigenem Server (Proxmox, etc.)

## Tech Stack

- Next.js 15 (App Router, TypeScript)
- PostgreSQL 16 + Prisma v7
- MinIO (S3-kompatibler Object Storage)
- Auth.js v5 (Email/Passwort, Google, GitHub)
- Tiptap (Rich-Text-Editor)
- Playwright (PDF-Generierung)
- Tailwind CSS v4 + shadcn/ui
- Docker + Traefik (Production)

## Schnellstart (Lokal)

```bash
# 1. Repository klonen
git clone https://github.com/tgermer/job-application-app.git
cd job-application-app

# 2. Dependencies installieren
npm install

# 3. Environment-Datei erstellen
cp .env.example .env
# .env anpassen (siehe unten)

# 4. Docker-Services starten (PostgreSQL + MinIO)
docker compose up -d

# 5. Datenbank migrieren
npx prisma migrate dev --name init

# 6. Dev-Server starten
npm run dev
```

Oeffne http://localhost:3000

### .env Konfiguration

```env
DATABASE_URL="postgresql://bewerbung:bewerbung@localhost:5432/bewerbung"
NEXTAUTH_SECRET="dein-geheimer-schluessel-hier"
NEXTAUTH_URL="http://localhost:3000"

# MinIO
S3_ENDPOINT="http://localhost:9000"
S3_ACCESS_KEY="minioadmin"
S3_SECRET_KEY="minioadmin"
S3_BUCKET="bewerbungs-app"
S3_REGION="us-east-1"

# Optional: OAuth
# GOOGLE_CLIENT_ID=""
# GOOGLE_CLIENT_SECRET=""
# GITHUB_CLIENT_ID=""
# GITHUB_CLIENT_SECRET=""
```

## Proxmox Deployment (Schritt fuer Schritt)

### Option A: LXC Container (leichtgewichtig)

```bash
# 1. In Proxmox: LXC Container erstellen
#    - Template: Debian 12 oder Ubuntu 24.04
#    - RAM: 2 GB (minimum)
#    - Disk: 20 GB
#    - Nesting: aktivieren (fuer Docker)

# 2. Im LXC Container einloggen und Docker installieren
apt update && apt upgrade -y
apt install -y curl git
curl -fsSL https://get.docker.com | sh

# 3. Docker Compose installieren (falls nicht dabei)
apt install -y docker-compose-plugin

# 4. Repository klonen
git clone https://github.com/tgermer/job-application-app.git
cd job-application-app

# 5. Production-Env erstellen
cp .env.production.example .env.production
nano .env.production
# -> Domain, Passwort, Let's Encrypt Email anpassen

# 6. Production starten
docker compose -f docker-compose.prod.yml up -d --build
```

### Option B: VM mit Docker

```bash
# 1. In Proxmox: VM erstellen
#    - OS: Debian 12 / Ubuntu 24.04 Server
#    - RAM: 2-4 GB
#    - Disk: 30 GB
#    - CPU: 2 Kerne

# 2. Docker installieren (gleich wie bei LXC, Schritt 2-6)
```

### DNS und SSL einrichten

```bash
# 1. DNS A-Record setzen
# bewerbungen.deine-domain.de -> IP deines Proxmox-Servers

# 2. Port-Forwarding im Router (falls noetig)
# Port 80  -> LXC/VM IP:80
# Port 443 -> LXC/VM IP:443

# Traefik (in docker-compose.prod.yml) kuemmert sich automatisch
# um Let's Encrypt SSL-Zertifikate.
```

### .env.production Konfiguration

```env
# Domain
DOMAIN=bewerbungen.deine-domain.de

# Datenbank
POSTGRES_USER=bewerbung
POSTGRES_PASSWORD=sicheres-passwort-hier
POSTGRES_DB=bewerbung
DATABASE_URL=postgresql://bewerbung:sicheres-passwort-hier@postgres:5432/bewerbung

# Auth
NEXTAUTH_SECRET=langer-zufaelliger-string
NEXTAUTH_URL=https://bewerbungen.deine-domain.de

# MinIO
MINIO_ROOT_USER=minioadmin
MINIO_ROOT_PASSWORD=sicheres-minio-passwort
S3_ENDPOINT=http://minio:9000
S3_ACCESS_KEY=minioadmin
S3_SECRET_KEY=sicheres-minio-passwort
S3_BUCKET=bewerbungs-app

# Let's Encrypt
LETSENCRYPT_EMAIL=deine@email.de
```

### Nützliche Befehle

```bash
# Status pruefen
docker compose -f docker-compose.prod.yml ps

# Logs anschauen
docker compose -f docker-compose.prod.yml logs -f app

# Update deployen
git pull
docker compose -f docker-compose.prod.yml up -d --build

# Datenbank-Backup
docker compose -f docker-compose.prod.yml exec postgres pg_dump -U bewerbung bewerbung > backup.sql

# Datenbank wiederherstellen
cat backup.sql | docker compose -f docker-compose.prod.yml exec -T postgres psql -U bewerbung bewerbung

# Prisma Studio (Datenbank-UI)
npx prisma studio
```

### Playwright fuer PDF-Generierung (optional)

Playwright benoetigt Chromium. Im Docker-Image:

```dockerfile
# Bereits im Dockerfile enthalten, aber Chromium muss installiert werden:
RUN npx playwright install --with-deps chromium
```

Falls die PDF-Generierung nicht funktioniert, kannst du stattdessen die
Druckvorschau im Browser nutzen (Strg+P) – das DIN 5008 Layout ist
fuer den Browserdruck optimiert.

## Projektstruktur

```
src/
  app/
    (auth)/           # Login, Register
    (dashboard)/      # Dashboard, CV, Apply, Trash, Settings
    (public)/         # Share, Datenschutz, Impressum
    api/              # 19 API-Routes
  components/
    ui/               # shadcn/ui Basis-Komponenten
    layout/           # Sidebar, Header
    cv/               # CvEditor, CvPreview, CvPrintView
    apply/            # StatusTimeline, CoverLetterEditor, etc.
    dashboard/        # ApplicationFilter
  lib/                # db, auth, storage, pdf, utils
  schemas/            # Zod-Schemas (cv, application, status)
  styles/             # print.css (DIN 5008)
prisma/
  schema.prisma       # Datenbank-Schema
```

## Mitwirken

Pull Requests und Issues sind willkommen.

## Lizenz

MIT
