# INIT-PROJECT

React Native 0.82 + Expo SDK 54 기반 템플릿 프로젝트

## 📱 기술 스택

- **React Native 0.82** (최신 아키텍처)
- **Expo SDK 54**
- **React 19.1.1**
- **React Navigation 7**
- **TanStack React Query (React Query)**
- **Zustand** (상태 관리)
- **Styled Components** (스타일링)
- **Axios** (HTTP 클라이언트)
- **TypeScript**

## 🚀 시작하기

### 1. 패키지 설치

```bash
npm install
# 또는
yarn install
```

### 2. 개발 서버 시작

```bash
npm start
# 또는
expo start
```

### 3. 플랫폼별 실행

#### iOS
```bash
npm run ios
# 또는
expo run:ios
```

#### Android
```bash
npm run android
# 또는
expo run:android
```

## 📁 프로젝트 구조

```
src/
├── api/           # API 관련 코드
│   ├── axios/     # Axios 인스턴스
│   └── react-query/  # React Query hooks
├── hooks/         # 커스텀 훅
├── pages/         # 화면 컴포넌트
├── providers/     # Provider 컴포넌트
├── routers/       # 내비게이션 라우팅
├── store/         # Zustand 스토어
└── utils/         # 유틸리티 함수
```

## 🎨 에셋 설정

`assets/` 폴더에 다음 파일들을 추가해주세요:
- `icon.png` (1024x1024)
- `adaptive-icon.png` (1024x1024)
- `splash.png` (1284x2778)
- `favicon.png` (48x48)

자세한 내용은 `assets/README.md`를 참고하세요.

## 🔧 프로젝트 이름 변경

### Expo 프로젝트 이름 변경 방법

1. `app.json` 파일에서 다음 항목들을 변경:
   ```json
   {
     "expo": {
       "name": "새프로젝트이름",
       "slug": "new-project-slug",
       "ios": {
         "bundleIdentifier": "com.yourcompany.newproject"
       },
       "android": {
         "package": "com.yourcompany.newproject"
       }
     }
   }
   ```

2. `package.json`의 `name` 필드 변경

3. 네이티브 코드 재생성:
   ```bash
   npx expo prebuild --clean
   ```

## 📚 주요 기능

### 1. 상태 관리 (Zustand)

```typescript
// store 정의
const useSpinnerStore = create<State & Action>((setState) => ({
  isLoading: [],
  activeLoading: () => setState((prev) => ({ 
    isLoading: [...prev.isLoading, true] 
  })),
  inactiveLoading: () => setState((prev) => ({
    isLoading: prev.isLoading.slice(1)
  })),
}));

// 사용
const { activeLoading, inactiveLoading } = useSpinnerStore([
  'activeLoading',
  'inactiveLoading',
]);
```

### 2. API 호출 (React Query + Axios)

```typescript
const useGetLoginUserInfoQuery = ({
  accessToken,
}: {
  accessToken: string | null;
}) => {
  return useQuery({
    queryKey: ['login-user-info'],
    queryFn: () => getLoginUserInfo(),
    enabled: !!accessToken,
  });
};
```

### 3. 내비게이션 (React Navigation)

```typescript
// 타입 안전한 내비게이션
export type RootStackParamList = {
  Home: undefined;
  details: undefined;
};

// 사용
navigation.navigate('details');
```

## 🛠 개발 도구

- **Linting**: `npm run lint`
- **Testing**: `npm test`
- **Prebuild**: `npm run prebuild`

## 📝 참고사항

- Expo를 사용하지만 기존 React Navigation 구조를 유지합니다
- 기존 코드 컨벤션과 폴더 구조를 그대로 유지했습니다
- TypeScript 타입 안전성이 강화되었습니다
- 새로운 아키텍처로 성능이 개선되었습니다
