# 🌤️ 날씨 앱 (Weather App)

WeatherAPI.com을 사용한 실시간 날씨 정보 웹 애플리케이션입니다.

![Weather App](https://img.shields.io/badge/Weather-API-blue) ![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white) ![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white) ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)

## ✨ 주요 기능

- 🌍 **다국어 도시명 지원**: 한글(서울, 부산) 및 영어(Seoul, Busan) 도시명 검색
- 🌡️ **실시간 날씨 정보**: 현재 온도, 체감온도, 습도, 풍속, 기압
- 🎨 **모던한 UI/UX**: 반응형 디자인과 부드러운 애니메이션
- 🌤️ **날씨 아이콘**: Font Awesome을 사용한 직관적인 날씨 표시
- 📱 **모바일 친화적**: 모든 디바이스에서 최적화된 경험
- 🌙 **다크 모드 지원**: 시스템 설정에 따른 자동 테마 전환

## 🚀 시작하기

### 1. API 키 발급

1. [WeatherAPI.com](https://www.weatherapi.com/my/)에 가입
2. 무료 API 키 발급 (월 1,000,000 요청 무료)
3. `script.js` 파일에서 API 키 설정:

```javascript
const API_KEY = 'YOUR_API_KEY_HERE'; // 여기에 실제 API 키 입력
```

### 2. 파일 구조

```
weather/
├── index.html          # 메인 HTML 파일
├── style.css           # 스타일시트
├── script.js           # JavaScript 로직
└── README.md           # 프로젝트 설명서
```

### 3. 실행 방법

#### 방법 1: 로컬 서버 사용 (권장)
```bash
# Python 3가 설치된 경우
python -m http.server 8000

# Node.js가 설치된 경우
npx http-server

# Live Server 확장 (VS Code)
# index.html 우클릭 → "Open with Live Server"
```

#### 방법 2: 직접 열기
- `index.html` 파일을 브라우저에서 직접 열기
- ⚠️ CORS 정책으로 인해 일부 기능이 제한될 수 있습니다

## 🎯 사용법

### 도시 검색
- 검색창에 도시명 입력
- **한글**: 서울, 부산, 대구, 인천, 광주, 대전, 울산, 제주
- **영어**: Seoul, Busan, Daegu, Incheon, Gwangju, Daejeon, Ulsan, Jeju
- **국제 도시**: New York, London, Tokyo, Paris, Beijing, Sydney

### 키보드 단축키
- `Enter`: 검색 실행
- `Esc`: 검색창 포커스 해제

## 📊 표시 정보

| 항목 | 설명 | 단위 |
|------|------|------|
| 현재 온도 | 실시간 기온 | °C |
| 체감 온도 | 체감 기온 | °C |
| 습도 | 대기 중 수증기 비율 | % |
| 풍속 | 바람의 속도 | km/h |
| 기압 | 대기압 | mb |

## 🎨 UI/UX 특징

### 디자인
- **그라데이션 배경**: 보라색-파란색 그라데이션
- **글래스모피즘**: 반투명 카드 디자인
- **부드러운 애니메이션**: 호버 효과와 전환 애니메이션
- **반응형 레이아웃**: 모바일, 태블릿, 데스크톱 최적화

### 색상 팔레트
```css
Primary: #667eea (보라-파랑)
Secondary: #764ba2 (보라)
Accent: #ffd700 (금색)
Text: #333 (다크 그레이)
Background: Linear gradient
```

## 🔧 기술 스택

- **HTML5**: 시맨틱 마크업
- **CSS3**: Flexbox, Grid, 애니메이션
- **JavaScript (ES6+)**: Async/Await, Fetch API
- **Font Awesome**: 아이콘
- **WeatherAPI.com**: 날씨 데이터

## 📱 반응형 디자인

### 브레이크포인트
- **모바일**: < 600px
- **태블릿**: 600px - 1024px
- **데스크톱**: > 1024px

### 모바일 최적화
- 터치 친화적 버튼 크기
- 세로 레이아웃 최적화
- 빠른 로딩 속도

## 🌐 브라우저 지원

| 브라우저 | 버전 | 지원 |
|----------|------|------|
| Chrome | 60+ | ✅ |
| Firefox | 55+ | ✅ |
| Safari | 12+ | ✅ |
| Edge | 79+ | ✅ |

## 🐛 문제 해결

### 자주 발생하는 문제

#### 1. API 키 오류
```
에러: API 키가 유효하지 않습니다
해결: WeatherAPI.com에서 새로운 API 키 발급
```

#### 2. CORS 오류
```
에러: Access to fetch at '...' from origin 'null' has been blocked
해결: 로컬 서버 사용 (python -m http.server 8000)
```

#### 3. 도시를 찾을 수 없음
```
에러: 도시를 찾을 수 없습니다
해결: 정확한 도시명 입력 (예: "서울", "Seoul")
```

### 디버깅 방법

1. **개발자 도구 열기**: F12
2. **Console 탭 확인**: 에러 메시지 확인
3. **Network 탭 확인**: API 요청 상태 확인

## 🔄 업데이트 로그

### v1.0.0 (2024-01-XX)
- ✨ 초기 버전 릴리스
- 🌍 한글/영어 도시명 지원
- 📱 반응형 디자인
- 🎨 모던 UI/UX

## 📄 라이선스

이 프로젝트는 MIT 라이선스 하에 배포됩니다.

## 🤝 기여하기

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📞 지원

문제가 발생하거나 질문이 있으시면:

- 📧 이메일: [your-email@example.com]
- 🐛 이슈: [GitHub Issues](https://github.com/your-username/weather-app/issues)
- 📖 문서: [WeatherAPI.com Docs](https://www.weatherapi.com/docs/)

## 🙏 감사의 말

- [WeatherAPI.com](https://www.weatherapi.com/) - 날씨 데이터 제공
- [Font Awesome](https://fontawesome.com/) - 아이콘 제공
- [Google Fonts](https://fonts.google.com/) - 웹폰트 제공

---

⭐ 이 프로젝트가 도움이 되었다면 Star를 눌러주세요!
