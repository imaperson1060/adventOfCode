// https://adventofcode.com/2026/day/4
// imaperson1060

const input = require("fs").readFileSync("./input.txt", "utf-8").split(/\r?\n/g);

const colors = "roygbiv";
const instructions = [];
input.forEach(line => {
	for (let i = 1; i < line.length; i++) {
		const match = line.substring(0, i); // say i = 2, "rgb"
		const rest = line.substring(i); // "rgbrgb"
		let good = false;
		if (match.includes("?")) {
			let positions = [];
			for (let j = 0; j < match.length; j++) if (match[j] == "?") positions.push(j);
			let permutations = generatePermutations(positions.length); // yuck, bruteforce
			for (let j = 0; j < permutations.length; j++) {
				let p = permutations[j]; // need to do this instead of foreach so return works
				let newMatch = match.split("");
				positions.forEach((pos, i) => newMatch[pos] = p[i]);
				newMatch = newMatch.join("");
				if (checkMatch(newMatch, rest)) good = true;
				if (good) return instructions.push(newMatch);
			}
		} else if (checkMatch(match, rest)) good = true;
		if (good) return instructions.push(match);
	}
	instructions.push(line);
});
console.log(instructions.map(i => i.length).reduce((a, b) => a + b, 0));

function generatePermutations(count, prefix = "") {
	if (count == 1) return colors.split("").map(c => prefix + c);
	else return colors.split("").map(c => generatePermutations(count - 1, prefix + c)).flat();
}
function checkMatch(match, rest) {
	for (let i = 0; i < rest.length; i++) {
		// check rest[0] = match[0 % 3], rest[1] = match[1 % 3], rest[2] = match[2 % 3], rest[3] = match[3 % 3], ...
		// 3 = match.length
		if (rest[i] != match[i % match.length] && rest[i] != "?") return false;
	}
	return true;
}