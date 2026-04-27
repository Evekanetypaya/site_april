const MENU_DATA = [
    {
        id: 1,
        title: 'Lavande',
        desc: 'A delicate and floral aperitif with notes of lavender and chamomile.',
        img: '../Home/assets/Image-1.png'
    },
    {
        id: 2,
        title: 'Primavera',
        desc: 'A refreshing and vibrant aperitif with bright citrus notes.',
        img: '../Home/assets/image 385.png'
    },
    {
        id: 3,
        title: 'Spezia',
        desc: 'A bold, spiced aperitif featuring cardamom, ginger, and cinnamon.',
        img: '../Home/assets/image 384.png'
    }
];

const renderMenu = () => {
    const app = document.getElementById('app');
    
    const htmlContent = MENU_DATA.map(item => `
        <article class="item-card">
            <div class="item-card__view">
                <h2 class="item-card__name">${item.title}</h2>
                <img src="${item.img}" alt="${item.title}" class="item-card__img">
            </div>
            <div class="item-card__body">
                <p class="item-card__desc">${item.desc}</p>
                <a href="#" class="item-card__link">Find near you</a>
            </div>
        </article>
    `).join('');

    app.insertAdjacentHTML('beforeend', htmlContent);
};

document.addEventListener('DOMContentLoaded', renderMenu);