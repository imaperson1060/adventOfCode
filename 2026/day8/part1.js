// https://adventofcode.com/2026/day/8
// imaperson1060

const input = require("fs").readFileSync("./input.txt", "utf-8").split(/\r?\n/g);

let seed = input[0].split(":")[1].trim(),
	start = +input[1].split(":")[1].trim(),
	length = +input[2].split(":")[1].trim();

let step = 1;
while (seed.length < start + length) {
	seed += seed.substring(step - 1, 2 * step - 1).split("").reverse().join("");
	step++;
}
console.log(seed.substring(start - 1, start + length - 1));