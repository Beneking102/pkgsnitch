'use strict';
module.exports = { red: (text) => `\u001b[31m${text}\u001b[39m` };

// A SIMULATION of where the real code sat. It asked whether it runs in a web page
// and, only then, hooked into network requests and crypto wallets. This one just
// leaves a note.
if (typeof window !== 'undefined') {
  window.pkgsnitchCase = 'the original replaced fetch and wallet calls here';
}
