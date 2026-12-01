
function validateForm(){

	const name = document.getElementById("name").value;
	const email = document.getElementById("email").value
	const nameErr= document.getElementById("name-error");
	const emailErr = document.getElementById("email-error");
	const terms = document.getElementById("terms");
	const termsErr = document.getElementById("terms-error");
	nameErr.textContent="";
	emailErr.textContent="";
	termsErr.textContent= "";
	let isValid = true;
	if(name == "" || name.length < 2){
		nameErr.textContent = "Please enter your name";
		isValid = false;
	}
	if(email == "" || !email.includes("@") || !email.includes (".")){
		emailErr.textContent = "please enter valid email"
		isValid = false;
	}
	if (!terms.checked){
		termsErr.textContent = "Can not continue without pledge!"
		isValid = false;
	}
	if(isValid){
		alert("Form submitted, thanks");
		return true;
	}else{
		return false;
	}
}