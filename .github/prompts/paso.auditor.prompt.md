---
name: paso.auditor
description: Audita el paso NN y escribe su documento de correcciones
argument-hint: NN
agent: portfolio-auditor
tools: ['read', 'search', 'edit']
---
Audita el paso ${input:NN} contra su spec y los archivos de su sección "Tocar".
Escribe el informe en harness/audits/paso-${input:NN}.audit.md y no edites nada más.
