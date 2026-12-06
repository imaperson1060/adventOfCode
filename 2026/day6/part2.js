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

const corner = Object.keys(connections).find(key => connections[key].length + Object.values(connections).filter(lights => lights.includes(key)).length == 2);
const findConnections = light => (connections[light] || []).concat(Object.keys(connections).filter(lights => connections[lights].includes(light)));
const findCommonIntersection = (a, b, n) => findConnections(a).find(light => light != n && findConnections(b).includes(light)); // finds intersection of a and b, excluding n

const grid = [ [ corner ] ], positions = new Array(3), expectedPositions = [ [ 47, 30 ], [ 29, 59 ] ];
for (let i = 0; i < grid.length; i++) {
	for (let j = 0; j < grid[0].length; j++) {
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

		if (light <= 2) positions[light - 1] = [ i, j ];
		if (light == 2026) positions[2] = [ i, j ];
	}
}

/*
 * I solved this in Desmos! https://www.desmos.com/calculator/fnuhyzywex
 * Not sure why we're given three coordinates, I was able to solve it with two
 * First, I graphed the slopes between the first two points (expected and observed)
 * Then, I immediately noticed that the slopes formed perpendicular lines, which means that the observed points only need to be rotated 90° to line up
 * So I solved for the X-intersection of the two lines, and used that to find the Y-coordinate as well, which gave me a point to rotate around
 * Rotations in 2d work by first translating to the origin, then doing (a, b) -> (b, -a), then translating back to the original point
 * So now that p2026 is rotated, it lies on a parallel vector to the actual p2026
 * To find the offset, I also rotated p1 and applied its offset to p2026, which gave me the final answer
 */

const [ p1, p2, p2026 ] = positions;
const [ o1, o2 ] = expectedPositions;
const m1 = (o2[1] - o1[1]) / (o2[0] - o1[0]), m2 = (p2[1] - p1[1]) / (p2[0] - p1[0]);
const b1 = o1[1] - m1 * o1[0], b2 = p1[1] - m2 * p1[0];

const intersection = [ (b2 - b1) / (m1 - m2) ]; // okay, I cheated and Googled how to solve this programmatically, but at least I learned some new math!
intersection.push(m1 * intersection[0] + b1); // seriously, why did none of my teachers ever cover this method of solving intersections with big numbers

let Tp1 = p1;
for (let i = 0; i < 2; i++) Tp1[i] -= intersection[i];
Tp1 = [ Tp1[1], -Tp1[0] ];
for (let i = 0; i < 2; i++) Tp1[i] += intersection[i];
const offset = [ o1[0] - Tp1[0], o1[1] - Tp1[1] ];

let Tp2026 = p2026;
for (let i = 0; i < 2; i++) Tp2026[i] -= intersection[i];
Tp2026 = [ Tp2026[1], -Tp2026[0] ];
for (let i = 0; i < 2; i++) Tp2026[i] += intersection[i];
for (let i = 0; i < 2; i++) Tp2026[i] += offset[i];
console.log(Tp2026);
