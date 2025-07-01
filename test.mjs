#!/usr/bin/env node

import { ok } from 'node:assert'
import { fileType } from './dist/index.js'

ok(fileType)

for (const func of ['FileTypeParser', 'fileTypeFromBlob', 'fileTypeFromBuffer', 'fileTypeFromFile', 'fileTypeFromStream', 'fileTypeFromTokenizer', 'fileTypeStream']) {
  ok(typeof fileType[func] === 'function')
}

for (const obj of ['supportedExtensions', 'supportedMimeTypes']) {
  ok(fileType[obj] && typeof fileType[obj] === 'object')
}
