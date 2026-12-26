import { uploadForm, previewImage } from './upload.js';

const SCALE_STEP = 25;
const SCALE_MIN = 25;
const SCALE_MAX = 100;
const SCALE_DEFAULT = 100;

const scaleSmaller = uploadForm.querySelector('.scale__control--smaller');
const scaleBigger = uploadForm.querySelector('.scale__control--bigger');
const scaleValue = uploadForm.querySelector('.scale__control--value');

const changeScale = (value) => {
  scaleValue.value = `${value}%`;
  previewImage.style.transform = `scale(${value / 100})`;
};

const onScaleSmallerClick = () => {
  const currentScale = parseInt(scaleValue.value, 10);
  changeScale(Math.max(currentScale - SCALE_STEP, SCALE_MIN));
};

const onScaleBiggerClick = () => {
  const currentScale = parseInt(scaleValue.value, 10);
  changeScale(Math.min(currentScale + SCALE_STEP, SCALE_MAX));
};

const resetScale = () => changeScale(SCALE_DEFAULT);

scaleSmaller.addEventListener('click', onScaleSmallerClick);
scaleBigger.addEventListener('click', onScaleBiggerClick);

resetScale();

export { resetScale };
