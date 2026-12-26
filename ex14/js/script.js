const wonders = [
    {
        title: 'Vịnh Hạ Long',
        description: 'Gần 2.000 đảo đá vôi, Di sản thiên nhiên thế giới, thuộc Quảng Ninh.',
        image: 'images/1-vinh-ha-long.jpg'
    },
    {
        title: 'Hang Sơn Đoòng',
        description: 'Hang động tự nhiên lớn nhất thế giới, thuộc Quảng Bình.',
        image: 'images/2-son-doong.jpg'
    },
    {
        title: 'Thác Bản Giốc',
        description: 'Thác nước đẹp nhất Việt Nam, nằm ở Cao Bằng.',
        image: 'images/3-thac-ban-gioc.jpg'
    },
    {
        title: 'Fansipan',
        description: '“Mái nhà Đông Dương”, cao 3.147 m, thuộc Lào Cai.',
        image: 'images/4-fansipan.jpg'
    },
    {
        title: 'Đồng bằng sông Cửu Long',
        description: 'Vựa lúa, miệt vườn sông nước trù phú miền Nam.',
        image: 'images/5-mekong.jpg'
    },
    {
        title: 'Động Phong Nha',
        description: 'Hệ thống hang động kỳ vĩ, Di sản thiên nhiên thế giới.',
        image: 'images/6-phong-nha.jpg'
    }
];

const gridEl = document.querySelector('#wonders-grid');

function createWonderCard(item, index) {
    const article = document.createElement('article');
    article.className = 'wonder-card';

    const img = document.createElement('img');
    img.src = item.image;
    img.alt = item.title;
    img.width = 320;
    img.height = 150;
    img.loading = 'lazy';

    const body = document.createElement('div');
    body.className = 'wonder-body';

    const heading = document.createElement('h2');
    heading.textContent = `${index + 1}. ${item.title}`;

    const desc = document.createElement('p');
    desc.textContent = item.description;

    body.append(heading, desc);
    article.append(img, body);

    return article;
}

const fragment = document.createDocumentFragment();
wonders.forEach((wonder, index) => {
    fragment.appendChild(createWonderCard(wonder, index));
});
gridEl.appendChild(fragment);
