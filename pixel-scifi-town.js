setcpm(90 / 3)

// imagine pixel art sci-fi city or something :)

stack(
    s("bd sd hh sd").bank("RolandTR909").gain(0.5),
    // n("1 <5 3 2> 4 ").scale("d4:major").s("piano:22").room(0.5).rdim(400).rsize(5).crush(8),
    n("4 6 8 4 <1 3>").slow(1).scale("d4:major").sound("gm_celesta").room(0.5).rsize(5).hpf(3000),
    n("2 [1, 3] 4 [8, 6]").mask("<1 [0 1]>").s("kalimba").scale("d3:major").gain(0.5),
    n("<4 6> <7 5 1> 4 [2, 1]").sound("triangle").slow(2).scale("d5:major").gain(0.6).room(0.6).sus(0.6).dec(0.5)
        .hpf(3400).crush("<8 9 7 10 7>")
        ._scope(),

)