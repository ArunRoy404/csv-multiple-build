import fs from 'fs'
import path from 'path'
import csv from 'csv-parser'
import { execSync } from 'child_process'


fs.createReadStream('./website.csv').pipe(csv()).on('data', (row) => {
    const data = { ...row }

    const buildPath = path.join('build', data.domain)
    fs.mkdirSync(buildPath, { recursive: true })

    fs.cpSync('./template-react', buildPath, { recursive: true })
    const heading = `${["Quick", "Fast", "Speedy"][Math.floor(Math.random() * 3)]} delivery service in dhaka.`
    data.heading = heading
    const content = `const content = ${JSON.stringify(data, null, 4)} 
    export { content }`

    fs.writeFileSync(path.join(buildPath, 'src', 'content', 'content.js'), content)

    execSync(`npm i`, { cwd: buildPath, stdio: 'inherit' })
})