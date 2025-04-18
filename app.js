// Memory Palace App
class MemoryPalace {
    constructor() {
        this.rooms = [];
        this.init();
    }

    init() {
        this.bindEvents();
        this.loadRooms();
        this.renderRooms();
    }

    bindEvents() {
        const roomForm = document.getElementById('room-form');
        roomForm.addEventListener('submit', (e) => {
            e.preventDefault();
            this.addRoom();
        });
    }

    addRoom() {
        const roomNameInput = document.getElementById('room-name');
        const roomName = roomNameInput.value.trim();

        if (roomName) {
            const room = {
                id: Date.now(),
                name: roomName,
                items: []
            };

            this.rooms.push(room);
            this.saveRooms();
            this.renderRooms();
            roomNameInput.value = '';
        }
    }

    renderRooms() {
        const roomsList = document.getElementById('rooms-list');
        roomsList.innerHTML = '';

        this.rooms.forEach(room => {
            const roomDiv = document.createElement('div');
            roomDiv.className = 'room-card';
            roomDiv.innerHTML = `
                <h3>${room.name}</h3>
                <p>Items: ${room.items.length}</p>
                <button onclick="palace.deleteRoom(${room.id})">Delete</button>
            `;
            roomsList.appendChild(roomDiv);
        });
    }

    deleteRoom(id) {
        this.rooms = this.rooms.filter(room => room.id !== id);
        this.saveRooms();
        this.renderRooms();
    }

    saveRooms() {
        localStorage.setItem('memoryPalaceRooms', JSON.stringify(this.rooms));
    }

    loadRooms() {
        const saved = localStorage.getItem('memoryPalaceRooms');
        if (saved) {
            this.rooms = JSON.parse(saved);
        }
    }
}

let palace;

document.addEventListener('DOMContentLoaded', function() {
    palace = new MemoryPalace();
});