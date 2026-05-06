import json
import subprocess
from pathlib import Path

from behave import given, then, when


PROJECT_ROOT = Path(__file__).resolve().parents[3]
APP_JS = PROJECT_ROOT / "public" / "app.js"


@given("que abri a calculadora web")
def step_abri_calculadora_web(context):
    context.display = "0"


@when('pressiono os botoes "{botoes}"')
def step_pressiono_botoes(context, botoes):
    alias_teclado = {
        "enter": "=",
        "escape": "C",
        "esc": "C",
        "del": "C",
        "delete": "C",
        "backspace": "backspace",
        "f9": "sign",
        ",": ".",
        "comma": ".",
    }
    sequencia = []
    for botao in botoes.split(","):
        valor = botao.strip()
        sequencia.append(alias_teclado.get(valor.lower(), valor))

    script = f"""
        const {{ createCalculatorController }} = require({json.dumps(str(APP_JS))});
        const display = {{ textContent: "0" }};
        const controller = createCalculatorController(display);
        for (const button of {json.dumps(sequencia)}) {{
            controller.press(button);
        }}
        console.log(display.textContent);
    """
    resultado = subprocess.run(
        ["node", "-e", script],
        check=True,
        capture_output=True,
        text=True,
        cwd=PROJECT_ROOT,
    )
    context.display = resultado.stdout.strip()


@then('o visor deve mostrar "{resultado_esperado}"')
def step_verifica_visor(context, resultado_esperado):
    assert context.display == resultado_esperado, (
        f'Esperado "{resultado_esperado}", mas o visor mostrou "{context.display}"'
    )
