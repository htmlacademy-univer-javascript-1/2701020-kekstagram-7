const BASE_URL = 'https://32.javascript.htmlacademy.pro/kekstagram';

const getData = async () => {
  const response = await fetch(`${BASE_URL}/data`);

  if (!response.ok) {
    throw new Error('Не удалось загрузить фотографии');
  }

  return response.json();
};

const sendData = async (body) => {
  const response = await fetch(`${BASE_URL}/`, {
    method: 'POST',
    body
  });

  if (!response.ok) {
    throw new Error('Не удалось отправить фотографию');
  }
};

export { getData, sendData };
