const puppeteer = require("puppeteer");
const Event = require("../models/Event");

async function scrapeEvents() {
  const browser = await puppeteer.launch({ headless: true });
  const page = await browser.newPage();

  await page.goto("https://www.eventbrite.com.au/d/australia--sydney/events/", {
    waitUntil: "networkidle2"
  });

  const events = await page.evaluate(() => {
    const data = [];
    const cards = document.querySelectorAll("a");

    cards.forEach(card => {
      const title = card.innerText;
      const link = card.href;

      if (title && link && link.includes("/e/")) {
        data.push({
          title: title.trim(),
          originalUrl: link
        });
      }
    });

    return data.slice(0, 20); // first 20 only
  });

  for (let ev of events) {
  const existing = await Event.findOne({ originalUrl: ev.originalUrl });

  if (!existing) {
    await Event.create({
      ...ev,
      source: "Eventbrite",
      status: "new",
      lastScrapedAt: new Date()
    });
    console.log("New Event:", ev.title);
  } else {
    if (existing.title !== ev.title) {
      existing.title = ev.title;
      existing.status = "updated";
      existing.lastScrapedAt = new Date();
      await existing.save();
      console.log("Updated Event:", ev.title);
    }
  }
}
const scrapedUrls = events.map(e => e.originalUrl);

const allEvents = await Event.find({ source: "Eventbrite" });

for (let dbEvent of allEvents) {
  if (!scrapedUrls.includes(dbEvent.originalUrl)) {
    dbEvent.status = "inactive";
    await dbEvent.save();
    console.log("Marked Inactive:", dbEvent.title);
  }
}

  await browser.close();
  console.log("Scraping Done");
}

module.exports = scrapeEvents;