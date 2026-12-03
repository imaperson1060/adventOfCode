// https://adventofcode.com/2026/day/3
// imaperson1060

const input = require("fs").readFileSync("./input.txt", "utf-8").split(/\r?\n/g).map(line => line.split(""));

const trees = [];
for (let i = 0; i < input.length; i++)
	for (let j = 0; j < input[i].length; j++)
		if (input[i][j] == "#") trees.push({ i, j });

/*
 *	.A...
 *	....B
 *	.....
 *	C....
 *	...D.
 */

let squares = 0;
while (trees.length) {
	const { i, j } = trees.shift();
	trees.forEach(tree => {
		const distanceX = tree.j - j; // distance A to B
		const distanceY = tree.i - i;
		if (
			trees.find(tree => tree.i == i + distanceX && tree.j == j - distanceY) && // C
			trees.find(tree => tree.i == i + distanceX + distanceY && tree.j == j - distanceY + distanceX) // D (relative to C)
		) squares++; // holy crap i can't believe this worked?? super slow though lol - also this was first try and i didn't even need to log anything
	});
}
console.log(squares);