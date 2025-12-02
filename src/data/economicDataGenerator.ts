import { EconomicIndicator, TimeSeriesData } from '@/types'

export const generateEconomicData = (years: number = 10): EconomicIndicator[] => {
  const data: EconomicIndicator[] = []
  const startDate = new Date()
  startDate.setFullYear(startDate.getFullYear() - years)

  let gdp = 20000
  let unemployment = 5
  let inflation = 2
  let interestRate = 2

  for (let i = 0; i < years * 4; i++) {
    const date = new Date(startDate)
    date.setMonth(date.getMonth() + i * 3)

    // GDP growth with some volatility
    gdp = gdp * (1 + (0.005 + Math.random() * 0.01))

    // Unemployment with cyclical pattern
    unemployment = 3 + 5 * Math.sin(i / 8) + Math.random() * 0.5

    // Inflation with trend
    inflation = Math.max(0, 2 + Math.sin(i / 6) * 2 + Math.random() * 0.5)

    // Interest rate following inflation
    interestRate = Math.max(0, inflation * 0.8 + Math.random() * 0.3)

    data.push({
      date,
      gdp: Math.round(gdp),
      unemployment: Math.round(unemployment * 10) / 10,
      inflation: Math.round(inflation * 100) / 100,
      interestRate: Math.round(interestRate * 100) / 100,
    })
  }

  return data
}

export const generateGDPStory = (): TimeSeriesData[] => {
  const data: TimeSeriesData[] = []
  const startYear = 1980
  const endYear = 2024
  let gdp = 2862

  for (let year = startYear; year <= endYear; year++) {
    const date = new Date(year, 0, 1)
    // Approximate US GDP growth with some historical events
    let growthRate = 0.03

    // Recessions
    if (year >= 2008 && year <= 2009) growthRate = -0.02
    if (year === 2020) growthRate = -0.035
    if (year >= 1990 && year <= 1991) growthRate = 0.005

    gdp = gdp * (1 + growthRate + Math.random() * 0.01)

    data.push({
      date,
      value: Math.round(gdp),
    })
  }

  return data
}

export const generateInflationStory = (): TimeSeriesData[] => {
  const data: TimeSeriesData[] = []
  const startYear = 1970
  const endYear = 2024

  for (let year = startYear; year <= endYear; year++) {
    const date = new Date(year, 0, 1)
    let inflation: number

    // Historical approximations
    if (year >= 1970 && year <= 1980) {
      inflation = 5 + Math.random() * 8
    } else if (year >= 1981 && year <= 1990) {
      inflation = 3 + Math.random() * 3
    } else if (year >= 1991 && year <= 2020) {
      inflation = 1.5 + Math.random() * 1.5
    } else if (year >= 2021 && year <= 2023) {
      inflation = 4 + Math.random() * 4
    } else {
      inflation = 2 + Math.random() * 1
    }

    data.push({
      date,
      value: Math.round(inflation * 100) / 100,
    })
  }

  return data
}

export const generateUnemploymentStory = (): TimeSeriesData[] => {
  const data: TimeSeriesData[] = []
  const startYear = 2000
  const endYear = 2024

  for (let year = startYear; year <= endYear; year++) {
    for (let month = 0; month < 12; month++) {
      const date = new Date(year, month, 1)
      let unemployment: number

      if (year >= 2008 && year <= 2010) {
        unemployment = 8 + Math.random() * 2
      } else if (year === 2020) {
        unemployment = month < 3 ? 3.5 : month < 6 ? 13 : 8 + Math.random() * 2
      } else if (year >= 2021 && year <= 2024) {
        unemployment = 3.5 + Math.random() * 1
      } else {
        unemployment = 4.5 + Math.random() * 1.5
      }

      data.push({
        date,
        value: Math.round(unemployment * 10) / 10,
      })
    }
  }

  return data
}
