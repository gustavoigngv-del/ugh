input.onButtonPressed(Button.B, function () {
    mecanumRobotV2.Motor(LR.Upper_left, MD.Forward, 25)
    mecanumRobotV2.Motor(LR.Upper_right, MD.Forward, 25)
    mecanumRobotV2.Motor(LR.Lower_left, MD.Forward, 25)
    mecanumRobotV2.Motor(LR.Lower_right, MD.Forward, 25)
    basic.pause(1000)
    mecanumRobotV2.state()
})
basic.showString("jai")
