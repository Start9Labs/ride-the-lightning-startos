# AGENTS.md

This is a StartOS service-package repository — it builds a `.s9pk` for StartOS.

Develop it inside a StartOS packaging workspace created by `start-cli s9pk init-workspace`,
which provides the packaging guide and agent context one level up. If you're reading this in a
bare clone with no workspace, the full guide is at <https://docs.start9.com/packaging>.

## This repo

- **Never give `main` a fallback address for an internal node.** It throws while the dependency's bridge address is unresolved; a placeholder could never reach the dependency.
- **Keep LND on `https://` and clnrest and Eclair's API on `http://`.** Swapping a scheme fails at connect time with an opaque error.
- **Don't hand Eclair's config to RTL through `authentication.configPath`.** RTL's HOCON parser has never read the JSON form Eclair's package writes; `main` reads the password with Eclair's own file model instead.
- **Supporting a remote Eclair node needs a new internal marker first.** `hasInternal` treats every `ECL` node as the one on this server.
