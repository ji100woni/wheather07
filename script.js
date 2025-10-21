// WeatherAPI.com API 키 (실제 사용시 본인의 API 키로 교체하세요)
const API_KEY = 'f4ac87ec166341eba6a53545252110';
const API_URL = 'https://api.weatherapi.com/v1/current.json';

// DOM 요소들
const cityInput = document.getElementById('cityInput');
const searchBtn = document.getElementById('searchBtn');
const loading = document.getElementById('loading');
const weatherInfo = document.getElementById('weatherInfo');
const error = document.getElementById('error');
const errorMessage = document.getElementById('errorMessage');

// 날씨 정보 표시 요소들
const cityName = document.getElementById('cityName');
const country = document.getElementById('country');
const temp = document.getElementById('temp');
const weatherIcon = document.getElementById('weatherIcon');
const weatherDesc = document.getElementById('weatherDesc');
const feelsLike = document.getElementById('feelsLike');
const humidity = document.getElementById('humidity');
const windSpeed = document.getElementById('windSpeed');
const pressure = document.getElementById('pressure');

// 이벤트 리스너
searchBtn.addEventListener('click', searchWeather);
cityInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        searchWeather();
    }
});

// 기본 도시로 서울 설정 (한글/영어 모두 가능)
window.addEventListener('load', function() {
    console.log('페이지 로드됨, API 키:', API_KEY);
    if (checkApiKey()) {
        searchWeatherByCity('서울');
    }
});

// 날씨 검색 함수
async function searchWeather() {
    const city = cityInput.value.trim();
    if (!city) {
        showError('도시명을 입력해주세요.');
        return;
    }
    
    await searchWeatherByCity(city);
}

// 도시명으로 날씨 검색
async function searchWeatherByCity(city) {
    showLoading();
    
    try {
        // 도시명을 URL 인코딩하여 API 호출 (한글/영어 모두 지원)
        const encodedCity = encodeURIComponent(city);
        const url = `${API_URL}?key=${API_KEY}&q=${encodedCity}&aqi=no`;
        
        console.log('API 요청 URL:', url); // 디버깅용
        
        const response = await fetch(url);
        
        console.log('응답 상태:', response.status); // 디버깅용
        
        if (!response.ok) {
            const errorData = await response.json().catch(() => ({}));
            console.log('에러 데이터:', errorData); // 디버깅용
            
            if (response.status === 400) {
                throw new Error('도시를 찾을 수 없습니다. 올바른 도시명을 입력해주세요.\n(예: 서울, 부산, Seoul, Busan)');
            } else if (response.status === 401) {
                throw new Error('API 키가 유효하지 않습니다. API 키를 확인해주세요.');
            } else if (response.status === 403) {
                throw new Error('API 사용량을 초과했습니다. 잠시 후 다시 시도해주세요.');
            } else {
                throw new Error(`날씨 정보를 가져올 수 없습니다. (상태코드: ${response.status})`);
            }
        }
        
        const data = await response.json();
        console.log('받은 데이터:', data); // 디버깅용
        displayWeather(data);
        
    } catch (err) {
        console.error('에러 발생:', err); // 디버깅용
        showError(err.message);
    }
}

// 로딩 상태 표시
function showLoading() {
    loading.style.display = 'flex';
    weatherInfo.style.display = 'none';
    error.style.display = 'none';
}

// 에러 메시지 표시
function showError(message) {
    loading.style.display = 'none';
    weatherInfo.style.display = 'none';
    error.style.display = 'flex';
    errorMessage.textContent = message;
}

// 날씨 정보 표시
function displayWeather(data) {
    loading.style.display = 'none';
    error.style.display = 'none';
    weatherInfo.style.display = 'block';
    
    // 기본 정보
    cityName.textContent = data.location.name;
    country.textContent = data.location.country;
    temp.textContent = Math.round(data.current.temp_c);
    weatherDesc.textContent = data.current.condition.text;
    
    // 날씨 아이콘 설정
    setWeatherIcon(data.current.condition.code, data.current.is_day);
    
    // 상세 정보
    feelsLike.textContent = Math.round(data.current.feelslike_c) + '°C';
    humidity.textContent = data.current.humidity + '%';
    windSpeed.textContent = data.current.wind_kph + ' km/h';
    pressure.textContent = data.current.pressure_mb + ' mb';
    
    // 입력 필드 초기화
    cityInput.value = '';
}

// 날씨 아이콘 설정
function setWeatherIcon(code, isDay) {
    const iconMap = {
        // 맑음
        1000: isDay ? 'fas fa-sun' : 'fas fa-moon',
        
        // 구름
        1003: isDay ? 'fas fa-cloud-sun' : 'fas fa-cloud-moon',
        1006: 'fas fa-cloud',
        1009: 'fas fa-cloud',
        
        // 비
        1063: 'fas fa-cloud-rain',
        1183: 'fas fa-cloud-rain',
        1186: 'fas fa-cloud-rain',
        1189: 'fas fa-cloud-rain',
        1192: 'fas fa-cloud-rain',
        1195: 'fas fa-cloud-rain',
        1201: 'fas fa-cloud-rain',
        1204: 'fas fa-cloud-sleet',
        1207: 'fas fa-cloud-sleet',
        1210: 'fas fa-cloud-snow',
        1213: 'fas fa-cloud-snow',
        1216: 'fas fa-cloud-snow',
        1219: 'fas fa-cloud-snow',
        1222: 'fas fa-cloud-snow',
        1225: 'fas fa-cloud-snow',
        1237: 'fas fa-icicles',
        1240: 'fas fa-cloud-rain',
        1243: 'fas fa-cloud-rain',
        1246: 'fas fa-cloud-rain',
        1249: 'fas fa-cloud-sleet',
        1252: 'fas fa-cloud-sleet',
        1255: 'fas fa-cloud-snow',
        1258: 'fas fa-cloud-snow',
        1261: 'fas fa-icicles',
        1264: 'fas fa-icicles',
        
        // 천둥
        1087: 'fas fa-bolt',
        1273: 'fas fa-bolt',
        1276: 'fas fa-bolt',
        1279: 'fas fa-bolt',
        1282: 'fas fa-bolt'
    };
    
    const iconClass = iconMap[code] || (isDay ? 'fas fa-sun' : 'fas fa-moon');
    weatherIcon.className = iconClass;
}

// 위치 기반 날씨 검색 (선택사항)
function getCurrentLocation() {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            function(position) {
                const lat = position.coords.latitude;
                const lon = position.coords.longitude;
                searchWeatherByCity(`${lat},${lon}`);
            },
            function(error) {
                console.error('위치 정보를 가져올 수 없습니다:', error);
                showError('위치 정보에 접근할 수 없습니다. 도시명을 직접 입력해주세요.');
            }
        );
    } else {
        showError('이 브라우저는 위치 서비스를 지원하지 않습니다.');
    }
}

// API 키 확인 함수
function checkApiKey() {
    if (API_KEY === 'YOUR_API_KEY_HERE' || !API_KEY || API_KEY.length < 10) {
        showError('API 키를 설정해주세요. WeatherAPI.com에서 무료 API 키를 발급받으세요.');
        return false;
    }
    return true;
}

// 초기화 시 API 키 확인
if (!checkApiKey()) {
    showError('API 키를 설정해주세요. WeatherAPI.com에서 무료 API 키를 발급받으세요.');
}

