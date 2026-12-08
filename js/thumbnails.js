
const pictureTemplate = document.querySelector('#picture');
const picturesContainer = document.querySelector('.pictures');

const createThumbnail = (photo) => {
  const pictureElement = pictureTemplate.content
    .querySelector('.picture')
    .cloneNode(true);

  const image = pictureElement.querySelector('.picture__img');

  image.src = photo.url;
  image.alt = photo.description;

  pictureElement.querySelector('.picture__likes').textContent = photo.likes;
  pictureElement.querySelector('.picture__comments').textContent = photo.comments.length;

  return pictureElement;
};

const renderThumbnails = (photos) => {
  picturesContainer.querySelectorAll('.picture').forEach((picture) => {
    picture.remove();
  });

  const fragment = document.createDocumentFragment();

  photos.forEach((photo) => {
    fragment.append(createThumbnail(photo));
  });

  picturesContainer.append(fragment);
};

export { renderThumbnails };
