setcpm(120 / 4)

stack(
    s("bd [sd hh] bd rim hh*2").bank("RolandTR909").gain(0.7),
    // n("c2 <eb2 <g2 g1>>".slow(2)).scale("d4:major")
    n("1 4 5 6").scale("d2:major").sound("sine").gain(0.9).lpf(100).lpq(10),
    n("1 <3 <5 6>> 4 2 3 8 5 2".slow(2)).scale("d5:major")
        .sound("<sawtooth triangle>")
        .attack(slider(0.4, .1, 2, .1))
        .decay("<.1 0.5 1.0>")
        .hpf(slider(575, 100, 2000, 1))
        // .lpf(slider(500, 100, 2000, 1))
        .gain(0.7)
        // .hpq("<2 10 15>")
        ._scope()

        .pianoroll()
)