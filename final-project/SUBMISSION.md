# Final Project submission: TravelTogether (Team 23)

Submitted by **Rajabbaev Nazarbek** · Student ID 202637334 · K0126002 Web Programming, Gachon University

This folder is a copy of my team's final project, published on my own GitHub Pages so it can be checked
from my homework page. The project itself is unchanged: every file is the same as in the team repository
(copied from `muso081/Travel`, commit `d7bba4f`, 7 Dec 2026). Only this `SUBMISSION.md` file was added.

## Team (from PROJECT_NOTES.md)
| Member | Student ID | GitHub | Built |
| --- | --- | --- | --- |
| Muhammadmuso | 202637351 | muso081 | Explore and destination details, plans, admin page, accounts and database (Supabase), redesign, languages, GitHub Pages setup |
| Bisyorbek | 202537259 | bisyorbek2006 | First Itinerary and Packing pages, first home page |
| Nazarbek | 202637334 | rajabbaevnazarbek21-glitch | First Budget page, logo |

## Links
| What | Link |
| --- | --- |
| Live site (team) | https://muso081.github.io/Travel/ |
| Live site (my copy) | https://rajabbaevnazarbek21-glitch.github.io/web-programming/final-project/ |
| Source code (team repository) | https://github.com/muso081/Travel |
| Source code (my copy) | https://github.com/rajabbaevnazarbek21-glitch/web-programming/tree/main/final-project |
| Backend source code | [`database.sql`](database.sql): Supabase (PostgreSQL) tables, sign-up trigger and row-level security. The pages reach it directly with `fetch` through Supabase's REST API (see `CLOUD_CONFIG` in each page script); there is no separate server. |
| Final project data | Database design: [`database.sql`](database.sql). Built-in data: 18 destinations with sample daily costs and plans in `destinations.js`, photos in `photos/`. Each planning page can export and import its data as JSON. |
| Proposal | https://rajabbaevnazarbek21-glitch.github.io/web-programming/final-project/proposal/ |
| Presentation | [`proposal/TravelTogether_Presentation.pdf`](proposal/TravelTogether_Presentation.pdf) · [`.pptx`](proposal/TravelTogether_Presentation.pptx) |

Note: trips saved in the browser are stored per website address, so a trip created on the team site
does not appear on this copy. Logging in with an account works on both, because both use the same database.
