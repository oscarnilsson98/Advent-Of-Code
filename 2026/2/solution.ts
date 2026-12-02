import inputData from './input.json' with { type: 'json' };

const part1 = () => {
  const { waypoint, program } = inputData;

  let iterationCount = 0;
  let waypointIndex = 0;
  let previousWaypointIndex = 0;

  return program.split('').reduce((total, char) => {

    while (true) {
      if (waypointIndex == (waypoint.length - 1)) {
        iterationCount++;
        waypointIndex = 0;
      } else {
        waypointIndex++;
      }

      if (char === waypoint[waypointIndex]) {
        const distance = waypointIndex - previousWaypointIndex + (iterationCount * waypoint.length);

        previousWaypointIndex = waypointIndex;
        iterationCount = 0;

        return total + distance;
      }
    }
  }, 0);
}
console.log(part1());
