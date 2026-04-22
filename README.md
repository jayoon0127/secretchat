# TempChat

임시 닉네임을 입력하고 바로 들어가서 채팅할 수 있는 Socket.IO 기반 웹사이트입니다.

## 기능
- 회원가입 없이 닉네임만 입력 후 입장
- 실시간 채팅
- 최근 메시지 100개 유지
- 온라인 인원 표시
- Render 배포용 `render.yaml` 포함

## 로컬 실행
```bash
npm install
npm start
```

브라우저에서 `http://localhost:3000/chat-room.html` 접속

## Render 배포
### 1) GitHub 업로드
```bash
git init
git add .
git commit -m "init tempchat"
git branch -M main
git remote add origin YOUR_GITHUB_REPO_URL
git push -u origin main
```

### 2) Render에서 배포
1. Render 로그인
2. **New +** → **Web Service** 선택
3. GitHub 저장소 연결
4. 저장소 선택
5. 아래처럼 설정
   - Environment: `Node`
   - Build Command: `npm install`
   - Start Command: `npm start`
   - Health Check Path: `/healthz`
6. **Create Web Service** 클릭

## 왜 Static Site가 아니라 Web Service인가?
이 프로젝트는 Socket.IO로 실시간 연결을 유지하는 서버가 필요해서 Render의 정적 사이트가 아니라 Web Service로 배포해야 합니다.

## 파일 구조
- `server.js`: Express + Socket.IO 서버
- `public/chat-room.html`: 프론트엔드
- `render.yaml`: Render IaC 설정
