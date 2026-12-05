// https://adventofcode.com/2026/day/5
// imaperson1060

const input = require("fs").readFileSync("./input.txt", "utf-8").split(" ").map(x => x.substring(1, x.length - 1));

let unique = new Set();
function pressButtons(display = 0) {
	let newValues = new Set();
	input.forEach(button => {
		let result = pressButton(display, button);
		if (result != display && !unique.has(result)) {
			unique.add(result);
			newValues.add(result);
		}
	});
	newValues.forEach(value => pressButtons(value));
}
pressButtons();
console.log([...unique].reduce((a, b) => a + b, 0));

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

// Originally I wanted to make a tree structure to represent buttons. When pressing a button doesn't change the display, end that branch.
// Also, if a branch arrives at a number alredy seen, end that branch.
/*
 *	function pressButtons(display = 0) {
 *		input.forEach(button => {
 *			let result = pressButton(display, button);
 *			if (result != display && !unique.has(result)) {
 *				unique.add(result);
 *				pressButtons(result);
 *			}
 *		});
 *	}
 */
// However, that crashed instantly because the tree was too big. I realized that this was because the first branch would never end, since it wasn't running all possible operations synchronously.
// So this approach runs all possible operations, and then picks out only the unique ones to continue with. It finishes instantly.