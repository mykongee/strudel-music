// kinda following along switch angel tutorial:
// https://www.youtube.com/watch?v=sefJz9biLCY
// neat uses of randomization in here

setCps(140/60/4)
const bank = "mc303"
const _scale = "g:minor"

$bass: s("sine")
  // .n("1 4 1 4")
  .scale(_scale)
  .octave(3)
  .beat("0, 8, 12", 16)
  // .lpf(slider(2950, 0, 3000, 50))
  .gain(0.8)

$hats: s("white!8?0.3").ribbon(150, 2)
  // .decay(.15)
  .decay(sine.fast(4).mul(0.2))
  .velocity("0.2 0.3 0.25 0.4")
  .sometimesBy(.1, x => x.ply("2 | 4"))._punchcard()
// $kick: s("bd").struct("{1 0 0 1 0 0 1 0}%8").bank(bank)._punchcard()
$kick: s("bd").beat("0, 7.1, 10.3", 16)
  .n(irand(5).ribbon(200, 2))
  .bank(bank)
  ._punchcard()
// $snare: s("sd").struct("0 1 0 0 0 1 0 1")
$snare: s("sd").bank(bank).beat("4,12", 16)._punchcard()
$clap: s("cp!16?0.6").degradeBy(slider(0.45, 0, 1))
  .n(irand(4).ribbon(25, 2))
  .gain(0.5)
  .velocity(rand.range(0.2,0.6))
  // .lpf(slider(1000, 1000, 10000, 50))
  .bank(bank)
  ._punchcard()

// $lead: s("gm_lead_1_square")
