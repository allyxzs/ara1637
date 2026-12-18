# ARA 1637 · Explorador de Corrientes Oceánicas

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

![logo](assets/logo.svg)

> Ríos dentro del océano, medidos en sverdrups.

## Qué hace

Explora corrientes oceánicas y mareas: desde velocidad, ancho, profundidad y contraste de temperatura, estima el transporte de volumen en sverdrups, el tiempo de viaje en 1000 km, un proxy de transporte de calor e índices de deflexión y amplitud de marea.

Interfaz: current swirl map · acento `#a3e635` · TypeScript · trilingüe EN/PT/ES (inglés por defecto, selector + preferencia guardada).

## Demo (determinista, sin conexión)

Entrada: `current_speed_ms=1.8`, `width_km=80`, `depth_m=400`, `temp_diff_c=6`

| | |
|---|---|
| Transporte (Sv) | 57.6 |
| Viaje de 1000 km (días) | 6.43 |
| Transporte de calor aprox. (PW) | 3.456 |
| Índice de deflexión | 21.6 |
| Amplitud de marea aprox. (m) | 3.8 |

## Captura

![print](assets/print.png)

## Gráfico

![grafico](assets/grafico.svg)

## Cómo ejecutar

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

## Pruebas

`make check` ejecuta la suite completa (incluidas comprobaciones trilingües), regenera el gráfico y lo compara, y ejecuta la demo y el comando principal en el ejemplo.

## Privacidad

Local y privado: el servidor escucha solo en `127.0.0.1:16370`, sin red externa, sin CDN, sin telemetría, cero dependencias (solo biblioteca estándar).

## Límites honestos

Herramienta educativa con las simplificaciones declaradas en la interfaz. No sustituye a un profesor, manual de laboratorio ni juicio profesional. Estimación de enseñanza con sección rectangular: las corrientes reales varían con profundidad, estación y viento, y se miden con fondeos y satélites.

## Licencia

MIT © 2026 allyxzs
