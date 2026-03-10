const { ApifyClient } = require('apify-client');

const client = new ApifyClient({ token: process.env.APIFY_TOKEN });

async function runPipeline() {
    console.log('Starting E-commerce Competitive Intelligence...');

    // Run amazon-reviews-scraper
    console.log('Running amazon-reviews-scraper...');
    const amazon_reviews_scraper_run = await client.actor('junipr/amazon-reviews-scraper').call({});
    const amazon_reviews_scraper_data = await client.dataset(amazon_reviews_scraper_run.defaultDatasetId).listItems();
    console.log(`amazon-reviews-scraper returned ${amazon_reviews_scraper_data.items.length} results`);

    // Run price-comparison
    console.log('Running price-comparison...');
    const price_comparison_run = await client.actor('junipr/price-comparison').call({});
    const price_comparison_data = await client.dataset(price_comparison_run.defaultDatasetId).listItems();
    console.log(`price-comparison returned ${price_comparison_data.items.length} results`);

    // Run google-shopping-scraper
    console.log('Running google-shopping-scraper...');
    const google_shopping_scraper_run = await client.actor('junipr/google-shopping-scraper').call({});
    const google_shopping_scraper_data = await client.dataset(google_shopping_scraper_run.defaultDatasetId).listItems();
    console.log(`google-shopping-scraper returned ${google_shopping_scraper_data.items.length} results`);

    console.log('Pipeline complete.');
}

runPipeline().catch(console.error);
