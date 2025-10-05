// =================================================================
// 1. CONFIGURACIÓN: USUARIOS Y RUTAS DE IMAGEN
// =================================================================
// NOTA IMPORTANTE: Asegúrate de que tus 26 imágenes estén en la carpeta 
// 'images/' y que la extensión (.jpg, .png, etc.) coincida.
const userConfigs = [
    { user: 'GUADALUPE MAYRA AMBROCIO CRISPIN', pass: '81697319', imagePath: 'images/guadalupe_doc.jpg' }, 
    { user: 'LIZETH MILAGROS APAZA TORRES', pass: '78829112', imagePath: 'images/lizeth_doc.jpg' },
    { user: 'DAYANA CALSIN QUISPE', pass: '78611623', imagePath: 'images/dayana_doc.jpg' },
    { user: 'DENNYS DAVID CARRIZALES CONDORI', pass: '80938820', imagePath: 'images/dennys_doc.jpg' },
    { user: 'HANS CELEB CCALLO MOYA', pass: '78861696', imagePath: 'images/hans_doc.jpg' },
    { user: 'ALISON ALEJANDRA COILA TICONA', pass: '91548937', imagePath: 'images/alison_doc.jpg' },
    { user: 'XIOMY NATHANIEL COILA TICONA', pass: '91546891', imagePath: 'images/xiomy_doc.jpg' },
    { user: 'LEOMAR XAVI CONDORI ARIVILCA', pass: '78928058', imagePath: 'images/leomarxavi_doc.jpg' },
    { user: 'THIAGO SEBASTIAN CONDORI CHOQUE', pass: '78974768', imagePath: 'images/thiago_doc.jpg' },
    { user: 'FRAN ANTONI HUAYTA LUQUE', pass: '78795894', imagePath: 'images/franantony_doc.jpg' },
    { user: 'NEYMAR BRIAN PINEDA SUCATICONA', pass: '78908686', imagePath: 'images/neymar_doc.jpg' },
    { user: 'XAVI ALONSO QUISPE AGUILAR', pass: '79118233', imagePath: 'images/xavialonso_doc.jpg' },
    { user: 'JHOSEMIR NEYMAR QUISPE CONDORI', pass: '78884627', imagePath: 'images/jhosemir_doc.jpg' }, 
    { user: 'CRISTHIAN MAYCOL QUISPE QUISPE', pass: '78711706', imagePath: 'images/cristhian_doc.jpg' },
    { user: 'ROYER JOSUE QUISPE QUISPE', pass: '78904496', imagePath: 'images/royer_doc.jpg' },
    { user: 'ABDUL LEONIDAS SALCEDO PAMPA', pass: '78677218', imagePath: 'images/abdul_doc.jpg' },
    { user: 'JUNIOR EDELMAN SANCHES ALVAREZ', pass: '80764954', imagePath: 'images/junior_doc.jpg' },
    { user: 'SEBASTIAN FROILAN SUCARI MAMANI', pass: '78664675', imagePath: 'images/sebastian_doc.jpg' },
    { user: 'YASMIN VANESA SUXSO APAZA', pass: '78559074', imagePath: 'images/yasmin_doc.jpg' },
    { user: 'YANELI RUTH TAWAN MAMANI', pass: '78699548', imagePath: 'images/yaneli_doc.jpg' },
    { user: 'HANNA AVRIL TORRES MAYHUA', pass: '81607414', imagePath: 'images/hanna_doc.jpg' },
    { user: 'EDWARD DANIEL VILCA APAZA', pass: '78691852', imagePath: 'images/edward_doc.jpg' },
    { user: 'GREIS NATHALY VILCA GUTIERREZ', pass: '78607905', imagePath: 'images/greis_doc.jpg' },
    { user: 'ANTHONY JESUS YANA QUENAYA', pass: '78871382', imagePath: 'images/anthonyjesus_doc.jpg' },
    { user: 'LILIANA JAZMIN YANARICO YUCRA', pass: '78806394', imagePath: 'images/liliana_doc.jpg' },
   
    { user: 'KERLY SHERYT ZAPANA CALISAYA', pass: '78589230', imagePath: 'images/kerly_doc.jpg' }
];
// =================================================================
// 2. ELEMENTOS DEL DOM (Document Object Model)
// =================================================================
// Captura de todos los elementos por su ID para un acceso rápido.
const loginForm = document.getElementById('login-form');
const usernameInput = document.getElementById('username');
const passwordInput = document.getElementById('password');
const loginContainer = document.getElementById('login-container');
const imageDisplay = document.getElementById('image-display');
const errorMessage = document.getElementById('error-message');
const welcomeMessage = document.getElementById('welcome-message');
const a4Image = document.getElementById('a4-image'); // El elemento <img> para la imagen A4
const logoutButton = document.getElementById('logout-button');

// =================================================================
// 3. LÓGICA DE AUTENTICACIÓN
// =================================================================
loginForm.addEventListener('submit', function(event) {
    event.preventDefault(); // Detiene el envío estándar del formulario

    const username = usernameInput.value.trim();
    const password = passwordInput.value.trim();
    
    // Busca el usuario por credenciales
    const foundUser = userConfigs.find(
        user => user.user === username && user.pass === password
    );

    if (foundUser) {
        // --- INICIO DE SESIÓN EXITOSO ---
        errorMessage.textContent = '';
        errorMessage.style.opacity = '0';
        
        // 1. Oculta el formulario de login con la clase 'hidden'
        loginContainer.classList.add('hidden');
        
        // 2. Asigna la imagen y el mensaje de bienvenida
        a4Image.src = foundUser.imagePath; // Asigna la URL de la imagen específica
        
        // Formatea el nombre de usuario (ej: usuario1 -> Usuario1)
        const capitalizedUsername = username.charAt(0).toUpperCase() + username.slice(1);
        welcomeMessage.textContent = `Bienvenido, ${capitalizedUsername}`;

        // 3. Muestra la vista del documento
        imageDisplay.classList.remove('hidden');

    } else {
        // --- INICIO DE SESIÓN FALLIDO ---
        errorMessage.textContent = 'Estimado estudiante los datos son incorrectos, volver a intentar.';
        errorMessage.style.opacity = '1';
        
        // Oculta el mensaje de error después de 3 segundos
        setTimeout(() => {
            errorMessage.style.opacity = '0';
        }, 3000); 
    }
});

// =================================================================
// 4. LÓGICA DE CIERRE DE SESIÓN
// =================================================================
logoutButton.addEventListener('click', function() {
    // 1. Oculta la vista de la imagen
    imageDisplay.classList.add('hidden');
    
    // 2. Muestra el formulario de login
    loginContainer.classList.remove('hidden');
    
    // 3. Limpia los campos de entrada y la URL de la imagen
    usernameInput.value = ''; 
    passwordInput.value = '';
    a4Image.src = ''; // Limpia el atributo src del <img>
});