document.getElementById("btnClick").addEventListener("click", function (e) {
  e.preventDefault();
  // console.log('asif');
  const mobileNumber = 12345678910;
  const pinNumber = 1234;
  const getMobileNumber = document.getElementById("Mobile-number").value;
  const convertMobileNumber = parseInt(getMobileNumber);
  const getPinNumber = document.getElementById("pin-number").value;
  const convertPinNumber = parseInt(getPinNumber);
  //   console.log(convertMobileNumber, convertPinNumber);

  if (mobileNumber === convertMobileNumber && pinNumber === convertPinNumber) {
    window.location.href = "./home.html";
  } else {
    alert("Invalid Credentials!");
  }
});
