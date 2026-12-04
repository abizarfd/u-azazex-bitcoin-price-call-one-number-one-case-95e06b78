# Bitcoin Price Call: One Number, One Case

A program that writes one Bitcoin price forecast to `/output/entry.txt`.

## The call

**$52,900 at 21:00 WIB, 5 Dec.** The $50,730 panic low held and $52,884
realized price sits just above — the bounce stalls exactly there. Risk: a
fresh headline breaks $50,730; $48,000 opens.

The price facts were checked live on 4 December 2026: BTC near
$51,800–$52,400 after crashing from ~$59,500 to the $50,730 low on 3
December (NSA post-quantum headline), with $55,500 — the broken 21 November
floor — now resistance above and ~30% down in 30 days.

## Run

```sh
node main.ts
```

Writes `entry.txt` (no trailing newline) to `$MAKEFUN_OUTPUT_DIR` or
`/output`. Validates before writing: 1–280 characters, not only whitespace,
contains a `$` price and the target hour `21:00 WIB`. Exits non-zero on any
failure and verifies the file byte for byte after writing.

```sh
node main.ts --audit
```

Runs the same validation plus the audit checks (price present, target hour
present, all four price levels named, `Risk:` present) without writing.

## License

MIT — see `LICENSE`.
