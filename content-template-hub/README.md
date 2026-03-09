# 브랜드 콘텐츠 템플릿 Kit

SNS(인스타그램, 링크드인) + 유튜브 스크립트 브랜드 마케팅 템플릿 허브

---

## 🚀 Vercel 배포 방법 (5분 완성)

### 1단계 — GitHub에 올리기

1. [github.com](https://github.com) 로그인
2. 우측 상단 **+** → **New repository** 클릭
3. Repository name: `content-template-hub` 입력
4. **Create repository** 클릭
5. 이 폴더 전체를 드래그 앤 드롭으로 업로드 (또는 아래 Git 명령어 사용)

```bash
git init
git add .
git commit -m "첫 배포"
git remote add origin https://github.com/[내아이디]/content-template-hub.git
git push -u origin main
```

### 2단계 — Vercel 연결

1. [vercel.com](https://vercel.com) 접속
2. **Continue with GitHub** 로 로그인
3. **Add New Project** → `content-template-hub` 저장소 선택
4. **Deploy** 클릭
5. 1~2분 후 `https://content-template-hub.vercel.app` 생성 완료 ✅

### 3단계 — 팀 공유

생성된 링크를 슬랙, 카카오톡, 이메일로 공유하면 끝!

---

## 💻 로컬에서 실행하기

```bash
npm install
npm start
```

브라우저에서 http://localhost:3000 접속

---

## 📁 파일 구조

```
content-template-hub/
├── public/
│   └── index.html
├── src/
│   ├── index.js
│   └── App.jsx      ← 템플릿 내용 수정은 여기서!
├── package.json
└── README.md
```

## ✏️ 템플릿 내용 수정하기

`src/App.jsx` 파일 상단의 `templates` 객체를 수정하면 됩니다.
GitHub에 저장하면 Vercel이 자동으로 재배포해요.
