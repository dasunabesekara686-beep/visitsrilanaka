document.addEventListener('DOMContentLoaded', () => {
    const bookingForm = document.getElementById('tour-booking-form');

    if (bookingForm) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Get form values
            const name = document.getElementById('b_name').value.trim();
            const phone = document.getElementById('b_phone').value.trim();
            const email = document.getElementById('b_email').value.trim();
            const date = document.getElementById('b_date').value.trim();
            const time = document.getElementById('b_time').value.trim();
            const numTravel = document.getElementById('b_travelers').value.trim();
            const vehicleInput = document.querySelector('input[name="b_vehicle"]:checked');
            const vehicle = vehicleInput ? vehicleInput.value.trim() : '';
            const pickup = document.getElementById('b_pickup').value.trim();
            const drop = document.getElementById('b_drop').value.trim();

            // Validation
            if (!name || !phone || !date) {
                alert('Please fill the required fields.');
                return;
            }

            // WhatsApp formatting
            const waNumber = "94778528925"; // Strip + and spaces

            const message = `Hello DD Tourer’s Adventure 👋
            
Name: ${name}
Phone: ${phone}
Travel Date: ${date}
Time: ${time}
Pickup Location: ${pickup}
Drop Location: ${drop}
Vehicle Type: ${vehicle}
Number of Travelers: ${numTravel}

Please contact me for booking details.`;

            const encodedMessage = encodeURIComponent(message);
            const waUrl = `https://wa.me/${waNumber}?text=${encodedMessage}`;

            window.open(waUrl, '_blank');
        });
    }
});
