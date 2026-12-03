// https://adventofcode.com/2026/day/3
// imaperson1060

const input = require("fs").readFileSync("./input.txt", "utf-8").split(/\r?\n/g).map(line => line.split(""));

const trees = [];
for (let i = 0; i < input.length; i++)
	for (let j = 0; j < input[i].length; j++)
		if (input[i][j] == "#") trees.push({ i, j });

let squares = 0;
while (trees.length) {
	const { i, j } = trees.shift();
	const sameCol = trees.filter(tree => tree.i == i).map(tree => tree.j - j);
	const sameRow = trees.filter(tree => tree.j == j).map(tree => tree.i - i);
	sameCol.forEach(x => {
		if (sameRow.includes(x))
			if (trees.find(tree => tree.i == i + x && tree.j == j + x)) squares++;
	});
}
console.log(squares);