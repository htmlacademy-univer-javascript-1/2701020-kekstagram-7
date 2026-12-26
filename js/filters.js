import { renderGallery } from './gallery.js';

const RANDOM_PHOTOS_COUNT = 10;
const RERENDER_DELAY = 500;

const filtersContainer = document.querySelector('.img-filters');
const filterButtons = filtersContainer.querySelectorAll('.img-filters__button');

let photos = [];
let timeoutId = null;

const getRandomPhotos = (data) => {
  const shuffledPhotos = data.slice();

  for (let i = shuffledPhotos.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));

    [shuffledPhotos[i], shuffledPhotos[j]] =
      [shuffledPhotos[j], shuffledPhotos[i]];
  }

  return shuffledPhotos.slice(0, RANDOM_PHOTOS_COUNT);
};

const getDiscussedPhotos = (data) => data.slice().sort((a, b) =>
  b.comments.length - a.comments.length
);

const setActiveButton = (activeButton) => {
  filterButtons.forEach((button) => {
    button.classList.remove('img-filters__button--active');
  });

  activeButton.classList.add('img-filters__button--active');
};

const onFilterTimeout = (filterId) => {
  if (filterId === 'filter-random') {
    renderGallery(getRandomPhotos(photos));
    return;
  }

  if (filterId === 'filter-discussed') {
    renderGallery(getDiscussedPhotos(photos));
    return;
  }

  renderGallery(photos);
};

const onFilterClick = (evt) => {
  const button = evt.target.closest('.img-filters__button');

  if (!button || button.classList.contains('img-filters__button--active')) {
    return;
  }

  setActiveButton(button);

  clearTimeout(timeoutId);

  timeoutId = setTimeout(onFilterTimeout, RERENDER_DELAY, button.id);
};

const onPhotosLoaded = (evt) => {
  photos = evt.detail.photos;
  filtersContainer.classList.remove('img-filters--inactive');
  filtersContainer.addEventListener('click', onFilterClick);
};

document.addEventListener('photosloaded', onPhotosLoaded);
