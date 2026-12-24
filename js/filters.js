
import { renderGallery } from './gallery.js';

const filtersContainer = document.querySelector('.img-filters');
const defaultFilter = document.querySelector('#filter-default');
const randomFilter = document.querySelector('#filter-random');
const discussedFilter = document.querySelector('#filter-discussed');

const RANDOM_PHOTOS_COUNT = 10;
const RERENDER_DELAY = 500;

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

const getDiscussedPhotos = (data) => (
  data.slice().sort((a, b) => b.comments.length - a.comments.length)
);

const setActiveButton = (activeButton) => {
  filtersContainer.querySelectorAll('.img-filters__button').forEach((button) => {
    button.classList.remove('img-filters__button--active');
  });

  activeButton.classList.add('img-filters__button--active');
};

const applyFilter = (filter) => {
  if (filter === 'random') {
    renderGallery(getRandomPhotos(photos));
    return;
  }

  if (filter === 'discussed') {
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

  timeoutId = setTimeout(() => {
    if (button === randomFilter) {
      applyFilter('random');
    } else if (button === discussedFilter) {
      applyFilter('discussed');
    } else {
      applyFilter('default');
    }
  }, RERENDER_DELAY);
};

document.addEventListener('photosloaded', (evt) => {
  photos = evt.detail.photos;

  filtersContainer.classList.remove('img-filters--inactive');

  filtersContainer.addEventListener('click', onFilterClick);
});
