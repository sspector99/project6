const fs = require("fs");
const path = require("path");

let games = [];
const gamesDir = "M:/Games";
const minSize = 1 * 1024 * 1024;
const JUNK_EXE =
	/(unins|setup|redist|vcredist|dxsetup|crash|report|helper|update|config|ueprereq|unitycrashhandler)/i;
let exeMatches = {};

function findExes(dir, depth = 0) {
	if (depth > 3) return [];

	for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
		const entryPath = path.join(dir, entry.name);

		if (entry.isDirectory()) {
			findExes(entryPath, exeMatches, depth + 1);
		} else if (entry.isFile() && entry.name.toLowerCase().endsWith(".exe")) {
			if (!JUNK_EXE.test(entry.name)) {
				const relativePath = path.relative(gamesDir, entryPath);
				const gameFolder = relativePath.split(path.sep)[0];
				const gameFolderNormalised = gameFolder
					.toLowerCase()
					.replace(/\.exe$/i, "")
					.replace(/[^a-z0-9]/g, "");
				const size = fs.statSync(entryPath).size;
				const data = {
					path: entryPath,
					file: entry.name,
					game: gameFolderNormalised,
					size,
				};

				if (!exeMatches[gameFolderNormalised])
					exeMatches[gameFolderNormalised] = [];
				exeMatches[gameFolderNormalised].push(data);
			}
		}
	}
	return exeMatches;
}

const foundGames = findExes(gamesDir);
//console.log(foundGames);

for (const el in foundGames) {
	if (foundGames[el].length > 1) {
		console.log(foundGames[el]);
	}
}

//console.log(findExes(gamesDir).cyberpunk2077);
