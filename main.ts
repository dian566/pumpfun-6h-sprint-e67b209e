// Dip Sprinter — entrypoint for the pump.fun 6H paper sprint.
// The grader runs `node /bot/main.ts`; the strategy lives in strategy.ts
// and the SDK shim is the kit's sdk/ts/makefun-bot.ts, vendored byte for byte.
// Strategy: dip-buying (5-30% pullback over 80 slots, buy flow accelerating),
// 0.03 SOL entries pyramided to 0.12 SOL, TP +30% / SL -5% / trail -15%.

import { runBot } from './vendor/makefun-bot.ts';
import { createStrategy, DEFAULT_PARAMS } from './strategy.ts';

await runBot(createStrategy(DEFAULT_PARAMS));
