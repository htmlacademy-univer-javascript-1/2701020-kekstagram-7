import { sendData } from './api.js';
import { uploadForm, uploadInput, showPreview, resetPreview, isImageFile } from './upload.js';
import { resetScale } from './scale.js';
import { resetEffects } from './effects.js';
import { isEscapeKey } from './util.js';

const MAX_HASHTAGS_COUNT = 5;
const MAX_HASHTAG_LENGTH = 20;
const MAX_COMMENT_LENGTH = 140;
const HASHTAG_PATTERN = /^#[a-zа-яё0-9]+$/i;

const uploadOverlay = uploadForm.querySelector('.img-upload__overlay');
const submitButton = uploadForm.querySelector('.img-upload__submit');
const hashtagsInput = uploadForm.querySelector('.text__hashtags');
const descriptionInput = uploadForm.querySelector('.text__description');
const submitButtonText = submitButton.textContent.trim();

const createMessage = (type) => {
  const template = document.querySelector(`#${type}`);
  const element = template.content.firstElementChild.cloneNode(true);

  return {
    element,
    inner: element.querySelector(`.${type}__inner`),
    button: element.querySelector(`.${type}__button`)
  };
};

const successMessage = createMessage('success');
const errorMessage = createMessage('error');

let activeMessage = null;

const pristine = new Pristine(uploadForm, {
  classTo: 'img-upload__field-wrapper',
  errorTextParent: 'img-upload__field-wrapper',
  errorTextClass: 'pristine-error'
});

const getHashtags = (value) => value.trim().split(/\s+/).filter(Boolean);

const validateHashtagsCount = (value) => {
  const hashtags = getHashtags(value);
  return hashtags.length <= MAX_HASHTAGS_COUNT;
};

const validateHashtags = (value) => {
  const hashtags = getHashtags(value);

  return hashtags.every((hashtag) => (
    hashtag.length <= MAX_HASHTAG_LENGTH &&
    HASHTAG_PATTERN.test(hashtag)
  ));
};

const validateUniqueHashtags = (value) => {
  const hashtags = getHashtags(value.toLowerCase());
  return new Set(hashtags).size === hashtags.length;
};

const validateComment = (value) => (
  value.length <= MAX_COMMENT_LENGTH
);

pristine.addValidator(
  hashtagsInput,
  validateHashtagsCount,
  'Нельзя указать больше пяти хештегов'
);

pristine.addValidator(
  hashtagsInput,
  validateHashtags,
  'Хештег должен начинаться с # и содержать от 2 до 20 символов'
);

pristine.addValidator(
  hashtagsInput,
  validateUniqueHashtags,
  'Хештеги не должны повторяться'
);

pristine.addValidator(
  descriptionInput,
  validateComment,
  'Комментарий не должен превышать 140 символов'
);

const closeMessage = () => {
  const isError = activeMessage === errorMessage;
  activeMessage.element.remove();
  activeMessage = null;
  document.removeEventListener('click', onDocumentClick);

  if (isError) {
    submitButton.focus({ preventScroll: true });
  } else {
    document.removeEventListener('keydown', onDocumentKeydown);
    uploadInput.focus({ preventScroll: true });
  }
};

function onDocumentClick(evt) {
  if (activeMessage.button.contains(evt.target) || !activeMessage.inner.contains(evt.target)) {
    closeMessage();
  }
}

const showMessage = (message) => {
  activeMessage = message;
  document.body.append(message.element);
  document.addEventListener('click', onDocumentClick);
  document.addEventListener('keydown', onDocumentKeydown);
  message.button.focus({ preventScroll: true });
};

function onDocumentKeydown(evt) {
  if (!isEscapeKey(evt)) {
    return;
  }

  if (activeMessage) {
    evt.preventDefault();
    closeMessage();
    return;
  }

  if (submitButton.disabled || document.activeElement === hashtagsInput ||
    document.activeElement === descriptionInput) {
    return;
  }

  evt.preventDefault();
  uploadForm.reset();
}

const onUploadInputChange = () => {
  const file = uploadInput.files[0];

  if (!file || submitButton.disabled || activeMessage) {
    return;
  }

  if (!isImageFile(file)) {
    uploadInput.value = '';
    return;
  }

  showPreview(file);
  uploadOverlay.classList.remove('hidden');
  document.body.classList.add('modal-open');
  document.addEventListener('keydown', onDocumentKeydown);
};

const onUploadFormReset = (evt) => {
  if (submitButton.disabled || activeMessage) {
    evt.preventDefault();
    return;
  }

  uploadOverlay.classList.add('hidden');
  document.body.classList.remove('modal-open');
  document.removeEventListener('keydown', onDocumentKeydown);
  pristine.reset();
  resetPreview();
  resetScale();
  resetEffects();
};

const onUploadFormSubmit = async (evt) => {
  evt.preventDefault();

  if (submitButton.disabled || activeMessage || !pristine.validate()) {
    return;
  }

  submitButton.disabled = true;
  submitButton.textContent = 'Публикую...';

  try {
    await sendData(new FormData(uploadForm));
  } catch (error) {
    showMessage(errorMessage);
    return;
  } finally {
    submitButton.disabled = false;
    submitButton.textContent = submitButtonText;
  }

  uploadForm.reset();
  showMessage(successMessage);
};

uploadInput.addEventListener('change', onUploadInputChange);
uploadForm.addEventListener('reset', onUploadFormReset);
uploadForm.addEventListener('submit', onUploadFormSubmit);
