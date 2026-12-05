// https://adventofcode.com/2026/day/5
// imaperson1060

const input = require("fs").readFileSync("./input.txt", "utf-8").split(" ").map(x => x.substring(1, x.length - 1));

let display = 0, unique = new Set();
const functions = {
	"A": a => display = display * 10 + a,
	"*A": a => display *= a,
	"/A": a => display = Math.floor(display / a),
	"A->B": (a, b) => display = +display.toString().replaceAll(a, b),
	"oct": _ => display = +display.toString(8),
	"bksp": _ => display = Math.floor(display / 10)
}

for (let i = 0; i <= 3; i++) {
	let permutations = generatePermutations(i);
	permutations.forEach(buttons => {
		buttons.forEach(button => {
			switch (button.charAt(0)) {
				case "*":
					functions["*A"](+button.substring(1));
					break;
				case "/":
					functions["/A"](+button.substring(1));
					break;
				case "o":
					functions["oct"]();
					break;
				case "b":
					functions["bksp"]();
					break;
				default:
					if (button.includes("->")) functions["A->B"](...button.split("->"));
					else functions["A"](+button);
			}
		});
		unique.add(display);
		display = 0;
	});
}
console.log([...unique].reduce((a, b) => a + b, 0));

// spent at least 30 minutes on just this function :(
function generatePermutations(count) {
	if (count == 0) return [[]];
	if (count == 1) return input.map(b => [ b ]);
	else return input.flatMap(b => generatePermutations(count - 1).map(p => [ b, ...p ]));
}