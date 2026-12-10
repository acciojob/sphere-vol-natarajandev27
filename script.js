function volume_sphere() {
    //Write your code here
	const radius = document.getElementById("radius").value;
	const volume = document.getElementById("volume");
	let radiusValue = Number(radius);
	if(radiusValue < 0 || isNaN(radiusValue)) {
		volume.value = "NaN";
	} else {
		let result = (4/3) * Math.PI * Math.pow(radiusValue, 3);
		volume.value = result.toFixed(4);
	}
	return false;
  
} 

window.onload = document.getElementById('MyForm').onsubmit = volume_sphere;
