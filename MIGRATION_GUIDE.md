# Expo 마이그레이션 가이드

## 변경 사항 요약

### 1. 버전 업그레이드
- React Native: `0.74.3` → `0.82.0`
- React: `18.2.0` → `19.1.1`
- React Navigation: `6.x` → `7.x`
- Zustand: `4.5.4` → `5.0.2`

### 2. Expo 통합
- Expo SDK 54 추가
- 기존 React Navigation 구조 유지
- 모든 기존 코드 컨벤션 유지

### 3. TypeScript 개선
- 모든 컴포넌트에 타입 추가
- Navigation 타입 안전성 강화
- Axios interceptor 타입 추가

## 설치 및 실행

### 1. 의존성 설치

```bash
# 기존 node_modules 삭제 (선택사항)
rm -rf node_modules

# 패키지 설치
npm install
```

### 2. iOS 설정 (Mac 전용)

```bash
# CocoaPods 설치 (처음 실행 시)
cd ios
pod install
cd ..
```

### 3. 개발 서버 실행

```bash
npm start
```

QR 코드가 표시되면:
- iOS: Expo Go 앱으로 QR 코드 스캔
- Android: Expo Go 앱으로 QR 코드 스캔
- 또는 터미널에서 `i` (iOS) 또는 `a` (Android) 입력

### 4. 네이티브 빌드 실행

처음 실행하거나 네이티브 의존성이 변경된 경우:

```bash
# iOS
npm run ios

# Android
npm run android
```

## 주요 변경 파일

### 수정된 파일
- `package.json` - 모든 의존성 업데이트
- `app.json` - Expo 설정으로 변경
- `babel.config.js` - Expo preset으로 변경
- `metro.config.js` - Expo metro 설정
- `index.js` - Expo 진입점으로 변경
- `tsconfig.json` - Expo TypeScript 설정
- `jest.config.js` - jest-expo preset 추가
- `.gitignore` - Expo 관련 폴더 추가

### 타입 추가된 파일
- `src/pages/home/index.tsx`
- `src/routers/index.tsx`
- `src/providers/QueryProvider.tsx`
- `src/hooks/common/useAxiosInterceptor.ts`

### 새로 생성된 파일
- `assets/README.md` - 에셋 가이드
- `MIGRATION_GUIDE.md` - 이 파일

## 문제 해결

### Metro bundler 캐시 문제

```bash
npx expo start --clear
```

### iOS 빌드 실패

```bash
cd ios
pod deintegrate
pod install
cd ..
npm run ios
```

### Android 빌드 실패

```bash
cd android
./gradlew clean
cd ..
npm run android
```

### TypeScript 오류

```bash
# tsconfig 재생성
npx expo customize tsconfig.json
```

## 다음 단계

### 1. 에셋 추가
`assets/` 폴더에 앱 아이콘과 스플래시 이미지를 추가하세요.

### 2. 환경 변수 설정
필요한 경우 `.env` 파일을 생성하고 `app.json`에서 설정하세요.

### 3. 네이티브 모듈
추가 네이티브 기능이 필요한 경우 Expo 모듈을 설치하세요:
```bash
npx expo install [패키지명]
```

### 4. EAS Build 설정 (선택사항)
클라우드 빌드를 위해 EAS Build를 설정할 수 있습니다:
```bash
npm install -g eas-cli
eas build:configure
```

## 기존 기능 유지 사항

✅ Zustand 상태 관리 구조
✅ React Query 데이터 페칭 패턴
✅ Axios interceptor 구조
✅ React Navigation 라우팅 구조
✅ Styled Components 스타일링
✅ 폴더 구조 (src/, pages/, hooks/, store/ 등)
✅ Path alias (@/ 경로)

## 참고 자료

- [Expo 공식 문서](https://docs.expo.dev/)
- [React Native 0.82 릴리스 노트](https://reactnative.dev/blog/2025/10/08/react-native-0.82)
- [React Navigation 7 문서](https://reactnavigation.org/)
- [Zustand 5 마이그레이션](https://github.com/pmndrs/zustand/releases)

