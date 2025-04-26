// Memory Palace App
class MemoryPalace {
    constructor() {
        this.rooms = [];
        this.init();
    }

    init() {
        this.currentRoomId = null;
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

        const itemForm = document.getElementById('item-form');
        itemForm.addEventListener('submit', (e) => {
            e.preventDefault();
            this.addMemoryItem();
        });

        const backBtn = document.getElementById('back-to-rooms');
        backBtn.addEventListener('click', () => {
            this.showRooms();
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
                <div>
                    <h3>${room.name}</h3>
                    <p>Items: ${room.items.length}</p>
                </div>
                <div>
                    <button onclick="palace.enterRoom(${room.id})">Enter</button>
                    <button onclick="palace.deleteRoom(${room.id})" class="delete-btn">Delete</button>
                </div>
            `;
            roomsList.appendChild(roomDiv);
        });
    }

    enterRoom(id) {
        this.currentRoomId = id;
        const room = this.rooms.find(r => r.id === id);
        if (room) {
            document.getElementById('current-room-title').textContent = room.name;
            this.showMemoryItems();
            this.renderMemoryItems();
        }
    }

    showRooms() {
        document.getElementById('rooms-container').style.display = 'block';
        document.getElementById('palace-builder').style.display = 'block';
        document.getElementById('memory-items').style.display = 'none';
    }

    showMemoryItems() {
        document.getElementById('rooms-container').style.display = 'none';
        document.getElementById('palace-builder').style.display = 'none';
        document.getElementById('memory-items').style.display = 'block';
    }

    addMemoryItem() {
        const textInput = document.getElementById('item-text');
        const locationInput = document.getElementById('item-location');

        const text = textInput.value.trim();
        const location = locationInput.value.trim();

        if (text && location && this.currentRoomId) {
            const room = this.rooms.find(r => r.id === this.currentRoomId);
            if (room) {
                const item = {
                    id: Date.now(),
                    text: text,
                    location: location,
                    createdAt: new Date().toISOString()
                };

                room.items.push(item);
                this.saveRooms();
                this.renderMemoryItems();
                this.renderRooms();

                textInput.value = '';
                locationInput.value = '';
            }
        }
    }

    renderMemoryItems() {
        const itemsList = document.getElementById('items-list');
        itemsList.innerHTML = '';

        const room = this.rooms.find(r => r.id === this.currentRoomId);
        if (room) {
            room.items.forEach(item => {
                const itemDiv = document.createElement('div');
                itemDiv.className = 'memory-item';
                itemDiv.innerHTML = `
                    <div class="item-content">
                        <strong>${item.text}</strong>
                        <p><em>Located: ${item.location}</em></p>
                    </div>
                    <button onclick="palace.deleteMemoryItem(${item.id})" class="delete-btn">Remove</button>
                `;
                itemsList.appendChild(itemDiv);
            });
        }
    }

    deleteMemoryItem(itemId) {
        const room = this.rooms.find(r => r.id === this.currentRoomId);
        if (room) {
            room.items = room.items.filter(item => item.id !== itemId);
            this.saveRooms();
            this.renderMemoryItems();
            this.renderRooms();
        }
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