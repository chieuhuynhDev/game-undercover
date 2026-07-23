# Kẻ Trà Trộn – Kế hoạch triển khai hoàn chỉnh

## 1. Mục tiêu

Xây dựng ứng dụng web chơi game kiểu Undercover trên cùng một điện thoại, không cần backend, database, đăng nhập hoặc WebSocket.

Ứng dụng cần hỗ trợ:

- Nhập danh sách người chơi.
- Chọn số Dân, Gián điệp và Mũ Trắng.
- Tạo số thẻ tương ứng với số người.
- Mỗi người lần lượt chọn một thẻ chưa mở.
- Mở thẻ để xem từ, sau đó thẻ tự đóng và bị khóa.
- Sau khi mọi người chọn xong, hiện thứ tự mô tả.
- Có nút đi đến bình chọn.
- Chọn người bị loại và công bố vai trò.
- Nếu Mũ Trắng bị loại, cho đoán từ của Dân.
- Tự kiểm tra điều kiện thắng.
- Không lặp lại cặp từ đã chơi cho đến khi dùng hết.
- Không lặp lại cặp từ trong phiên app đang mở; đóng hoặc reload app sẽ reset lịch sử.
- Deploy lên Vercel và hỗ trợ PWA.

Tên tạm: `Kẻ Trà Trộn`.

---

## 2. Công nghệ

```text
React 19
Vite
TypeScript strict
Tailwind CSS
shadcn/ui (chọn lọc)
Zustand
Zod
React Hook Form
Lucide React
vite-plugin-pwa
Vitest
React Testing Library
Playwright
Vercel
```

Không cần React Router; render màn hình theo `phase`.

### Quy ước UI

Sử dụng `shadcn/ui` cho các component giao diện phổ biến:

- `Button`, `Input`, `Form` và các control nhập liệu.
- `Dialog` hoặc `AlertDialog` cho modal xem thẻ và xác nhận.
- `RadioGroup`, `Checkbox`, `Card` cho setup và các khung thông tin.
- `Toast` hoặc thông báo tương đương cho lỗi và trạng thái thao tác.

Các component gameplay đặc trưng sẽ custom bằng Tailwind CSS để phù hợp với thiết kế trong hình mẫu:

- Thẻ bí mật và thẻ đã khóa.
- Card role Dân, Gián điệp, Mũ Trắng.
- Card người chơi và kết quả bình chọn.
- Hiệu ứng mở, đóng và khóa thẻ.

Không dùng nguyên giao diện mặc định của shadcn/ui cho các thẻ gameplay.

---

## 3. Luồng chơi

```text
Setup
→ Tạo và xáo trộn thẻ
→ Người chơi lần lượt chọn thẻ
→ Tất cả thẻ đã được chọn
→ Mô tả theo thứ tự
→ Đi đến bình chọn
→ Chọn người bị loại
→ Công bố vai trò
→ Mũ Trắng đoán từ nếu bị loại
→ Kiểm tra thắng
→ Vòng tiếp theo hoặc kết thúc
```

---

## 4. Setup

Người dùng nhập:

- Tên nhóm.
- Danh sách tên người chơi.
- Số Dân.
- Số Gián điệp.
- Số Mũ Trắng.

Validation:

```ts
civilianCount + undercoverCount + mrWhiteCount === playerNames.length;
```

Yêu cầu thêm:

- Ít nhất 3 người.
- Tên không trống.
- Tên không trùng sau khi trim và lowercase.
- Có ít nhất 1 Dân, 1 Gián điệp và 1 Mũ Trắng.
- Sau khi đủ số lượng tối thiểu, client được tự chọn số lượng từng vai trò.
- Chỉ bắt buộc tổng số Dân + Gián điệp + Mũ Trắng bằng tổng số người chơi.

---

## 5. Cặp từ

File `src/data/word-pairs.vi.json` được validate tự động trước mỗi lần build.

Validator kiểm tra:

- JSON là một mảng.
- `id` không rỗng và không trùng.
- `civilianWord` và `undercoverWord` không rỗng.
- Hai từ trong cùng cặp không giống nhau sau chuẩn hóa.
- Không có cặp trùng hoặc đảo ngược sau chuẩn hóa.

Các cặp từ được tạo trước bằng AI, sau đó validate và review trước khi đưa vào thư mục dữ liệu của app. App không gọi AI trong lúc chơi.

```ts
export interface WordPair {
  id: string;
  civilianWord: string;
  undercoverWord: string;
}
```

Ví dụ:

```json
[
  {
    "id": "wp_000001",
    "civilianWord": "Đàn guitar",
    "undercoverWord": "Đàn violin"
  },
  {
    "id": "wp_000002",
    "civilianWord": "Mèo",
    "undercoverWord": "Hổ"
  }
]
```

File dữ liệu mặc định:

```text
data/word-pairs.vi.json
```

Trước khi đưa file JSON vào app, phải kiểm tra:

- JSON có đúng dạng mảng không.
- `id` có bị trùng không.
- Hai từ có rỗng hoặc giống nhau không.
- Cặp từ có bị trùng, kể cả trường hợp đảo ngược không.
- Khoảng trắng và Unicode tiếng Việt đã được chuẩn hóa chưa.

---

## 6. Không lặp cặp từ

Lưu ID đã chơi trong bộ nhớ runtime của app:

```ts
const usedWordPairIds = new Set<string>();
```

Khi tạo game:

1. Nạp danh sách cặp từ từ file JSON đã được validate.
2. Đọc danh sách ID đã dùng từ bộ nhớ runtime.
3. Loại các cặp có ID đã dùng.
4. Chọn ngẫu nhiên một cặp còn lại.
5. Lưu ID trong `Set` ngay khi game được tạo thành công.
6. Nếu đã dùng hết toàn bộ cặp từ, reset used IDs rồi bắt đầu chu kỳ mới.
7. Khi đóng hoặc reload app, `Set` được tạo lại và lịch sử bắt đầu từ đầu.

Nếu file JSON không hợp lệ hoặc không còn cặp từ khả dụng, app phải hiển thị lỗi rõ ràng và không cho bắt đầu game.

---

## 7. Data model

```ts
export type PlayerRole = 'civilian' | 'undercover' | 'mr_white';

export type CardState = 'face_down' | 'revealed_temp' | 'claimed_locked';
```

### Player

```ts
export interface Player {
  id: string;
  name: string;
  role: PlayerRole | null;
  secretWord: string | null;
  selectedCardId: string | null;
  isEliminated: boolean;
  eliminatedAtRound: number | null;
}
```

### Card

```ts
export interface GameCard {
  id: string;
  role: PlayerRole;
  secretWord: string | null;
  state: CardState;
  claimedByPlayerId: string | null;
}
```

### Phase

```ts
export type GamePhase =
  | 'setup'
  | 'card_selection'
  | 'discussion'
  | 'voting'
  | 'elimination_result'
  | 'mr_white_guess'
  | 'game_over';
```

### Winner

```ts
export type Winner = 'civilians' | 'infiltrators' | 'mr_white' | null;
```

### Game state

```ts
export interface GameState {
  gameId: string;
  groupName: string;
  phase: GamePhase;

  civilianCount: number;
  undercoverCount: number;
  mrWhiteCount: number;

  players: Player[];
  cards: GameCard[];

  currentSelectingPlayerIndex: number;
  wordPair: WordPair | null;

  currentRound: number;
  discussionOrder: string[];

  lastEliminatedPlayerId: string | null;
  winner: Winner;

  createdAt: string;
  updatedAt: string;
}
```

---

## 8. Tạo thẻ

Số thẻ bằng số người.

Ví dụ:

```text
2 Dân + 1 Undercover + 1 Mũ Trắng
→ 4 thẻ
```

Quy tắc:

```text
Dân → civilianWord
Undercover → undercoverWord
Mũ Trắng → null
```

Sau đó shuffle bằng Fisher–Yates.

Không dùng:

```ts
array.sort(() => Math.random() - 0.5);
```

---

## 9. Chọn thẻ

Màn hình hiển thị:

```text
Chiều
Hãy chọn lấy 1 thẻ bài
```

Bên dưới là các thẻ úp.

Quy tắc:

- Chỉ chọn được thẻ có `state = face_down`.
- Click thẻ → `revealed_temp`.
- Mở modal hiển thị nội dung.
- Bấm `OK`:
  - gán role và secretWord cho người chơi,
  - gán selectedCardId,
  - thẻ chuyển thành `claimed_locked`,
  - thẻ đóng lại,
  - thẻ bị vô hiệu hóa,
  - chuyển sang người chơi tiếp theo.

### Nội dung thẻ Dân hoặc Undercover

Chỉ hiển thị từ:

```text
Từ bí mật của bạn là

ĐÀN GUITAR
```

Không hiển thị người đó là Dân hay Undercover.

### Nội dung thẻ Mũ Trắng

```text
Bạn là Mũ Trắng

Bạn không có từ bí mật
```

### Thẻ đã chọn

- Đóng lại.
- Không thể click.
- Có overlay khóa hoặc chữ `Đã chọn`.
- Không lộ từ hay vai trò.
- Có thể hiện chữ cái/avatar người đã chọn.

---

## 10. Giai đoạn mô tả

Khi tất cả thẻ đã `claimed_locked`, tạo thứ tự mô tả ngẫu nhiên.

Quy tắc chọn thứ tự:

- Vòng 1 chọn ngẫu nhiên một người bắt đầu nhưng không được chọn Mũ Trắng làm người đầu tiên.
- Sau khi chọn người bắt đầu, thứ tự chạy vòng theo thứ tự tên người chơi đã nhập.
- Ví dụ thứ tự nhập là `A → B → C → D`, nếu `C` được chọn bắt đầu thì thứ tự mô tả là `C → D → A → B`.
- Từ vòng 2 trở đi, Mũ Trắng có thể là người bắt đầu; không áp dụng giới hạn của vòng 1.
- Nếu cấu hình chỉ có Mũ Trắng, hệ thống dùng danh sách người chơi làm phương án dự phòng để không bị kẹt game.

Ví dụ:

```text
1. Trim
2. Nam
3. Chiều
4. Lệ
```

Màn hình hiển thị:

```text
Mô tả Thời gian

Mô tả từ bí mật của bạn theo thứ tự được chỉ định,
chỉ sử dụng một từ hoặc cụm từ.
```

Nút:

```text
Đi đến Bình chọn
```

---

## 11. Giai đoạn bình chọn

Hiển thị người còn sống.

Mỗi người có nút `Loại`.

Khi chọn:

```text
Loại Lệ?
[Hủy bỏ] [Loại]
```

Sau khi xác nhận:

1. Đặt `isEliminated = true`.
2. Gán `eliminatedAtRound`.
3. Lưu `lastEliminatedPlayerId`.
4. Công bố vai trò.
5. Nếu là Mũ Trắng, chuyển sang đoán từ.
6. Kiểm tra winner.

---

## 12. Công bố vai trò

Nếu là Dân:

```text
Dân đã bị loại!

Lệ
```

Nếu là Undercover:

```text
Gián điệp đã bị loại!

Tên người chơi
```

Nếu là Mũ Trắng:

```text
Mũ Trắng đã bị loại!

Tên người chơi
```

---

## 13. Mũ Trắng đoán từ

Hiển thị input:

```text
Nhập từ bí mật của Dân
```

Chuẩn hóa khi so sánh:

- trim,
- lowercase,
- bỏ dấu tiếng Việt,
- normalize Unicode,
- gộp khoảng trắng.

Ví dụ:

```text
"Cà phê" = "ca phe"
"Đàn Guitar" = "dan guitar"
```

Nếu đúng:

```text
Mũ Trắng chiến thắng
```

Game kết thúc ngay.

Nếu sai:

```text
Mũ Trắng đoán sai
```

Mũ Trắng bị loại và app tiếp tục kiểm tra winner.

---

## 14. Luật chiến thắng

### Dân thắng

```text
Không còn Undercover
và
Không còn Mũ Trắng
và
Vẫn còn ít nhất 1 Dân
```

### Gián điệp thắng

```text
Vẫn còn ít nhất 1 Gián điệp
và
Số Dân còn lại không quá 1 người
```

Mũ Trắng không được cộng vào số Gián điệp khi kiểm tra điều kiện này. Ví dụ `4 Dân + 4 Gián điệp` vẫn tiếp tục; game chỉ kết thúc khi còn tối đa 1 Dân và vẫn còn Gián điệp.

### Mũ Trắng thắng riêng

```text
Mũ Trắng bị loại
và
Đoán đúng từ của Dân
```

Nếu Mũ Trắng đoán sai, app tiếp tục kiểm tra điều kiện thắng giữa Dân và Gián điệp.
Nếu Mũ Trắng là người sống sót cuối cùng, Mũ Trắng thắng.

---

## 15. Hàm checkWinner

```ts
export function checkWinner(players: Player[]): Winner {
  const alivePlayers = players.filter((player) => !player.isEliminated);

  const civiliansAlive = alivePlayers.filter(
    (player) => player.role === 'civilian',
  ).length;

  const undercoversAlive = alivePlayers.filter(
    (player) => player.role === 'undercover',
  ).length;

  const mrWhitesAlive = alivePlayers.filter(
    (player) => player.role === 'mr_white',
  ).length;

  const infiltratorsAlive = undercoversAlive + mrWhitesAlive;

  if (civiliansAlive > 0 && infiltratorsAlive === 0) {
    return 'civilians';
  }

  if (civiliansAlive <= 1 && infiltratorsAlive > 0) {
    return 'infiltrators';
  }

  return null;
}
```

Mũ Trắng đoán đúng xử lý riêng:

```ts
if (isMrWhiteGuessCorrect) {
  return 'mr_white';
}
```

---

## 16. Ví dụ kết quả

| Người còn sống                  | Kết quả            |
| ------------------------------- | ------------------ |
| 3 Dân, 0 Undercover, 0 Mũ Trắng | Dân thắng          |
| 2 Dân, 1 Undercover             | Tiếp tục           |
| 4 Dân, 4 Undercover             | Tiếp tục           |
| 2 Dân, 1 Mũ Trắng               | Tiếp tục           |
| 1 Dân, 1 Undercover             | Phe xâm nhập thắng |
| 1 Dân, 1 Mũ Trắng               | Tiếp tục           |
| 1 Dân, 1 Undercover, 1 Mũ Trắng | Kiểm tra sau lượt loại |
| 0 Dân, 2 Undercover             | Gián điệp thắng    |
| Mũ Trắng bị loại và đoán đúng   | Mũ Trắng thắng     |

---

## 17. Vòng tiếp theo

Nếu chưa có winner:

1. Tăng `currentRound`.
2. Tạo thứ tự mô tả mới từ người còn sống.
3. Chuyển về màn hình mô tả.
4. Tiếp tục bình chọn.

Người bị loại:

- Không xuất hiện trong danh sách mô tả.
- Không xuất hiện trong danh sách bình chọn.
- Có thể hiển thị riêng trong mục `Đã bị loại`.

---

## 18. Zustand actions

```ts
export interface GameActions {
  createGame: (input: CreateGameInput) => void;

  selectCard: (playerId: string, cardId: string) => void;

  confirmViewedCard: () => void;

  startDiscussion: () => void;

  goToVoting: () => void;

  requestEliminatePlayer: (playerId: string) => void;

  confirmEliminatePlayer: (playerId: string) => void;

  submitMrWhiteGuess: (guess: string) => void;

  startNextRound: () => void;

  restartWithSamePlayers: () => void;

  resetGame: () => void;
}
```

---

## 19. Runtime session

Không persist game state, setup hoặc used word pair IDs. Khi reload app, ván chơi và lịch sử cặp từ bắt đầu lại từ đầu.

---

## 20. Cấu trúc thư mục

```text
src/
├── app/
│   ├── App.tsx
│   └── providers.tsx
├── screens/
│   ├── SetupScreen.tsx
│   ├── CardSelectionScreen.tsx
│   ├── DiscussionScreen.tsx
│   ├── VotingScreen.tsx
│   ├── EliminationResultScreen.tsx
│   ├── MrWhiteGuessScreen.tsx
│   └── GameOverScreen.tsx
├── components/
│   ├── ui/
│   └── game/
│       ├── FaceDownCard.tsx
│       ├── LockedCard.tsx
│       ├── SecretRevealModal.tsx
│       ├── PlayerAvatar.tsx
│       ├── AlivePlayerGrid.tsx
│       └── EliminatedPlayerList.tsx
├── data/
│   └── word-pairs.vi.json
├── store/
│   ├── game-store.ts
│   └── selectors.ts
├── lib/
│   ├── game/
│   │   ├── create-cards.ts
│   │   ├── select-word-pair.ts
│   │   ├── check-winner.ts
│   │   ├── normalize-vietnamese.ts
│   │   ├── shuffle.ts
│   │   └── create-discussion-order.ts
│   └── storage/
│       ├── game-storage.ts
│       └── used-word-storage.ts
├── types/
│   ├── game.ts
│   ├── player.ts
│   └── word-pair.ts
├── main.tsx
└── index.css
```

---

## 21. Testing

Unit test bắt buộc:

- `createCards`
- `selectWordPair`
- `checkWinner`
- `normalizeVietnamese`
- card selection
- khóa thẻ
- không chọn lại thẻ
- không lặp cặp từ

E2E bắt buộc:

1. Chia thẻ cho đủ người.
2. Mỗi người chọn một thẻ khác nhau.
3. Thẻ đã chọn bị khóa.
4. Sang màn hình mô tả.
5. Loại Dân.
6. Loại Undercover.
7. Mũ Trắng đoán đúng.
8. Mũ Trắng đoán sai.
9. Phe xâm nhập thắng khi chỉ còn 1 Dân.
10. Refresh không lộ secret.

---

## 22. Coding rules cho Codex

1. TypeScript strict.
2. Không dùng `any`.
3. Không dùng `@ts-ignore`.
4. Không log role hoặc secret.
5. Không lưu secret trong URL.
6. Không thêm backend.
7. Không thêm database.
8. Không thêm WebSocket.
9. Business logic trong `src/lib/game`.
10. Component không tự tính winner.
11. Không dùng random sort.
12. Không hardcode word pair trong component.
13. Không mutate input.
14. Function quan trọng phải có test.
15. UI bằng tiếng Việt.
16. Thẻ đã khóa không được click.
17. Refresh không được lộ secret.
18. Sau mỗi phase chạy lint, test và build.
19. Không dừng ở mock UI.

---

## 23. Thứ tự triển khai

```text
1. Khởi tạo Vite React TypeScript
2. Cấu hình Tailwind và shadcn/ui
3. Tạo types
4. Tạo word pairs mẫu
5. Tạo shuffle
6. Tạo createCards
7. Tạo selectWordPair
8. Tạo normalizeVietnamese
9. Tạo checkWinner
10. Viết unit test
11. Tạo Zustand store
12. Tạo persistence
13. Tạo SetupScreen
14. Tạo CardSelectionScreen
15. Tạo SecretRevealModal
16. Tạo DiscussionScreen
17. Tạo VotingScreen
18. Tạo EliminationResultScreen
19. Tạo MrWhiteGuessScreen
20. Tạo GameOverScreen
21. Thêm không lặp từ
22. Thêm PWA
23. Viết E2E test
24. Chạy lint
25. Chạy test
26. Chạy build
27. Deploy Vercel
```

---

## 24. Prompt cho Codex

```text
Hãy đọc toàn bộ file UNDERCOVER_GAME_PLAN.md và triển khai ứng dụng theo đúng kế hoạch.

Yêu cầu bắt buộc:

- Sử dụng React 19, Vite, TypeScript strict, Tailwind CSS và Zustand.
- Đây là frontend-only app.
- Không thêm Next.js, backend, database, login hoặc WebSocket.
- Không dùng any hoặc @ts-ignore.
- Không log role hoặc secret word.
- Tạo Card riêng biệt với Player.
- Mỗi người lần lượt chọn một thẻ chưa mở.
- Sau khi xem, thẻ tự đóng và khóa.
- Thẻ đã khóa không được chọn lại.
- Dân và Undercover chỉ thấy từ, không thấy role.
- Mũ Trắng thấy thông báo mình là Mũ Trắng.
- Sau khi tất cả chọn thẻ, hiển thị thứ tự mô tả.
- Có nút đi đến bình chọn.
- Chọn người bị loại và hiển thị đúng vai trò.
- Nếu Mũ Trắng bị loại, cho nhập từ Dân.
- Đoán đúng thì Mũ Trắng thắng.
- Đoán sai thì tiếp tục game.
- Dân thắng khi không còn Undercover và Mũ Trắng.
- Gián điệp thắng khi còn ít nhất 1 Gián điệp và số Dân còn lại không quá 1 người.
- Mũ Trắng thắng khi đoán đúng từ hoặc là người sống sót cuối cùng.
- Validate `word-pairs.vi.json` tự động trước build.
- Nút tăng role không cho tổng role vượt tổng số người chơi.
- Chỉ giữ game state và used word pair IDs trong bộ nhớ runtime của phiên hiện tại.
- Không lặp cặp từ cho đến khi dùng hết tập phù hợp.
- Refresh không được tự mở secret.
- Viết unit test và E2E test.
- Sau mỗi phase chạy lint, test và build.
- Không dừng ở mock UI.
```
