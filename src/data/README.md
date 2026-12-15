# KwanKura election data starter

Copy the four directories into `src/data/` in the React project.

- `elections/electivePositions.json`: six elected offices and their electoral levels.
- `geography/counties.json`: 47 Kenyan counties with standard three-digit county codes.
- Constituencies, wards and polling stations: intentionally empty pending an authoritative current dataset.
- Candidate nominations: intentionally empty pending official verification.
- Results: intentionally empty; never invent 2027 vote totals.
- Markets: fictional, virtual-money demonstration only.

## Geography hierarchy

Country -> County -> Constituency -> Ward -> Polling station.

For each contest, identify the electoral scope:
- President: national (one contest, with lower-level reporting breakdowns).
- Governor, Senator, Woman Representative: county.
- Member of National Assembly: constituency.
- Member of County Assembly: ward.

Do not treat all results as county contests. Presidential constituency tallies are transmitted to the national tallying centre under the prescribed process.

## Import example

```ts
import positions from './data/elections/electivePositions.json';
import counties from './data/geography/counties.json';
```

## Source references

- IEBC Handbook on Elective Positions: https://www.iebc.or.ke/uploads/resources/wNa7w1TbBm.pdf
- IEBC Elections (General) Amendment Regulations 2017: https://www.iebc.or.ke/uploads/resources/o8K6y0Co5S.pdf
- IEBC election information: https://www.iebc.or.ke/election/?ppns

Before production, confirm geography, candidate lists, polling stations, and results with current IEBC publications and retain source metadata.
