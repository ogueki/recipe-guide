const APP_ID = '1040436189964382374'; 
const listElement = document.getElementById('recipe-list');
const selectElement = document.getElementById('category-select');

// レシピを取得して表示する
async function fetchRecipes(categoryId) {
    listElement.innerHTML = '読み込み中...'; 

    const API_URL = `https://app.rakuten.co.jp/services/api/Recipe/CategoryRanking/20170426?applicationId=${APP_ID}&categoryId=${categoryId}`;

    try {
        const response = await fetch(API_URL);
        const data = await response.json();
        
        listElement.innerHTML = ''; 

        if (!data.result) {
            listElement.innerText = 'データが見つかりませんでした。';
            return;
        }

        data.result.forEach(recipe => {
            const card = document.createElement('div');
            card.className = 'recipe-card';
            card.innerHTML = `
                <img src="${recipe.foodImageUrl}" alt="${recipe.recipeTitle}">
                <h4>${recipe.recipeTitle}</h4>
                <p>${recipe.recipeDescription.substring(0, 40)}...</p>
                <a href="${recipe.recipeUrl}" target="_blank">レシピを見る</a>
            `;
            listElement.appendChild(card);
        });
    } catch (error) {
        console.error('エラーが発生しました:', error);
        listElement.innerText = 'データの取得に失敗しました。';
    }
}

// プルダウンが変更された時のイベント
selectElement.addEventListener('change', (event) => {
    fetchRecipes(event.target.value);
});

// 初期表示
fetchRecipes(selectElement.value);