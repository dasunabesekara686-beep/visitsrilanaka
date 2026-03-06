const destinationData = {
    'Sigiriya': {
        title: 'Sigiriya Lion Rock',
        image: 'image/tourist_sigiriya_1772373117531.png',
        description: 'Sigiriya, also known as the Lion Rock, is an ancient rock fortress and palace ruin situated in the central Matale District of Sri Lanka. A UNESCO World Heritage Site, it is renowned for its fascinating history, incredible ancient urban planning, and the beautiful frescoes of the "Cloud Maidens". Standing nearly 200 meters high, the rock offers breathtaking panoramic views of the surrounding lush jungle.',
        toDo: [
            'Climb the 1,200 steps to the summit for panoramic views',
            'Explore the ancient water gardens and boulder gardens',
            'Marvel at the well-preserved Sigiriya Frescoes',
            'Walk past the majestic Lion Paws gateway'
        ],
        places: [
            'Pidurangala Rock (for sunset views of Sigiriya)',
            'Minneriya National Park (elephant safaris)',
            'Dambulla Royal Cave Temple'
        ]
    },
    'Ella': {
        title: 'Ella',
        image: 'image/tourist_ella_1772373145100.png',
        description: 'Ella is a small, picturesque town surrounded by the beautiful green hills of Sri Lanka’s central highlands. Known for its laid-back atmosphere, cool climate, and stunning viewpoints, Ella is a paradise for hikers and nature lovers. It offers a perfect escape from the tropical heat, with misty mountains, tea plantations, and stunning waterfalls.',
        toDo: [
            'Hike to the summit of Little Adam’s Peak',
            'Take photos at the iconic Nine Arch Bridge',
            'Swim in the refreshing waters of Ravana Falls',
            'Enjoy a scenic train ride through the mountains'
        ],
        places: [
            'Nine Arch Bridge',
            'Little Adam’s Peak',
            'Ravana Falls',
            'Lipton’s Seat'
        ]
    },
    'Nuwara Eliya': {
        title: 'Nuwara Eliya',
        image: 'image/tourist_nuwara_eliya_1772373164387.png',
        description: 'Often referred to as "Little England", Nuwara Eliya is a city in the hill country of the Central Province, Sri Lanka. Its name translates to "city on the plain". With its temperate climate, colonial-era architecture, and endless rolling tea estates, it offers a completely different vibe from the rest of the island.',
        toDo: [
            'Tour a working tea factory and taste premium Ceylon tea',
            'Stroll through the beautiful Victoria Park',
            'Take a paddleboat out on Lake Gregory',
            'Hike through Horton Plains to see World\'s End'
        ],
        places: [
            'Lake Gregory',
            'Horton Plains National Park',
            'Pedro Tea Estate',
            'Hakgala Botanical Gardens'
        ]
    },
    'Kandy': {
        title: 'Kandy',
        image: 'image/tourist_kandy_1772373184688.png',
        description: 'Kandy is a large city in central Sri Lanka. It’s set on a plateau surrounded by mountains, which are home to tea plantations and biodiverse rainforest. The city\'s heart is scenic Kandy Lake, which is popular for strolling. It is most famous for the sacred Temple of the Tooth Relic, one of the most venerable places for the Buddhist community worldwide.',
        toDo: [
            'Participate in the traditional pooja at the Temple of the Tooth',
            'Take a sunset walk around Kandy Lake',
            'Watch a traditional Kandyan cultural dance performance',
            'Explore the vast Royal Botanical Gardens'
        ],
        places: [
            'Temple of the Sacred Tooth Relic',
            'Royal Botanical Gardens, Peradeniya',
            'Bahirawakanda Vihara Buddha Statue',
            'Udawatta Kele Sanctuary'
        ]
    },
    'Galle': {
        title: 'Galle Front',
        image: 'image/tourist_galle_1772373206881.png',
        description: 'Galle is a jewel of Sri Lanka’s southern coast. Its standout attraction is the Galle Fort, a walled enclave built by the Portuguese in the 16th century and later fortified by the Dutch. Today, the car-free streets of the fort are lined with historic Dutch-colonial buildings, boutique shops, art galleries, and charming cafes.',
        toDo: [
            'Walk along the historic Galle Fort ramparts at sunset',
            'Visit the iconic Galle Lighthouse',
            'Explore the boutique shops and cobblestone streets',
            'Discover history at the National Maritime Museum'
        ],
        places: [
            'Galle Fort and Lighthouse',
            'Unawatuna Beach',
            'Dutch Reformed Church',
            'Japanese Peace Pagoda'
        ]
    },
    'Mirissa': {
        title: 'Mirissa',
        image: 'image/tourist_mirissa_1772373226846.png',
        description: 'Mirissa is a vibrant coastal town in southern Sri Lanka, famous for its stunning crescent-shaped beach, relaxed vibe, and incredible marine life. It is widely considered one of the best places in the world to go whale watching, especially for spotting majestic blue whales and playful dolphins.',
        toDo: [
            'Go on an early morning Blue Whale watching tour',
            'Surf the warm, tropical waves at Mirissa Beach',
            'Take a photo at the picturesque Coconut Tree Hill',
            'Enjoy fresh seafood right on the sand at dusk'
        ],
        places: [
            'Mirissa Beach',
            'Secret Beach',
            'Coconut Tree Hill',
            'Parrot Rock'
        ]
    },
    'Yala National Park': {
        title: 'Yala National Park',
        image: 'image/tourist_yala_1772373246887.png',
        description: 'Yala National Park is Sri Lanka’s most popular wildlife reserve. Bordering the Indian Ocean, the park is home to a diverse ecosystem ranging from moist monsoon forests to freshwater and marine wetlands. It is globally renowned for having one of the highest leopard densities in the world.',
        toDo: [
            'Take a 4x4 jeep safari at dawn or dusk to spot leopards',
            'Watch wild elephants bathing at the waterholes',
            'Spot sloth bears, crocodiles, and exotic birdlife',
            'Camp out under the stars at a glamping safari lodge'
        ],
        places: [
            'Yala National Park',
            'Sithulpawwa Rock Temple',
            'Kumana National Park (for bird watching)',
            'Kataragama Temple'
        ]
    },
    'Bentota': {
        title: 'Bentota',
        image: 'image/tourist_mirissa_1772373226846.png', // Fallback to Mirissa beach image as Bentota failed
        description: 'Bentota is a coastal town in Sri Lanka, located in the Galle District of the Southern Province. Facing the Indian Ocean, it is famous for its long, golden sandy beaches and calm waters. It is the perfect destination for water sports enthusiasts and those looking for a luxurious, relaxing beach getaway.',
        toDo: [
            'Experience adrenaline-pumping jet skiing and windsurfing',
            'Take a relaxing boat safari down the Madu River',
            'Visit a local turtle hatchery and conservation project',
            'Stroll through the beautiful Brief Garden by Bevis Bawa'
        ],
        places: [
            'Bentota Beach',
            'Madu River',
            'Brief Garden',
            'Kosgoda Sea Turtle Conservation Project'
        ]
    }
};

document.addEventListener('DOMContentLoaded', () => {
    // Inject the modal HTML into the body
    const modalHTML = `
    <div id="destinationModal" class="dest-modal">
        <div class="dest-modal-content">
            <span class="dest-modal-close">&times;</span>
            <div class="dest-modal-header">
                <img id="modalImage" src="" alt="Destination">
            </div>
            <div class="dest-modal-body">
                <h2 id="modalTitle">Destination Title</h2>
                <div class="dest-modal-desc" id="modalDesc"></div>
                
                <div class="dest-modal-grid">
                    <div class="dest-modal-box">
                        <h3><i class="fas fa-hiking"></i> Things To Do</h3>
                        <ul id="modalToDo" class="dest-modal-list"></ul>
                    </div>
                    <div class="dest-modal-box">
                        <h3><i class="fas fa-map-marked-alt"></i> Places To Visit</h3>
                        <ul id="modalPlaces" class="dest-modal-list"></ul>
                    </div>
                </div>
            </div>
        </div>
    </div>
    `;
    document.body.insertAdjacentHTML('beforeend', modalHTML);

    const modal = document.getElementById('destinationModal');
    const closeBtn = document.querySelector('.dest-modal-close');

    // Elements to update
    const modalImage = document.getElementById('modalImage');
    const modalTitle = document.getElementById('modalTitle');
    const modalDesc = document.getElementById('modalDesc');
    const modalToDo = document.getElementById('modalToDo');
    const modalPlaces = document.getElementById('modalPlaces');

    // Attach click events to all "Explore ->" buttons in index.html
    const exploreButtons = document.querySelectorAll('.dest-explore-btn, .dest-item');
    exploreButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            // Find the destination name
            const item = e.target.closest('.dest-item');
            if (item) {
                const nameFallback = item.querySelector('.dest-name').textContent.trim();
                const data = destinationData[nameFallback];

                if (data) {
                    modalImage.src = data.image;
                    modalTitle.textContent = data.title;
                    modalDesc.innerHTML = '<p>' + data.description + '</p>';

                    modalToDo.innerHTML = data.toDo.map(item => '<li>' + item + '</li>').join('');
                    modalPlaces.innerHTML = data.places.map(item => '<li>' + item + '</li>').join('');

                    modal.classList.add('show');
                    document.body.style.overflow = 'hidden'; // Prevent scrolling
                }
            }
        });
    });

    closeBtn.addEventListener('click', () => {
        modal.classList.remove('show');
        document.body.style.overflow = 'auto'; // Re-enable scrolling
    });

    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('show');
            document.body.style.overflow = 'auto';
        }
    });
});
