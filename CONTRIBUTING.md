# Contributing

Improvements to these guides and examples are welcome. Keep changes specific: state the client/version, observed behavior, expected behavior and a reproducible example with credentials and private content removed.

Before opening a pull request:

- Run `node scripts/check.mjs` (Node.js 22+). It checks local links and the public-only file boundary without sending paid requests.
- Check Python syntax with `python -c "import ast,pathlib; [ast.parse(p.read_text()) for p in pathlib.Path('examples').glob('*.py')]"`.
- Verify model/rate claims against `https://uncensoredlabs.dev/v1/models`; date snapshots and distinguish estimates from measurements.
- Do not add real keys, customer conversations, infrastructure identifiers or private platform source.
- Do not claim client compatibility from a logo or custom-URL setting alone; cite the appropriate protocol and version.

Publishing examples does not establish an integration partnership. Public issues are not a channel for account recovery, deposits or vulnerability details; see [SECURITY.md](SECURITY.md).
