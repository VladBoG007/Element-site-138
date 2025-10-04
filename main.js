document.querySelector('#distance').addEventListener('input', reg);
document.querySelector('#thickness').addEventListener('input', reg2);

function reg() {
	let dist = document.getElementById('distance').value;
	document.documentElement.style.setProperty('--distance', dist + '%');
}
function reg2() {
	let thick = document.getElementById('thickness').value;
	document.documentElement.style.setProperty('--border', thick + '%');
}