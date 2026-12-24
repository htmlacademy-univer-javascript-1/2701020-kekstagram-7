
const scaleSmaller = document.querySelector('.scale__control--smaller');
const scaleBigger = document.querySelector('.scale__control--bigger');
const scaleValue = document.querySelector('.scale__control--value');
const previewImage = document.querySelector('.img-upload__preview img');

const SCALE_STEP = 25;
const SCALE_MIN = 25;
const SCALE_MAX = 100;
const SCALE_DEFAULT = 100;

// Изменяем масштаб фотографии
const changeScale = (value) => {
  scaleValue.value = `${value}%`;
  previewImage.style.transform = `scale(${value / 100})`;
};

// Уменьшаем масштаб
scaleSmaller.addEventListener('click', () => {
  const currentScale = parseInt(scaleValue.value, 10);
  const newScale = Math.max(currentScale - SCALE_STEP, SCALE_MIN);

  changeScale(newScale);
});

// Увеличиваем масштаб
scaleBigger.addEventListener('click', () => {
  const currentScale = parseInt(scaleValue.value, 10);
  const newScale = Math.min(currentScale + SCALE_STEP, SCALE_MAX);

  changeScale(newScale);
});

// Сбрасываем масштаб к исходному
const resetScale = () => {
  changeScale(SCALE_DEFAULT);
};

resetScale();

export { resetScale };
