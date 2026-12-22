/* scenes.js — three short scenes from this game, filmed for its window in the "All games" menu. Not part of the game itself.
   len = seconds, ready = get the scene ready, play = what happens at which second. */
window.SCENES = (F, at) => { const sum = (n) => () => { F.use({ id: 't', name: 'Ali', pic: 'kucing', hero: 'boy', color: F.color, caps: {}, level: 0, done: [] }); F.play('five', n); F.step(2); }, hit = () => at([[0.5, () => F.flick(F.game.choices.indexOf(F.game.answer))]]);
  return [{ len: 3, ready: () => { F.title(); F.step(0.6); }, play: () => at([[0.2, () => F.choose('boy')], [1.7, () => F.choose('girl')]]) }, { len: 3, ready: sum(1), play: hit }, { len: 3, ready: sum(3), play: hit }]; };
