const products = [
  {
    id: 1,
    name: "Кросівки “Місто”",
    type: "sneakers",
    price: 1800,
    picture: "👟",
    description: "Легка модель для щоденних прогулянок.",
    material: "Текстиль",
    sizes: [36, 37, 38, 39, 40, 41, 42, 43]
  },
  {
    id: 2,
    name: "Кросівки “Біг”",
    type: "sneakers",
    price: 2200,
    picture: "👟",
    description: "М'яка підошва для пробіжок.",
    material: "Сітка",
    sizes: [36, 37, 38, 39, 40, 41, 42, 43]
  },
  {
    id: 3,
    name: "Кросівки “Старт”",
    type: "sneakers",
    price: 1500,
    picture: "👟",
    description: "Проста модель для спортзалу.",
    material: "Текстиль",
    sizes: [36, 37, 38, 39, 40, 41, 42, 43]
  },
  {
    id: 4,
    name: "Кросівки “Ретро”",
    type: "sneakers",
    price: 2600,
    picture: "👟",
    description: "Стиль минулих років на щодень.",
    material: "Замша",
    sizes: [36, 37, 38, 39, 40, 41, 42, 43]
  },
  {
    id: 5,
    name: "Черевики “Зима”",
    type: "boots",
    price: 2900,
    picture: "🥾",
    description: "Теплі черевики з хутром.",
    material: "Шкіра",
    sizes: [39, 40, 41, 42, 43, 44, 45]
  },
  {
    id: 6,
    name: "Черевики “Гори”",
    type: "boots",
    price: 3400,
    picture: "🥾",
    description: "Міцна підошва для походів.",
    material: "Нубук",
    sizes: [39, 40, 41, 42, 43, 44, 45]
  },
  {
    id: 7,
    name: "Черевики “Осінь”",
    type: "boots",
    price: 2500,
    picture: "🥾",
    description: "Захищають від дощу та калюж.",
    material: "Шкіра",
    sizes: [39, 40, 41, 42, 43, 44, 45]
  },
  {
    id: 8,
    name: "Черевики “Парк”",
    type: "boots",
    price: 2300,
    picture: "🥾",
    description: "Зручні на прохолодну погоду.",
    material: "Замша",
    sizes: [39, 40, 41, 42, 43, 44, 45]
  },
  {
    id: 9,
    name: "Туфлі “Класика”",
    type: "shoes",
    price: 2400,
    picture: "👞",
    description: "Для офісу та ділових зустрічей.",
    material: "Шкіра",
    sizes: [39, 40, 41, 42, 43, 44, 45]
  },
  {
    id: 10,
    name: "Туфлі “Вечір”",
    type: "shoes",
    price: 2100,
    picture: "👠",
    description: "Яскрава пара для свята.",
    material: "Лак",
    sizes: [36, 37, 38, 39, 40]
  },
  {
    id: 11,
    name: "Туфлі “Офіс”",
    type: "shoes",
    price: 1900,
    picture: "👞",
    description: "Стримана модель на щодень.",
    material: "Екошкіра",
    sizes: [39, 40, 41, 42, 43, 44, 45]
  },
  {
    id: 12,
    name: "Туфлі “Бал”",
    type: "shoes",
    price: 2700,
    picture: "👠",
    description: "Для особливих подій.",
    material: "Атлас",
    sizes: [36, 37, 38, 39, 40]
  }
];


const deliveryPrices = { post: 100, courier: 180, shop: 0 };
const FREE_DELIVERY_FROM = 5000;


function load(key, fallback) {
  try {
    const text = localStorage.getItem(key);
    return text ? JSON.parse(text) : fallback;
  } catch (error) {
    return fallback;
  }
}


function save(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
   
  }
}

let cart = load("krok-cart", []);
let favorites = load("krok-favorites", []);
let currentType = "all";


function byId(id) {
  return document.getElementById(id);
}

const productsBox = byId("products");
const cartList = byId("cart-list");
const message = byId("message");
const searchInput = byId("search");
const sortSelect = byId("sort");
const onlyFavorites = byId("only-favorites");
const deliverySelect = byId("delivery-type");
const themeButton = byId("theme");
const upButton = byId("up");
const filterButtons = document.querySelectorAll(".filter");


function getVisibleProducts() {
  const query = searchInput.value.trim().toLowerCase();

  const list = products.filter(function (product) {
    const sameType = currentType === "all" || product.type === currentType;
    const sameName = product.name.toLowerCase().includes(query);
    const isFavorite = favorites.includes(product.id);
    return sameType && sameName && (!onlyFavorites.checked || isFavorite);
  });

  return sortProducts(list);
}


function sortProducts(list) {
  if (sortSelect.value === "cheap") {
    list.sort(function (a, b) { return a.price - b.price; });
  } else if (sortSelect.value === "expensive") {
    list.sort(function (a, b) { return b.price - a.price; });
  } else if (sortSelect.value === "name") {
    list.sort(function (a, b) { return a.name.localeCompare(b.name, "uk"); });
  }
  return list;
}


function createCard(product) {
  const card = document.createElement("article");
  card.className = "card";

  let options = '<option value="">Виберіть розмір</option>';
  product.sizes.forEach(function (size) {
    options += '<option value="' + size + '">' + size + '</option>';
    });

  const isFavorite = favorites.includes(product.id);

  card.innerHTML =
    '<button type="button" class="heart" aria-label="Обране">' +
      (isFavorite ? "❤️" : "🤍") +
    '</button>' +
    '<div class="picture">' + product.picture + '</div>' +
    '<h3>' + product.name + '</h3>' +
    '<p>' + product.description + '</p>' +
    '<p class="material">Матеріал: ' + product.material + '</p>' +
    '<p class="price">' + product.price + ' грн</p>' +
    '<select class="size" aria-label="Розмір">' + options + '</select>' +
    '<button type="button" class="add">У кошик</button>' +
    '<p class="warning"></p>' +
    '<button type="button" class="more">Детальніше</button>';

  card.querySelector(".more").addEventListener("click", function () {
    openDetails(product);
  });

  card.querySelector(".heart").addEventListener("click", function () {
    toggleFavorite(product.id);
  });

  card.querySelector(".add").addEventListener("click", function () {
    const size = card.querySelector(".size").value;
    const warning = card.querySelector(".warning");

    if (size === "") {
      warning.textContent = "Спочатку виберіть розмір";
      return;
    }
    warning.textContent = "";
    addToCart(product.id, Number(size));
  });

  return card;
}

function showProducts() {
  const list = getVisibleProducts();
  productsBox.innerHTML = "";

  list.forEach(function (product) {
    productsBox.appendChild(createCard(product));
  });

  byId("found").textContent =
    list.length === 0 ? "Нічого не знайдено." : "Знайдено моделей: " + list.length;
}

function toggleFavorite(id) {
  if (favorites.includes(id)) {
    favorites = favorites.filter(function (item) { return item !== id; });
  } else {
    favorites.push(id);
  }
  save("krok-favorites", favorites);
  showProducts();
}

const detailsWindow = byId("details-window");

const careTips = {
  "Текстиль": "Чистіть м'якою щіткою та сушіть подалі від батареї.",
  "Сітка": "Протирайте вологою губкою з мильною водою.",
  "Замша": "Використовуйте щітку для замші, уникайте води.",
  "Шкіра": "Протирайте та наносьте крем для взуття.",
  "Нубук": "Чистіть сухою щіткою та захисним спреєм.",
  "Лак": "Протирайте м'якою сухою тканиною.",
  "Екошкіра": "Протирайте вологою серветкою.",
  "Атлас": "Обережно очищуйте сухою м'якою тканиною."
};

function openDetails(product) {
  byId("details-picture").textContent = product.picture;
  byId("details-name").textContent = product.name;
  byId("details-description").textContent = product.description;
  byId("details-material").textContent = product.material;
  byId("details-sizes").textContent = product.sizes.join(", ");
  byId("details-price").textContent = product.price;
  byId("details-care").textContent = careTips[product.material];
  detailsWindow.showModal();
}

byId("details-close").addEventListener("click", function () {
  detailsWindow.close();
});

detailsWindow.addEventListener("click", function (event) {
  if (event.target === detailsWindow) {
    detailsWindow.close();
  }
});

function findProduct(id) {
  return products.find(function (product) { return product.id === id; });
}

function addToCart(id, size) {
  const item = cart.find(function (row) {
    return row.id === id && row.size === size;
  });

  if (item) {
    item.count += 1;
  } else {
    cart.push({ id: id, size: size, count: 1 });
  }
  message.textContent = "";
  updateCart();
}

function changeCount(index, step) {
  cart[index].count += step;

  if (cart[index].count <= 0) {
    cart.splice(index, 1);
  }
  updateCart();
}

function getGoodsTotal() {
  let total = 0;
  cart.forEach(function (item) {
    total += findProduct(item.id).price * item.count;
  });
  return total;
}

function getDeliveryPrice(total) {
  if (total === 0 || total >= FREE_DELIVERY_FROM) {
    return 0;
  }
  return deliveryPrices[deliverySelect.value];
}

function updateCart() {
  cartList.innerHTML = "";
  let count = 0;

  cart.forEach(function (item, index) {
    const product = findProduct(item.id);
    const row = document.createElement("li");

    row.innerHTML =
      '<span>' + product.name + ', р. ' + item.size + ' — ' +
        product.price * item.count + ' грн</span>' +
      '<span class="counter">' +
        '<button type="button" class="minus" aria-label="Менше">−</button>' +
        '<b>' + item.count + '</b>' +
        '<button type="button" class="plus" aria-label="Більше">+</button>' +
      '</span>';

    row.querySelector(".minus").addEventListener("click", function () {
      changeCount(index, -1);
    });
    row.querySelector(".plus").addEventListener("click", function () {
      changeCount(index, 1);
    });

    cartList.appendChild(row);
    count += item.count;
  });

  if (cart.length === 0) {
    cartList.innerHTML = '<li class="empty">Кошик порожній</li>';
  }

  const total = getGoodsTotal();
  const delivery = getDeliveryPrice(total);

  byId("cart-count").textContent = count;
  byId("total").textContent = total;
  byId("delivery-price").textContent = delivery;
  byId("final").textContent = total + delivery;
  save("krok-cart", cart);
}

function checkForm(name, phone, city) {
  if (cart.length === 0) {
    return "Кошик порожній. Спочатку додайте товар.";
  }
  if (name.length < 2) {
    return "Введіть ім'я (щонайменше 2 літери).";
  }
  if (!/^[0-9]{10}$/.test(phone)) {
    return "Телефон має містити 10 цифр.";
  }
  if (city.length < 2) {
    return "Введіть назву міста.";
  }
  return "";
}

function showMessage(text, type) {
  message.textContent = text;
  message.className = type;
}

byId("order-form").addEventListener("submit", function (event) {
  event.preventDefault(); // щоб сторінка не перезавантажилась

  const name = byId("name").value.trim();
  const phone = byId("phone").value.trim();
  const city = byId("city").value.trim();
  const error = checkForm(name, phone, city);

  if (error) {
    showMessage(error, "error");
    return;
  }

  cart = [];
  updateCart();
  byId("order-form").reset();
  showMessage("Дякуємо, " + name + "! Демо-замовлення прийнято.", "success");
});

// ===== 7. Кнопки та поля =====
filterButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    filterButtons.forEach(function (other) {
      other.classList.remove("active");
    });
    button.classList.add("active");
    currentType = button.dataset.type;
    showProducts();
  });
});

searchInput.addEventListener("input", showProducts);
sortSelect.addEventListener("change", showProducts);
onlyFavorites.addEventListener("change", showProducts);
deliverySelect.addEventListener("change", updateCart);

byId("clear").addEventListener("click", function () {
  cart = [];
  showMessage("", "");
  updateCart();
});


function setTheme(isDark) {
  document.body.classList.toggle("dark", isDark);
  themeButton.textContent = isDark ? "Світла тема" : "Темна тема";
  save("krok-dark", isDark);
}

themeButton.addEventListener("click", function () {
  setTheme(!document.body.classList.contains("dark"));
});

window.addEventListener("scroll", function () {
  upButton.classList.toggle("visible", window.scrollY > 400);
});

upButton.addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

setTheme(load("krok-dark", false));
showProducts();
updateCart();

