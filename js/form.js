import { sendData } from './api.js';

import { resetScale } from './scale.js';
import { resetEffects } from './effects.js';

const uploadForm = document.querySelector('.img-upload__form');
const uploadInput = document.querySelector('.img-upload__input');
const uploadOverlay = document.querySelector('.img-upload__overlay');
const submitButton = document.querySelector('.img-upload__submit');

const hashtagsInput = document.querySelector('.text__hashtags');
const descriptionInput = document.querySelector('.text__description');

const previewImage = document.querySelector('.img-upload__preview img');
const effectPreviews = document.querySelectorAll('.effects__preview');

const successTemplate = document.querySelector('#success');
const errorTemplate = document.querySelector('#error');

const MAX_HASHTAGS_COUNT = 5;
const MAX_HASHTAG_LENGTH = 20;
const MAX_COMMENT_LENGTH = 140;

let isSubmitting = false;
let previewUrl = null;
let isResetting = false;
const initialPreviewSrc = previewImage.getAttribute('src');

// Создаём экземпляр Pristine
const pristine = new Pristine(uploadForm, {
  classTo: 'img-upload__field-wrapper',
  errorTextParent: 'img-upload__field-wrapper',
  errorTextClass: 'pristine-error'
});

// Проверяем количество хештегов
const validateHashtagsCount = (value) => {
  const hashtags = value.trim().split(/\s+/).filter(Boolean);
  return hashtags.length <= MAX_HASHTAGS_COUNT;
};

// Проверяем правильность каждого хештега
const validateHashtags = (value) => {
  const hashtags = value.trim().split(/\s+/).filter(Boolean);

  return hashtags.every((hashtag) => (
    hashtag.length <= MAX_HASHTAG_LENGTH &&
    /^#[a-zа-яё0-9]{1,19}$/i.test(hashtag)
  ));
};

// Проверяем отсутствие повторяющихся хештегов
const validateUniqueHashtags = (value) => {
  const hashtags = value.trim().toLowerCase().split(/\s+/).filter(Boolean);
  return new Set(hashtags).size === hashtags.length;
};

// Проверяем длину комментария
const validateComment = (value) => (
  value.length <= MAX_COMMENT_LENGTH
);

// Добавляем проверки Pristine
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

// Загружаем выбранную фотографию
const showPreview = () => {
  const file = uploadInput.files[0];

  if (!file) {
    return;
  }

  if (previewUrl) {
    URL.revokeObjectURL(previewUrl);
  }

  previewUrl = URL.createObjectURL(file);

  previewImage.src = previewUrl;

  effectPreviews.forEach((effectPreview) => {
    effectPreview.style.backgroundImage = `url("${previewUrl}")`;
  });
};

// Сбрасываем предварительный просмотр
const resetPreview = () => {
  previewImage.setAttribute('src', initialPreviewSrc);

  effectPreviews.forEach((effectPreview) => {
    effectPreview.style.backgroundImage = '';
  });

  if (previewUrl) {
    URL.revokeObjectURL(previewUrl);
    previewUrl = null;
  }
};

// Открываем форму
const openUploadForm = () => {
  if (!uploadInput.files.length || isSubmitting) {
    return;
  }

  showPreview();

  uploadOverlay.classList.remove('hidden');
  document.body.classList.add('modal-open');

  document.addEventListener('keydown', onDocumentKeydown);
};

// Закрываем форму
const closeUploadForm = () => {
  uploadOverlay.classList.add('hidden');
  document.body.classList.remove('modal-open');

  isResetting = true;
  uploadForm.reset();
  isResetting = false;
  uploadInput.value = '';

  pristine.reset();
  resetPreview();
  resetScale();
  resetEffects();

  document.removeEventListener('keydown', onDocumentKeydown);
};

// Показываем сообщение об успехе или ошибке
const showMessage = (type) => {
  const template = type === 'success' ? successTemplate : errorTemplate;

  if (!template) {
    return;
  }

  const message = template.content.cloneNode(true).firstElementChild;

  document.body.append(message);

  const closeButton = message.querySelector(`.${type}__button`);

  const closeMessage = () => {
    message.remove();
    document.removeEventListener('keydown', onMessageKeydown);
  };

  function onMessageKeydown(evt) {
    if (evt.key === 'Escape') {
      evt.preventDefault();
      closeMessage();
    }
  }

  if (closeButton) {
    closeButton.addEventListener('click', closeMessage);
  }

  message.addEventListener('click', (evt) => {
    if (evt.target === message) {
      closeMessage();
    }
  });

  document.addEventListener('keydown', onMessageKeydown);
};

// Закрытие формы по Escape
function onDocumentKeydown(evt) {
  if (evt.key !== 'Escape') {
    return;
  }

  if (document.querySelector('.success, .error')) {
    return;
  }

  if (
    document.activeElement === hashtagsInput ||
    document.activeElement === descriptionInput
  ) {
    return;
  }

  if (isSubmitting) {
    return;
  }

  evt.preventDefault();
  closeUploadForm();
}

// Открываем форму после выбора фотографии
uploadInput.addEventListener('change', openUploadForm);

// Закрываем форму по кнопке
uploadForm.addEventListener('reset', (evt) => {
  if (isResetting) {
    return;
  }

  evt.preventDefault();

  if (!isSubmitting) {
    closeUploadForm();
  }
});

// Отправляем форму на сервер
uploadForm.addEventListener('submit', async (evt) => {
  evt.preventDefault();

  if (isSubmitting || !pristine.validate()) {
    return;
  }

  isSubmitting = true;
  submitButton.disabled = true;
  submitButton.textContent = 'Публикую...';

  try {
    await sendData(new FormData(uploadForm));

    closeUploadForm();
    showMessage('success');
  } catch (error) {
    showMessage('error');
  } finally {
    isSubmitting = false;
    submitButton.disabled = false;
    submitButton.textContent = 'Опубликовать';
  }
});
