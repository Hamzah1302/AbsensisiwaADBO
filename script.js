// Data
const barbers = [
    {
        id: 1,
        name: 'Andi Gunawan',
        specialty: 'Classic & Modern Cuts',
        rating: 4.9,
        icon: '👨'
    },
    {
        id: 2,
        name: 'Budi Santoso',
        specialty: 'Fade & Undercut Specialist',
        rating: 4.8,
        icon: '🧔'
    },
    {
        id: 3,
        name: 'Candra Wijaya',
        specialty: 'Beard & Mustache Expert',
        rating: 4.7,
        icon: '🧑'
    },
    {
        id: 4,
        name: 'Doni Pratama',
        specialty: 'Kids & Family Haircuts',
        rating: 4.9,
        icon: '👱'
    }
];

const services = [
    {
        id: 1,
        name: 'Potong Rambut',
        description: 'Potong rambut standard dengan styling',
        price: 50000,
        duration: 30,
        icon: '✂️'
    },
    {
        id: 2,
        name: 'Cukur Jenggot',
        description: 'Cukur dan rapikan jenggot',
        price: 30000,
        duration: 20,
        icon: '🪒'
    },
    {
        id: 3,
        name: 'Hair Styling',
        description: 'Styling rambut dengan produk premium',
        price: 40000,
        duration: 25,
        icon: '💇'
    },
    {
        id: 4,
        name: 'Hair Coloring',
        description: 'Pewarnaan rambut profesional',
        price: 150000,
        duration: 90,
        icon: '🎨'
    },
    {
        id: 5,
        name: 'Hair Treatment',
        description: 'Perawatan rambut lengkap',
        price: 100000,
        duration: 60,
        icon: '💆'
    },
    {
        id: 6,
        name: 'Paket Lengkap',
        description: 'Potong + Cukur + Styling',
        price: 100000,
        duration: 60,
        icon: '⭐'
    }
];

// Time slots (9 AM - 8 PM)
const timeSlots = [
    '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
    '12:00', '12:30', '13:00', '13:30', '14:00', '14:30',
    '15:00', '15:30', '16:00', '16:30', '17:00', '17:30',
    '18:00', '18:30', '19:00', '19:30', '20:00'
];

// Booking state
let currentBooking = {
    barber: null,
    service: null,
    date: null,
    time: null,
    customer: {
        name: '',
        phone: '',
        email: '',
        notes: ''
    }
};

// Initialize app
document.addEventListener('DOMContentLoaded', function() {
    initApp();
});

function initApp() {
    loadBarbers();
    loadServices();
    setupDatePicker();
    setupNavigation();
    setupFormHandlers();
    loadBookings();
}

// Navigation
function setupNavigation() {
    const navButtons = document.querySelectorAll('.nav-btn');
    navButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const page = this.getAttribute('data-page');
            switchPage(page);
        });
    });
}

function switchPage(pageName) {
    // Update nav buttons
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.getAttribute('data-page') === pageName) {
            btn.classList.add('active');
        }
    });

    // Update pages
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    document.getElementById(`${pageName}-page`).classList.add('active');

    // Reload bookings if on mybookings page
    if (pageName === 'mybookings') {
        loadBookings();
    }
}

// Load barbers
function loadBarbers() {
    const barbersList = document.getElementById('barbers-list');
    barbersList.innerHTML = '';

    barbers.forEach(barber => {
        const barberCard = document.createElement('div');
        barberCard.className = 'barber-card';
        barberCard.innerHTML = `
            <div class="barber-avatar">${barber.icon}</div>
            <h4>${barber.name}</h4>
            <p class="barber-specialty">${barber.specialty}</p>
            <p class="barber-rating">
                <i class="fas fa-star"></i> ${barber.rating}
            </p>
        `;
        barberCard.addEventListener('click', () => selectBarber(barber.id));
        barbersList.appendChild(barberCard);
    });
}

function selectBarber(barberId) {
    // Remove previous selection
    document.querySelectorAll('.barber-card').forEach(card => {
        card.classList.remove('selected');
    });

    // Add selection to clicked card
    event.currentTarget.classList.add('selected');

    // Save to booking state
    currentBooking.barber = barbers.find(b => b.id === barberId);

    // Enable next button
    enableNextButton(1);
}

// Load services
function loadServices() {
    const servicesList = document.getElementById('services-list');
    servicesList.innerHTML = '';

    services.forEach(service => {
        const serviceCard = document.createElement('div');
        serviceCard.className = 'service-card';
        serviceCard.innerHTML = `
            <div class="service-icon">${service.icon}</div>
            <h4>${service.name}</h4>
            <p class="service-description">${service.description}</p>
            <div class="service-details">
                <span class="service-price">Rp ${formatPrice(service.price)}</span>
                <span class="service-duration">
                    <i class="fas fa-clock"></i> ${service.duration} mnt
                </span>
            </div>
        `;
        serviceCard.addEventListener('click', () => selectService(service.id));
        servicesList.appendChild(serviceCard);
    });
}

function selectService(serviceId) {
    // Remove previous selection
    document.querySelectorAll('.service-card').forEach(card => {
        card.classList.remove('selected');
    });

    // Add selection to clicked card
    event.currentTarget.classList.add('selected');

    // Save to booking state
    currentBooking.service = services.find(s => s.id === serviceId);

    // Enable next button
    enableNextButton(2);
}

// Date picker setup
function setupDatePicker() {
    const dateInput = document.getElementById('booking-date');

    // Set min date to today
    const today = new Date();
    const minDate = today.toISOString().split('T')[0];
    dateInput.min = minDate;

    // Set max date to 30 days from now
    const maxDate = new Date();
    maxDate.setDate(maxDate.getDate() + 30);
    dateInput.max = maxDate.toISOString().split('T')[0];

    dateInput.addEventListener('change', function() {
        currentBooking.date = this.value;
        loadTimeSlots();
    });
}

function loadTimeSlots() {
    const timeSlotsContainer = document.getElementById('time-slots');
    timeSlotsContainer.innerHTML = '';

    timeSlots.forEach(time => {
        const timeSlot = document.createElement('div');
        timeSlot.className = 'time-slot';
        timeSlot.textContent = time;

        // Check if slot is available
        if (isSlotAvailable(currentBooking.date, time)) {
            timeSlot.addEventListener('click', () => selectTimeSlot(time));
        } else {
            timeSlot.classList.add('disabled');
        }

        timeSlotsContainer.appendChild(timeSlot);
    });
}

function isSlotAvailable(date, time) {
    // Check if slot is already booked
    const bookings = getBookings();
    const isBooked = bookings.some(booking =>
        booking.date === date &&
        booking.time === time &&
        booking.barber.id === currentBooking.barber.id &&
        booking.status !== 'cancelled'
    );
    return !isBooked;
}

function selectTimeSlot(time) {
    // Remove previous selection
    document.querySelectorAll('.time-slot').forEach(slot => {
        slot.classList.remove('selected');
    });

    // Add selection to clicked slot
    event.currentTarget.classList.add('selected');

    // Save to booking state
    currentBooking.time = time;

    // Enable next button
    enableNextButton(3);
}

// Form handlers
function setupFormHandlers() {
    const form = document.getElementById('booking-form');
    form.addEventListener('submit', handleBookingSubmit);

    // Customer form validation
    const nameInput = document.getElementById('customer-name');
    const phoneInput = document.getElementById('customer-phone');

    nameInput.addEventListener('input', validateCustomerForm);
    phoneInput.addEventListener('input', validateCustomerForm);
}

function validateCustomerForm() {
    const name = document.getElementById('customer-name').value.trim();
    const phone = document.getElementById('customer-phone').value.trim();

    return name.length > 0 && phone.length > 0;
}

function handleBookingSubmit(e) {
    e.preventDefault();

    // Save customer data
    currentBooking.customer = {
        name: document.getElementById('customer-name').value.trim(),
        phone: document.getElementById('customer-phone').value.trim(),
        email: document.getElementById('customer-email').value.trim(),
        notes: document.getElementById('customer-notes').value.trim()
    };

    // Create booking
    createBooking();
}

function createBooking() {
    // Generate booking code
    const bookingCode = generateBookingCode();

    // Create booking object
    const booking = {
        id: Date.now(),
        code: bookingCode,
        barber: currentBooking.barber,
        service: currentBooking.service,
        date: currentBooking.date,
        time: currentBooking.time,
        customer: currentBooking.customer,
        status: 'confirmed',
        createdAt: new Date().toISOString()
    };

    // Save booking
    saveBooking(booking);

    // Show success modal
    showSuccessModal(bookingCode);

    // Reset form
    resetBooking();
}

function generateBookingCode() {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let code = '';
    for (let i = 0; i < 8; i++) {
        code += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return code;
}

// Local storage functions
function saveBooking(booking) {
    const bookings = getBookings();
    bookings.push(booking);
    localStorage.setItem('bookings', JSON.stringify(bookings));
}

function getBookings() {
    const bookings = localStorage.getItem('bookings');
    return bookings ? JSON.parse(bookings) : [];
}

function deleteBooking(bookingId) {
    let bookings = getBookings();
    bookings = bookings.filter(b => b.id !== bookingId);
    localStorage.setItem('bookings', JSON.stringify(bookings));
    loadBookings();
}

function cancelBooking(bookingId) {
    const bookings = getBookings();
    const booking = bookings.find(b => b.id === bookingId);
    if (booking) {
        booking.status = 'cancelled';
        localStorage.setItem('bookings', JSON.stringify(bookings));
        loadBookings();
    }
}

// Load and display bookings
function loadBookings() {
    const bookingsList = document.getElementById('bookings-list');
    const bookings = getBookings().sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    if (bookings.length === 0) {
        bookingsList.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-calendar-times"></i>
                <h3>Belum ada booking</h3>
                <p>Silakan buat booking baru untuk melihatnya di sini</p>
            </div>
        `;
        return;
    }

    bookingsList.innerHTML = '';
    bookings.forEach(booking => {
        const bookingItem = createBookingElement(booking);
        bookingsList.appendChild(bookingItem);
    });
}

function createBookingElement(booking) {
    const item = document.createElement('div');
    item.className = 'booking-item';

    const formattedDate = formatDate(booking.date);
    const statusClass = booking.status;

    item.innerHTML = `
        <div class="booking-header">
            <div>
                <div class="booking-code">Kode: ${booking.code}</div>
            </div>
            <span class="booking-status ${statusClass}">
                ${booking.status === 'confirmed' ? 'Dikonfirmasi' :
                  booking.status === 'pending' ? 'Menunggu' : 'Dibatalkan'}
            </span>
        </div>
        <div class="booking-details">
            <div class="booking-detail">
                <i class="fas fa-user-tie"></i>
                <span><strong>Barber:</strong> ${booking.barber.name}</span>
            </div>
            <div class="booking-detail">
                <i class="fas fa-cut"></i>
                <span><strong>Layanan:</strong> ${booking.service.name}</span>
            </div>
            <div class="booking-detail">
                <i class="fas fa-calendar"></i>
                <span><strong>Tanggal:</strong> ${formattedDate}</span>
            </div>
            <div class="booking-detail">
                <i class="fas fa-clock"></i>
                <span><strong>Waktu:</strong> ${booking.time}</span>
            </div>
            <div class="booking-detail">
                <i class="fas fa-user"></i>
                <span><strong>Nama:</strong> ${booking.customer.name}</span>
            </div>
            <div class="booking-detail">
                <i class="fas fa-phone"></i>
                <span><strong>Telepon:</strong> ${booking.customer.phone}</span>
            </div>
        </div>
        ${booking.customer.notes ? `
            <div class="booking-detail" style="margin-top: 1rem;">
                <i class="fas fa-comment"></i>
                <span><strong>Catatan:</strong> ${booking.customer.notes}</span>
            </div>
        ` : ''}
        <div class="booking-actions">
            ${booking.status === 'confirmed' ? `
                <button class="btn btn-danger" onclick="cancelBooking(${booking.id})">
                    <i class="fas fa-times"></i> Batalkan
                </button>
            ` : ''}
            <button class="btn btn-secondary" onclick="deleteBooking(${booking.id})">
                <i class="fas fa-trash"></i> Hapus
            </button>
        </div>
    `;

    return item;
}

// Step navigation
function nextStep(step) {
    // Hide current step
    document.querySelectorAll('.form-section').forEach(section => {
        section.classList.remove('active');
    });

    // Show next step
    document.getElementById(`step-${step}`).classList.add('active');

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function prevStep(step) {
    nextStep(step);
}

function enableNextButton(step) {
    const button = document.querySelector(`#step-${step} .btn-next`);
    if (button) {
        button.disabled = false;
    }
}

function showSummary() {
    if (!validateCustomerForm()) {
        alert('Mohon lengkapi nama dan nomor telepon');
        return;
    }

    // Save customer data temporarily
    currentBooking.customer = {
        name: document.getElementById('customer-name').value.trim(),
        phone: document.getElementById('customer-phone').value.trim(),
        email: document.getElementById('customer-email').value.trim(),
        notes: document.getElementById('customer-notes').value.trim()
    };

    // Generate summary
    const summaryContainer = document.getElementById('booking-summary');
    const formattedDate = formatDate(currentBooking.date);

    summaryContainer.innerHTML = `
        <div class="summary-item">
            <span class="summary-label">
                <i class="fas fa-user-tie"></i> Barber
            </span>
            <span class="summary-value">${currentBooking.barber.name}</span>
        </div>
        <div class="summary-item">
            <span class="summary-label">
                <i class="fas fa-cut"></i> Layanan
            </span>
            <span class="summary-value">${currentBooking.service.name}</span>
        </div>
        <div class="summary-item">
            <span class="summary-label">
                <i class="fas fa-calendar"></i> Tanggal
            </span>
            <span class="summary-value">${formattedDate}</span>
        </div>
        <div class="summary-item">
            <span class="summary-label">
                <i class="fas fa-clock"></i> Waktu
            </span>
            <span class="summary-value">${currentBooking.time} (${currentBooking.service.duration} menit)</span>
        </div>
        <div class="summary-item">
            <span class="summary-label">
                <i class="fas fa-user"></i> Nama
            </span>
            <span class="summary-value">${currentBooking.customer.name}</span>
        </div>
        <div class="summary-item">
            <span class="summary-label">
                <i class="fas fa-phone"></i> Telepon
            </span>
            <span class="summary-value">${currentBooking.customer.phone}</span>
        </div>
        ${currentBooking.customer.email ? `
            <div class="summary-item">
                <span class="summary-label">
                    <i class="fas fa-envelope"></i> Email
                </span>
                <span class="summary-value">${currentBooking.customer.email}</span>
            </div>
        ` : ''}
        ${currentBooking.customer.notes ? `
            <div class="summary-item">
                <span class="summary-label">
                    <i class="fas fa-comment"></i> Catatan
                </span>
                <span class="summary-value">${currentBooking.customer.notes}</span>
            </div>
        ` : ''}
        <div class="summary-total">
            <span>Total Pembayaran</span>
            <span>Rp ${formatPrice(currentBooking.service.price)}</span>
        </div>
    `;

    nextStep(5);
}

// Modal functions
function showSuccessModal(bookingCode) {
    const modal = document.getElementById('success-modal');
    const codeDisplay = document.getElementById('booking-code-display');
    codeDisplay.textContent = bookingCode;
    modal.classList.add('active');
}

function closeModal() {
    const modal = document.getElementById('success-modal');
    modal.classList.remove('active');

    // Switch to my bookings page
    switchPage('mybookings');
}

// Reset booking
function resetBooking() {
    currentBooking = {
        barber: null,
        service: null,
        date: null,
        time: null,
        customer: {
            name: '',
            phone: '',
            email: '',
            notes: ''
        }
    };

    // Reset form
    document.getElementById('booking-form').reset();

    // Reset selections
    document.querySelectorAll('.barber-card, .service-card, .time-slot').forEach(card => {
        card.classList.remove('selected');
    });

    // Disable next buttons
    document.querySelectorAll('.btn-next').forEach(btn => {
        btn.disabled = true;
    });

    // Go back to step 1
    nextStep(1);
}

// Utility functions
function formatPrice(price) {
    return new Intl.NumberFormat('id-ID').format(price);
}

function formatDate(dateString) {
    const date = new Date(dateString);
    const options = {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    };
    return date.toLocaleDateString('id-ID', options);
}

// Close modal when clicking outside
window.addEventListener('click', function(event) {
    const modal = document.getElementById('success-modal');
    if (event.target === modal) {
        closeModal();
    }
});
