// https://adventofcode.com/2026/day/9
// imaperson1060

const input = require("fs").readFileSync("./input.txt", "utf-8").split(/\r?\n/g);

const traces = {
	"|": {
		requiredDirections: [ [ -1, 0 ], [ 1, 0 ] ], // connects above and below
		validConnections: [ ".|F7", ".|LJ" ], // what CAN be in those directions
		nullDirections: [ [ 0, -1 ], [ 0, 1 ] ], // where it CAN'T connect: left and right
		nullConnections: [ ".#|7J", ".#|FL" ], // what CAN be in those directions
		price: 2
	},
	"-": {
		requiredDirections: [ [ 0, -1 ], [ 0, 1 ] ], // connects left and right
		validConnections: [ ".-FL", ".-7J" ],
		nullDirections: [ [ -1, 0 ], [ 1, 0 ] ], // doesn't connect up and down
		nullConnections: [ ".#-LJ", ".#-F7" ],
		price: 3
	},
	"F": {
		requiredDirections: [ [ 0, 1 ], [ 1, 0 ] ], // connects to the right and below
		validConnections: [ ".-7J", ".|LJ" ],
		nullDirections: [ [ -1, 0 ], [ 0, -1 ] ], // doesn't connect up and left
		nullConnections: [ ".#-LJ", ".#|7J" ],
		price: 5
	},
	"7": {
		requiredDirections: [ [ 0, -1 ], [ 1, 0 ] ], // to the left and below
		validConnections: [ ".-FL", ".|LJ" ],
		nullDirections: [ [ -1, 0 ], [ 0, 1 ] ], // doesn't connect up and right
		nullConnections: [ ".#-LJ", ".#|FL" ],
		price: 7
	},
	"L": {
		requiredDirections: [ [ -1, 0 ], [ 0, 1 ] ], // above and to the right
		validConnections: [ ".|F7", ".-7J" ],
		nullDirections: [ [ 1, 0 ], [ 0, -1 ] ], // doesn't connect below and left
		nullConnections: [ ".#-F7", ".#|7J" ],
		price: 11
	},
	"J": {
		requiredDirections: [ [ -1, 0 ], [ 0, -1 ] ], // above and to the left
		validConnections: [ ".|F7", ".-FL" ],
		nullDirections: [ [ 1, 0 ], [ 0, 1 ] ], // doesn't connect below and right
		nullConnections: [ ".#-F7", ".#|FL" ],
		price: 13
	}
};

const grid = [ "", ...input.map(line => [ "|", ...line.split(""), "|" ]), "" ];
grid[0] = Array(grid[1].length).fill("-");
grid[grid.length - 1] = Array(grid[1].length).fill("-");

let changes;
do {
	changes = 0;
	for (let i = 0; i < grid.length; i++) {
		for (let j = 0; j < grid[i].length; j++) {
			if (grid[i][j] != ".") continue;
			let availableTrace, valid = false;
			for (const [ trace, traceInfo ] of Object.entries(traces)) {
				if (
					traceInfo.requiredDirections.every(([ dy, dx ], k) => traceInfo.validConnections[k].includes(grid[i + dy]?.[j + dx])) && // both connection directions have valid connectors
					traceInfo.nullDirections.every(([ dy, dx ], k) => traceInfo.nullConnections[k].includes(grid[i + dy]?.[j + dx])) // both null directions do not have invalid connectors
				) {
					valid = !availableTrace;
					availableTrace = trace;
				}
			}
			if (valid) {
				grid[i][j] = availableTrace;
				changes++;
			}
		}
	}
} while (changes);

let total = 0;
for (let i = 1; i < grid.length - 1; i++) {
	for (let j = 1; j < grid[i].length - 1; j++) {
		let cell = grid[i][j];
		if (cell == ".") continue;
		let base = traces[cell]?.price || 0;
		total += base * (1 + (i - 1) + 1000 * (j - 1));
	}
}
console.log(total);