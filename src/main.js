/*
 * На сайті Sunny Coffee є блок «Цитата дня»: одразу після завантаження сторінки
 * в ньому має зʼявитися випадкова цитата з сервера.
 * 1. Знайди на сторінці елемент .quote.
 * 2. Оголоси асинхронну стрілочну функцію showQuote і зроби в ній запит
 *    через axios.get за адресою https://dummyjson.com/quotes/random.
 * 3. Запиши в textContent елемента .quote рядок "QUOTE — AUTHOR"
 *    з полів quote і author відповіді.
 * 4. Виклич showQuote.
 */

import axios from 'axios';

// Твій код тут
const quoteBlock = document.querySelector('.quote');

const showQuote = async () => {
  const response = await axios.get('https://dummyjson.com/quotes/random');
  const { quote, author } = response.data;
  quoteBlock.textContent = `${quote} — ${author}`;
};

showQuote();
