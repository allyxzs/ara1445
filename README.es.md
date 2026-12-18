# ARA 1445 — Habitable Zone Calculator

[English](README.md) · [Português](README.pt-BR.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="120" alt="logo">

> Dibuja el anillo habitable y suelta tu planeta en él.

## Qué hace

Bordes conservador y optimista de la zona habitable desde la luminosidad estelar (límites de flujo estilo Kopparapu), temperatura de equilibrio con albedo, insolación relativa a la Tierra y veredicto inside/optimistic/outside. Interfaz trilingüe EN/PT/ES con diagrama del anillo habitable.

![print](assets/print.png)

Demo determinística (sin conexión, datos ficticios fijos, fecha de referencia 2026-12-18):

```text
conservative zone (AU): 0.9535 – 1.3736
equilibrium temperature (K): 254.7
verdict: inside
{"inner_au":0.9535,"outer_au":1.3736,"optimistic_inner_au":0.7504,"optimistic_outer_au":1.7678,"equilibrium_temp_k":254.7,"insolation_earth":1,"verdict":"inside"}
```

Gráfico generado por el propio agente (comando `grafico`):

![grafico](assets/grafico.svg)

## Cómo ejecutarlo

```sh
./bin/ara1445 demo
./bin/ara1445 hz exemplo/estrela.json
./bin/ara1445 grafico assets/grafico.svg
./bin/ara1445 serve   # http://127.0.0.1:14450
```

TypeScript en Node 22+ (type stripping nativo), cero dependencias. `--lang en|pt|es` localiza las etiquetas de la CLI.

## API local

- `GET /api/health` → `{"ok":true,"agente":"ara1445","porta":14450}`
- `GET /api/demo`
- `POST /api/hz` with JSON `{"luminosity_solar": 1, "distance_au": 1, "albedo": 0.3}`

## Pruebas

```sh
make check
```

Las pruebas Node cubren la matemática de la zona, el servidor HTTP, la página trilingüe (mismas claves i18n en EN/PT/ES, selector, preferencia guardada) y los tres README enlazados.

## Privacidad

Local y privado: escucha solo en 127.0.0.1:14450, sin llamadas de red, sin telemetría, nada almacenado.

## Límites honestos

Límites honestos: límites de flujo calibrados para estrellas como el Sol y atmósferas como la terrestre; el espectro estelar, las nubes, los gases de efecto invernadero y la geología pueden mover mucho los bordes reales. Dentro del anillo no es promesa de vida.

## Licencia

MIT © 2026 allyxzs. See [LICENSE](LICENSE).
