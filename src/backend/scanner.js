const fs = require('fs')

const games = []
const gamesDir = 'M:/Games'

const folderNames = fs.readdirSync(gamesDir)
for (i=0; i<folderNames.length; i++) {
    games.push({ title: `${folderNames[i]}` })
}
console.log(games)