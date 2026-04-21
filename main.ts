// Hàm điều khiển motor
function motor (left: number, right: number) {
    // Motor trái
    pins.digitalWritePin(DigitalPin.P14, left >= 0 ? 1 : 0)
    pins.analogWritePin(AnalogPin.P13, Math.abs(left))
    // Motor phải
    pins.digitalWritePin(DigitalPin.P16, right >= 0 ? 1 : 0)
    pins.analogWritePin(AnalogPin.P15, Math.abs(right))
}
// Đọc cảm biến siêu âm (HC-SR04)
function getDistance () {
    pins.digitalWritePin(DigitalPin.P1, 0)
    control.waitMicros(2)
    pins.digitalWritePin(DigitalPin.P1, 1)
    control.waitMicros(10)
    pins.digitalWritePin(DigitalPin.P1, 0)
    let d = pins.pulseIn(DigitalPin.P2, PulseValue.High, 25000)
return d / 58
}
// Nhận lệnh
radio.onReceivedString(function (msg) {
    dist = getDistance()
    // Tránh vật cản
    if (dist < 10 && msg.charAt(0) == "F") {
        motor(0, 0)
        basic.showIcon(IconNames.House)
        return
    }
    if (msg == "S") {
        motor(0, 0)
    } else {
        parts = msg.split(":")
        cmd = parts[0]
        speed = parseInt(parts[1])
        if (cmd == "F") {
            motor(speed, speed)
        } else if (cmd == "B") {
            motor(0 - speed, 0 - speed)
        } else if (cmd == "L") {
            motor(0 - speed, speed)
        } else if (cmd == "R") {
            motor(speed, 0 - speed)
        }
    }
})
let speed = 0
let cmd = ""
let parts: string[] = []
let dist = 0
radio.setGroup(1)
