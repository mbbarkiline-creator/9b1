basic.forever(function () {
    basic.showIcon(IconNames.Heart)
    music.play(music.stringPlayable("C5 B A G F E D C ", 120), music.PlaybackMode.UntilDone)
    basic.pause(500)
    basic.showIcon(IconNames.Meh)
    music.play(music.stringPlayable("C5 B A G F E D C ", 120), music.PlaybackMode.UntilDone)
})
