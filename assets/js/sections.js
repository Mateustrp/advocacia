for (const carousel of document.querySelectorAll('[data-carousel]')) {
    const track = carousel.querySelector('.carousel-track');
    const controls = carousel.querySelector('.carousel-controls');
    const [previous, next] = controls.querySelectorAll('button');
    const progress = carousel.querySelector('.carousel-progress');

    function updatePosition() {
        const end = track.scrollWidth - track.clientWidth;
        previous.setAttribute('aria-disabled', String(track.scrollLeft <= 1));
        next.setAttribute('aria-disabled', String(track.scrollLeft >= end - 1));
        progress.max = track.scrollWidth;
        progress.value = track.scrollLeft + track.clientWidth;
    }

    function move(direction) {
        const first = track.children[0].getBoundingClientRect();
        const second = track.children[1].getBoundingClientRect();
        const step = second.left - first.left;
        track.scrollBy({ left: direction * step });
    }

    controls.addEventListener('click', (event) => {
        const button = event.target.closest('button');
        if (button && button.getAttribute('aria-disabled') !== 'true') {
            move(Number(button.dataset.step));
        }
    });

    track.addEventListener('keydown', (event) => {
        switch (event.key) {
            case 'ArrowLeft':
            case 'ArrowRight':
                move(event.key === 'ArrowLeft' ? -1 : 1);
                break;
            case 'Home':
            case 'End':
                track.scrollTo({ left: event.key === 'Home' ? 0 : track.scrollWidth });
                break;
            default:
                return;
        }

        event.preventDefault();
    });

    track.addEventListener('scroll', updatePosition, { passive: true });
    carousel.classList.add('carousel-enhanced');
    track.tabIndex = 0;
    controls.hidden = false;
    progress.hidden = false;
    updatePosition();
    new ResizeObserver(updatePosition).observe(track);
}

const contact = document.getElementById('contact');
const form = contact.querySelector('.contact-form');
const formStatus = form.querySelector('.form-status');
const message = form.elements.message;
const messageCount = form.querySelector('.message-count');
const emailLink = contact.querySelector('.contact-email');
const floatingWhatsapp = document.querySelector('.whatsapp-float');
const hasEndpoint = form.hasAttribute('action');

if (hasEndpoint) {
    form.querySelector('.form-submit').removeAttribute('aria-describedby');
    form.querySelector('#form-delivery').hidden = true;
}

function updateMessageCount() {
    messageCount.textContent = `${message.value.length}/${message.maxLength}`;
}

message.addEventListener('input', () => {
    message.setCustomValidity('');
    updateMessageCount();
});

form.addEventListener('submit', (event) => {
    const messageText = message.value.trim();

    if (!messageText) {
        event.preventDefault();
        message.setCustomValidity('Escreva uma mensagem para continuar.');
        message.reportValidity();
        return;
    }

    if (hasEndpoint) {
        return;
    }

    event.preventDefault();
    const fields = new FormData(form);
    const subject = encodeURIComponent('Contato pelo site FCF Advogados');
    const contactDetails = [
        'Nome: ' + fields.get('name').trim(),
        'E-mail: ' + fields.get('email').trim()
    ];
    const topic = fields.get('topic');
    if (topic) {
        contactDetails.push('Assunto: ' + topic);
    }
    const body = encodeURIComponent([...contactDetails, '', messageText].join('\r\n'));

    formStatus.textContent = 'Se o aplicativo não abrir, use o endereço de e-mail do escritório.';
    window.location.href = emailLink.href + '?subject=' + subject + '&body=' + body;
});

form.querySelector('fieldset').disabled = false;
messageCount.hidden = false;
updateMessageCount();

const whatsappNumber = contact.dataset.whatsappNumber.trim();
if (/^[1-9]\d{9,14}$/.test(whatsappNumber)) {
    for (const link of document.querySelectorAll('[data-whatsapp]')) {
        link.href = 'https://wa.me/' + whatsappNumber;
    }
    floatingWhatsapp.setAttribute('aria-label', 'Fale com o escritório no WhatsApp');
    contact.querySelector('.whatsapp-link .channel-detail').textContent = 'Iniciar conversa';
}

new IntersectionObserver(([entry]) => {
    floatingWhatsapp.classList.toggle('contact-in-view', entry.isIntersecting);
}, { rootMargin: '0px 0px -20% 0px' }).observe(contact);
