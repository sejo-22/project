export function getWeatherDescription(code: number): string {
  const wmoCodes: Record<number, string> = {
    0: 'Clear sky',
    1: 'Mainly clear',
    2: 'Partly cloudy',
    3: 'Overcast',
    45: 'Fog',
    48: 'Depositing rime fog',
    51: 'Light drizzle',
    53: 'Moderate drizzle',
    55: 'Dense drizzle',
    56: 'Light freezing drizzle',
    57: 'Dense freezing drizzle',
    61: 'Light rain',
    63: 'Moderate rain',
    65: 'Heavy rain',
    66: 'Light freezing rain',
    67: 'Heavy freezing rain',
    71: 'Light snow',
    73: 'Moderate snow',
    75: 'Heavy snow',
    77: 'Snow grains',
    80: 'Light rain showers',
    81: 'Moderate rain showers',
    82: 'Violent rain showers',
    85: 'Light snow showers',
    86: 'Heavy snow showers',
    95: 'Thunderstorm',
    96: 'Thunderstorm with light hail',
    99: 'Thunderstorm with heavy hail'
  };
  return wmoCodes[code] || 'Unknown conditions';
}

export function getBackgroundGradient(code: number, isDay: number): string {
  if (isDay === 0) {
    return 'from-slate-900 via-indigo-950 to-slate-900'; // Night
  }

  if (code === 0 || code === 1) {
    return 'from-sky-400 via-blue-400 to-sky-200'; // Clear day
  }
  if (code === 2 || code === 3) {
    return 'from-slate-300 via-gray-300 to-slate-400'; // Cloudy
  }
  if (code >= 45 && code <= 48) {
    return 'from-gray-300 via-slate-400 to-gray-500'; // Fog
  }
  if (code >= 51 && code <= 67 || code >= 80 && code <= 82) {
    return 'from-slate-600 via-slate-500 to-slate-700'; // Rain
  }
  if (code >= 71 && code <= 77 || code === 85 || code === 86) {
    return 'from-blue-100 via-white to-sky-100'; // Snow
  }
  if (code >= 95) {
    return 'from-gray-800 via-slate-800 to-gray-900'; // Thunderstorm
  }

  return 'from-sky-400 via-blue-400 to-sky-200'; // Default fallback
}

export function formatTemp(temp: number, unit: 'C' | 'F'): number {
  if (unit === 'F') {
    return Math.round(temp * 9 / 5 + 32);
  }
  return Math.round(temp);
}

export function formatDate(dateString: string): string {
  const date = new Date(dateString);
  // Adjust for timezone issues by using UTC methods if needed,
  // but Open-Meteo returns YYYY-MM-DD which parses to UTC midnight.
  // We'll add a safe timezone offset to ensure it displays the correct day.
  const userTimezoneOffset = date.getTimezoneOffset() * 60000;
  const localDate = new Date(date.getTime() + userTimezoneOffset);

  return new Intl.DateTimeFormat('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric'
  }).format(localDate);
}

export function getShortDayName(dateString: string): string {
  const date = new Date(dateString);
  const userTimezoneOffset = date.getTimezoneOffset() * 60000;
  const localDate = new Date(date.getTime() + userTimezoneOffset);

  return new Intl.DateTimeFormat('en-US', {
    weekday: 'short'
  }).format(localDate);
}