// Lógica de Pestañas (Texto / Video) de la sección informativa
    function switchTab(tabId) {
        document.querySelectorAll('.tab-content').forEach(tab => tab.classList.remove('active'));
        document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
        
        document.getElementById(tabId).classList.add('active');
        event.currentTarget.classList.add('active');
    }

    // Lógica de Compra y Redirección Dinámica a WhatsApp sin bases de datos muertas
    const numeroTelefono = "51967483151"; // Reemplazar con el número real del vendedor (con código de país 51)

    function openPayment(serviceName, price) {
        document.getElementById('modal-service-name').innerText = serviceName;
        document.getElementById('modal-service-price').innerText = `S/. ${price}`;
        
        // Codificar el texto de la API de WhatsApp de manera limpia y estricta
        const mensajeTexto = `Hola, acabo de escanear el QR para adquirir el servicio: "${serviceName}" por el monto de S/. ${price}. Adjunto mi comprobante de Yape para iniciar con el diseño técnico.`;
        const whatsappUrl = `https://wa.me/${numeroTelefono}?text=${encodeURIComponent(mensajeTexto)}`;
        
        document.getElementById('whatsapp-link').href = whatsappUrl;
        document.getElementById('payment-modal').style.display = 'flex';
    }

    function closePayment() {
        document.getElementById('payment-modal').style.display = 'none';
    }

    // Cerrar ventana si se da clic fuera del recuadro
    window.onclick = function(event) {
        const modal = document.getElementById('payment-modal');
        if (event.target == modal) {
            modal.style.display = 'none';
        }
    }