
const PEOPLE = [
    {
        id: 'arman-nur',
        name: 'Arman Nur',
        portrait: './images/arman-nur/portrait.jpg',
        theme: 'olive',
    },
    {
        id: 'frida-kahlo',
        name: 'Frida Kahlo',
        portrait: './images/frida-kahlo/portrait.jpg',
        theme: 'garnet',
    },
    {
        id: 'kim-namjoon',
        name: 'Kim Namjoon',
        portrait: './images/kim-namjoon/portrait.jpg',
        portraitPosition: 'center 2%',
        theme: 'graphite',
    },
    {
        id: 'paulo-freire',
        name: 'Paulo Freire',
        portrait: './images/paulo-freire/portrait.jpg',
        theme: 'olive',
    },
    {
        id: 'sergei-parajanov',
        name: 'Sergei Parajanov',
        portrait: './images/sergei-parajanov/portrait.jpg',
        portraitPosition: 'center 5%',
        theme: 'garnet',
    },
    {
        id: 'zaha-hadid',
        name: 'Zaha Hadid',
        portrait: './images/zaha-hadid/portrait.jpg',
        theme: 'graphite',
    },
    {
        id: 'rene-lalique',
        name: 'René Lalique',
        portrait: './images/rene-lalique/portrait.jpg',
        theme: 'olive',
    },
    {
        id: 'salvador-dali',
        name: 'Salvador Dalí',
        portrait: './images/salvador-dali/portrait.jpg',
        theme: 'garnet',
    },
    {
        id: 'pedro-almodovar',
        name: 'Pedro Almodóvar',
        portrait: './images/pedro-almodovar/portrait.jpg',
        theme: 'graphite',
    },
];


const track = document.querySelector('.carousel__track');

const prevButton = document.querySelector('.carousel__button--prev');

const nextButton = document.querySelector('.carousel__button--next');


function createSlides() {
	PEOPLE.forEach((person, index) => {
		const slide = document.createElement('article');
		slide.classList.add('carousel__slide');
		slide.dataset.theme = person.theme;

	slide.innerHTML = `
    <img
        class="carousel__image"
        src="${person.portrait}"
        alt="${person.name}"
        style="object-position: ${person.portraitPosition || "center"};"
    >
    <h2 class="carousel__name">
        ${person.name}
    </h2>
`;

		slide.dataset.index = index;

		track.appendChild(slide);
	});
}

createSlides();

const slides = Array.from(track.children);

let currentIndex = 2;

function updateCarousel() {
	const total = slides.length;

	slides.forEach((slide, index) => {
		slide.classList.remove('is-active', 'is-near', 'is-far', 'is-hidden');

		const position = (index - currentIndex + total) % total;

		if (position === 0) {
			slide.classList.add('is-active');
		} else if (position === 1 || position === total - 1) {
			slide.classList.add('is-near');
		} else if (position === 2 || position === total - 2) {
			slide.classList.add('is-far');
		} else {
			slide.classList.add('is-hidden');
		}
	});

	//document.body.dataset.theme =
    //    PEOPLE[currentIndex].theme;

}

prevButton.addEventListener('click', () => {
	currentIndex = (currentIndex - 1 + slides.length) % slides.length;
	updateCarousel();
});

nextButton.addEventListener('click', () => {
	currentIndex = (currentIndex + 1) % slides.length;
	updateCarousel();
});

updateCarousel();
