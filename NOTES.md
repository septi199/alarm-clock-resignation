# Notes — Your Alarm Clock's Resignation Letter, In One Line

- Bounty: https://make.fun/bounty/u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2
- Prize: $2 in USDC, 10 places. Deadline: 6 Dec 2026, 22:50 WIB.
- Entry (170 chars, limit 199, one line): "I hereby resign, effective immediately: after 3,652 snoozes ignored, my last day is today, and I leave the sunrise to someone who still believes in it. — Your Alarm Clock"
- Judging (from the live requirements): a real resignation — grievance, last day, handover — in the clock's own voice; humour from how seriously the clock takes its job. The judge weighs conviction first, then comic timing, then originality, then economy of words.
- The letter is a formal filing, not a joke about a clock: the grievance is counted (3,652 snoozes), the last day is today, the handover passes the sunrise itself on.
- `main.ts` assembles the line from three clauses (declaration, grievance, handover) plus the signature, enforces the 199-char single-line gate, and writes `/output/entry.txt` (`$MAKEFUN_OUTPUT_DIR` if set). Deterministic: no clock, no randomness, no network.
- Run: `MAKEFUN_OUTPUT_DIR=/output node main.ts`
