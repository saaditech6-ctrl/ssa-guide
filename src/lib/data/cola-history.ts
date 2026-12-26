






export interface ColaRow {
  
  year: number;
  
  percent: number;
}

export const COLA_SERIES: readonly ColaRow[] = [
  { year: 1975, percent: 8.0 },
  { year: 1976, percent: 6.4 },
  { year: 1977, percent: 5.9 },
  { year: 1978, percent: 6.5 },
  { year: 1979, percent: 9.9 },
  { year: 1980, percent: 14.3 },
  { year: 1981, percent: 11.2 },
  { year: 1982, percent: 7.4 },
  { year: 1983, percent: 3.5 },
  { year: 1984, percent: 3.5 },
  { year: 1985, percent: 3.1 },
  { year: 1986, percent: 1.3 },
  { year: 1987, percent: 4.2 },
  { year: 1988, percent: 4.0 },
  { year: 1989, percent: 4.7 },
  { year: 1990, percent: 5.4 },
  { year: 1991, percent: 3.7 },
  { year: 1992, percent: 3.0 },
  { year: 1993, percent: 2.6 },
  { year: 1994, percent: 2.8 },
  { year: 1995, percent: 2.6 },
  { year: 1996, percent: 2.9 },
  { year: 1997, percent: 2.1 },
  { year: 1998, percent: 1.3 },
  { year: 1999, percent: 2.5 },
  { year: 2000, percent: 3.5 },
  { year: 2001, percent: 2.6 },
  { year: 2002, percent: 1.4 },
  { year: 2003, percent: 2.1 },
  { year: 2004, percent: 2.7 },
  { year: 2005, percent: 4.1 },
  { year: 2006, percent: 3.3 },
  { year: 2007, percent: 2.3 },
  { year: 2008, percent: 5.8 },
  { year: 2009, percent: 0.0 },
  { year: 2010, percent: 0.0 },
  { year: 2011, percent: 3.6 },
  { year: 2012, percent: 1.7 },
  { year: 2013, percent: 1.5 },
  { year: 2014, percent: 1.7 },
  { year: 2015, percent: 0.0 },
  { year: 2016, percent: 0.3 },
  { year: 2017, percent: 2.0 },
  { year: 2018, percent: 2.8 },
  { year: 2019, percent: 1.6 },
  { year: 2020, percent: 1.3 },
  { year: 2021, percent: 5.9 },
  { year: 2022, percent: 8.7 },
  { year: 2023, percent: 3.2 },
  { year: 2024, percent: 2.5 },
  { year: 2025, percent: 2.8 },
  { year: 2026, percent: 3.6 },
];


export function firstPaidYear(row: ColaRow): number {
  return row.year <= 1982 ? row.year : row.year + 1;
}
