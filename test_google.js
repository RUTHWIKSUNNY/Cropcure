import Parser from 'rss-parser';

const parser = new Parser({
    headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
    }
});

const FEED_URL = 'https://news.google.com/rss/search?q=Indian+Agriculture&hl=en-IN&gl=IN&ceid=IN:en';

async function testRSS() {
    try {
        console.log(`Fetching ${FEED_URL}...`);
        const feed = await parser.parseURL(FEED_URL);
        console.log(`Success! Found ${feed.items.length} items from Google News.`);
        if (feed.items.length > 0) {
            console.log('First Item:', feed.items[0].title);
            console.log('Link:', feed.items[0].link);
        }
    } catch (err) {
        console.error(`Failed to fetch:`, err.message);
    }
}

testRSS();
