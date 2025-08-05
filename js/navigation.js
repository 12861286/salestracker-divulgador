// Navigation system for SalesTracker Pro demo

let currentScreen = 'splash-screen';
let navigationHistory = [];
let currentUser = null;
let currentCompany = null;

// Screen management
function showScreen(screenId, addToHistory = true) {
    // Hide current screen
    const currentScreenElement = document.getElementById(currentScreen);
    if (currentScreenElement) {
        currentScreenElement.classList.remove('active');
    }
    
    // Add current screen to history
    if (addToHistory && currentScreen !== screenId) {
        navigationHistory.push(currentScreen);
    }
    
    // Show new screen
    const newScreenElement = document.getElementById(screenId);
    if (newScreenElement) {
        newScreenElement.classList.add('active');
        currentScreen = screenId;
        
        // Initialize screen-specific functionality
        initializeScreen(screenId);
    }
}

function goBack() {
    if (navigationHistory.length > 0) {
        const previousScreen = navigationHistory.pop();
        showScreen(previousScreen, false);
    } else {
        showScreen('profile-selection', false);
    }
}

function initializeScreen(screenId) {
    switch (screenId) {
        case 'admin-dashboard':
            initializeAdminDashboard();
            break;
        case 'vendedor-main':
            initializeVendedorMain();
            break;
        case 'register-client':
            initializeClientRegistration();
            break;
        case 'chat-screen':
            initializeChat();
            break;
    }
}

// Profile selection
function selectProfile(profileType) {
    if (profileType === 'admin') {
        showScreen('admin-setup');
    } else if (profileType === 'vendedor') {
        showScreen('vendedor-login');
    }
}

// Company setup
function submitCompanySetup(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    const companyData = {
        name: document.getElementById('company-name').value,
        cnpj: document.getElementById('company-cnpj').value,
        address: document.getElementById('company-address').value,
        phone: document.getElementById('company-phone').value,
        email: document.getElementById('company-email').value
    };
    
    // Store company data
    currentCompany = companyData;
    
    // Show success message
    showSuccessModal(
        'Empresa Cadastrada!',
        'Os dados da sua empresa foram salvos com sucesso.',
        'Agora você pode gerenciar sua equipe de vendedores.'
    );
    
    // Redirect to dashboard after modal
    setTimeout(() => {
        closeModal();
        showScreen('admin-dashboard');
    }, 2000);
}

// Logo preview
function previewLogo(event) {
    const file = event.target.files[0];
    const preview = document.getElementById('logo-preview');
    
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            preview.innerHTML = `<img src="${e.target.result}" alt="Logo Preview">`;
        };
        reader.readAsDataURL(file);
    }
}

// Vendedor management
function submitVendedor(event) {
    event.preventDefault();
    
    const vendedorData = {
        name: document.getElementById('vendedor-name').value,
        cpf: document.getElementById('vendedor-cpf').value,
        phone: document.getElementById('vendedor-phone').value,
        email: document.getElementById('vendedor-email').value,
        region: document.getElementById('vendedor-region').value
    };
    
    // Generate access code
    const accessCode = mockUtils.generateAccessCode(vendedorData.name);
    
    // Show success message with access code
    showSuccessModal(
        'Vendedor Cadastrado!',
        `${vendedorData.name} foi cadastrado com sucesso.`,
        `<strong>Código de Acesso: ${accessCode}</strong><br>
         Forneça este código para o vendedor fazer login no aplicativo.`
    );
    
    // Clear form
    event.target.reset();
    
    // Redirect back after modal
    setTimeout(() => {
        closeModal();
        showScreen('vendedor-management');
    }, 3000);
}

// Vendedor login
function submitVendedorLogin(event) {
    event.preventDefault();
    
    const accessCode = document.getElementById('access-code').value;
    
    // Check if access code exists in mock data
    const vendedor = Object.values(mockData.vendedores).find(v => v.accessCode === accessCode);
    
    if (vendedor) {
        currentUser = vendedor;
        currentCompany = mockData.companies['demo-company'];
        
        showSuccessModal(
            'Login Realizado!',
            `Bem-vindo, ${vendedor.name}!`,
            `Você está conectado à ${currentCompany.name}.`
        );
        
        setTimeout(() => {
            closeModal();
            showScreen('vendedor-main');
        }, 2000);
    } else {
        alert('Código de acesso inválido. Tente: JOA1234, MAR5678 ou PED9012');
    }
}

// Client registration
function submitClient(event) {
    event.preventDefault();
    
    const clientData = {
        name: document.getElementById('client-name').value,
        type: document.getElementById('client-type').value,
        notes: document.getElementById('visit-notes').value,
        result: document.getElementById('visit-result').value
    };
    
    showSuccessModal(
        'Cliente Registrado!',
        `${clientData.name} foi registrado com sucesso.`,
        'As informações da visita foram salvas e sincronizadas.'
    );
    
    // Clear form
    event.target.reset();
    
    setTimeout(() => {
        closeModal();
        showScreen('vendedor-main');
    }, 2000);
}

// Photo capture simulation
function capturePhoto() {
    const preview = document.getElementById('photo-preview');
    
    // Simulate photo capture
    preview.innerHTML = `
        <div style="width: 200px; height: 150px; background: linear-gradient(45deg, #f0f0f0, #e0e0e0); 
                    border-radius: 10px; display: flex; align-items: center; justify-content: center; 
                    color: #666; margin: 0 auto;">
            <i class="fas fa-image" style="font-size: 2rem;"></i>
        </div>
        <p style="margin-top: 10px; color: #666; font-size: 0.9rem;">Foto capturada</p>
    `;
}

// Modal functions
function showSuccessModal(title, message, extraInfo = '') {
    document.getElementById('modal-title').textContent = title;
    document.getElementById('modal-message').textContent = message;
    document.getElementById('modal-extra-info').innerHTML = extraInfo;
    document.getElementById('success-modal').classList.add('active');
}

function closeModal() {
    document.getElementById('success-modal').classList.remove('active');
}

// Chat functions
function openChat(userId) {
    const chatUserName = document.getElementById('chat-user-name');
    const chatUserStatus = document.getElementById('chat-user-status');
    
    if (userId === 'admin') {
        chatUserName.textContent = 'Administrador';
        chatUserStatus.textContent = 'Online';
    } else {
        const vendedor = Object.values(mockData.vendedores).find(v => v.id === `vendedor-${userId === 'joao' ? '1' : userId === 'maria' ? '2' : '3'}`);
        if (vendedor) {
            chatUserName.textContent = vendedor.name;
            chatUserStatus.textContent = vendedor.isOnline ? 'Online' : 'Offline';
        }
    }
    
    // Load messages
    loadChatMessages(userId);
    
    showScreen('chat-screen');
}

function closeChat() {
    goBack();
}

function loadChatMessages(userId) {
    const messagesContainer = document.getElementById('chat-messages');
    const messages = mockData.messages[userId] || [];
    
    messagesContainer.innerHTML = '';
    
    messages.forEach(message => {
        const messageElement = document.createElement('div');
        messageElement.className = `message ${message.type}`;
        
        messageElement.innerHTML = `
            <div class="message-bubble">
                ${message.content}
                <div class="message-time">${message.timestamp}</div>
            </div>
        `;
        
        messagesContainer.appendChild(messageElement);
    });
    
    // Scroll to bottom
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

function sendMessage() {
    const input = document.getElementById('message-input');
    const message = input.value.trim();
    
    if (message) {
        const messagesContainer = document.getElementById('chat-messages');
        const messageElement = document.createElement('div');
        messageElement.className = 'message sent';
        
        messageElement.innerHTML = `
            <div class="message-bubble">
                ${message}
                <div class="message-time">${mockUtils.getCurrentTime()}</div>
            </div>
        `;
        
        messagesContainer.appendChild(messageElement);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
        
        input.value = '';
        
        // Simulate response after 2 seconds
        setTimeout(() => {
            const responseElement = document.createElement('div');
            responseElement.className = 'message received';
            
            responseElement.innerHTML = `
                <div class="message-bubble">
                    Mensagem recebida! Obrigado pelo contato.
                    <div class="message-time">${mockUtils.getCurrentTime()}</div>
                </div>
            `;
            
            messagesContainer.appendChild(responseElement);
            messagesContainer.scrollTop = messagesContainer.scrollHeight;
        }, 2000);
    }
}

function handleMessageKeyPress(event) {
    if (event.key === 'Enter') {
        sendMessage();
    }
}

// Utility functions
function viewVendedorDetails(vendedorId) {
    alert(`Funcionalidade de detalhes do vendedor será implementada em breve.`);
}

function showReports() {
    alert(`Funcionalidade de relatórios será implementada em breve.`);
}

// Initialize app
document.addEventListener('DOMContentLoaded', function() {
    // Start with splash screen
    setTimeout(() => {
        showScreen('profile-selection');
    }, 3000);
    
    // Update current location periodically
    setInterval(updateCurrentLocation, 5000);
});

function updateCurrentLocation() {
    const locationElement = document.getElementById('current-location');
    if (locationElement) {
        const location = mockUtils.getCurrentLocation();
        locationElement.textContent = `Lat: ${location.lat.toFixed(6)}, Lng: ${location.lng.toFixed(6)}`;
    }
}

