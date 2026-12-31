const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

function solution(file, name) {
  const source = fs.readFileSync('kyu8/' + file + '.js', 'utf8');
  return vm.runInNewContext(source + '\n' + name);
}

test('needle positions are zero-based and match whole elements', () => {
  const find = solution('ANeedleInTheHaystack', 'findNeedle');
  assert.equal(find(['needle']), 'found the needle at position 0');
  assert.equal(find(['needles', null, 2, 'needle']), 'found the needle at position 3');
});

test('initials use both words, uppercase letters and one separator', () => {
  const abbreviate = solution('AbbreviateTwoWordName', 'abbrevName');
  assert.equal(abbreviate('sam harris'), 'S.H');
  assert.equal(abbreviate('A b'), 'A.B');
});
