const { PurgeCSS } = require('purgecss')
const fs = require('fs')

async function main() {
    const results = await new PurgeCSS().purge({
        content: ['./index.html', './src/**/*.{vue,js,ts,jsx,tsx}'],
        css: ['./dist/assets/*.css'],
        rejected: true,
    })

    for (const result of results) {
        const report = {
            file: result.file,
            removedSelectors: result.rejected || [],
            outputBytes: Buffer.byteLength(result.css, 'utf8'),
        }

        fs.writeFileSync(
            'css-audit.json',
            JSON.stringify(report, null, 2)
        )
        console.log(`Report written for ${result.file}`)
    }
}

main()