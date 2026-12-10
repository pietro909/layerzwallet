// entry.js imports this right after the crypto polyfill: Nostr relay URLs (`wss://`) must parse
// before the swap client first quotes a Lightning send. A no-op where `URL` is already WHATWG-grade.
require('./ws-url-polyfill').installWsUrlSupport(globalThis);
