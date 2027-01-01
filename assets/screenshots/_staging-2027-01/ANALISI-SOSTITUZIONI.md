# Analisi screenshot pubblicati vs staging (gen 2027-01)

Riferimenti: `website/SNAPSHOT_LANDING.csv`, `website/ACRONIMI_IMMAGINI_LANDING.csv`, `website/assets/screenshots/README.md`.

La landing **non è stata modificata** (nessun HTML/CSS/JS). I PNG qui sotto sono pronti per sostituire quelli in `website/assets/screenshots/` dopo approvazione.

## Cattura

- VM Linux desktop + dati demo (`SCREENSHOT_MODE=true`, piano Pro trial, `applyTrainerDeskDemoPackage()`).
- **Attenzione:** un run precedente ha catturato il modal «codice di recupero» (PIN QA `1234` senza ack). Fix: skip dialog in screenshot mode + `markRecoveryAcknowledged` nel test; rigenerare con `./tool/stage_landing_screenshots.sh`.
- Script: `./tool/stage_landing_screenshots.sh` (IT) e `SCREENSHOT_LOCALE=en ./tool/stage_landing_screenshots.sh` (EN).
- **Limite:** non è Simulator iOS; risoluzione logica iPhone 430×932 e iPad 1366×1024. Per pixel-perfect store-grade resta il flusso Mac in `website/scripts/capture_screenshots.sh`.

## Slot prioritari aggiornati (layout app 2026/27)

| File staging | Sostituisce | Perché rifare |
|--------------|-------------|---------------|
| `01-home.png` / `01-home-en.png` | Hero + `#screens` Home | Home trainer: **Oggi**, desk Pro, demo clienti |
| `10-trainer.png` / `-en` | Trainer iPhone | **Gestione atleti** da menu desk (anagrafica embedded) |
| `10-trainer-ipad.png` / `-en` | iPad anagrafica | Layout **rail** iPad reale (non mock) |
| `03-calendar`, `04-progress`, `05-history`, `07-settings` | Tab shell | UI attuale + dati demo |
| `26-efficiency-iphone-*`, `26-efficiency-ipad-*` | `#trainer-efficiency` hero `funzioni.html` | Schermata Efficienza studio con grafici demo |
| `27-assignment-matrix-ipad.png` / `-en` | Studio matrice | **Quadro assegnazioni** (matrice unificata) |
| `33-athlete-scope-iphone-it.png` / `-en` | *(nuovo)* | Ambito atleta: tint + feedback su **Oggi** |
| `33-home-schede-scope-iphone-it.png` / `-en` | *(nuovo, opzionale)* | Sezione **Schede** con cliente attivo |

## Non coperti in questo run (invariati o capture Mac/Watch)

- Runner (`02`, `21`), Editor (`06`, `17`), checklist (`12`), avviso fine scheda (`14`), GPS (`09`, `16`), Watch (`08*`), AI (`13`, `20`), nuoto (`22`, `23`), mobilità/Pilates (`24`, `25`), dettaglio storico (`15`), mock iPad legacy (`06-editor-ipad`, `10-ipad-hero`, `11-studio-ipad`, ecc.) finché non richiesti.

## Integrazione

**2027-01-01:** PNG promossi in `website/assets/screenshots/`; cache `?v=20270101a` su `index.html` e `funzioni.html`; accordion trainer su `10-trainer-ipad.png`.

**Nota:** in questo staging `10-trainer-ipad.png` e `27-assignment-matrix-ipad.png` hanno lo stesso hash (stessa cattura). Rigenerare la matrice con lo script se serve uno shot distinto.

Per ripetere la promozione: copiare ` _staging-2027-01/*.png` → `../` (esclusi README/MD), poi sync landing.

Copia mirror: `/opt/cursor/artifacts/landing-screenshots-staging/`.