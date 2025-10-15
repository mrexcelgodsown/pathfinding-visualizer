// pathfinding.test.js
const { heuristic } = require('./pathfinding');
test('Calculates Manhattan distance correctly', () => {
  expect(heuristic({ i: 0, j: 0 }, { i: 2, j: 2 })).toBe(4);
});
