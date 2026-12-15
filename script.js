
// 梗圖資料
const memes = [
    {
        title: "海綿寶寶：震驚！",
        image: "https://placehold.co/400x300?text=Shocked",
        description: "當你發現明天要考試..."
    },
    {
        title: "派大星：問號？",
        image: "https://placehold.co/400x300?text=Patrick",
        description: "當老師說這題很簡單..."
    },
    {
        title: "章魚哥：厭世",
        image: "https://placehold.co/400x300?text=Squidward",
        description: "星期一早上起床的我。"
    }
];

// 抽選函式
function drawMeme() {

    // 隨機選擇一個數字
    const randomIndex = Math.floor(
        Math.random() * memes.length
    );

    // 取得抽中的梗圖
    const selectedMeme = memes[randomIndex];

    // 更換網頁上的內容
    document.getElementById("meme-title").textContent =
        selectedMeme.title;

    document.getElementById("meme-image").src =
        selectedMeme.image;

    document.getElementById("meme-description").textContent =
        selectedMeme.description;
}
