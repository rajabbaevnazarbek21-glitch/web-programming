// AUTO-GENERATED from src/weatherCodes.js (JSX converted to React.createElement). Edit the file in src/.
"use strict";
// weatherCodes.js — turns Open-Meteo's WMO weather code into words + an emoji
// Rajabbaev Nazarbek · 202637334
function wmo(text, dayIcon, nightIcon) {
    return { text, day: dayIcon, night: nightIcon || dayIcon };
}
const WEATHER_CODES = {
    0: wmo("Clear sky", "☀️", "🌙"),
    1: wmo("Mainly clear", "🌤️", "🌙"),
    2: wmo("Partly cloudy", "⛅", "☁️"),
    3: wmo("Overcast", "☁️"),
    45: wmo("Fog", "🌫️"),
    48: wmo("Freezing fog", "🌫️"),
    51: wmo("Light drizzle", "🌦️", "🌧️"),
    53: wmo("Drizzle", "🌦️", "🌧️"),
    55: wmo("Heavy drizzle", "🌧️"),
    56: wmo("Light freezing drizzle", "🌧️"),
    57: wmo("Heavy freezing drizzle", "🌧️"),
    61: wmo("Light rain", "🌦️", "🌧️"),
    63: wmo("Rain", "🌧️"),
    65: wmo("Heavy rain", "🌧️"),
    66: wmo("Light freezing rain", "🌧️"),
    67: wmo("Heavy freezing rain", "🌧️"),
    71: wmo("Light snowfall", "🌨️"),
    73: wmo("Snowfall", "🌨️"),
    75: wmo("Heavy snowfall", "❄️"),
    77: wmo("Snow grains", "🌨️"),
    80: wmo("Light rain showers", "🌦️", "🌧️"),
    81: wmo("Rain showers", "🌧️"),
    82: wmo("Violent rain showers", "⛈️"),
    85: wmo("Light snow showers", "🌨️"),
    86: wmo("Heavy snow showers", "❄️"),
    95: wmo("Thunderstorm", "⛈️"),
    96: wmo("Thunderstorm with light hail", "⛈️"),
    99: wmo("Thunderstorm with heavy hail", "⛈️"),
};
// codes used by the "what to wear" advice
const RAIN_CODES = [51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 80, 81, 82, 95, 96, 99];
const SNOW_CODES = [71, 73, 75, 77, 85, 86];
function describeWeather(code, isDay) {
    const entry = WEATHER_CODES[code];
    if (!entry)
        return { text: "Unknown weather (code " + code + ")", icon: "❔" };
    return { text: entry.text, icon: isDay ? entry.day : entry.night };
}
