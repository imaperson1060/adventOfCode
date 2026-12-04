// https://adventofcode.com/2026/day/4
// imaperson1060

const input = require("fs").readFileSync("./input.txt", "utf-8").split(/\r?\n/g);

let instructions = 0;
input.forEach(line => {
	let good = true;
	for (let i = 1; i < line.length; i++) {
		good = true;
		for (let j = 0; j < i; j++) {
			let toMatch = "?";
			for (let k = j; k < line.length; k += i) {
				if (toMatch == "?" && line[k] != "?") toMatch = line[k];
				else if (line[k] != "?" && line[k] != toMatch) {
					good = false;
					break;
				}
			}
		}
		if (good) return instructions += i;
	}
	if (!good) instructions += line.length;
});
console.log(instructions);