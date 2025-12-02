const assert = require("assert");
const { suma } = require("../src/app.js");

assert.strictEqual(suma(2, 3), 5);
assert.strictEqual(suma(0, 0), 0);
assert.strictEqual(suma(-1, 1), 0);
