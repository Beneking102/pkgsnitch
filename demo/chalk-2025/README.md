# Case: chalk and debug, September 2025

On 8 September 2025 chalk 5.6.1, debug 4.4.2 and other packages were published with code that waits for a web page and then tampers with network requests and crypto wallets. ([GHSA-2v46-p5h4-248w](https://github.com/advisories/GHSA-2v46-p5h4-248w))

The pair in this folder only rebuilds the condition: `colors-5.6.1` sets a variable when `window` exists, and does nothing else. In Node.js, where pkgsnitch installs and loads packages, both versions behave the same.

So pkgsnitch reports **no new behavior**, and that is the point of this case: code that only runs in a browser is out of its sight.

```
npm pack ./demo/chalk-2025/colors-5.6.0
npm pack ./demo/chalk-2025/colors-5.6.1
pkgsnitch diff pkgsnitch-case-colors-5.6.0.tgz pkgsnitch-case-colors-5.6.1.tgz
```
