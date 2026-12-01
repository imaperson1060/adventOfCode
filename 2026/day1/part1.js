// https://adventofcode.com/2026/day/1
// imaperson1060

const input = require("fs").readFileSync("./input.txt", "utf-8").split(/\r?\n/g).map(n => +n);

let mostCommon = {};
input.forEach(n => {
	if (mostCommon[n]) mostCommon[n]++;
	else mostCommon[n] = 1;
});
mostCommon = Object.keys(mostCommon).sort((a, b) => +mostCommon[a] > +mostCommon[b] ? -1 : 1);

console.log(+mostCommon[0] * +mostCommon[1] * +mostCommon[2]);
