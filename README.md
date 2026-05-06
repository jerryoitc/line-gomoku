# LINE 五子棋 (LINE Gomoku)

這是一個專為手機與 LINE 聊天室設計的輕量級五子棋遊戲。
A lightweight Gomoku (Five-in-a-Row) game designed for mobile devices and LINE chatrooms.

## 遊戲特色 / Features

* 📱 **手機完美適配 (Mobile Optimized)**：專為行動裝置版面設計。 / Designed specifically for mobile layouts.
* 🔗 **免伺服器後端 (Serverless)**：純前端實作，透過網址狀態即可傳遞棋局。 / Pure frontend implementation, passing game state via URL.
* 🎮 **LINE 內直接玩 (Play in LINE)**：只需點擊網址、複製網址，即可與好友一人一手輪流對戰。 / Just click and copy the URL to play turn-by-turn with friends.

## 如何遊玩 / How to Play

1. 開啟遊戲網址。 / Open the game URL.
2. 第一位玩家選擇格子下第一手「黑子」。 / The first player places the first "Black" piece.
3. 點擊畫面下方的「📋 複製邀請連結給朋友」按鈕。 / Click the "Copy Invite Link" button at the bottom.
4. 將網址貼到 LINE 聊天室傳給朋友。 / Paste the link into a LINE chatroom and send it to a friend.
5. 朋友點開網址後會看到最新棋局，下完「白子」後一樣複製網址傳回，直到分出勝負。 / Your friend opens the link, plays the "White" piece, and copies/sends the new link back until someone wins.

## 如何建立自己的專案 / How to Host Your Own

如果您想擁有自己的專屬網址，請按照以下步驟操作：
If you want your own dedicated URL, follow these steps:

1. **Fork** 此專案到您的 GitHub 帳號，或是直接下載 `index.html` 檔案。 / **Fork** this repository to your GitHub account, or simply download the `index.html` file.
2. 建立一個新的 GitHub Repository，並將 `index.html` 上傳。 / Create a new GitHub Repository and upload `index.html`.
3. 進入專案的 **Settings** -> **Pages**。 / Go to the repository's **Settings** -> **Pages**.
4. 將 Branch 選擇為 `main` 並儲存。 / Set the Branch to `main` and click Save.
5. 等待幾分鐘後，GitHub 會為您生成專屬的網頁連結。 / Wait a few minutes, and GitHub will generate your exclusive web link.

## 技術說明 / Tech Stack

* HTML5 + Canvas / CSS Grid
* Tailwind CSS
* Javascript (Vanilla)
