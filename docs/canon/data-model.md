# Data model

No persisted data: no database, no storage, no cookies, no analytics.

| Entity | Owner (module) | Key fields | Personal data? |
|---|---|---|---|
| ROM (in memory only) | `emulator/` | `File` (name, bytes) | no; never uploaded or stored |
| Session state (in memory) | `app/` | status (no-signal, loading, playing, paused, error), muted | no |
