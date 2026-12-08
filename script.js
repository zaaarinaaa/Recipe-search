const $ = (s) => document.querySelector(s);

// Запрос к API с проверкой ошибок
async function getJSON(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error("Ошибка сервера: " + res.status);
  return res.json();
}

// Карточка с картинкой и названием
function card(title, image, link, linkText) {
  const box = document.createElement("div");
  box.className = "item";
  if (image) {
    const img = document.createElement("img");
    img.src = image;
    img.alt = title;
    box.append(img);
  }
  const h = document.createElement("h3");
  h.textContent = title;
  box.append(h);
  if (link) {
    const a = document.createElement("a");
    a.href = link;
    a.target = "_blank";
    a.textContent = linkText;
    box.append(a);
  }
  return box;
}

$("#form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const query = encodeURIComponent($("#query").value.trim());
  $("#list").innerHTML = "";
  $("#status").textContent = "Загрузка…";
  try {
    const data = await getJSON("https://www.themealdb.com/api/json/v1/1/search.php?s=" + query);
    if (!data.meals) throw new Error("Ничего не найдено");
    data.meals.forEach((m) => {
      const link = m.strYoutube || m.strSource;
      $("#list").append(card(m.strMeal, m.strMealThumb, link, "Как готовить"));
    });
    $("#status").textContent = "";
  } catch (err) {
    $("#status").textContent = err.message;
  }
});
