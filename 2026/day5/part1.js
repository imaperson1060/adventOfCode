// https://adventofcode.com/2026/day/5
// imaperson1060

const input = require("fs").readFileSync("./input.txt", "utf-8").split(" ").map(x => x.substring(1, x.length - 1));

let unique = new Set();

for (let i = 0; i <= 3; i++) {
	let permutations = generatePermutations(i);
	permutations.forEach(buttons => {
		let display = 0;
		buttons.forEach(button => display = pressButton(display, button));
		unique.add(display);
	});
}
console.log([...unique].reduce((a, b) => a + b, 0));

// spent at least 30 minutes on just this function :(
function generatePermutations(count) {
	if (count == 0) return [[]];
	if (count == 1) return input.map(b => [ b ]);
	else return input.flatMap(b => generatePermutations(count - 1).map(p => [ b, ...p ]));
}

function pressButton(display, button) {
	switch (button.charAt(0)) {
		case "*": return display * +button.substring(1) > 9999 ? display : display * +button.substring(1);
		case "/": return Math.floor(display / +button.substring(1));
		case "o": return display.toString(8).length <= 4 ? +display.toString(8) : display;
		case "b": return Math.floor(display / 10);
		default:
			if (button.includes("->")) return +display.toString().replaceAll(...button.split("->"));
			else return display >= 1000 ? display : display * 10 + +button;
	}
}