
import { renderThumbnails } from './thumbnails.js';
import { openBigPicture } from './big-picture.js';

const GET_DATA_URL = 'https://29.javascript.htmlacademy.pro/kekstagram/data';

let currentPhotos = [];

const renderGallery = (photos) => {
  currentPhotos = photos;
  renderThumbnails(currentPhotos);
};

const loadPhotos = async () => {
  try {
    const response = await fetch(GET_DATA_URL);

    if (!response.ok) {
      throw new Error('Не удалось загрузить фотографии');
    }

    const photos = await response.json();

    renderGallery(photos);

    document.dispatchEvent(new CustomEvent('photosloaded', {
      detail: { photos }
    }));
  } catch {
    const errorMessage = document.createElement('div');

    errorMessage.classList.add('data-error');
    errorMessage.textContent = 'Не удалось загрузить фотографии. Попробуйте обновить страницу.';

    document.body.append(errorMessage);
  }
};

const picturesContainer = document.querySelector('.pictures');

picturesContainer.addEventListener('click', (evt) => {
  const picture = evt.target.closest('.picture');

  if (!picture) {
    return;
  }

  const pictures = Array.from(picturesContainer.querySelectorAll('.picture'));
  const pictureIndex = pictures.indexOf(picture);
  const photo = currentPhotos[pictureIndex];

  if (photo) {
    openBigPicture(photo);
  }
});

loadPhotos();

export { renderGallery };
