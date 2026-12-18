# ARA 1637 · Ocean Currents Explorer

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

![logo](assets/logo.svg)

> Rivers inside the ocean, measured in sverdrups.

## What it does

Explores ocean currents and tides: from speed, width, depth and temperature contrast it estimates volume transport in sverdrups, travel time over 1000 km, a heat-transport proxy and deflection and tidal-range indices.

Interface: current swirl map · accent `#a3e635` · TypeScript · trilingual EN/PT/ES (English default, selector + saved preference).

## Demo (deterministic, offline)

Input: `current_speed_ms=1.8`, `width_km=80`, `depth_m=400`, `temp_diff_c=6`

| | |
|---|---|
| Transport (Sv) | 57.6 |
| Travel 1000 km (days) | 6.43 |
| Heat-transport proxy (PW) | 3.456 |
| Deflection index | 21.6 |
| Tidal-range proxy (m) | 3.8 |

## Screenshot

![print](assets/print.png)

## Chart

![grafico](assets/grafico.svg)

## Run

```sh
./bin/ara1637 demo
./bin/ara1637 explore exemplo/entrada.json
./bin/ara1637 grafico assets/grafico.svg
./bin/ara1637 serve   # http://127.0.0.1:16370
./bin/ara1637 --version
```

## API

- `GET /api/health` → `{"ok":true,"agente":"ara1637","porta":16370}`
- `GET /api/demo`
- `POST /api/explore` with a JSON body like `exemplo/entrada.json`

## Tests

`make check` runs the full test suite (including trilingual checks), regenerates the chart and diffs it, and runs the demo and the main command on the example.

## Privacy

Local and private: the server binds only to `127.0.0.1:16370`, no external network, no CDN, no telemetry, zero dependencies (standard library only).

## Honest limits

Educational tool with the simplifications stated in the interface. It does not replace a teacher, laboratory manual or professional judgement. Rectangular-section teaching estimate: real currents vary with depth, season and wind, and are measured by moorings and satellites.

## License

MIT © 2026 allyxzs
