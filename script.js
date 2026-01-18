// WhatsApp Integration
const whatsappNumber = '33612345678'; // REMPLACEZ par votre numéro au format international (ex: 33612345678 pour 06 12 34 56 78)
const whatsappMessage = encodeURIComponent('Bonjour, je suis une boutique GSM. Je veux le catalogue + vos prix grossiste (MOQ 100).');

// Setup WhatsApp buttons
document.addEventListener('DOMContentLoaded', function() {
    // Main WhatsApp buttons
    const whatsappMainButtons = document.querySelectorAll('.btn-whatsapp-main');
    whatsappMainButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            window.open(`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`, '_blank');
        });
    });

    // Product WhatsApp buttons
    const whatsappProductButtons = document.querySelectorAll('.btn-whatsapp-product');
    whatsappProductButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const productCard = this.closest('.product-card');
            const productTitle = productCard.querySelector('.product-title').textContent;
            const productMessage = encodeURIComponent(`Bonjour, je suis intéressé par: ${productTitle}. Pouvez-vous m'envoyer les prix pour MOQ 100, 300 et 1000 ?`);
            window.open(`https://wa.me/${whatsappNumber}?text=${productMessage}`, '_blank');
        });
    });

    // Header WhatsApp button
    const whatsappHeaderButton = document.querySelector('.btn-whatsapp-header');
    if (whatsappHeaderButton) {
        whatsappHeaderButton.addEventListener('click', function(e) {
            e.preventDefault();
            window.open(`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`, '_blank');
        });
    }
});

// Quote Form Handling
const quoteForm = document.getElementById('quoteForm');
const formSuccess = document.getElementById('formSuccess');
const formError = document.getElementById('formError');

quoteForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get form data
    const formData = {
        shopName: document.getElementById('shopName').value,
        city: document.getElementById('city').value,
        phone: document.getElementById('phone').value,
        email: document.getElementById('email').value,
        products: document.getElementById('products').value,
        moq: document.getElementById('moq').value,
        message: document.getElementById('message').value
    };
    
    // Format message for WhatsApp
    const quoteMessage = `📋 NOUVELLE DEMANDE DE DEVIS
    
🏪 Boutique: ${formData.shopName}
📍 Ville: ${formData.city}
📞 Téléphone: ${formData.phone}
📧 Email: ${formData.email}

🛒 Produits demandés:
${formData.products}

📦 MOQ: ${formData.moq} unités

💬 Message:
${formData.message || 'Aucun message complémentaire'}`;

    const encodedQuoteMessage = encodeURIComponent(quoteMessage);
    
    // Option 1: Send via WhatsApp (recommended for immediate contact)
    window.open(`https://wa.me/${whatsappNumber}?text=${encodedQuoteMessage}`, '_blank');
    
    // Show success message
    formSuccess.style.display = 'block';
    formError.style.display = 'none';
    
    // Reset form
    quoteForm.reset();
    
    // Hide success message after 5 seconds
    setTimeout(() => {
        formSuccess.style.display = 'none';
    }, 5000);
    
    // Option 2: If you want to send to your backend/email service instead:
    // Uncomment the code below and configure your backend endpoint
    
    /*
    fetch('/api/quote', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
    })
    .then(response => response.json())
    .then(data => {
        formSuccess.style.display = 'block';
        formError.style.display = 'none';
        quoteForm.reset();
        
        setTimeout(() => {
            formSuccess.style.display = 'none';
        }, 5000);
    })
    .catch(error => {
        console.error('Error:', error);
        formError.style.display = 'block';
        formSuccess.style.display = 'none';
        
        setTimeout(() => {
            formError.style.display = 'none';
        }, 5000);
    });
    */
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        
        // Don't prevent default for WhatsApp buttons or empty hrefs
        if (href === '#' || this.classList.contains('btn-whatsapp-main') || 
            this.classList.contains('btn-whatsapp-product') || 
            this.classList.contains('btn-whatsapp-header')) {
            return;
        }
        
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});
