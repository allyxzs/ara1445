# ARA 1445 — Habitable Zone Calculator

[English](README.md) · [Español](README.es.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="120" alt="logo">

> Desenhe o anel habitável e solte seu planeta nele.

## O que faz

Bordas conservadora e otimista da zona habitável a partir da luminosidade estelar (limites de fluxo estilo Kopparapu), temperatura de equilíbrio com albedo, insolação relativa à Terra e veredito inside/optimistic/outside. Interface trilíngue EN/PT/ES com diagrama do anel habitável.

![print](assets/print.png)

Demo determinística (offline, dados fictícios fixos, data de referência 2026-12-18):

```text
conservative zone (AU): 0.9535 – 1.3736
equilibrium temperature (K): 254.7
verdict: inside
{"inner_au":0.9535,"outer_au":1.3736,"optimistic_inner_au":0.7504,"optimistic_outer_au":1.7678,"equilibrium_temp_k":254.7,"insolation_earth":1,"verdict":"inside"}
```

Gráfico gerado pelo próprio agent (comando `grafico`):

![grafico](assets/grafico.svg)

## Como rodar

```sh
./bin/ara1445 demo
./bin/ara1445 hz exemplo/estrela.json
./bin/ara1445 grafico assets/grafico.svg
./bin/ara1445 serve   # http://127.0.0.1:14450
```

TypeScript no Node 22+ (type stripping nativo), zero dependências. `--lang en|pt|es` localiza os rótulos da CLI.

## API local

- `GET /api/health` → `{"ok":true,"agente":"ara1445","porta":14450}`
- `GET /api/demo`
- `POST /api/hz` with JSON `{"luminosity_solar": 1, "distance_au": 1, "albedo": 0.3}`

## Testes

```sh
make check
```

Testes Node cobrem a matemática da zona, o servidor HTTP, a página trilíngue (mesmas chaves i18n em EN/PT/ES, seletor, preferência salva) e os três READMEs linkados.

## Privacidade

Local e privado: escuta só em 127.0.0.1:14450, sem chamadas de rede, sem telemetria, nada armazenado.

## Limites honestos

Limites honestos: limites de fluxo calibrados para estrelas como o Sol e atmosferas como a da Terra; espectro estelar, nuvens, gases de efeito estufa e geologia podem mover muito as bordas reais. Dentro do anel não é promessa de vida.

## Licença

MIT © 2026 allyxzs. See [LICENSE](LICENSE).
