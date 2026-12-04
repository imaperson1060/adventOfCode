// https://adventofcode.com/2026/day/4
// imaperson1060

const input = require("fs").readFileSync("./input.txt", "utf-8").split(/\r?\n/g).join("");

for (let i = 1; i < input.length; i++) {
	/*
	 * smarter way of doing this than bruteforce
	 * rro???g?g?????r?
     * ??????g???yy?v?o
     * ???vb?g???y??v?o
     * r????r?o????????
     * r??v?r
	 * i = 16 for size 16
	 * j = 0 means check the 0th index of each split, or 0, 16, 32, ...
	 */
	let good = true;
	for (let j = 0; j < i; j++) {
		let toMatch = "?";
		for (let k = j; k < input.length; k += i) { // j, j + i, j + 2i, ...
			// all of these must be the same, so we only need to check against the first non-?
			if (toMatch == "?" && input[k] != "?") toMatch = input[k];
			else if (input[k] != "?" && input[k] != toMatch) {
				good = false;
				break;
			}
		}
	}
	if (good) return console.log(i);
}