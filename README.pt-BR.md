# ARA 1637 · Explorador de Correntes Oceânicas

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

![logo](assets/logo.svg)

> Rios dentro do oceano, medidos em sverdrups.

## O que faz

Explora correntes oceânicas e marés: a partir de velocidade, largura, profundidade e contraste de temperatura, estima o transporte de volume em sverdrups, o tempo de viagem em 1000 km, um proxy de transporte de calor e índices de deflexão e amplitude de maré.

Interface: current swirl map · acento `#a3e635` · TypeScript · trilíngue EN/PT/ES (inglês padrão, seletor + preferência salva).

## Demo (determinística, offline)

Entrada: `current_speed_ms=1.8`, `width_km=80`, `depth_m=400`, `temp_diff_c=6`

| | |
|---|---|
| Transporte (Sv) | 57.6 |
| Viagem de 1000 km (dias) | 6.43 |
| Transporte de calor aprox. (PW) | 3.456 |
| Índice de deflexão | 21.6 |
| Amplitude de maré aprox. (m) | 3.8 |

## Print

![print](assets/print.png)

## Gráfico

![grafico](assets/grafico.svg)

## Como rodar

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

## Testes

`make check` roda a suíte completa (incluindo checagens trilíngues), regenera o gráfico e faz diff, e roda a demo e o comando principal no exemplo.

## Privacidade

Local e privado: o servidor escuta só em `127.0.0.1:16370`, sem rede externa, sem CDN, sem telemetria, zero dependências (só biblioteca padrão).

## Limites honestos

Ferramenta educacional com as simplificações declaradas na interface. Não substitui professor, manual de laboratório nem julgamento profissional. Estimativa de ensino com seção retangular: correntes reais variam com profundidade, estação e vento, e são medidas por fundeios e satélites.

## Licença

MIT © 2026 allyxzs
