#!/usr/bin/env node

const assert = require('node:assert/strict')
const { fileType } = require('.')

assert.ok(fileType)

for (const func of ['FileTypeParser', 'fileTypeFromBlob', 'fileTypeFromBuffer', 'fileTypeFromFile', 'fileTypeFromStream', 'fileTypeFromTokenizer', 'fileTypeStream']) {
  assert.ok(typeof fileType[func] === 'function')
}

for (const obj of ['supportedExtensions', 'supportedMimeTypes']) {
  assert.ok(fileType[obj] && typeof fileType[obj] === 'object')
}
