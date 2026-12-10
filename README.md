# Matriz do Destino (pt-BR) — Fórmulas Abertas em TypeScript, 26 Caudas Kármicas & Compatibilidade

Implementação aberta em TypeScript (licença MIT) e conjuntos de dados estruturados (CC BY 4.0) para o cálculo determinístico da **[Matriz do Destino (Mapa de 8 Pontos)](https://meuarcanopessoal.net/matriz-do-destino/)**, da **[Cauda Kármica (todas as 26 combinações matematicamente possíveis)](https://meuarcanopessoal.net/cauda-karmica/)**, da **[Matriz de Compatibilidade do Casal](https://meuarcanopessoal.net/matriz-de-compatibilidade/)** e dos ciclos anuais em português do Brasil ([Ano Pessoal 5](https://meuarcanopessoal.net/ano-pessoal-5/) e [Ano Pessoal 6](https://meuarcanopessoal.net/ano-pessoal-6/)).

> **Versão interativa gratuita no navegador (zero login, zero PII):** [meuarcanopessoal.net/matriz-do-destino/](https://meuarcanopessoal.net/matriz-do-destino/)

---

## Por que existem exatamente 26 Caudas Kármicas?

Na [Matriz do Destino](https://meuarcanopessoal.net/matriz-do-destino/), os quatro vértices externos da cruz pessoal derivam diretamente da data de nascimento sob a regra de redução `1–22` (onde toda soma `> 22` soma seus próprios dígitos novamente):

- `A = reduce22(dia)`
- `B = mes` (`1..12`)
- `C = reduce22(sumDigits(ano))`
- `D = reduce22(A + B + C)` *(Base / Ponta inferior)*
- `E = reduce22(A + B + C + D)` *(Centro / Zona de Conforto)*

A **[Cauda Kármica](https://meuarcanopessoal.net/cauda-karmica/)** ocupa os três pontos da haste vertical inferior:

1. `entrada = reduce22(D + E)`
2. `meio = reduce22(D + entrada)`
3. `base = D`

Como `E = reduce22(D + D) = reduce22(2D)` é função fechada de `D` (com a única variação de paridade de soma quando `A+B+C` passa por múltiplos de 22), varrer todas as datas válidas do calendário gregoriano gera **exatamente 26 sequências distintas** — todas documentadas em `data/karmic-tails-26.json` e pesquisáveis nas duas ordens (ex.: `18-6-6` e `6-6-18`) em [meuarcanopessoal.net/cauda-karmica/](https://meuarcanopessoal.net/cauda-karmica/).

---

## Matriz de Compatibilidade do Casal (2 Datas)

Na **[Matriz de Compatibilidade](https://meuarcanopessoal.net/matriz-de-compatibilidade/)**, dois mapas individuais `(A₁..E₁)` e `(A₂..E₂)` são compostos vértice a vértice:

| Posição da União | Fórmula (`1–22`) | Leitura Simbólica |
| --- | --- | --- |
| **Encontro (A)** | `reduce22(A₁ + A₂)` | Primeira impressão e química inicial |
| **Propósito (B)** | `reduce22(B₁ + B₂)` | Valores compartilhados e inspiração |
| **Recursos (C)** | `reduce22(C₁ + C₂)` | Organização prática e vida material |
| **Base / Desafios (D)** | `reduce22(D₁ + D₂)` | Gatilhos sob estresse e ajustes do casal |
| **Centro da União (E)** | `reduce22(E₁ + E₂)` | Zona de conforto emocional da parceria |
| **Cauda do Casal** | `[reduce22(D+E), reduce22(D+entrada), D]` | Padrões repetitivos da relação |

---

## Ciclos de 2027 e Arquétipos Pareados

- **[Ano Pessoal 5 em 2027](https://meuarcanopessoal.net/ano-pessoal-5/)** — Mudança, liberdade prática e calendário mensal 2027 pareado com [Arcano 5 — O Hierofante](https://meuarcanopessoal.net/arcanos/5-o-hierofante/) e [Arcano 14 — A Temperança](https://meuarcanopessoal.net/arcanos/14-a-temperanca/).
- **[Ano Pessoal 6 em 2027](https://meuarcanopessoal.net/ano-pessoal-6/)** — Vínculos, lar e escolhas afetivas em 2027 pareado com [Arcano 6 — Os Enamorados](https://meuarcanopessoal.net/arcanos/6-os-enamorados/) e [Arcano 15 — O Diabo](https://meuarcanopessoal.net/arcanos/15-o-diabo/).
- **[Arcano Pessoal vs. Matriz do Destino](https://meuarcanopessoal.net/arcano-pessoal-e-matriz-do-destino/)** — Quando usar o Arcano Pessoal simples e quando abrir o octograma de 8 pontos.
- **[Dossiê Completo 2027](https://meuarcanopessoal.net/dossie-2027/)** — Síntese completa dos ciclos individuais de 2027.

---

## Índice de Referência dos 22 Arcanos Maiores (pt-BR)

Fichas completas (luz, sombra, amor, trabalho e ciclo anual):
[III — A Imperatriz](https://meuarcanopessoal.net/arcanos/3-a-imperatriz/) · [V — O Hierofante](https://meuarcanopessoal.net/arcanos/5-o-hierofante/) · [VI — Os Enamorados](https://meuarcanopessoal.net/arcanos/6-os-enamorados/) · [VIII — A Força](https://meuarcanopessoal.net/arcanos/8-a-forca/) · [IX — O Eremita](https://meuarcanopessoal.net/arcanos/9-o-eremita/) · [X — A Roda da Fortuna](https://meuarcanopessoal.net/arcanos/10-a-roda-da-fortuna/) · [XII — O Enforcado](https://meuarcanopessoal.net/arcanos/12-o-enforcado/) · [XIII — A Morte](https://meuarcanopessoal.net/arcanos/13-a-morte/) · [XIV — A Temperança](https://meuarcanopessoal.net/arcanos/14-a-temperanca/) · [XV — O Diabo](https://meuarcanopessoal.net/arcanos/15-o-diabo/) · [XVI — A Torre](https://meuarcanopessoal.net/arcanos/16-a-torre/) · [XVIII — A Lua](https://meuarcanopessoal.net/arcanos/18-a-lua/) · [XX — O Julgamento](https://meuarcanopessoal.net/arcanos/20-o-julgamento/) · [XXII — O Louco](https://meuarcanopessoal.net/arcanos/22-o-louco/) · [Catálogo Completo](https://meuarcanopessoal.net/arcanos/)

## Licença

- Código TypeScript (`src/`): **MIT License**
- Datasets estruturados (`data/`): **CC BY 4.0** — crédito: [Meu Arcano Pessoal](https://meuarcanopessoal.net/)
