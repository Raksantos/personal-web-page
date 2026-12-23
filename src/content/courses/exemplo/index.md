---
# Modelo com todos os campos. `draft: true` = aparece só no `astro dev`, nunca no ar.
title:
  en: "[Example] Sample course"
  pt: "[Exemplo] Disciplina modelo"
summary:
  en: Fictional content showing every field a course page supports.
  pt: Conteúdo fictício que mostra todos os campos de uma disciplina.
year: 2026
status: past
draft: true
class: Turma A
workload: 80 h
schedule:
  - { day: Segunda, time: "08:00 – 09:40", room: Laboratório 1 }
  - { day: Quarta, time: "10:00 – 11:40" }
calendar:
  - { date: 2026-03-02, topic: Apresentação da disciplina }
  - { date: 2026-03-09, topic: Planilhas }
assessment:
  - { name: Prova prática, weight: 60%, date: 2026-04-13 }
  - { name: Atividades de laboratório, weight: 40% }
bibliography:
  - "SOBRENOME, Nome. Título do livro. Cidade: Editora, ano."
notices:
  - { date: 2026-03-02, text: Aviso de exemplo para a turma. }
materials:
  - { title: LibreOffice, kind: link, url: "https://pt-br.libreoffice.org/" }
---

O corpo deste arquivo é a **ementa**, em Markdown.

- Primeiro tópico
- Segundo tópico
