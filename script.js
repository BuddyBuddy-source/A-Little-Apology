const pages = [...document.querySelectorAll('.page')];
let currentPage = 0;
let hearts = 0;

function showPage(index) {
  pages[currentPage].classList.remove('active');
  currentPage = index;
  pages[currentPage].classList.add('active');
}

document.querySelectorAll('.next-btn').forEach((button) => {
  button.addEventListener('click', () => showPage(Math.min(currentPage + 1, pages.length - 1)));
});

const forgiveBtn = document.getElementById('forgiveBtn');
const progressFill = document.getElementById('progressFill');
const tapCount = document.getElementById('tapCount');
const closingLine = document.getElementById('closingLine');

forgiveBtn.addEventListener('click', () => {
  hearts += 1;
  const progress = Math.min(hearts, 10) * 10;
  progressFill.style.width = `${progress}%`;
  tapCount.textContent = `${hearts} ${hearts === 1 ? 'heart' : 'hearts'} added 💗`;

  if (hearts < 10) {
    closingLine.textContent = 'A little more kindness, one heart at a time. 🌷';
  } else {
    closingLine.textContent = '10 hearts! Thank you for hearing me out. I’ll keep trying to do better. 🐸💗';
    forgiveBtn.textContent = 'Add another heart 💗';
  }
});

document.getElementById('backBtn').addEventListener('click', () => showPage(0));
