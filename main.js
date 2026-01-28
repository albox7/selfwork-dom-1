
// FUNCTION

// Restituisce colori random rgb da 0 a 255
function randomColors() {
	return `rgb(
		${Math.floor(Math.random() * 256)},
		${Math.floor(Math.random() * 256)},
		${Math.floor(Math.random() * 256)}
  	)`;
}



// SELEZIONE DEGLI ELEMENTI HTML

// Tutti i paragrafi
const paragrafi = document.querySelectorAll('p');


// Pulsante per assegnare colori casuali ai paragrafi
const btnRandomColors = document.querySelector('#btnRandomColors');


// Pulsante per rendere il testo in grasetto
const btnTextBold = document.querySelector('#btnTextBold');


// Pulsante per nascondere o mostrare i paragrafi
const btnToggleView = document.querySelector('#btnToggleView');


// Pulsante per resettare tutti gli stati
const resetAll = document.querySelector('#resetAll');




// BUTTON RANDOM COLORS
btnRandomColors.addEventListener('click', () => {
	paragrafi.forEach(el => {
		el.style.color = randomColors();
	});
});



// BUTTON BOLD
btnTextBold.addEventListener('click', () => {
	paragrafi.forEach(el => {
		el.classList.add('strong');
	});
});



// BUTTON SHOW / HIDE
btnToggleView.addEventListener('click', () => {
	paragrafi.forEach(el => {
		el.classList.toggle('hide');
	});
});



// BUTTON RESET
resetAll.addEventListener('click', () => {
	paragrafi.forEach(el => {
		el.classList.remove('strong', 'hide');
		el.style.color = `rgb(0, 0, 0)`;
	});
});











