// Simulator for SalesTracker Pro functionality

let routeActive = false;
let routeStartTime = null;
let routeTimer = null;
let routeDistance = 0;
let routeVisits = 0;
let adminMap = null;
let vendedorMap = null;

// Route management for vendedor
function startRoute() {
    if (!routeActive) {
        routeActive = true;
        routeStartTime = new Date();
        routeDistance = 0;
        routeVisits = 0;
        
        // Update UI
        updateRouteButtons();
        updateRouteStatus('active');
        
        // Start timer
        startRouteTimer();
        
        // Show success message
        showSuccessModal(
            'Rota Iniciada!',
            'Sua rota foi iniciada com sucesso.',
            'O rastreamento GPS está ativo. Você pode começar a registrar clientes.'
        );
        
        setTimeout(closeModal, 2000);
    }
}

function endRoute() {
    if (routeActive) {
        routeActive = false;
        
        // Stop timer
        if (routeTimer) {
            clearInterval(routeTimer);
            routeTimer = null;
        }
        
        // Update UI
        updateRouteButtons();
        updateRouteStatus('inactive');
        
        // Calculate final stats
        const duration = new Date() - routeStartTime;
        const hours = Math.floor(duration / (1000 * 60 * 60));
        const minutes = Math.floor((duration % (1000 * 60 * 60)) / (1000 * 60));
        
        // Show success message with stats
        showSuccessModal(
            'Rota Finalizada!',
            'Sua rota foi finalizada com sucesso.',
            `<strong>Resumo da Rota:</strong><br>
             Tempo: ${hours}h ${minutes}min<br>
             Distância: ${routeDistance.toFixed(1)} km<br>
             Visitas: ${routeVisits}`
        );
        
        setTimeout(closeModal, 3000);
    }
}

function updateRouteButtons() {
    const startBtn = document.getElementById('start-route-btn');
    const endBtn = document.getElementById('end-route-btn');
    const registerBtn = document.getElementById('register-client-btn');
    
    if (startBtn && endBtn && registerBtn) {
        startBtn.disabled = routeActive;
        endBtn.disabled = !routeActive;
        registerBtn.disabled = !routeActive;
    }
}

function updateRouteStatus(status) {
    const statusElement = document.getElementById('route-status');
    if (statusElement) {
        const icon = statusElement.querySelector('i');
        const text = statusElement.querySelector('span');
        
        if (status === 'active') {
            statusElement.classList.add('active');
            text.textContent = 'Em Rota';
        } else {
            statusElement.classList.remove('active');
            text.textContent = 'Inativo';
        }
    }
}

function startRouteTimer() {
    routeTimer = setInterval(() => {
        if (routeActive && routeStartTime) {
            const duration = new Date() - routeStartTime;
            const timeElement = document.getElementById('route-time');
            
            if (timeElement) {
                timeElement.textContent = mockUtils.formatDuration(Math.floor(duration / 1000));
            }
            
            // Simulate distance increase
            routeDistance += Math.random() * 0.1;
            const distanceElement = document.getElementById('route-distance');
            if (distanceElement) {
                distanceElement.textContent = `${routeDistance.toFixed(1)} km`;
            }
        }
    }, 1000);
}

// Map initialization
function initializeAdminDashboard() {
    // Update company name
    if (currentCompany) {
        const companyNameElement = document.getElementById('dashboard-company-name');
        if (companyNameElement) {
            companyNameElement.textContent = currentCompany.name;
        }
    }
    
    // Initialize admin map
    setTimeout(() => {
        initializeAdminMap();
    }, 100);
}

function initializeVendedorMain() {
    // Update company and vendedor info
    if (currentCompany) {
        const companyNameElement = document.getElementById('vendedor-company-name');
        if (companyNameElement) {
            companyNameElement.textContent = currentCompany.name;
        }
    }
    
    if (currentUser) {
        const vendedorNameElement = document.getElementById('vendedor-name');
        if (vendedorNameElement) {
            vendedorNameElement.textContent = currentUser.name;
        }
    }
    
    // Initialize vendedor map
    setTimeout(() => {
        initializeVendedorMap();
    }, 100);
    
    // Update route buttons
    updateRouteButtons();
}

function initializeAdminMap() {
    const mapElement = document.getElementById('admin-map');
    if (mapElement && !adminMap) {
        // Initialize Leaflet map
        adminMap = L.map('admin-map').setView([-23.5505, -46.6333], 12);
        
        // Add tile layer
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '© OpenStreetMap contributors'
        }).addTo(adminMap);
        
        // Add vendedor markers
        Object.values(mockData.vendedores).forEach(vendedor => {
            if (vendedor.isOnline && vendedor.currentLocation) {
                const marker = L.marker([vendedor.currentLocation.lat, vendedor.currentLocation.lng])
                    .addTo(adminMap);
                
                marker.bindPopup(`
                    <strong>${vendedor.name}</strong><br>
                    Status: ${vendedor.status === 'active' ? 'Em Rota' : 'Inativo'}<br>
                    Região: ${vendedor.region.join(', ')}
                `);
            }
        });
    }
}

function initializeVendedorMap() {
    const mapElement = document.getElementById('vendedor-map');
    if (mapElement && !vendedorMap) {
        // Initialize Leaflet map
        vendedorMap = L.map('vendedor-map').setView([-23.5505, -46.6333], 14);
        
        // Add tile layer
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '© OpenStreetMap contributors'
        }).addTo(vendedorMap);
        
        // Add current location marker
        if (currentUser && currentUser.currentLocation) {
            const marker = L.marker([currentUser.currentLocation.lat, currentUser.currentLocation.lng])
                .addTo(vendedorMap);
            
            marker.bindPopup(`
                <strong>Sua Localização</strong><br>
                ${currentUser.name}
            `);
        }
        
        // Add region boundaries (simplified)
        if (currentUser && currentUser.region) {
            const regionBounds = [
                [-23.540, -46.620],
                [-23.540, -46.650],
                [-23.570, -46.650],
                [-23.570, -46.620]
            ];
            
            L.polygon(regionBounds, {
                color: '#4299e1',
                fillColor: '#4299e1',
                fillOpacity: 0.1,
                weight: 2
            }).addTo(vendedorMap).bindPopup(`
                <strong>Sua Região de Atuação</strong><br>
                ${currentUser.region.join(', ')}
            `);
        }
        
        // Add client markers
        mockData.clients.forEach(client => {
            if (client.vendedorId === currentUser.id) {
                const marker = L.marker([client.location.lat, client.location.lng])
                    .addTo(vendedorMap);
                
                marker.bindPopup(`
                    <strong>${client.name}</strong><br>
                    Tipo: ${client.type}<br>
                    Resultado: ${client.visitResult}<br>
                    Horário: ${client.visitTime}
                `);
            }
        });
    }
}

function initializeClientRegistration() {
    // Update current location
    updateCurrentLocation();
    
    // Simulate visits count increase
    if (routeActive) {
        routeVisits++;
        const visitsElement = document.getElementById('route-visits');
        if (visitsElement) {
            visitsElement.textContent = routeVisits;
        }
    }
}

function initializeChat() {
    // Chat is initialized in navigation.js
}

// Geolocation simulation
function simulateLocationUpdate() {
    if (routeActive && currentUser) {
        // Simulate movement
        const variation = 0.001;
        currentUser.currentLocation.lat += (Math.random() - 0.5) * variation;
        currentUser.currentLocation.lng += (Math.random() - 0.5) * variation;
        
        // Update map if visible
        if (vendedorMap && document.getElementById('vendedor-map').offsetParent !== null) {
            vendedorMap.setView([currentUser.currentLocation.lat, currentUser.currentLocation.lng]);
        }
    }
}

// Status updates simulation
function simulateStatusUpdates() {
    // Update online status randomly
    Object.values(mockData.vendedores).forEach(vendedor => {
        if (Math.random() < 0.1) { // 10% chance to change status
            vendedor.isOnline = !vendedor.isOnline;
        }
    });
    
    // Update stats
    const stats = mockData.stats;
    stats.visitasHoje += Math.floor(Math.random() * 3);
    stats.eficiencia = Math.min(100, stats.eficiencia + (Math.random() - 0.5) * 2);
    
    // Update UI if on dashboard
    if (currentScreen === 'admin-dashboard') {
        updateDashboardStats();
    }
}

function updateDashboardStats() {
    const stats = mockData.stats;
    
    // Update stat cards
    const statCards = document.querySelectorAll('.stat-card');
    if (statCards.length >= 4) {
        statCards[0].querySelector('h3').textContent = stats.totalVendedores;
        statCards[1].querySelector('h3').textContent = stats.vendedoresAtivos;
        statCards[2].querySelector('h3').textContent = stats.visitasHoje;
        statCards[3].querySelector('h3').textContent = `${Math.round(stats.eficiencia)}%`;
    }
}

// Notification simulation
function simulateNotifications() {
    if (Math.random() < 0.05) { // 5% chance
        const notifications = [
            'João Silva saiu da rota designada',
            'Maria Santos registrou um novo cliente',
            'Pedro Costa ficou online',
            'Nova mensagem de vendedor'
        ];
        
        const notification = notifications[Math.floor(Math.random() * notifications.length)];
        
        // Show browser notification if supported
        if ('Notification' in window && Notification.permission === 'granted') {
            new Notification('SalesTracker Pro', {
                body: notification,
                icon: '/favicon.ico'
            });
        }
    }
}

// Request notification permission
function requestNotificationPermission() {
    if ('Notification' in window && Notification.permission === 'default') {
        Notification.requestPermission();
    }
}

// Initialize simulator
document.addEventListener('DOMContentLoaded', function() {
    // Request notification permission
    requestNotificationPermission();
    
    // Start simulation intervals
    setInterval(simulateLocationUpdate, 5000);
    setInterval(simulateStatusUpdates, 10000);
    setInterval(simulateNotifications, 15000);
});

// Export functions for global access
window.startRoute = startRoute;
window.endRoute = endRoute;
window.capturePhoto = capturePhoto;

