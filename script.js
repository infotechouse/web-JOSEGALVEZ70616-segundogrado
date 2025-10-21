// =================================================================
// 1. CONFIGURACIÓN: USUARIOS Y RUTAS DE IMAGEN
// =================================================================
// NOTA IMPORTANTE: Asegúrate de que tus 26 imágenes estén en la carpeta 
// 'images/' y que la extensión (.jpg, .png, etc.) coincida.
const userConfigs = [
    { user: 'YORDI ALEJANDRO AGUILAR MAMANI', pass: '90629322', imagePath: 'images/YORDI_doc.jpg' },  
    { user: 'JESSICA HELIF THATIANA CACERES CHURA', pass: '90338132', imagePath: 'images/YESSICA HELIF_doc.jpg' },
    { user: 'KORINA RUTH CALLATA ZAPANA', pass: '90163344', imagePath: 'images/KORINA RUTH_doc.jpg' },
    { user: 'KHALESSI THAISA CARRIZALES CONDORI', pass: '90590510', imagePath: 'images/KHALESSI_doc.jpg' },
    { user: 'SHEIR WILIAMS CHOQUE COPAJA', pass: '90358901', imagePath: 'images/SHEIR_doc.jpg' },
    { user: 'ALEX JOSHUA CHURATA QUISPE', pass: '79936833', imagePath: 'images/DYLAN_doc.jpg' },
    { user: 'JHEANPIERO RULFFO CONDORI CHOQUE', pass: '90268511', imagePath: 'images/JHEANPIERO_doc.jpg' }, 
    { user: 'BRIDNEY EMELY CUTIMBO APAZA', pass: '90336550', imagePath: 'images/BRITNEY_doc.jpg' },
    { user: 'VICTOR AMIR REINON CUYA BARDALES', pass: '90433427', imagePath: 'images/VICTOR AMIR_doc.jpg' },
    { user: 'IVONNE PARIS HUANCA FLORES', pass: '90505083', imagePath: 'images/IVONNE_doc.jpg' },
    { user: 'KATINA ITZEL VIVIANA LEONARDO VARGAS', pass: '90459437', imagePath: 'images/KATINA_doc.jpg' }, 
    { user: 'YESSICA NOEMI MASCO SANTI', pass: '90639478', imagePath: 'images/YESICA NOEMI_doc.jpg' }, 
    { user: 'SOFIA DE LOS ANGELES MIRANDA MAMANI', pass: '90541965', imagePath: 'images/SOFIA DELOS ANGELES_doc.jpg' }, 
    { user: 'ROSANGELA PEÑALOZA VILCA', pass: '90342039', imagePath: 'images/ROSANGELA_doc.jpg' },
    { user: 'DANIEL BRAYAN QUISPE APAZA', pass: '90272944', imagePath: 'images/RUTH_doc.jpg' },
    { user: 'PAOLO DELMAR QUISPE CHURATA', pass: '90413678', imagePath: 'images/PAOLO_doc.jpg' },
    { user: 'MARCOS FABIAN QUISPE JUSTO', pass: '90531450', imagePath: 'images/MARCOS_doc.jpg' },
    { user: 'NOEMI SONIA QUISPE SANCHES', pass: '90457370', imagePath: 'images/NOEMI SONIA_doc.jpg' },
    { user: 'MAGDALENA SANCHES ALVAREZ', pass: '90537266', imagePath: 'images/MAGDALENA_doc.jpg' },
    { user: '', pass: '79975545', imagePath: 'images/ANDREA_doc.jpg' },
    { user: '', pass: '90156245', imagePath: 'images/VALENTINA_doc.jpg' },
    { user: '', pass: '79993750', imagePath: 'images/KIARA_doc.jpg' },
    { user: '', pass: '79872152', imagePath: 'images/VALERIA_doc.jpg' },
   
    { user: 'USER', pass: '', imagePath: 'images/anthonyjesus_doc.jpg' },
   
    { user: 'USER', pass: '', imagePath: 'images/liliana_doc.jpg' },
   
    { user: 'USER', pass: '', imagePath: 'images/kerly_doc.jpg' }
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