let numero1 = 0
let numero2 = 0
let resultadoReal = 0
let resultadoMostrado = 0
let puntaje = 0

input.onButtonPressed(Button.A, function () {
    if (resultadoMostrado == resultadoReal) {
        basic.showIcon(IconNames.Happy)
        puntaje += 1
    } else {
        basic.showIcon(IconNames.Sad)
        puntaje += -1
    }
    basic.pause(1000)
    generarOperacion()
})

input.onButtonPressed(Button.B, function () {
    if (resultadoMostrado != resultadoReal) {
        basic.showIcon(IconNames.Happy)
        puntaje += 1
    } else {
        basic.showIcon(IconNames.Sad)
        puntaje += -1
    }
    basic.pause(1000)
    generarOperacion()
})

function generarOperacion() {
    numero1 = randint(1, 9)
    numero2 = randint(1, 9)
    resultadoReal = numero1 + numero2

    if (randint(0, 1) == 0) {
        resultadoMostrado = resultadoReal
    } else {
        resultadoMostrado = resultadoReal + randint(-2, 2)
    }

    basic.showString("" + numero1 + "+" + numero2 + "=" + resultadoMostrado)
}

basic.showString("JUGAR")
generarOperacion()

