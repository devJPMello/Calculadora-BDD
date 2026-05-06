Feature: Interface grafica da Calculadora
    Para realizar calculos simples sem usar papel
    Como usuario da calculadora web
    Eu quero clicar nos botoes da interface
    E visualizar o resultado correto no visor

    Background:
        Given que abri a calculadora web

    Scenario Outline: Realizar soma pela interface
        When pressiono os botoes "<botoes>"
        Then o visor deve mostrar "<resultado>"

        Examples:
            | botoes                 | resultado |
            | 5,+,3,=                | 8         |
            | 0,+,8,=                | 8         |
            | 0,+,0,=                | 0         |
            | sign,5,+,3,=           | -2        |
            | sign,5,+,sign,3,=      | -8        |
            | 1,.,5,+,2,.,5,=        | 4         |
            | 9,9,9,+,1,=            | 1000      |

    Scenario Outline: Realizar subtracao pela interface
        When pressiono os botoes "<botoes>"
        Then o visor deve mostrar "<resultado>"

        Examples:
            | botoes                 | resultado |
            | 9,-,4,=                | 5         |
            | 4,-,9,=                | -5        |
            | 0,-,7,=                | -7        |
            | sign,5,-,3,=           | -8        |
            | sign,5,-,sign,3,=      | -2        |
            | 7,.,5,-,2,.,2,5,=      | 5.25      |

    Scenario Outline: Realizar multiplicacao pela interface
        When pressiono os botoes "<botoes>"
        Then o visor deve mostrar "<resultado>"

        Examples:
            | botoes                 | resultado |
            | 6,*,7,=                | 42        |
            | 8,*,0,=                | 0         |
            | sign,4,*,5,=           | -20       |
            | sign,4,*,sign,5,=      | 20        |
            | 2,.,5,*,4,=            | 10        |

    Scenario Outline: Realizar divisao pela interface
        When pressiono os botoes "<botoes>"
        Then o visor deve mostrar "<resultado>"

        Examples:
            | botoes                 | resultado |
            | 8,/,2,=                | 4         |
            | 5,/,2,=                | 2.5       |
            | 0,/,8,=                | 0         |
            | sign,8,/,2,=           | -4        |
            | sign,8,/,sign,2,=      | 4         |

    Scenario: Limpar o visor da calculadora
        When pressiono os botoes "9,+,1,C"
        Then o visor deve mostrar "0"

    Scenario: Apagar o ultimo digito digitado
        When pressiono os botoes "1,2,3,backspace"
        Then o visor deve mostrar "12"

    Scenario: Apagar numero negativo ate voltar ao zero
        When pressiono os botoes "sign,5,backspace,backspace"
        Then o visor deve mostrar "0"

    Scenario: Impedir divisao por zero
        When pressiono os botoes "8,/,0,="
        Then o visor deve mostrar "Erro"

    Scenario: Limpar o erro apos divisao por zero
        When pressiono os botoes "8,/,0,=,C"
        Then o visor deve mostrar "0"

    Scenario: Ignorar segundo ponto decimal no mesmo numero
        When pressiono os botoes "1,.,2,.,3,+,1,="
        Then o visor deve mostrar "2.23"

    Scenario: Substituir operador antes de digitar o segundo numero
        When pressiono os botoes "9,+,-,4,="
        Then o visor deve mostrar "5"

    Scenario: Continuar calculo usando resultado anterior
        When pressiono os botoes "5,+,5,=,*,2,="
        Then o visor deve mostrar "20"

    Scenario Outline: Realizar operacoes com atalhos de teclado
        When pressiono os botoes "<botoes>"
        Then o visor deve mostrar "<resultado>"

        Examples:
            | botoes                  | resultado |
            | 7,+,3,Enter             | 10        |
            | 9,/,3,enter             | 3         |
            | 8,*,2,Enter,Escape      | 0         |
            | f9,5,+,2,Enter          | -3        |
            | 1,comma,5,+,1,enter     | 2.5       |
