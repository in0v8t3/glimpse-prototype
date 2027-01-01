# Glimpse prototype

A playable prototype of a flash-and-find memory game for phones. Pictures flash on a grid, hide, and the player finds them again. Levels adapt to the player.

Play it at https://in0v8t3.github.io/glimpse-prototype/

The whole game is `index.html`. Each player's progress is saved in their own browser only.

## Chess trainer

`chess/` is a separate game: it teaches chess from zero and lets two people play by sending each other links.

Play it at https://in0v8t3.github.io/glimpse-prototype/chess/

`games/` is a start page that lists all the games: https://in0v8t3.github.io/glimpse-prototype/games/

The puzzles in `chess/tactics.csv`, and those in the tactics lessons, come from the [Lichess puzzle database](https://database.lichess.org/) (CC0).

## Spanish town

`spanish/` teaches everyday Spanish from zero: pictures, recorded words, 18 topics of everyday words, 12 verbs to build your own sentences with, 24 real situations from a taxi ride to a doctor’s visit, conversations you can speak or tap, and a new small talk each day. It uses Spain's Spanish, with a switch to Latin American.

Play it at https://in0v8t3.github.io/glimpse-prototype/spanish/

Speaking uses the browser's own speech recognition, so it needs Chrome (or another browser that has it) and permission to use the microphone. The browser's maker processes the audio; the game itself keeps no recordings. The voices were made with [Kokoro](https://github.com/thewh1teagle/kokoro-onnx) and [Piper](https://github.com/OHF-Voice/piper1-gpl). Some of the voices from Spain are trained on the [Sharvard corpus](https://datashare.ed.ac.uk/handle/10283/574) (CC BY 3.0).
