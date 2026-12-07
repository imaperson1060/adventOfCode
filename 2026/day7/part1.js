// https://adventofcode.com/2026/day/7
// imaperson1060

const input = require("fs").readFileSync("./input.txt", "utf-8").split(/\r?\n/g);

let positions = {}, queue = [...input];
while (queue.length) {
	const q = [...queue];
	queue = [];
	q.forEach(line => {
		const parts = line.split(" "), name = parts[0];
		switch (parts[2]) {
			case "at":
				positions[name] = parts[3].split(",").map(Number);
				break;
			case "between":
				const between = [ parts[3], parts[5] ];
				if (between.every(n => positions[n])) positions[name] = positions[between[0]].map((x, i) => (x + positions[between[1]][i]) / 2);
				else queue.push(line);
				break;
			default:
				const offset = parts[2].split(",").map(Number), from = parts[4];
				if (positions[from]) positions[name] = positions[from].map((x, i) => x + offset[i]);
				else queue.push(line);
		}
	});
	if (positions["SHOVEL"]) break;
}
console.log(positions["SHOVEL"]);


// A better way of solving it that I found while trying part 2
const locations = {};
input.forEach(line => {
	const parts = line.split(" "), name = parts[0];
	switch (parts[2]) {
		case "at":
			locations[name] = { location: "exact", position: parts[3].split(",").map(Number) };
			break;
		case "between":
			locations[name] = { location: "between", between: [ parts[3], parts[5] ] };
			break;
		default:
			locations[name] = { location: "offset", offset: parts[2].split(",").map(Number), from: parts[4] };
	}
});
/**
 * "X is at (15394,14579)" -> X = (15394,14579)
 * "X is between A and B" -> X = (A + B) / 2
 * "X is -86,+95 from A" -> X = A + (-86,+95)
 */
const equations = {};
Object.keys(locations).forEach(name => {
	const l = locations[name];
	if (l.location == "exact") equations[name] = () => l.position;
	if (l.location == "between") equations[name] = () => {
		const between = [ equations[l.between[0]], equations[l.between[1]] ];
		return between[0]().map((x, i) => (x + between[1]()[i]) / 2);
	}
	if (l.location == "offset") equations[name] = () => {
		const from = equations[l.from]();
		return from.map((x, i) => x + l.offset[i]);
	}
});
console.log(equations["SHOVEL"]());