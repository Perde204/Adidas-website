// Массив для хранения товаров в корзине
let cart = [];

// Функция для обновления отображения корзины
function updateCartDisplay() {
  const cartItemsContainer = document.getElementById('cart-items');
  cartItemsContainer.innerHTML = ''; // Очистить корзину перед обновлением

  cart.forEach(item => {
    const cartItem = document.createElement('div');
    cartItem.classList.add('cart-item');

    cartItem.innerHTML = `
      <img src="${item.image}" alt="${item.name}" style="width: 50px;">
      <div class="cart-item-details">
        <h6>${item.name}</h6>
        <p>${item.description}</p>
        <p><strong>${item.price}₸</strong></p>
      </div>
      <div class="quantity">
        <button class="decrease-qty-btn" data-id="${item.id}">-</button>
        <span>${item.quantity}</span>
        <button class="increase-qty-btn" data-id="${item.id}">+</button>
      </div>
      <button class="remove-item-btn" data-id="${item.id}">Удалить</button>
    `;

    // Обработчик удаления товара
    cartItem.querySelector('.remove-item-btn').addEventListener('click', () => {
      cart = cart.filter(cartItem => cartItem.id !== item.id); // Удаляем товар из массива
      updateCartDisplay(); // Обновляем корзину
    });

    // Обработчик увеличения количества товара
    cartItem.querySelector('.increase-qty-btn').addEventListener('click', () => {
      item.quantity += 1;
      updateCartDisplay(); // Обновляем корзину
    });

    // Обработчик уменьшения количества товара
    cartItem.querySelector('.decrease-qty-btn').addEventListener('click', () => {
      if (item.quantity > 1) {
        item.quantity -= 1;
      } else {
        cart = cart.filter(cartItem => cartItem.id !== item.id); // Удаляем товар, если количество 1
      }
      updateCartDisplay(); // Обновляем корзину
    });

    cartItemsContainer.appendChild(cartItem);
  });
}

// Функция для добавления товара в корзину
document.querySelectorAll('.add-to-cart-btn').forEach(button => {
  button.addEventListener('click', function () {
    const productName = this.getAttribute('data-product-name');
    const productPrice = parseInt(this.getAttribute('data-product-price'));
    const productImage = this.closest('.card').querySelector('img').src;
    const productDescription = this.closest('.card').querySelector('.card-text').textContent;
    const productId = Date.now(); // Используем уникальный ID для товара

    // Проверяем, есть ли товар в корзине, если есть - увеличиваем количество
    const existingProduct = cart.find(item => item.id === productId);
    if (existingProduct) {
      existingProduct.quantity += 1;
    } else {
      // Если товара нет в корзине, добавляем новый
      cart.push({
        id: productId,
        name: productName,
        price: productPrice,
        image: productImage,
        description: productDescription,
        quantity: 1
      });
    }

    // Обновляем количество товаров в корзине
    document.getElementById('cart-count').textContent = cart.length;

    // Обновляем отображение корзины
    updateCartDisplay();
  });
});

// Открытие модального окна с корзиной
document.getElementById('cart-button').addEventListener('click', () => {
  document.getElementById('cart-modal').style.display = 'block';
});

// Закрытие корзины
document.getElementById('cart-close').addEventListener('click', () => {
  document.getElementById('cart-modal').style.display = 'none';
});

// Обработчик для оформления заказа
document.getElementById('cart-buy').addEventListener('click', () => {
  alert('Спасибо за покупку!');
  cart = []; // Очищаем корзину после покупки
  document.getElementById('cart-count').textContent = cart.length;
  updateCartDisplay();
  document.getElementById('cart-modal').style.display = 'none'; // Закрыть корзину после покупки
});
