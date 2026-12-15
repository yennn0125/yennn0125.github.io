
// ==============================
// 1. 建立迷因資料
// ==============================

const memes = [

    // N 普通
    {
        title: "海綿寶寶：日常崩潰",
        emoji: "🧽",
        rarity: "N",
        description: "當你發現作業還沒寫完。",
    },
    {
        title: "派大星：大腦放空",
        emoji: "⭐",
        rarity: "N",
        description: "老師上課講到第三章的我。",
    },
    {
        title: "章魚哥：不想上班",
        emoji: "🐙",
        rarity: "N",
        description: "星期一早上起床的心情。",
    },

    // R 稀有
    {
        title: "海綿寶寶：震驚",
        emoji: "😱",
        rarity: "R",
        description: "當你看到考試成績。",
    },
    {
        title: "派大星：問號人生",
        emoji: "❓",
        rarity: "R",
        description: "當老師說這題很簡單。",
    },
    {
        title: "珊迪：認真模式",
        emoji: "🐿️",
        rarity: "R",
        description: "終於決定開始讀書的我。",
    },

    // SR 超稀有
    {
        title: "蟹老闆：金錢至上",
        emoji: "🦀",
        rarity: "SR",
        description: "看到購物車結帳金額。",
    },
    {
        title: "章魚哥：厭世巔峰",
        emoji: "😑",
        rarity: "SR",
        description: "當朋友又問了一個笨問題。",
    },
    {
        title: "海綿寶寶：精神滿滿",
        emoji: "✨",
        rarity: "SR",
        description: "考完試終於放假了！",
    },

    // SSR 傳說
    {
        title: "派大星：宇宙級智慧",
        emoji: "🌌",
        rarity: "SSR",
        description: "突然理解了人生的真諦。",
    },
    {
        title: "海綿寶寶：傳說中的神",
        emoji: "👑",
        rarity: "SSR",
        description: "今天的運氣簡直無敵！",
    },
    {
        title: "章魚哥：究極快樂",
        emoji: "🏆",
        rarity: "SSR",
        description: "發現明天竟然不用上課！",
    }

];


// ==============================
// 2. 設定稀有度機率
// ==============================

const rarityRates = [
    { rarity: "N", rate: 55 },
    { rarity: "R", rate: 25 },
    { rarity: "SR", rate: 15 },
    { rarity: "SSR", rate: 5 }
];


// ==============================
// 3. 建立遊戲資料
// ==============================

let totalCount = 0;

let collection = [];

let history = [];


// ==============================
// 4. 隨機決定稀有度
// ==============================

function getRandomRarity() {

    let random = Math.random() * 100;

    let sum = 0;

    for (let item of rarityRates) {

        sum += item.rate;

        if (random < sum) {
            return item.rarity;
        }

    }

}


// ==============================
// 5. 執行抽選
// ==============================

function drawMeme() {

    const button = document.getElementById("draw-button");

    const result = document.getElementById("result");

    // 防止連續點擊
    button.disabled = true;

    // 播放動畫
    result.classList.add("shake");

    document.getElementById("draw-message").textContent =
        "正在抽選中......";

    // 延遲顯示結果
    setTimeout(function() {

        // 決定稀有度
        let rarity = getRandomRarity();

        // 找出符合稀有度的迷因
        let possibleMemes = memes.filter(function(meme) {
            return meme.rarity === rarity;
        });

        // 隨機選擇一張
        let randomIndex = Math.floor(
            Math.random() * possibleMemes.length
        );

        let selectedMeme = possibleMemes[randomIndex];

        // 更新畫面
        showResult(selectedMeme);

        // 更新統計
        totalCount++;

        document.getElementById("total-count").textContent =
            totalCount;

        // 加入收藏
        if (!collection.includes(selectedMeme.title)) {
            collection.push(selectedMeme.title);
        }

        // 更新圖鑑
        updateCollection();

        // 更新紀錄
        updateHistory(selectedMeme);

        // 顯示提示
        document.getElementById("draw-message").textContent =
            "恭喜抽到：" + selectedMeme.title + "！";

        // 移除動畫
        result.classList.remove("shake");

        button.disabled = false;

    }, 700);

}


// ==============================
// 6. 顯示抽選結果
// ==============================

function showResult(meme) {

    document.getElementById("meme-emoji").textContent =
        meme.emoji;

    document.getElementById("meme-title").textContent =
        meme.title;

    document.getElementById("meme-rarity").textContent =
        "稀有度：" + meme.rarity;

    document.getElementById("meme-rarity").className =
        meme.rarity;

    document.getElementById("meme-description").textContent =
        meme.description;

}


// ==============================
// 7. 更新收藏圖鑑
// ==============================

function updateCollection() {

    let list = document.getElementById("collection-list");

    list.innerHTML = "";

    memes.forEach(function(meme) {

        let item = document.createElement("div");

        item.className = "collection-item";

        if (collection.includes(meme.title)) {

            item.innerHTML =
                meme.emoji + "<br>" +
                meme.title + "<br>" +
                '<span class="' + meme.rarity + '">' +
                meme.rarity + "</span>";

        } else {

            item.classList.add("locked");

            item.innerHTML = "🔒<br>尚未解鎖";

        }

        list.appendChild(item);

    });

    document.getElementById("collection-count").textContent =
        collection.length + " / " + memes.length;

}


// ==============================
// 8. 更新抽選紀錄
// ==============================

function updateHistory(meme) {

    history.unshift(meme);

    // 只保留最近 8 次
    if (history.length > 8) {
        history.pop();
    }

    let list = document.getElementById("history-list");

    list.innerHTML = "";

    history.forEach(function(item) {

        let li = document.createElement("li");

        li.textContent =
            item.emoji + " " +
            item.title + " (" +
            item.rarity + ")";

        list.appendChild(li);

    });

}


// ==============================
// 9. 啟動遊戲
// ==============================

document.getElementById("draw-button")
    .addEventListener("click", drawMeme);

// 一開始先顯示未解鎖圖鑑
updateCollection();
