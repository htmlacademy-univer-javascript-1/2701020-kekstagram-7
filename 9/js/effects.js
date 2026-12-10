
const effectLevel = document.querySelector('.effect-level');
const effectLevelSlider = document.querySelector('.effect-level__slider');
const effectLevelValue = document.querySelector('.effect-level__value');
const previewImage = document.querySelector('.img-upload__preview img');
const effectsList = document.querySelector('.effects__list');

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

let currentEffect = 'none';

// Создаём слайдер
noUiSlider.create(effectLevelSlider, {
  range: {
    min: 0,
    max: 100
  },
  start: 100,
  step: 1,
  connect: 'lower'
});

// Применяем эффект к фотографии
const applyEffect = () => {
  const effect = EFFECTS[currentEffect];
  const value = Number(effectLevelSlider.noUiSlider.get());

  effectLevelValue.value = value;

  if (currentEffect === 'none') {
    previewImage.style.filter = '';
    return;
  }

  let filterValue = value;

  if (currentEffect === 'marvin') {
    filterValue = `${value}%`;
  }

  if (currentEffect === 'phobos') {
    filterValue = `${value}px`;
  }

  previewImage.style.filter = `${effect.style}(${filterValue})`;
};

// Меняем эффект
const onEffectChange = (evt) => {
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
    step: effect.step,
    start: effect.start
  });

  if (currentEffect === 'none') {
    effectLevel.classList.add('hidden');
  } else {
    effectLevel.classList.remove('hidden');
  }

  applyEffect();
};

// Изменяем интенсивность слайдером
effectLevelSlider.noUiSlider.on('update', () => {
  applyEffect();
});

// Слушаем выбор эффекта
effectsList.addEventListener('change', onEffectChange);

// Сбрасываем эффект
const resetEffects = () => {
  currentEffect = 'none';

  const originalEffect = document.querySelector('#effect-none');

  if (originalEffect) {
    originalEffect.checked = true;
  }

  effectLevel.classList.add('hidden');

  effectLevelSlider.noUiSlider.updateOptions({
    range: {
      min: 0,
      max: 1
    },
    step: 0.1,
    start: 1
  });

  previewImage.style.filter = '';
  effectLevelValue.value = 100;
};

resetEffects();

export { resetEffects };
