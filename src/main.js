/**
 * JavaScript 11일차
 * (도전) 오늘 뭐 입지?
 *
 * 요구사항
 * - fetch()를 사용하여 OPEN API에 GET 요청을 보내주세요.
 * - GET 요청으로 받은 Response에서 날씨와 온도를 받아와주세요.
 * - 날씨와 온도에 따라 다른 옷을 추천해주세요.
 *
 * 사용 API 주소
 * 'https://api.open-meteo.com/v1/forecast?latitude=37.5665&longitude=126.9780&current_weather=true'
 */

import './style.css';
import WeatherCode from './WeatherCode.json'; // 날씨 코드 변환용 객체

// DOM에 내용을 추가하는 함수
const writeWeatherText = (weather, temperature, recommendation) => {
  // DOM에 추가하는 코드
  const weatherContainer = document.querySelector('#weather');
  weatherContainer.innerText = `🌡️ 온도: ${temperature}℃
  🌤️ 날씨: ${weather}`;
  const recommendationClothes = document.querySelector('#recommend');
  recommendationClothes.innerText = `추천 옷차림${recommendation}`;
};
const getClothingRecommendation = (temperature) => {
  if (temperature >= 28) return '반팔, 반바지, 시원한 옷';
  if (temperature >= 20) return '긴팔 티셔츠, 면바지';
  if (temperature >= 12) return '자켓, 가디건, 후드티';
  if (temperature >= 5) return '코트, 니트, 스타킹, 기모 바지';
  return '패딩 목도리 장갑 꼭 착용!';
};
async function getWeather() {
  // 1. 여기에 fetch를 사용하여 날씨 정보를 받아아 weatherData 변수에 저장해보세요.
  try {
    const response = await fetch(
      'https://api.open-meteo.com/v1/forecast?latitude=37.5665&longitude=126.9780&current_weather=true'
    );
    const weatherData = await response.json();
    const {
      current_weather: { weathercode, temperature },
    } = weatherData;
    const weatherText = WeatherCode[weathercode];
    const recommendation = getClothingRecommendation(temperature, weatherText);

    writeWeatherText(WeatherCode[weathercode], temperature, recommendation);

    // 이 곳에 추천하는 내용과 DOM 요소에 추가하는 내용을 추가해주세요.
  } catch (e) {
    // 2. try-catch문을 사용하여 에러 처리를 추가 해보세요.
    console.error('🚨 API 오류 발생!', e);
    const weatherContainer = document.querySelector('#weather');
    weatherContainer.innerText = '❌ 날씨 정보를 불러오지 못했습니다.';
  }
}

getWeather();
