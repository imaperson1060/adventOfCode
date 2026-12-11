// https://adventofcode.com/2026/day/11
// imaperson1060

const input = require("fs").readFileSync("./input.txt", "utf-8").split(/\r?\n/g);

const instructions = input.map(line => {
	line = line.split(" ");
	return {
		type: line[5] ? "c" : "e", // type = [c]onditional or [e]xecute
		instruction: line[2] == "acc" ? "+" : "-",
		value: line[2] == "acc" ? line[4] : line[2],
		condition: { operator: line[7], value: line[8] }
	}
});

let acc = 410;
const operators = { "<": (a, b) => a < b, ">": (a, b) => a > b };
instructions.forEach(x => {
	if (x.type == "e") return x.instruction == "+" ? (acc += +x.value) : (acc = x.value - acc);
	if (operators[x.condition.operator](acc, +x.condition.value)) return x.instruction == "+" ? (acc += +x.value) : (acc = x.value - acc);
});
console.log(acc);
console.log(test(410))

function test(accc) {
	let acc = accc;
	instructions.forEach(x => {
		if (x.type == "e") return x.instruction == "+" ? (acc += +x.value) : (acc = x.value - acc);
		if (operators[x.condition.operator](acc, +x.condition.value)) return x.instruction == "+" ? (acc += +x.value) : (acc = x.value - acc);
	});
	return acc;
}