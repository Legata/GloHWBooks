'use strict';

const books = document.querySelectorAll('.book');

const booksArray = Array.from(books);

function getBookNumber(el) {
    const h2 = el.querySelector('h2 a');
    const text = h2.textContent;
    const match = text.match(/Книга (\d)/);
    return match ? parseInt(match[1], 10) : Infinity;
}

booksArray.sort((a, b) => getBookNumber(a) - getBookNumber(b));

const booksContainer = document.querySelector('.books');
booksArray.forEach(book => booksContainer.appendChild(book));

const adv = document.querySelector('.adv');
if (adv) {
    adv.style.backgroundImage = 'url("./image/open_book.jpg")';
}

const book3 = booksArray.find(book => getBookNumber(book) === 3);
if (book3) {
    const h2 = book3.querySelector('h2 a');
    h2.textContent = 'Книга 3. this и Прототипы Объектов';
}

if (adv) {
    adv.remove();
}

const book2 = booksArray.find(book => getBookNumber(book) === 2);
const book5 = booksArray.find(book => getBookNumber(book) === 5);

function sortChapters(ul) {
    const items = Array.from(ul.children);
    items.sort((a, b) => {
        const textA = a.textContent.toLowerCase();
        const textB = b.textContent.toLowerCase();
        const order = {
            'введение': 1,
            'предисловие': 2,
            'глава': 3,
            'приложение': 4
        };

        const rankA = order[Object.keys(order).find(key => textA.startsWith(key))] || 5;
        const rankB = order[Object.keys(order).find(key => textB.startsWith(key))] || 5;

        if (rankA !== rankB) return rankA - rankB;

        const numA = textA.match(/глава (\d)/i)?.[1] || 0;
        const numB = textB.match(/глава (\d)/i)?.[1] || 0;
        return parseInt(numA, 10) - parseInt(numB, 10);
    });

    ul.innerHTML = '';
    items.forEach(item => ul.appendChild(item));
}
if (book2) {
    const ul2 = book2.querySelector('ul');
    if (ul2) sortChapters(ul2);
}

if (book5) {
    const ul5 = book5.querySelector('ul');
    if (ul5) sortChapters(ul5);
}


const book6 = booksArray.find(book => getBookNumber(book) === 6);
if (book6) {
    const ul6 = book6.querySelector('ul');
    if (ul6) {
        const newLi = document.createElement('li');
        newLi.textContent = 'Глава 8: За пределами ES6';
        const chapters = Array.from(ul6.children).filter(li =>
            li.textContent.toLowerCase().startsWith('глава')
        );
        if (chapters.length > 0) {
            const lastChapter = chapters[chapters.length - 1];
            ul6.insertBefore(newLi, lastChapter.nextSibling);
        } else {
            ul6.appendChild(newLi);
        }
    }
}
