const fs = require('fs');
const https = require('https');

const datasetPath = '../dataset/recipes.json';
const recipes = JSON.parse(fs.readFileSync(datasetPath, 'utf8'));

async function fetchWikiImage(title) {
    return new Promise((resolve) => {
        const query = encodeURIComponent(title + " indian food");
        const url = `https://en.wikipedia.org/w/api.php?action=query&format=json&generator=search&gsrnamespace=0&gsrlimit=1&gsrsearch=${query}&prop=pageimages&pithumbsize=1000`;
        
        https.get(url, { headers: { 'User-Agent': 'Mozilla/5.0' } }, (res) => {
            let data = '';
            res.on('data', chunk => data += chunk);
            res.on('end', () => {
                try {
                    const parsed = JSON.parse(data);
                    if (parsed.query && parsed.query.pages) {
                        const pages = parsed.query.pages;
                        const pageId = Object.keys(pages)[0];
                        if (pages[pageId].thumbnail) {
                            resolve(pages[pageId].thumbnail.source);
                            return;
                        }
                    }
                } catch(e) {}
                resolve(null);
            });
        }).on('error', () => resolve(null));
    });
}

(async () => {
    let replaced = 0;
    for (let recipe of recipes) {
        console.log(`Fetching image for: ${recipe.title}`);
        let img = await fetchWikiImage(recipe.title);
        if (!img) {
            img = await fetchWikiImage(recipe.title.split(' ')[0]);
        }
        if (img) {
            recipe.image = img;
            replaced++;
            console.log(` -> Found: ${img}`);
        } else {
            console.log(` -> Used default.`);
        }
    }
    
    fs.writeFileSync(datasetPath, JSON.stringify(recipes, null, 2), 'utf8');
    console.log(`Successfully replaced ${replaced}/${recipes.length} images.`);
})();
