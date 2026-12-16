# 臉部小遊戲 Face Mini Games

用**眨眼、張嘴、聲音**來玩的手機網頁小遊戲。不用安裝 App，用手機 Chrome 打開就能玩。
Mobile web mini-games you control with your **face and voice** — blink, open your mouth, or shout. No install needed.

### 👉 立即試玩：https://jerryoitc.github.io/line-gomoku/games.html

| 遊戲主頁 | 眨眼跳跳 | 大胃王 | 五子棋 |
|:---:|:---:|:---:|:---:|
| <img src="docs/hub.png" width="180"> | <img src="docs/blink.png" width="180"> | <img src="docs/eater.png" width="180"> | <img src="docs/gomoku.png" width="180"> |

---

## 🍔 大胃王（張嘴咬合）

你的臉會被貼到一個 Q 版角色上，站在野餐墊上大吃特吃。

- **張嘴再閉上＝咬一口**，咬到掉下來的食物就會變胖，吃到 12 個就過關
- 咬到 **炸彈、大便、蟲、臭襪子** 會「嘔～」吐光光，胖胖度歸零
- 嘴巴張越大，嘴巴放大越多（微開 2 倍、半開 3 倍、全開 5 倍）
- 頭左右移動，角色就跟著左右走去接東西
- 12 種造型隨機變身：普通人、公主、鴨子、狗狗、魚、財神爺、軍人、戰士、雪人、魔法師、武士……每 15 秒自動換裝
- 越吃身體越胖：瘦 → 中 → 胖三種體型

## 🐤 眨眼跳跳（眨眼＋聲音）

小雞往前跑，**眨一下眼就跳**。

- 跳過石頭、仙人掌、木箱、房子，爬上階梯和斜坡，跳上空中走廊
- 踩扁史萊姆加分，閃過刺蝟和飛鳥
- 看到地上的坑洞，**大喊「啊～」**會在小雞前方鋪木板，坑越長喊越久（最長要喊 2 分鐘 😆）
- 沒有鏡頭也可以點螢幕玩

## ⚫ 五子棋

- 跟電腦下，或兩個人用同一支手機輪流下
- 悔棋、重新開始，不需要連線

---

## 🔒 隱私

鏡頭和麥克風的畫面**只在你的手機上即時分析**，不錄影、不上傳到任何伺服器。

## 📱 使用須知

- 請用手機或電腦的 **Chrome** 打開上面的 https 網址（從檔案直接打開或在 LINE、Claude 等 App 內建瀏覽器開，可能無法使用鏡頭）
- 第一次開啟鏡頭需要下載約 4 MB 的臉部偵測模型
- 光線充足、臉正對鏡頭，偵測最準

## 🛠 技術

- 純前端 HTML + JavaScript，部署在 GitHub Pages
- 臉部偵測：Google [MediaPipe Face Landmarker](https://developers.google.com/mediapipe/solutions/vision/face_landmarker)（眨眼、張嘴、臉部輪廓）
- 嘴巴放大：WebGL 著色器即時變形
- 聲音偵測：Web Audio API
- 角色、食物、背景插圖：AI 生成

## 授權

歡迎試玩與分享。程式碼可自由參考學習；若要商業使用請先聯絡作者。
