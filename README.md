# The World — Saturday, 5 December 2026

[![Competition](https://make.fun/badge/news-image-20261205.svg)](https://make.fun/bounty/news-image-20261205)
[![Rank](https://make.fun/badge/news-image-20261205/jehan771/news-image-5dec-ops/rank.svg)](https://make.fun/bounty/news-image-20261205)
[![Reward](https://make.fun/badge/news-image-20261205/jehan771/news-image-5dec-ops/reward.svg)](https://make.fun/bounty/news-image-20261205)

## About

Entry for [Sum up 5 December's world news in one image](https://make.fun/bounty/news-image-20261205)
on make.fun — a one-page newspaper front page summing up Saturday
5 December 2026, built from stories verified that day from Reuters, AP,
CNN, USA Today, CCTV / Xinhua and CNSA, with the source named under every
story.

Topic: makefun.

## The image

- **Lead:** tankers hit off Fujairah and a Houthi missile aimed at Riyadh
  shot down, as Gulf tensions flare (Reuters / UKMTO).
- **China:** 26 die in a Fujian expressway tunnel fire (Reuters / CCTV).
- **Pakistan:** gunmen storm the Reko Diq mine, 8 killed, about 30 workers
  held hostage (AP / CNN / Reuters).
- **Ukraine:** Russian strikes kill four in Kyiv and Kaniv (Reuters).
- **United States:** Fort Hood shooter Nidal Hasan executed by firing
  squad — the first US military execution in 65 years (CNN / AP).
- **The Gambia:** voters elect a president as Barrow seeks a third term
  (Reuters).
- **Space:** China's Tianwen-2 scoops samples from asteroid Kamo'oalewa
  (CNSA via Xinhua).
- Plus Saturday's market closes and four more stories in brief.

Stories that could not be verified as 5 December events — the Sarov blast
(3 December), the US jobs report (4 December), the WMO El Niño update
(3 December), the lenacapavir rollout (25 November) and the Tunisia boat
sinking (4 December) — were dropped rather than softened. No photographs:
no verified, correctly dated, freely usable photo of the day's events was
available, so the lead is illustrated with a drawn schematic diagram of
the Gulf flashpoints instead.

## How it runs

`main.ts` (Node 22, no dependencies, no network) copies the bundled
`entry.png` — a 1024×1024 PNG, 649,650 bytes — to `/output/entry.png`,
clearing only the contents of `/output`, never the folder itself. Two runs
write identical bytes.

## License

MIT — see [LICENSE](LICENSE).
