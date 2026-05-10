let selectedServices = [];

function toggleService(element, name, price) {
    const index = selectedServices.findIndex(s => s.name === name);
    if (index > -1) {
        selectedServices.splice(index, 1);
        element.classList.remove('selected');
    } else {
        selectedServices.push({ name, price });
        element.classList.add('selected');
    }
    updateTotal();
}

function updateTotal() {
    const total = selectedServices.reduce((sum, s) => sum + s.price, 0);
    document.getElementById('total-price').innerText = `الإجمالي: ${total} ج.م`;
}

function checkShopStatus() {
    const hour = new Date().getHours();
    const status = document.getElementById('shop-status');
    if (hour >= 10 && hour < 23) {
        status.innerHTML = "🟢 مفتوح الآن - احجز موعدك";
        status.style.color = "#4CAF50";
    } else {
        status.innerHTML = "🔴 مغلق حالياً - احجز لغدًا";
        status.style.color = "#f44336";
    }
}

function sendBooking() {
    const name = document.getElementById('client-name').value;
    const date = document.getElementById('booking-date').value;
    
    if (!name || selectedServices.length === 0) {
        alert("برجاء إدخال الاسم واختيار خدمة واحدة على الأقل");
        return;
    }

    let list = selectedServices.map(s => `- ${s.name}`).join('\n');
    const total = selectedServices.reduce((sum, s) => sum + s.price, 0);

    const msg = `أهلاً أبو علي للحلاقة، محتاج أحجز:
الاسم: ${name}
الموعد: ${date}
الخدمات:
${list}
الإجمالي: ${total} ج.م`;

    window.open(`https://wa.me/201012346339?text=${encodeURIComponent(msg)}`, '_blank');
}