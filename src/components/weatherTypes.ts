export type WeatherTheme = 'winter' | 'rain' | 'spring' | 'autumn';

export function detectSeasonFromDate(date: Date = new Date()): WeatherTheme {
  const month = date.getMonth(); // 0 = Jan ... 11 = Dec
  if (month === 10 || month === 11 || month === 0 || month === 1) {
    return 'winter';
  }
  if (month >= 2 && month <= 4) {
    return 'spring';
  }
  if (month >= 5 && month <= 8) {
    return 'rain';
  }
  return 'autumn';
}
