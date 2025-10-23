
const bagCard = document.getElementById('bag-card');
const bagModal = document.getElementById('bag-modal');
const closeBagModal = document.getElementById('close-bag-modal');

bagCard.addEventListener('click', function() {
  bagModal.classList.remove('hidden');
});


closeBagModal.addEventListener('click', function() {
  bagModal.classList.add('hidden');
});

window.addEventListener('click', function(event) {
  if (event.target === bagModal) {
    bagModal.classList.add('hidden');
  }
});

const clothesCard = document.getElementById('clothes-card');
const clothesModal = document.getElementById('clothes-modal');
const closeClothesModal = document.getElementById('close-clothes-modal');
clothesCard.addEventListener('click', function() {
  clothesModal.classList.remove('hidden');
});
closeClothesModal.addEventListener('click', function() {
  clothesModal.classList.add('hidden');
});
window.addEventListener('click', function(event) {
  if (event.target === clothesModal) {
    clothesModal.classList.add('hidden');
  }
});


const shortCard = document.getElementById('short-card');
const shortModal = document.getElementById('short-modal');
const closeShortModal = document.getElementById('close-short-modal');
shortCard.addEventListener('click', function() {
  shortModal.classList.remove('hidden');
});
closeShortModal.addEventListener('click', function() {
  shortModal.classList.add('hidden');
});
window.addEventListener('click', function(event) {
  if (event.target === shortModal) {
    shortModal.classList.add('hidden');
  }
});


const makeupCard = document.getElementById('makeup-card');
const makeupModal = document.getElementById('makeup-modal');
const closeMakeupModal = document.getElementById('close-makeup-modal');
makeupCard.addEventListener('click', function() {
  makeupModal.classList.remove('hidden');
});
closeMakeupModal.addEventListener('click', function() {
  makeupModal.classList.add('hidden');
});
window.addEventListener('click', function(event) {
  if (event.target === makeupModal) {
    makeupModal.classList.add('hidden');
  }
});