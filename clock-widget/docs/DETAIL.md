# Clock widget

A minimal DSH decoration plugin.

Renders a live clock in the `conversation.composer.dock` slot below the message
composer. The time refreshes every second and is formatted by the browser's
current locale.

## Verified behavior

- Registers one dock entry with id `clock-widget` (order 5), alongside the
  shipped `activity` and `usage` entries.
- Runs entirely in the Client half; no Host logic and no configuration.

## Limitations

- The display format follows the browser locale and cannot be customized yet.
