document.addEventListener("DOMContentLoaded", () => {
    let hamburger = document.getElementById("hamburger");
    let sideMenu = document.getElementById("sideMenu");
    let addBtn = document.getElementById("addFavoriteBtn");
    let list = document.getElementById("favoriteList");

  // メニュー開閉
    hamburger.addEventListener("click", () => {
        sideMenu.classList.toggle("open");
    });
    document.addEventListener("click", (e) => {
        let isClickInsideMenu = sideMenu.contains(e.target);
        let isClickHamburger = hamburger.contains(e.target);

        if (!isClickInsideMenu && !isClickHamburger) {
            sideMenu.classList.remove("open");
        }
    });

    let pagePath = location.pathname;
    let pageTitle = document.title;

    function getFavorites() {
        return JSON.parse(localStorage.getItem("favorites") || "[]");
    }

    function saveFavorites(favs) {
        localStorage.setItem("favorites", JSON.stringify(favs));
    }

    function renderFavorites() {
        list.innerHTML = "";
        let favs = getFavorites();

    if (favs.length === 0) {
        list.innerHTML = "<li>まだ登録がありません</li>";
        return;
    }

    favs.forEach((fav, index) => {
        let li = document.createElement("li");

        let link = document.createElement("a");
        link.href = fav.path;
        link.textContent = fav.title;

        let delBtn = document.createElement("button");
        delBtn.textContent = "削除";
        delBtn.onclick = () => {
            favs.splice(index, 1);
            saveFavorites(favs);
            renderFavorites();
        };

        li.appendChild(link);
        li.appendChild(delBtn);
        list.appendChild(li);
    });
}

  // お気に入り追加
    addBtn.addEventListener("click", () => {
        let favs = getFavorites();

        if (favs.some(f => f.path === pagePath)) {
            alert("すでにお気に入り登録されています");
            return;
        }

        favs.push({ title: pageTitle, path: pagePath });
        saveFavorites(favs);
        renderFavorites();
        alert("お気に入りに追加しました！");
    });

    renderFavorites();
});
