import { buildArray, calculateSum } from './helpers.ts';
import inputData from './input.json' with { type: 'json' };

const part1 = () => {
  const arr = buildArray(inputData.values);
  return calculateSum(arr.sort((a, b) => b[1] - a[1]));
}
console.log("Part 1:", part1());

const part2 = () => {
  const arr = buildArray(inputData.values);
  return calculateSum(arr.sort((a, b) => a[1] - b[1]));
}
console.log("Part 2:", part2());