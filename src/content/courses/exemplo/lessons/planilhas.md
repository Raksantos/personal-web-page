---
title: "[Exemplo] Planilhas: fórmulas e referências"
order: 2
summary: Aula fictícia que mostra notas, código, fórmula, tabela e materiais.
date: 2026-03-09
draft: true
materials:
  - { title: Página do LibreOffice Calc, kind: reading, url: "https://pt-br.libreoffice.org/descubra/calc/" }
  - { title: Baixar o LibreOffice, kind: link, url: "https://pt-br.libreoffice.org/" }
---

## Referência fixa

O cifrão trava a célula: `$A$1` não muda ao copiar a fórmula. Se o lápis custa R$ 2 e o caderno R$ 15, a soma é R$ 17.

| Produto | Preço | Quantidade |
| --- | --- | --- |
| Lápis | R$ 2 | 10 |
| Caderno | R$ 15 | 3 |

## Média

A média de $$n$$ valores é:

$$
\bar{x} = \frac{1}{n} \sum_{i=1}^{n} x_i
$$

Em Python, a mesma conta:

```python
notas = [7.5, 8.0, 9.5]
media = sum(notas) / len(notas)
print(f"Média: {media:.1f}")  # 8.3
```

> Na planilha, basta usar `=MÉDIA(B2:B4)`.
