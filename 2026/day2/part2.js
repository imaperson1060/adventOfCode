// https://adventofcode.com/2026/day/2
// imaperson1060

const input = require("fs").readFileSync("./input.txt", "utf-8").split("");

const waypoints = "roygbvroygbv";
const getDistance = (a, b) => waypoints.indexOf(b, waypoints.indexOf(a) + 1) - waypoints.indexOf(a);

const rearranged = [];
while (input.filter(x => x).length > 0) { // filter would be inefficient but the input is small
	const current = rearranged.at(-1) || "r";
	let furthest = current;
	while (!input.includes(furthest)) furthest = waypoints[waypoints.lastIndexOf(furthest) - 1]; // last index so we can go backwards
	rearranged.push(furthest);
	input[input.indexOf(furthest)] = null;
}

console.log(rearranged.reduce((acc, cur, i) => {
	if (i == 0) return getDistance("r", cur); // starting at "r"
	return acc + getDistance(rearranged[i - 1], cur);
}, 0));