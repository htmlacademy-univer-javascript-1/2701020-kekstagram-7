const FILE_TYPES = ['jpg', 'jpeg', 'png', 'webp'];

const uploadForm = document.querySelector('.img-upload__form');
const uploadInput = uploadForm.querySelector('.img-upload__input');
const previewImage = uploadForm.querySelector('.img-upload__preview img');
const effectPreviews = uploadForm.querySelectorAll('.effects__preview');
const initialPreviewSrc = previewImage.getAttribute('src');

let previewUrl = null;

const setPreview = (src) => {
  previewImage.src = src;

  effectPreviews.forEach((element) => {
    element.style.backgroundImage = src === initialPreviewSrc ? '' : `url("${src}")`;
  });
};

const resetPreview = () => {
  setPreview(initialPreviewSrc);

  if (previewUrl) {
    URL.revokeObjectURL(previewUrl);
    previewUrl = null;
  }
};

const showPreview = (file) => {
  resetPreview();
  previewUrl = URL.createObjectURL(file);
  setPreview(previewUrl);
};

const isImageFile = (file) => {
  if (file.type) {
    return file.type.startsWith('image/');
  }

  return FILE_TYPES.some((type) => file.name.toLowerCase().endsWith(`.${type}`));
};

export { uploadForm, uploadInput, previewImage, showPreview, resetPreview, isImageFile };
