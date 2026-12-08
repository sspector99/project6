const fs = require('fs')
const path = require('path');

let games =[]
const gamesDir = 'M:/Games'
const minSize = 1 * 1024 * 1024
const JUNK_EXE = /(unins|setup|redist|vcredist|dxsetup|crash|report|helper|update|config|ueprereq|unitycrashhandler)/i;

function findExes(dir, depth=0) {
    if (depth > 3) return [];
    let exeMatches = [];

    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const entryPath = path.join(dir, entry.name);

        if (entry.isDirectory()) {
            exeMatches = exeMatches.concat(findExes(entryPath, depth+1))
        } else if (entry.isFile() && entry.name.toLowerCase().endsWith('.exe')) {
            if (!JUNK_EXE.test(entry.name)) {
                const relativePath = path.relative(gamesDir, entryPath)
                const gameFolder = relativePath.split(path.sep)[0]

                const size = fs.statSync(entryPath).size

                // const exeFile = entry.name
                // const exeNormalised = exeFile.toLowerCase().replace(/\.exe$/i, '').replace(/[^a-z0-9]/g, '')
                // const gameFolderNormalised = gameFolder.toLowerCase().replace(/\.exe$/i, '').replace(/[^a-z0-9]/g, '')
                // const isMatched = gameFolderNormalised.includes(exeNormalised)

                exeMatches.push({ path: entryPath, file: entry.name, game: gameFolder, size })
            }
        }
    }
    return exeMatches
}

//for (i=0; i>=findExes(gamesDir).length)

//games.push(findExes(gamesDir))

console.log(findExes(gamesDir))