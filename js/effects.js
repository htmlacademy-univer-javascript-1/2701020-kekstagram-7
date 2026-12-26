import { uploadForm, previewImage } from './upload.js';

const EFFECTS = {
  none: {
    style: 'none',
    min: 0,
    max: 1,
    step: 0.1,
    start: 1,
    unit: ''
  },
  chrome: {
    style: 'grayscale',
    min: 0,
    max: 1,
    step: 0.1,
    start: 1,
    unit: ''
  },
  sepia: {
    style: 'sepia',
    min: 0,
    max: 1,
    step: 0.1,
    start: 1,
    unit: ''
  },
  marvin: {
    style: 'invert',
    min: 0,
    max: 100,
    step: 1,
    start: 100,
    unit: '%'
  },
  phobos: {
    style: 'blur',
    min: 0,
    max: 3,
    step: 0.1,
    start: 3,
    unit: 'px'
  },
  heat: {
    style: 'brightness',
    min: 1,
    max: 3,
    step: 0.1,
    start: 3,
    unit: ''
  }
};

const effectLevel = uploadForm.querySelector('.effect-level');
const effectLevelSlider = uploadForm.querySelector('.effect-level__slider');
const effectLevelValue = uploadForm.querySelector('.effect-level__value');
const effectsList = uploadForm.querySelector('.effects__list');

const originalEffect = effectsList.querySelector('#effect-none');

let currentEffect = 'none';

noUiSlider.create(effectLevelSlider, {
  range: {
    min: 0,
    max: 1
  },
  start: 1,
  step: 0.1,
  connect: 'lower'
});

const onEffectLevelSliderUpdate = () => {
  const effect = EFFECTS[currentEffect];
  const value = Number(effectLevelSlider.noUiSlider.get());

  effectLevelValue.value = value;

  if (currentEffect === 'none') {
    previewImage.style.filter = '';
    return;
  }

  const filterValue = `${value}${effect.unit}`;
  previewImage.style.filter = `${effect.style}(${filterValue})`;
};

const onEffectsListChange = (evt) => {
  if (!evt.target.matches('.effects__radio')) {
    return;
  }

  currentEffect = evt.target.value;

  const effect = EFFECTS[currentEffect];

  effectLevelSlider.noUiSlider.updateOptions({
    range: {
      min: effect.min,
      max: effect.max
    },
    step: effect.step
  });

  effectLevelSlider.noUiSlider.set(effect.start);

  if (currentEffect === 'none') {
    effectLevel.classList.add('hidden');
  } else {
    effectLevel.classList.remove('hidden');
  }
};

effectLevelSlider.noUiSlider.on('update', onEffectLevelSliderUpdate);

effectsList.addEventListener('change', onEffectsListChange);

const resetEffects = () => {
  currentEffect = 'none';

  originalEffect.checked = true;

  effectLevel.classList.add('hidden');

  effectLevelSlider.noUiSlider.updateOptions({
    range: {
      min: 0,
      max: 1
    },
    step: 0.1
  });

  effectLevelSlider.noUiSlider.set(1);

  previewImage.style.filter = '';
  effectLevelValue.value = 100;
};

resetEffects();

export { resetEffects };
