# Calculadora Web com BDD

Projeto de calculadora web com foco em validacao de comportamento por BDD.  
A aplicacao foi desenvolvida com HTML, CSS e JavaScript, e os testes automatizados foram escritos em Gherkin e executados com Behave.

## Requisitos atendidos

- Interface grafica da calculadora em aplicacao Web.
- Testes automatizados BDD simulando a interacao do usuario.
- Cenarios descritos em Gherkin.
- Execucao com ferramenta BDD compativel com Python (Behave).

## O que foi implementado no projeto

### Interface grafica (Web)

- Layout responsivo da calculadora.
- Visor com atualizacao em tempo real.
- Botoes para:
  - Numeros (`0-9`)
  - Operacoes (`+`, `-`, `*`, `/`)
  - Decimal (`.`)
  - Limpar (`C`)
  - Apagar ultimo digito (`backspace`)
  - Alternar sinal (`+/-`)
  - Resultado (`=`)
- Melhorias de usabilidade e acessibilidade:
  - Rotulos descritivos (`aria-label`) nos botoes.
  - Suporte a teclado: `Enter`, `Escape`, `Backspace`, `F9`, `,`.

### Regras de calculo cobertas

- Soma, subtracao, multiplicacao e divisao.
- Numeros positivos, negativos, zero e decimais.
- Bloqueio de divisao por zero (retorna `Erro`).
- Troca de operador antes do segundo operando.
- Continuidade de calculo usando resultado anterior.
- Limpeza de erro com `C`.

### BDD (Gherkin + Behave)

- Feature principal: `calculadora_app/features/calculadora.feature`
- Steps: `calculadora_app/features/steps/calculadora_steps.py`
- Simulacao do comportamento do usuario ao pressionar sequencias de botoes.
- Cenarios de operacoes basicas, casos de borda e atalhos de teclado.

## Tecnologias utilizadas

- HTML
- CSS
- JavaScript
- Python
- Behave
- Gherkin

## Estrutura do projeto

```text
.
├── public/
│   ├── index.html
│   ├── styles.css
│   └── app.js
├── calculadora_app/
│   └── features/
│       ├── calculadora.feature
│       └── steps/
│           └── calculadora_steps.py
├── src/
│   └── calculadora.py
└── README.md
```

## Como executar a interface

### Opcao 1: abrir direto no navegador

Abra o arquivo:

```text
public/index.html
```

### Opcao 2: executar com servidor local

Linux/macOS:

```bash
python3 -m http.server 8000 -d public
```

Windows:

```bash
python -m http.server 8000 -d public
```

Depois acesse:

```text
http://localhost:8000
```

## Como executar os testes BDD

Crie e ative um ambiente virtual (opcional, recomendado):

```bash
python -m venv .venv
```

Linux/macOS:

```bash
source .venv/bin/activate
```

Windows (PowerShell):

```powershell
.venv\Scripts\Activate.ps1
```

Instale o Behave:

```bash
python -m pip install behave
```

Rode os testes:

```bash
python -m behave calculadora_app/features
```

Resultado atual esperado:

```text
1 feature passed
36 scenarios passed
108 steps passed
0 failed
```

## Objetivo academico

Este projeto demonstra como transformar requisitos funcionais em cenarios BDD escritos em linguagem natural e validar automaticamente o comportamento esperado da aplicacao.
