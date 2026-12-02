// https://adventofcode.com/2026/day/2
// imaperson1060

const input = require("fs").readFileSync("./input.txt", "utf-8").split("");

const waypoints = "roygbvroygbv";
const getDistance = (a, b) => waypoints.indexOf(b, waypoints.indexOf(a) + 1) - waypoints.indexOf(a);

console.log(input.reduce((acc, cur, i) => {
	if (i == 0) return getDistance("r", cur); // starting at "r"
	return acc + getDistance(input[i - 1], cur);
}, 0));