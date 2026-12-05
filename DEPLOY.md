# Deployment auf GitHub Pages

## Übersicht

Diese Skripte veröffentlichen **nur die fertigen HTML-Seiten** Ihrer Homepage auf GitHub Pages unter `ukuesters.github.io`.

### Was wird veröffentlicht?
✅ Fertige HTML-Seiten (aus `_site/`)  
✅ CSS-Dateien  
✅ JavaScript-Dateien  
✅ Bilder  
✅ Geschützte Seiten (mit Passwortschutz)  

### Was wird NICHT veröffentlicht?
❌ QMD-Quelldateien  
❌ YAML-Konfigurationen  
❌ R-Skripte  
❌ Quarto-Cache  
❌ Temporäre Dateien  

---

## Voraussetzungen

### 1. GitHub Repository erstellen

1. Gehen Sie zu https://github.com/new
2. Repository-Name: **`ukuesters.github.io`**
3. Sichtbarkeit: **Öffentlich** (für GitHub Pages erforderlich)
4. **NICHT** initialisieren (kein README, .gitignore, oder Lizenz)
5. Auf "Create repository" klicken

### 2. Umgebungsvariable für Passwort setzen

**Windows (Permanent):**
```powershell
[System.Environment]::SetEnvironmentVariable("QUARTO_PAGE_PASSWORD", "DEu4sq5WMsZT", "User")
```

**Windows (Temporär für aktuelle Session):**
```powershell
$env:QUARTO_PAGE_PASSWORD="DEu4sq5WMsZT"
```

**Oder in `.Renviron`:**
```
QUARTO_PAGE_PASSWORD=DEu4sq5WMsZT
```

---

## Verwendung

### Option A: PowerShell (Empfohlen)

```powershell
# Im Homepage-Verzeichnis ausführen
.\deploy.bat
```

Oder direkt:
```powershell
.\deploy-to-github.ps1
```

### Option B: R-Skript

```r
# In R oder RStudio ausführen
source("deploy.R")
```

### Option C: Batch-Datei (Doppelklick)

```
deploy.bat
```

---

## Skript-Optionen

### PowerShell (`deploy-to-github.ps1`)

| Parameter | Beschreibung |
|-----------|-------------|
| `-SkipBuild` | Überspringt den Build (verwendet vorhandene `_site`) |
| `-SkipPush` | Bereitet vor, aber pusht nicht zu GitHub |
| `-Verbose` | Zeigt detaillierte Ausgabe |

**Beispiele:**
```powershell
# Vollständiges Deployment
.\deploy-to-github.ps1

# Nur Build überspringen
.\deploy-to-github.ps1 -SkipBuild

# Nur vorbereiten, nicht pushen
.\deploy-to-github.ps1 -SkipPush

# Detaillierte Ausgabe
.\deploy-to-github.ps1 -Verbose
```

### R (`deploy.R`)

Keine Parameter – fragt interaktiv nach Optionen.

---

## Ablauf

### Schritt 1: Build
- Führt `build.ps1` aus
- Rendert alle QMD-Dateien zu HTML
- Führt Post-Processing durch
- Verschlüsselt Consulting-Seiten mit staticrypt

### Schritt 2: Bereinigte Kopie
- Erstellt `_github-deploy/` Verzeichnis
- Kopiert nur notwendige Dateien (HTML, CSS, JS, Bilder)
- Erstellt `.gitignore` für Deployment
- Erstellt `README.md` für GitHub

### Schritt 3: Git-Operationen (optional)
- Initialisiert Git-Repository (falls nötig)
- Fügt alle Dateien hinzu
- Commit mit Datum
- Push zu GitHub (auf Bestätigung)

---

## Manuelle Git-Alternative

Wenn Sie die Git-Operationen manuell durchführen möchten:

```bash
# In das Deploy-Verzeichnis wechseln
cd _github-deploy

# Git initialisieren (falls noch nicht geschehen)
git init

# Branch setzen
git branch -M main

# Remote hinzufügen
git remote add origin https://github.com/ukuesters/ukuesters.github.io.git

# Alle Dateien hinzufügen
git add .

# Commit
git commit -m "Deploy homepage 2026-12-05"

# Push zu GitHub
git push -u origin main --force
```

---

## Passwortschutz

### Funktionsweise
- Die Seiten `consulting/index-DE.html` und `consulting/index-EN.html` werden mit **staticrypt** verschlüsselt
- Das Passwort wird aus der Umgebungsvariable `QUARTO_PAGE_PASSWORD` gelesen
- Die verschlüsselten HTML-Dateien enthalten das Passwort **nicht im Klartext**

### Passwort ändern
1. Umgebungsvariable aktualisieren:
   ```powershell
   [System.Environment]::SetEnvironmentVariable("QUARTO_PAGE_PASSWORD", "NEUES_PASSWORT", "User")
   ```
2. Deployment erneut ausführen

### Geschützte URLs
- https://ukuesters.github.io/consulting/index-DE.html
- https://ukuesters.github.io/consulting/index-EN.html

---

## GitHub Pages konfigurieren

Nach dem ersten Push:

1. Gehen Sie zu https://github.com/ukuesters/ukuesters.github.io/settings/pages
2. **Source:** Deploy from a branch
3. **Branch:** main
4. **Folder:** / (root)
5. Auf "Save" klicken

GitHub Pages ist jetzt unter https://ukuesters.github.io erreichbar!

---

## Troubleshooting

### "Git ist nicht installiert"
- Git installieren: https://git-scm.com/download/win
- Nach Installation: Terminal neu starten

### "QUARTO_PAGE_PASSWORD ist nicht gesetzt"
- Umgebungsvariable setzen (siehe Voraussetzungen)
- Oder Passwort während des Skript-Laufs eingeben

### "Repository not found"
- Repository-Name muss exakt `ukuesters.github.io` sein
- Repository muss existieren (siehe "GitHub Repository erstellen")

### "Permission denied"
- GitHub Credentials überprüfen
- Ggf. GitHub Personal Access Token verwenden:
  ```bash
  git remote set-url origin https://TOKEN@github.com/ukuesters/ukuesters.github.io.git
  ```

### Build-Fehler
- Quarto installieren: https://quarto.org/docs/get-started/
- R und required Packages installieren
- `build.ps1` manuell testen

---

## Sicherheitshinweise

⚠️ **Wichtig:**
- Das Repository enthält **nur verschlüsselte HTML-Seiten**
- Die Passwörter sind **nicht im Klartext** im Repository
- QMD-Quellen und R-Skripte bleiben **lokal** (nicht auf GitHub)
- Das Deployment-Skript kann bedenlos im lokalen Verzeichnis bleiben

---

## Dateistruktur nach Deployment

```
_github-deploy/
├── .gitignore          # Für GitHub
├── README.md           # Projektbeschreibung
├── index-DE.html       # Startseite (DE)
├── index-EN.html       # Startseite (EN)
├── consulting/
│   ├── index-DE.html   # 🔒 Passwortgeschützt
│   └── index-EN.html   # 🔒 Passwortgeschützt
├── publications/
│   ├── index-DE.html
│   ├── index-EN.html
│   ├── books-DE.html
│   ├── books-EN.html
│   └── ...
├── assets/
│   ├── css/
│   ├── js/
│   └── img/
└── ...
```

---

## Updates durchführen

Bei Änderungen an der Homepage:

```powershell
# Einfach erneut ausführen
.\deploy.bat
```

Das Skript:
1. Baut die Seite neu
2. Verschlüsselt geschützte Seiten
3. Erstellt bereinigte Kopie
4. Pusht zu GitHub (überschreibt alte Version)

---

## Support

Bei Fragen oder Problemen:
- GitHub Issues: https://github.com/ukuesters/ukuesters.github.io/issues
- Email: ulrich.kuesters@ku.de

---

© 2026 Prof. Dr. Ulrich Küsters
