// https://adventofcode.com/2026/day/6
// imaperson1060

const input = require("fs").readFileSync("./input.txt", "utf-8").split(/\r?\n/g).map(line => line.split(","));

const connections = {};
input.forEach(line => {
	const [ from, to ] = line[0].split("-");
	if (!connections[from]) connections[from] = [];
	connections[from].push(to);
	line.slice(1).forEach(to => connections[from].push(to));
});

/*
 * Start from a corner, doesn't matter which orientation since it's a grid
 * Find two connections to corner
 * Find common intersection with those two connections that are adjacent to the corner
 * Boom, we have a 2x2 square now
 * Go back to the borders again, now there's only one possible connection in either direction.
 * Now we have a staircase pattern. Continue building out like that.
 */

// A corner will only have two connections (its own connections + anywhere it appears as a connection)
// This actually won't be able to find all the corners because some corners are only LISTED as connections,
// but we only need one corner; besides, in the actual puzzle input, it DOES find all the corners.
const corner = Object.keys(connections).find(key => connections[key].length + Object.values(connections).filter(lights => lights.includes(key)).length == 2);

/*
 * Step 1: Find the two connections to the corner, and store them
 * Step 2: Find the common intersection of the two connections
 * Step 3: Find the uncommon instersections, and then find THEIR respective common intersections with the previous common intersection
 * Step 4: Repeat step 3 for each new common intersection
 */

const findConnections = light => (connections[light] || []).concat(Object.keys(connections).filter(lights => connections[lights].includes(light)));
const findCommonIntersection = (a, b, n) => findConnections(a).find(light => light != n && findConnections(b).includes(light)); // finds intersection of a and b, excluding n

const grid = [ [ corner ] ];
for (let i = 0; i < grid.length; i++) {
	for (let j = 0; j < grid[0].length; j++) {
		// left(n)			light (b)
		// downLeft (a)		down (common intersection)
		let up = grid[i - 1]?.[j];
		let left = grid[i][j - 1], light = grid[i][j], right = grid[i][j + 1];
		let downLeft = grid[i + 1]?.[j - 1], down = findCommonIntersection(downLeft, light, left);
		if (!right) right = findConnections(light).filter(l => l != left && l != up && l != down)[0];

		if (j == 0) {
			down = findConnections(light).filter(l => l != up && l != right)[0];
			if (down) grid.push([ down ]);
			if (i == 0) grid[0].push(findConnections(light).filter(l => l != grid[1][0])[0]);
		} else {
			if (down) grid[i + 1].push(down);
			if (right) grid[i].push(right);
		}
	}
}
const mid = Math.floor(grid.length / 2);
console.log(grid[mid][mid]);