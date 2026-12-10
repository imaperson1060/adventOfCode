// https://adventofcode.com/2026/day/10
// imaperson1060

const input = require("fs").readFileSync("./input.txt", "utf-8").split(/\r?\n/g);
const regions = [ [] ];
input.forEach(line => {
	if (line == "") regions.push([]);
	else regions[regions.length - 1].push(line);
});

const directions = [ [ 1, 0 ], [ -1, 0 ], [ 0, 1 ], [ 0, -1 ] ];
let instructions = 1;
regions.forEach(maze => {
	let starts = [], total = 0;
	for (let i = 0; i < maze.length; i++)
		for (let j = 0; j < maze[i].length; j++)
			if (maze[i][j] == "@") starts.push([i, j]);

	const getAvailableDirections = (pos, cameFrom) => directions.filter(dir => maze[pos[0] + dir[0]]?.[pos[1] + dir[1]] != "#" && (cameFrom ? !cameFrom.every((d, k) => d == -dir[k]) : true));
	starts.forEach(start => {
		let pos = [...start], direction, decisions = [], steps = 0;
		do {
			const availableDirections = getAvailableDirections(pos, direction);

			if (availableDirections.length == 1) direction = availableDirections[0];
			else if (!direction || availableDirections.length > 1) {
				decisions.push(availableDirections.map(dir => ({
					pos: [...pos],
					steps,
					newDirection: dir,
					invalid: false,
					active: false
				})));
				const d = decisions[decisions.length - 1][0];
				d.active = true;
				direction = d.newDirection;
			} else {
				const getLastDecision = () => decisions[decisions.length - 1];
				const prev = getLastDecision().find(d => d.active)
				prev.invalid = true, prev.active = false;

				let nextDecision;
				while (!nextDecision) {
					nextDecision = getLastDecision().find(d => !d.invalid);
					if (!nextDecision) {
						decisions.pop();
						const prev = getLastDecision().find(d => d.active);
						prev.invalid = true, prev.active = false;
					}
				}
				nextDecision.active = true;
				pos = nextDecision.pos;
				direction = nextDecision.newDirection;
				steps = nextDecision.steps;
			}

			steps++;
			pos = [ pos[0] + direction[0], pos[1] + direction[1] ];
		} while (maze[pos[0]][pos[1]] != "S");
		total += steps;
	});
	instructions *= total;
});

console.log(instructions);