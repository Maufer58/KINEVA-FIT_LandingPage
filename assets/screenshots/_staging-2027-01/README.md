# Staging screenshot landing (gen 2027-01)

**Non sostituisce** i PNG pubblicati in `../` finché non approvati.

Generazione:

```bash
chmod +x tool/stage_landing_screenshots.sh
SCREENSHOT_LOCALE=it ./tool/stage_landing_screenshots.sh
SCREENSHOT_LOCALE=en ./tool/stage_landing_screenshots.sh
```

Copia anche in `/opt/cursor/artifacts/landing-screenshots-staging/`.

## Priorità sostituzione (layout app aggiornato)

| File landing | Motivo rifacimento |
|--------------|-------------------|
| `01-home.png` | Home Pro/Studio apre su **Oggi**; ambito atleta con tint/snack |
| `10-trainer.png` | Gestione atleti integrata in Home desk + demo Studio |
| `26-efficiency-iphone-*.png` / `26-efficiency-ipad-*.png` | Hero `funzioni.html` — pacchetto demo |
| `27-assignment-matrix-ipad.png` | Matrice unificata assegnazioni |
| `10-trainer-ipad.png` | Sostituire mock / layout iPad reale |

## Nuovi acronimi proposti

| File staging | Uso |
|--------------|-----|
| `33-athlete-scope-iphone-it.png` | Vista **Oggi** con atleta attivo (tinta + striscia) |
| `33-home-schede-scope-iphone-it.png` | Sezione **Schede** in ambito atleta |

Dopo OK: spostare i PNG in `website/assets/screenshots/` con i nomi esatti e aggiornare `?v=` su HTML se serve.