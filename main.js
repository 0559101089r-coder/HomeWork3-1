const cards = [
    {
       id: 1,
       img: 'https://i.pinimg.com/736x/68/44/f4/6844f48a8320035d3093913d3f7b4ddd.jpg',
       title: 'Echo Drape',
       price: '2400 com'
    },

    {
        id: 2,
        img: 'https://i.pinimg.com/1200x/55/df/6c/55df6cdd548b38f849336b90820804c0.jpg',
        title: 'Urban Armor',
        price: '2500 com'
    },

    {
        id: 3,
        img: 'https://i.pinimg.com/736x/62/c2/ac/62c2ac99b0920d785d98ab2421c34f27.jpg',
        title: 'Cinnamon Wrap',
        price: '2900'
    }
]

const wrapper = document.getElementById('cards-wrapper');

cards.forEach(card => {
    const cardDiv = document.createElement('div');
    cardDiv.classList.add('card');

    const img = document.createElement('img');
    img.src = card.img;     
    img.alt = card.title;

    const title = document.createElement('h3');
    title.textContent = card.title;

    const price = document.createElement('p');
    price.textContent = card.price;

    const button = document.createElement('button');
    button.textContent = 'Купить';

    cardDiv.append(img, title, price, button);
    wrapper.appendChild(cardDiv);
});
