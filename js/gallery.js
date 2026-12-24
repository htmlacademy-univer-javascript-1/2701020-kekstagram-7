
import { renderThumbnails } from './thumbnails.js';
import { openBigPicture } from './big-picture.js';

import { getData } from './api.js';

const ALERT_SHOW_TIME = 5000;

let currentPhotos = [];

const renderGallery = (photos) => {
  currentPhotos = photos;
  renderThumbnails(currentPhotos);
};

const loadPhotos = async () => {
  try {
    const photos = await getData();

    renderGallery(photos);

    document.dispatchEvent(new CustomEvent('photosloaded', {
      detail: { photos }
    }));
  } catch (error) {
    const errorMessage = document.createElement('div');

    errorMessage.classList.add('data-error');
    errorMessage.textContent = 'Не удалось загрузить фотографии. Попробуйте обновить страницу.';

    errorMessage.setAttribute('role', 'alert');
    Object.assign(errorMessage.style, {
      position: 'fixed',
      top: '0',
      left: '0',
      right: '0',
      zIndex: '1000',
      padding: '20px',
      backgroundColor: '#b00020',
      color: '#ffffff',
      textAlign: 'center'
    });
    document.body.append(errorMessage);
    setTimeout(() => errorMessage.remove(), ALERT_SHOW_TIME);
  }
};

const picturesContainer = document.querySelector('.pictures');

picturesContainer.addEventListener('click', (evt) => {
  const picture = evt.target.closest('.picture');

  if (!picture) {
    return;
  }

  evt.preventDefault();

  const pictures = Array.from(picturesContainer.querySelectorAll('.picture'));
  const pictureIndex = pictures.indexOf(picture);
  const photo = currentPhotos[pictureIndex];

  if (photo) {
    openBigPicture(photo);
  }
});

loadPhotos();

export { renderGallery };
