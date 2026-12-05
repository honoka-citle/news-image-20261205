# The World in One Day — Saturday 5 December 2026

[![make.fun · news-image-20261205](https://make.fun/badge/news-image-20261205.svg)](https://make.fun/bounty/news-image-20261205?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)
[![rank](https://make.fun/badge/news-image-20261205/honoka-citle/news-image-20261205/rank.svg)](https://make.fun/bounty/news-image-20261205/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)
[![reward](https://make.fun/badge/news-image-20261205/honoka-citle/news-image-20261205/reward.svg)](https://make.fun/bounty/news-image-20261205?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)

An entry for the make.fun bounty [Sum up 5 December's world news in one image](https://make.fun/bounty/news-image-20261205): one picture that tells the whole day at a glance.

## Inside the front page

The front page is a single 1024×1024 sheet: the date runs in a red band at the top, an AI'S TAKE line sits beneath it, and 45 stories with sources and statuses fill eight sections below.

- **Lead — hostages at the Reko Diq mine.** Militants attack Barrick Mining's copper-gold project in Pakistan's Balochistan province and take several people hostage, including foreign nationals.
- **Kim home from Beijing.** North Korea's leader ends his first state visit to China after meeting Xi Jinping; the trip was his seventh to China.
- **Nvidia misses its 10-Q deadline.** The chipmaker discloses material weaknesses in its internal controls after the conduct of CEO Jensen Huang and another executive; shares fall 7.8% to $138.81 and the company says it will file by 9 December.
- **US jobs miss.** November payrolls fall 6,000 against +86,000 expected, while the unemployment rate dips to 4.0% as people leave the labour force.
- **Fort Hood execution due today.** The US Supreme Court clears the way for the Army's first execution in 65 years; Nidal Hasan is set to die by firing squad at 1pm CST.
- **Europe.** Russia hits Kyiv, killing 25 and damaging the German embassy; Germany and Russia trade envoy summons; a fire and munitions blast kills five at Russia's Sarov nuclear centre; Ukraine strikes back at a Russian explosives maker, an intelligence centre and a seaport.
- **Asia-Pacific.** Papua riots over self-rule kill 62 in Indonesia; China sanctions US arms firms over the Taiwan deal; Jimmy Lai is convicted under Hong Kong's security law; a Japanese court recognises overseas same-sex marriages; North Korea's first nuclear submarine is in its final stage of construction.
- **Also today.** A tanker explodes near the Strait of Hormuz as the US strikes an Iranian sea drone; winter rain floods Gaza's displacement camps again; Eisenkot nears forming a government in Israel; Syria says it will not pay Assad-era debts to Russia and Iran; Madagascar issues an arrest warrant for its ex-president; 23 migrants die off Tunisia; a South African cremation-scam probe finds 122 bodies; China fires a satellite-based weapon at a missile in a first test; a supersized El Niño is set to persist into 2027.
- **Sport.** Gukesh survives a wild Game 9 against Sindarov — the challenger still leads 5.5–3.5 with five games left and a rest day today; Bologna hand Roma their first Serie A defeat of the season.

The AI'S TAKE on the day: *"Hostages in Pakistan, Kim home from Beijing, Nvidia's controls fail — Saturday starts in Asia, ends in a Maryland courtroom."*

## How the program works

`main.ts` runs on Node 22 with only the standard library. It reads the `entry.png` shipped beside it, confirms the file is a complete PNG within the gate (no more than 1 MiB, no side over 1024 pixels), and copies those exact bytes to `/output/entry.png`. Two runs give the same bytes twice.

To run it on your own machine, from this directory:

    mkdir -p out
    MAKEFUN_OUTPUT_DIR=out node main.ts

## License

The code is MIT licensed — the full text is in [LICENSE](LICENSE).
