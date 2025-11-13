document.getElementById('login-form').addEventListener('submit', function(event) {
    event.preventDefault();

    const accountNumber = document.getElementById('account-number').value;
    const password = document.getElementById('password').value;

    
    const validAccountNumber = '1';
    const validPassword = '12';

    if (accountNumber === validAccountNumber && password === validPassword) {
        window.location.href = 'dasboard.html';
        document.getElementById("passwrong").innerHTML="";
    } else {
        document.getElementById("passwrong").innerHTML="Password incorrect";
          pinInput.value = '';
          pinInput.focus();
    }
});

function logout() {
    window.location.href = "home.html"; 
  }
