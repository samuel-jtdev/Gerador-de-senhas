function getCharTypes() {
    const uppercase = document.querySelector('#include_uppercase').checked;
    const lowercase = document.querySelector('#include_lowercase').checked;
    const numbers = document.querySelector('#include_numbers').checked;
    const specialCharacters = document.querySelector('#include_special_character').checked;

    const charTypes = [];
    if (uppercase) {
        charTypes.push('ABCDEFGHIJKLMNOPQRSTUVWXYZ');
    }
    if (lowercase) {
        charTypes.push('abcdefghijklmnopqrstuvwxyz');
    }
    if (numbers) {
        charTypes.push('0123456789');
    }
    if (specialCharacters) {
        charTypes.push('!@#$%^&*()-+');
    }
    return charTypes;
}

function getPasswordSize() {
    const size = Number(document.querySelector('#size').value);

    if (isNaN(size) || size < 4 || size > 128) {
        message('O tamanho da senha deve ser um número entre 4 e 128.', '#dc2626');
    }

    return size;
}

function randomCharType(charTypes) {
    const randomIndex = Math.floor(Math.random() * charTypes.length);
    const chars = charTypes[randomIndex];
    return chars[Math.floor(Math.random() * chars.length)];
}
function generatePassword(size, charTypes) {
    let passwordGenerated = '';

    while (passwordGenerated.length < size) {
       passwordGenerated += randomCharType(charTypes);
}
return passwordGenerated;
}
function message(text,background) {
            Toastify({
            text: text,
            duration: 3000,
            gravity: 'top',
            position: 'right',
            style: {
                background: background,
                boxShadow: 'none',
            }
        }).showToast();
}
document.querySelector('#generate').addEventListener('click', function() {
    const charTypes = getCharTypes();
    const size = getPasswordSize();

    if (charTypes.length === 0) {
        message('Selecione pelo menos um tipo de caractere.', '#dc2626');
        return;
    }

    if (!Number.isInteger(size) || size < 4 || size > 128) {
        return;
    }

    const passwordGenerated = generatePassword(size, charTypes);
    if (!size) {
        return;
    }
    document.querySelector('#password').textContent = passwordGenerated;
    document.querySelector('#password_container').classList.add('show');
});
document.querySelector('#copy').addEventListener('click', function() {
    navigator.clipboard.writeText(document.querySelector('#password').textContent)
    message('Senha copiada', '#ffd000');
})