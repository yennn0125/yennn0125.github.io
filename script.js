
// ==============================
// 1. GitHub 設定
// ==============================

const username = "yennn0125";
const repository = "yennn0125.github.io";
const folder = "images";


// ==============================
// 2. 建立迷因資料
// ==============================

let memes = [];


// ==============================
// 3. 設定稀有度機率
// ==============================

const rarityRates = [
    { rarity: "N", rate: 55 },
    { rarity: "R", rate: 25 },
    { rarity: "SR", rate: 15 },
    { rarity: "SSR", rate: 5 }
];


// ==============================
// 4. 建立遊戲資料
// ==============================

let totalCount = 0;
let collection = [];
let history = [];


// ==============================
// 5. 隨機決定稀有度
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

    return "N";
}


// ==============================
// 6. 自動讀取 GitHub 圖片
// ==============================

async function loadMemes() {

    const button = document.getElementById("draw-button");
    const message = document.getElementById("draw-message");

    button.disabled = true;
    button.textContent = "圖片載入中...";

    const apiURL =
        `https://api.github.com/repos/${username}/${repository}/contents/${folder}?ref=main`;

    try {

        const response = await fetch(apiURL);

        if (!response.ok) {
            throw new Error("GitHub API 讀取失敗：" + response.status);
        }

        const files = await response.json();

        // 找出所有圖片
        const imageFiles = files.filter(function(file) {

            return file.type === "file" &&
                /\.(jpg|jpeg|png|gif|webp)$/i.test(file.name);

        });

        // 自動建立迷因資料
        memes = imageFiles.map(function(file, index) {

            const title = file.name.replace(/\.[^/.]+$/, "")
                .replace(/[_-]/g, " ");

            return {
                id: file.sha || file.path || String(index),
                title: title,
                image: file.download_url,
                emoji: "🧽",
                rarity: getRandomRarity(),
                description: "今天抽到的神秘海綿寶寶迷因！"
            };

        });

        if (memes.length === 0) {
            throw new Error("images 資料夾裡沒有圖片！");
        }

        // 啟動抽選
        button.disabled = false;
        button.textContent = "🎁 抽選一次！";

        message.textContent =
            `成功載入 ${memes.length} 張迷因！`;

        updateCollection();

    } catch (error) {

        console.error(error);

        message.textContent =
            "圖片載入失敗，請檢查 GitHub 設定！";

        button.textContent = "載入失敗";
    }
}


// ==============================
// 7. 執行抽選
// ==============================

function drawMeme() {

    if (memes.length === 0) {
        return;
    }

    const button = document.getElementById("draw-button");
    const result = document.getElementById("result");

    button.disabled = true;

    result.classList.add("shake");

    document.getElementById("draw-message").textContent =
        "正在抽選中......";

    setTimeout(function() {

        // 決定稀有度
        let rarity = getRandomRarity();

        // 找出符合稀有度的圖片
        let possibleMemes = memes.filter(function(meme) {
            return meme.rarity === rarity;
        });

        // 如果該稀有度沒有圖片，就從全部圖片中抽
        if (possibleMemes.length === 0) {
            possibleMemes = memes;
        }

        // 隨機抽出圖片
        let randomIndex = Math.floor(
            Math.random() * possibleMemes.length
        );

        let selectedMeme = possibleMemes[randomIndex];

        // 顯示結果
        showResult(selectedMeme, rarity);

        // 更新抽選次數
        totalCount++;

        document.getElementById("total-count").textContent =
            totalCount;

        // 加入收藏
        if (!collection.includes(selectedMeme.id)) {
            collection.push(selectedMeme.id);
        }

        updateCollection();

        // 記錄本次抽選稀有度
        updateHistory({
            ...selectedMeme,
            rarity: rarity
        });

        document.getElementById("draw-message").textContent =
            "恭喜抽到：" + selectedMeme.title + "！";

        result.classList.remove("shake");

        button.disabled = false;

    }, 700);

}


// ==============================
// 8. 顯示抽選結果
// ==============================

function showResult(meme, rarity) {

    const image = document.getElementById("meme-image");
    const emoji = document.getElementById("meme-emoji");

    // 顯示圖片
    image.src = meme.image;
    image.alt = meme.title;
    image.style.display = "block";

    // 圖片載入時隱藏表情符號
    emoji.style.display = "none";

    image.onerror = function() {
        image.style.display = "none";
        emoji.style.display = "block";
    };

    document.getElementById("meme-title").textContent =
        meme.title;

    document.getElementById("meme-rarity").textContent =
        "稀有度：" + rarity;

    document.getElementById("meme-rarity").className =
        rarity;

    document.getElementById("meme-description").textContent =
        meme.description;
}


// ==============================
// 9. 更新收藏圖鑑
// ==============================

function updateCollection() {

    let list = document.getElementById("collection-list");

    list.innerHTML = "";

    memes.forEach(function(meme) {

        let item = document.createElement("div");

        item.className = "collection-item";

        if (collection.includes(meme.id)) {

            // 已解鎖
            const img = document.createElement("img");

            img.src = meme.image;
            img.alt = meme.title;
            img.className = "collection-image";

            const title = document.createElement("p");

            title.textContent = meme.title;

            const rarity = document.createElement("span");

            rarity.className = meme.rarity;
            rarity.textContent = meme.rarity;

            item.appendChild(img);
            item.appendChild(title);
            item.appendChild(rarity);

        } else {

            // 尚未解鎖
            item.classList.add("locked");

            item.innerHTML =
                "🔒<br>尚未解鎖";
        }

        list.appendChild(item);

    });

    document.getElementById("collection-count").textContent =
        collection.length + " / " + memes.length;
}


// ==============================
// 10. 更新抽選紀錄
// ==============================

function updateHistory(meme) {

    history.unshift(meme);

    if (history.length > 8) {
        history.pop();
    }

    let list = document.getElementById("history-list");

    list.innerHTML = "";

    history.forEach(function(item) {

        let li = document.createElement("li");

        li.textContent =
            "🧽 " +
            item.title +
            " (" +
            item.rarity +
            ")";

        list.appendChild(li);

    });

}


// ==============================
// 11. 啟動遊戲
// ==============================

document.getElementById("draw-button")
    .addEventListener("click", drawMeme);

updateCollection();

loadMemes();
