import Parser from 'rss-parser';

const parser = new Parser({
    headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36',
        'Accept': 'application/rss+xml, text/xml, */*'
    }
});

const FEEDS = [
    { url: 'https://www.thehindu.com/sci-tech/agriculture/feeder/default.rss', type: 'news', source: 'The Hindu' },
    { url: 'https://www.business-standard.com/rss/industry/agriculture-11910.rss', type: 'news', source: 'Business Standard' },
    { url: 'https://timesofindia.indiatimes.com/rssfeeds/4719161.cms', type: 'news', source: 'Times of India' }
];

async function testRSS() {
    console.log('Testing Indian RSS Feeds with Headers...');
    for (const feedInfo of FEEDS) {
        try {
            console.log(`Fetching ${feedInfo.url}...`);
            const feed = await parser.parseURL(feedInfo.url);
            console.log(`Success! Found ${feed.items.length} items from ${feedInfo.source}.`);
            if (feed.items.length > 0) {
                console.log('First Item:', feed.items[0].title);
            }
        } catch (err) {
            console.error(`Failed to fetch ${feedInfo.url}:`, err.message);
        }
    }
}

testRSS();
