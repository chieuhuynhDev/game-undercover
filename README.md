# UNDERCOVER

Trò chơi Undercover chơi nhóm trên cùng một thiết bị. Ứng dụng chạy frontend-only bằng React, Vite, TypeScript, Tailwind CSS và Zustand.

## Yêu cầu

- Node.js `20.19+` hoặc `22.12+`
- npm

## Chạy local

```bash
npm install
npm run dev
```

Dev server mặc định chạy tại `http://localhost:3000`.

## Kiểm tra project

```bash
npm run test
npm run lint
npm run build
```

Build sẽ validate `src/data/word-pairs.vi.json` trước khi build Vite.

## Cấu trúc chính

```text
src/
├── app/                 # App entry, phase router, shared layout
├── screens/             # Các màn hình theo phase của game
├── components/          # UI dùng lại, setup và game components
├── store/               # Zustand game state và actions
├── lib/game/            # Business logic thuần và validators
├── types/               # TypeScript domain types
└── data/                # JSON cặp từ
scripts/                 # Build-time validators
```

## Deploy Vercel

Repository root là thư mục project Vite, cấu hình project trên Vercel như sau:

```text
Root Directory: /
Framework Preset: Vite
Build Command: npm run build
Output Directory: dist
```

Không cần environment variables hoặc backend cho phiên bản hiện tại. Game state và lịch sử cặp từ chỉ tồn tại trong phiên app hiện tại; reload hoặc đóng app sẽ reset.
