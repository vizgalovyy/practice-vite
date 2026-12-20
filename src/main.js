import axios from 'axios';
import iziToast from 'izitoast';
import 'izitoast/dist/css/iziToast.min.css';

const API_KEY = '58992947-01137586132e63c1f80084e89';
let page = 1; // номер групи, яку завантажимо наступною

const gallery = document.querySelector('.gallery');
const loadMoreBtn = document.querySelector('.load-more');

const renderImages = images => {
  const markup = images
    .map(
      ({ webformatURL, tags }) =>
        `<li><img src="${webformatURL}" alt="${tags}" width="300" /></li>`
    )
    .join('');
  gallery.insertAdjacentHTML('beforeend', markup);
};

const perPage = 15;

const fetchImages = async pageNumber => {
  const response = await axios.get('https://pixabay.com/api/', {
    params: {
      key: API_KEY,
      q: 'coffee',
      page: pageNumber,
      per_page: perPage,
    },
  });
  return response.data;
};

const loadImages = async () => {
  try {
    const { hits, totalHits } = await fetchImages(page);
    renderImages(hits);

    const totalPages = Math.ceil(totalHits / perPage);
    if (page >= totalPages) {
      loadMoreBtn.classList.add('is-hidden');
      iziToast.info({
        position: 'topRight',
        message: "You've reached the end of the collection",
      });
    }

    page += 1;
  } catch (error) {
    console.log(error);
  }
};

loadImages();
loadMoreBtn.addEventListener('click', loadImages);
