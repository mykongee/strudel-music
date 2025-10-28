setcpm(80 / 4)

// e-flat major
// mainly exploring sound bank 

stack(
    note("<[c,eb,g]!2 [c,f,ab] [d,f,ab]>")
        .arp("0 [0,2] 1 [0,2]")
        .s("harp")
        .octave("<5 6>"),

    note("c4 eb4 <c4 bb4> ab4")
        .slow(2)
        .s("gm_flute")
        .attack(0.3)
        .decay(0.6)
        .gain(0.4)
        .room(0.6)
        .sus("<0.5 0.8 0.7>")
        .velocity("<.4 0.45> <.6 .7>")
        .pan("0.6"),

    s("shaker_small")
        .struct("1 0 1 1").fast(1)
        .velocity("0.6 <0.5 0.4>"),

    s("gm_fx_crystal:3")
        .note("<eb3 c3 bb3 ab3>").slow(2)
        .gain(0.8)
        .velocity(0.5)
        .hpf(4000)
        .room(0.8)
        .rfade(3)
        .decay("<0.5 0.7>")
)