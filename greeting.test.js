const { test } = require('node:test')
const assert = require('node:assert/strict')
const { greeting } = require('./greeting.js')

test('greets by name', () => assert.equal(greeting('Pulse'), 'Hello, Pulse!'))
