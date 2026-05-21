import { buildSchema } from 'graphql';

export const schema = buildSchema(`
  type City {
    id: Int!
    name: String!
    country: String!
    country_code: String!
    latitude: Float!
    longitude: Float!
    population: Int
    timezone: String
    admin1: String
  }

  type DailyForecast {
    date: String!
    weatherCode: Int!
    tempMax: Float!
    tempMin: Float!
    precipitationSum: Float!
    windSpeedMax: Float!
    precipitationProbabilityMax: Int!
  }

  type Forecast {
    city: String!
    latitude: Float!
    longitude: Float!
    daily: [DailyForecast!]!
  }

  type Query {
    searchCities(query: String!, count: Int): [City!]!
    forecast(latitude: Float!, longitude: Float!, cityName: String!): Forecast!
  }
`);
