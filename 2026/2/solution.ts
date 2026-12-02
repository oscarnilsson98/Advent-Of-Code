import inputData from './input.json' with { type: 'json' };

const part1 = () => {
  const waypoint = inputData.waypoint;
  const program = inputData.part1.program;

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

const part2 = () => {
  const waypoint = inputData.waypoint;
  const program = inputData.part2.program;

  let totalDistance = 0;

  let iterationCount = 0;
  let waypointIndex = 0;
  let previousWaypointIndex = 0;

  const programArray = program.split('');
  for (let i = 0; i < program.length; i++) {

    const char = programArray.sort((a, b) => {
      let aValue = waypoint.indexOf(a) + waypointIndex - (waypoint.length * iterationCount);
      if (aValue === 0) aValue = 6;


      let bValue = waypoint.indexOf(b) + waypointIndex - (waypoint.length * iterationCount);
      if (bValue === 0) bValue = 6;
      
      return aValue - bValue;
    }).pop() || '';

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

        totalDistance += distance;
        break;
      }
    }

  }

  return totalDistance;
}
console.log(part2());