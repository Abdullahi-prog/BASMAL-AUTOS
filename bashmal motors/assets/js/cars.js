/**
 * Bashmal Autos - Cars Listing Script
 */

const carsData = [
    {
        id: 1,
        brand: 'toyota',
        name: 'Toyota Corolla',
        price: 12500000,
        year: 2015,
        fuel: 'petrol',
        transmission: 'automatic',
        mileage: '85,000 km'
    },
    {
        id: 2,
        brand: 'toyota',
        name: 'Toyota Camry (Muscle)',
        price: 14000000,
        year: 2014,
        fuel: 'petrol',
        transmission: 'automatic',
        mileage: '92,000 km'
    },
    {
        id: 3,
        brand: 'toyota',
        name: 'Toyota Corolla',
        price: 35000000,
        year: 2016,
        fuel: 'petrol',
        transmission: 'automatic',
        mileage: '75,000 km'
    },
    {
        id: 4,
        brand: 'bmw',
        name: 'BMW Sports',
        price: 18500000,
        year: 2015,
        fuel: 'petrol',
        transmission: 'automatic',
        mileage: '88,000 km'
    },
    {
        id: 5,
        brand: 'audi',
        name: 'Audi',
        price: 9500000,
        year: 2012,
        fuel: 'petrol',
        transmission: 'automatic',
        mileage: '110,000 km'
    },
    {
        id: 6,
        brand: 'toyota',
        name: 'Toyota Highlander',
        price: 42000000,
        year: 2018,
        fuel: 'petrol',
        transmission: 'automatic',
        mileage: '65,000 km'
    },
    {
        id: 7,
        brand: 'mercedes',
        name: 'Mercedes-Benz C300',
        price: 28000000,
        year: 2017,
        fuel: 'petrol',
        transmission: 'automatic',
        mileage: '55,000 km'
    },
    {
        id: 8,
        brand: 'toyota',
        name: 'Toyota Prado',
        price: 75000000,
        year: 2020,
        fuel: 'diesel',
        transmission: 'automatic',
        mileage: '35,000 km'
    },
    {
        id: 9,
        brand: 'toyota',
        name: 'Toyota Sienna',
        price: 16000000,
        year: 2015,
        fuel: 'petrol',
        transmission: 'automatic',
        mileage: '95,000 km'
    },
    {
        id: 10,
        brand: 'lexus',
        name: 'Lexus ES 350',
        price: 22000000,
        year: 2015,
        fuel: 'petrol',
        transmission: 'automatic',
        mileage: '72,000 km'
    },
    {
        id: 11,
        brand: 'toyota',
        name: 'Toyota Camry (Big Daddy)',
        price: 6500000,
        year: 2005,
        fuel: 'petrol',
        transmission: 'automatic',
        mileage: '150,000 km'
    },
    {
        id: 12,
        brand: 'honda',
        name: 'Honda Accord (End of Discussion)',
        price: 5500000,
        year: 2006,
        fuel: 'petrol',
        transmission: 'automatic',
        mileage: '160,000 km'
    }
];

/**
 * Robust Initialization
 */
const init = () => {
    initNavigation();
    initFilters();
    initModal();
    initViewButtons();
};

if (document.readyState === 'complete' || document.readyState === 'interactive') {
    init();
} else {
    document.addEventListener('DOMContentLoaded', init);
}

/**
 * Mobile Navigation Toggle
 */
function initNavigation() {
    const navToggle = document.getElementById('navToggle');
    const navLinks = document.getElementById('navLinks');

    if (!navToggle || !navLinks) return;

    navToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        const icon = navToggle.querySelector('i');
        if (icon) {
            icon.classList.toggle('fa-bars');
            icon.classList.toggle('fa-times');
        }
    });
}

/**
 * Initialize Filters
 */
function initFilters() {
    const searchInput = document.getElementById('carSearch');
    const brandFilter = document.getElementById('brandFilter');
    const priceFilter = document.getElementById('priceFilter');
    const fuelFilter = document.getElementById('fuelFilter');
    const transmissionFilter = document.getElementById('transmissionFilter');
    const carsGrid = document.getElementById('carsGrid');

    if (!searchInput || !carsGrid) return;

    const carCards = Array.from(carsGrid.querySelectorAll('.car-card'));

    const applyFilters = () => {
        const searchTerm = searchInput.value.toLowerCase();
        const brand = brandFilter.value;
        const priceRange = priceFilter.value;
        const fuel = fuelFilter.value;
        const transmission = transmissionFilter.value;

        let visibleCount = 0;

        carCards.forEach(card => {
            const name = card.querySelector('h3').innerText.toLowerCase();
            const cardBrand = card.dataset.brand;
            const cardPrice = parseInt(card.dataset.price);
            const cardFuel = card.dataset.fuel;
            const cardTransmission = card.dataset.transmission;

            const matchesSearch = name.includes(searchTerm);
            const matchesBrand = brand === 'all' || cardBrand === brand;
            const matchesFuel = fuel === 'all' || cardFuel === fuel;
            const matchesTransmission = transmission === 'all' || cardTransmission === transmission;
            
            let matchesPrice = true;
            if (priceRange !== 'all') {
                const priceInMillions = cardPrice / 1000000;
                if (priceRange === '0-10') matchesPrice = priceInMillions < 10;
                else if (priceRange === '10-30') matchesPrice = priceInMillions >= 10 && priceInMillions <= 30;
                else if (priceRange === '30-60') matchesPrice = priceInMillions > 30 && priceInMillions <= 60;
                else if (priceRange === '60+') matchesPrice = priceInMillions > 60;
            }

            if (matchesSearch && matchesBrand && matchesFuel && matchesTransmission && matchesPrice) {
                card.style.display = 'flex';
                visibleCount++;
            } else {
                card.style.display = 'none';
            }
        });

        // Handle No Results
        let noResultsMsg = document.getElementById('noResultsMsg');
        if (visibleCount === 0) {
            if (!noResultsMsg) {
                noResultsMsg = document.createElement('div');
                noResultsMsg.id = 'noResultsMsg';
                noResultsMsg.className = 'no-results';
                noResultsMsg.innerText = 'No cars found matching your criteria.';
                carsGrid.appendChild(noResultsMsg);
            }
        } else if (noResultsMsg) {
            noResultsMsg.remove();
        }
    };

    searchInput.addEventListener('input', applyFilters);
    brandFilter.addEventListener('change', applyFilters);
    priceFilter.addEventListener('change', applyFilters);
    fuelFilter.addEventListener('change', applyFilters);
    transmissionFilter.addEventListener('change', applyFilters);
}

/**
 * Initialize Modal
 */
function initModal() {
    const modal = document.getElementById('carModal');
    const closeBtn = document.getElementById('closeModal');
    const closeBtn2 = document.getElementById('closeModalBtn');

    if (!modal) return;

    const closeModal = () => {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    };

    if (closeBtn) closeBtn.onclick = closeModal;
    if (closeBtn2) closeBtn2.onclick = closeModal;

    window.onclick = (event) => {
        if (event.target === modal) {
            closeModal();
        }
    };
}

/**
 * Initialize View Buttons for Static Cards
 */
function initViewButtons() {
    const viewButtons = document.querySelectorAll('.view-car-btn');
    viewButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const card = e.target.closest('.car-card');
            const carId = parseInt(card.dataset.id);
            const car = carsData.find(c => c.id === carId);
            if (car) {
                // Get image from DOM as requested
                const img = card.querySelector('img').src;
                openCarModal(car, img);
            }
        });
    });
}

/**
 * Open Car Modal
 */
function openCarModal(car, imageUrl) {
    const modal = document.getElementById('carModal');
    const modalImg = document.getElementById('modalCarImage');
    const modalName = document.getElementById('modalCarName');
    const modalPrice = document.getElementById('modalCarPrice');
    const modalYear = document.getElementById('modalCarYear');
    const modalMileage = document.getElementById('modalCarMileage');
    const modalFuel = document.getElementById('modalCarFuel');
    const modalTransmission = document.getElementById('modalCarTransmission');

    if (!modal) return;

    modalImg.src = imageUrl;
    modalImg.alt = car.name;
    modalName.innerText = car.name;
    modalPrice.innerText = `₦${car.price.toLocaleString()}`;
    modalYear.innerText = car.year;
    modalMileage.innerText = car.mileage;
    modalFuel.innerText = car.fuel.charAt(0).toUpperCase() + car.fuel.slice(1);
    modalTransmission.innerText = car.transmission.charAt(0).toUpperCase() + car.transmission.slice(1);

    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}
