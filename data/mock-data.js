// Mock data for the SalesTracker Pro demo

const mockData = {
    companies: {
        'demo-company': {
            id: 'demo-company',
            name: 'Distribuidora São Paulo',
            cnpj: '12.345.678/0001-90',
            address: 'Rua das Flores, 123 - Centro - São Paulo/SP',
            phone: '(11) 3333-4444',
            email: 'contato@distribuidorasp.com.br',
            logo: null
        }
    },
    
    vendedores: {
        'JOA1234': {
            id: 'vendedor-1',
            name: 'João Silva',
            email: 'joao.silva@email.com',
            phone: '(11) 99999-1234',
            cpf: '123.456.789-01',
            accessCode: 'JOA1234',
            region: ['Centro', 'Vila Mariana'],
            status: 'active',
            isOnline: true,
            currentLocation: {
                lat: -23.5505,
                lng: -46.6333
            }
        },
        'MAR5678': {
            id: 'vendedor-2',
            name: 'Maria Santos',
            email: 'maria.santos@email.com',
            phone: '(11) 99999-5678',
            cpf: '987.654.321-09',
            accessCode: 'MAR5678',
            region: ['Jardins', 'Paulista'],
            status: 'active',
            isOnline: true,
            currentLocation: {
                lat: -23.5615,
                lng: -46.6565
            }
        },
        'PED9012': {
            id: 'vendedor-3',
            name: 'Pedro Costa',
            email: 'pedro.costa@email.com',
            phone: '(11) 99999-9012',
            cpf: '456.789.123-45',
            accessCode: 'PED9012',
            region: ['Moema', 'Ibirapuera'],
            status: 'inactive',
            isOnline: false,
            currentLocation: {
                lat: -23.5935,
                lng: -46.6753
            }
        }
    },
    
    routes: {
        'route-1': {
            id: 'route-1',
            vendedorId: 'vendedor-1',
            startTime: '08:30',
            endTime: null,
            distance: '12.5 km',
            visits: 8,
            status: 'active',
            path: [
                { lat: -23.5505, lng: -46.6333 },
                { lat: -23.5515, lng: -46.6343 },
                { lat: -23.5525, lng: -46.6353 },
                { lat: -23.5535, lng: -46.6363 }
            ]
        },
        'route-2': {
            id: 'route-2',
            vendedorId: 'vendedor-2',
            startTime: '09:00',
            endTime: null,
            distance: '8.3 km',
            visits: 5,
            status: 'active',
            path: [
                { lat: -23.5615, lng: -46.6565 },
                { lat: -23.5625, lng: -46.6575 },
                { lat: -23.5635, lng: -46.6585 }
            ]
        }
    },
    
    clients: [
        {
            id: 'client-1',
            name: 'Padaria do João',
            type: 'Padaria',
            address: 'Rua A, 123',
            visitResult: 'Venda Realizada',
            notes: 'Cliente interessado em produtos de panificação',
            location: { lat: -23.5515, lng: -46.6343 },
            visitTime: '09:15',
            vendedorId: 'vendedor-1'
        },
        {
            id: 'client-2',
            name: 'Farmácia Central',
            type: 'Farmácia',
            address: 'Av. Principal, 456',
            visitResult: 'Follow-up Necessário',
            notes: 'Precisa de mais informações sobre produtos',
            location: { lat: -23.5525, lng: -46.6353 },
            visitTime: '10:30',
            vendedorId: 'vendedor-1'
        }
    ],
    
    messages: {
        'joao': [
            {
                id: 'msg-1',
                sender: 'admin',
                content: 'Bom dia, João! Como está a rota hoje?',
                timestamp: '09:30',
                type: 'received'
            },
            {
                id: 'msg-2',
                sender: 'vendedor-1',
                content: 'Bom dia! Tudo correndo bem, já visitei 3 clientes.',
                timestamp: '09:32',
                type: 'sent'
            },
            {
                id: 'msg-3',
                sender: 'admin',
                content: 'Ótimo! Continue assim.',
                timestamp: '09:33',
                type: 'received'
            }
        ],
        'maria': [
            {
                id: 'msg-4',
                sender: 'admin',
                content: 'Maria, você pode passar na região dos Jardins hoje?',
                timestamp: '10:15',
                type: 'received'
            },
            {
                id: 'msg-5',
                sender: 'vendedor-2',
                content: 'Claro! Já estou me dirigindo para lá.',
                timestamp: '10:17',
                type: 'sent'
            }
        ],
        'pedro': [
            {
                id: 'msg-6',
                sender: 'admin',
                content: 'Pedro, quando você vai retomar as atividades?',
                timestamp: '14:20',
                type: 'received'
            }
        ],
        'admin': [
            {
                id: 'msg-7',
                sender: 'vendedor-1',
                content: 'Preciso de mais informações sobre o produto X.',
                timestamp: '11:45',
                type: 'sent'
            },
            {
                id: 'msg-8',
                sender: 'admin',
                content: 'Vou te enviar o material por email.',
                timestamp: '11:47',
                type: 'received'
            }
        ]
    },
    
    stats: {
        totalVendedores: 5,
        vendedoresAtivos: 3,
        visitasHoje: 127,
        eficiencia: 89
    }
};

// Utility functions for mock data
const mockUtils = {
    generateAccessCode: (name) => {
        const prefix = name.substring(0, 3).toUpperCase();
        const suffix = Math.floor(1000 + Math.random() * 9000);
        return `${prefix}${suffix}`;
    },
    
    getCurrentTime: () => {
        return new Date().toLocaleTimeString('pt-BR', { 
            hour: '2-digit', 
            minute: '2-digit' 
        });
    },
    
    getCurrentLocation: () => {
        // São Paulo center coordinates with some random variation
        const baseLat = -23.5505;
        const baseLng = -46.6333;
        const variation = 0.01;
        
        return {
            lat: baseLat + (Math.random() - 0.5) * variation,
            lng: baseLng + (Math.random() - 0.5) * variation
        };
    },
    
    formatDistance: (meters) => {
        if (meters < 1000) {
            return `${Math.round(meters)} m`;
        } else {
            return `${(meters / 1000).toFixed(1)} km`;
        }
    },
    
    formatDuration: (seconds) => {
        const hours = Math.floor(seconds / 3600);
        const minutes = Math.floor((seconds % 3600) / 60);
        const secs = seconds % 60;
        
        return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }
};

