const fs = require("node:fs");

const gamesDir = "M:/Games";

const installedGames = fs.readdirSync(gamesDir);

// async function searchGame(title) {
// 	try {
// 		const response = await fetch(
// 			`https://www.steamgriddb.com/api/v2/search/autocomplete/${encodeURIComponent(title)}`,
// 			{
// 				headers: {
// 					Authorization: "Bearer 9f7ac4a2e509276c8989cef1a9045004",
// 				},
// 			},
// 		);

// 		if (!response.ok) {
// 			console.log("API error", response.status);
// 			return null;
// 		}

// 		const data = await response.json();
// 		console.log(data.data[0]);

// 		return data;
// 	} catch (error) {
// 		console.log("error", error);
// 		return null;
// 	}
// }

// searchGame(installedGames[0]);

console.log(installedGames);
