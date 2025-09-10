let basal = 0
let maximo = 0
basic.forever(function () {
    if (input.buttonIsPressed(Button.A)) {
        basic.showNumber(maximo)
    } else {
        basal = input.soundLevel()
        led.plotBarGraph(
        basal,
        255
        )
        if (basal > maximo) {
            maximo = basal
        }
    }
})
