# MBA Learning: India for GD and PI

An interactive map of India for MBA group discussions and personal interviews. Click any state or union territory to see who governs it, how its people live, what it makes and grows, and what a panel might ask about it.

![The map with Maharashtra selected](docs/screenshot.png)

## What is inside

- **Map** of all 28 states and 8 union territories. Colour it by who governs, human development or economy size.
- **State profiles**: capital, history, places, cities, leaders, sportspersons, products, economic centres, exports, crops, issues, climate, disasters, assembly structure, latest election result and practice questions.
- **India page**: history, Parliament, office holders, parties, elections, economy, exports, HDI, issues, farming, climate, disasters, sport and coming events.
- **Daily news panel**: up to ten big stories, refreshed once a day from The Hindu, The Indian Express, The Times of India, Hindustan Times, The Economic Times and BBC News. Every headline links to the publisher.
- **Practice card** with a 90 second timer. Light and dark themes.

## Run it locally

You need Node.js 20.9 or newer.

```bash
git clone https://github.com/shashamun845/mba-learning-gdpi-india.git
cd mba-learning-gdpi-india
npm install
npm run dev
```

Open http://localhost:3000. No keys are needed.

Checks: `npm test`, `npm run typecheck`, `npm run lint`, `npm run build`.

## Keep the facts fresh

The news updates itself. Everything else is plain data that you edit by hand:

| What changed | File |
| --- | --- |
| Chief ministers, governors, seats, election results | `data/current.ts` |
| A state's history, places, people, products, issues | `data/states/` |
| National leaders, parties, economy, events | `data/national.ts` |

Change `AS_OF` in `data/current.ts` when you recheck the facts. Pull requests with a source link are welcome.

## Daily news

`/api/news` reads public RSS feeds, groups reports about the same story, drops soft news and caches the result for a day. Only the headline, link, source and time are kept. On Vercel, a cron job in `vercel.json` refreshes it at about 6 am IST. Set a random `CRON_SECRET` environment variable in Vercel to turn that job on.

## Visitor count

The footer shows how many unique visitors the site has had. Each browser is counted once, using a cookie that only says it has been counted. The total is kept by [Abacus](https://abacus.jasoncameron.dev), a free counter service that only our server talks to. Set `COUNTER_KEY` to a long random string in production to turn it on. Without it, the footer leaves the count out.

The site also uses [Vercel Web Analytics](https://vercel.com/docs/analytics), which is free of cookies and shows the site owner which pages people read. It only runs on Vercel.

## Sources and limits

- Sources are linked under each section on the site. They include the Election Commission, PIB, MoSPI, UNDP report summaries, newspapers and Wikipedia.
- Population and literacy are from Census 2011, the last completed census. State HDI is a 2023 series and is not comparable with India's national figure.
- Map shapes come from [india-states.geojson](https://github.com/mraxays/india-states.geojson) by Akshay Shinde (MIT), then simplified. The line between Ladakh and Jammu and Kashmir is schematic. The map is a study aid and not a legal boundary reference.
- Check important facts before you quote them in an interview.

## Built with

Next.js, React, TypeScript and Tailwind CSS.

## Author

Made by [Shashwat Mundada](https://www.linkedin.com/in/shashwat-mundada/). Released under the [MIT License](LICENSE).
