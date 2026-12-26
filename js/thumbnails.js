const pictureTemplate = document.querySelector('#picture').content.querySelector('.picture');
const picturesContainer = document.querySelector('.pictures');

let thumbnails = [];

const createThumbnail = (photo) => {
  const pictureElement = pictureTemplate.cloneNode(true);
  const image = pictureElement.querySelector('.picture__img');

  image.src = photo.url;
  image.alt = photo.description;

  pictureElement.querySelector('.picture__likes').textContent = photo.likes;
  pictureElement.querySelector('.picture__comments').textContent = photo.comments.length;

  return pictureElement;
};

const renderThumbnails = (photos) => {
  thumbnails.forEach((thumbnail) => thumbnail.remove());
  thumbnails = photos.map(createThumbnail);
  picturesContainer.append(...thumbnails);
};

const getThumbnailIndex = (thumbnail) => thumbnails.indexOf(thumbnail);

export { renderThumbnails, picturesContainer, getThumbnailIndex };
