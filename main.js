document.addEventListener('DOMContentLoaded', () => {
    // Referencias a los botones
    const btnDescargar = document.querySelector('.btn-descargar');
    const btnVolver = document.querySelector('.btn-volver');

    // Funcionalidad del botón Descargar Comprobante
    btnDescargar.addEventListener('click', () => {
        const { jsPDF } = window.jspdf; 
        const doc = new jsPDF();

        const titulo = "Comprobante de Transacción";
        const fecha = new Date().toLocaleDateString("es-ES", {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
        });
        const transaccionID = "TXN" + Math.random().toString(36).substr(2, 9).toUpperCase();
        const monto = "500.000 COP";
        const estado = "Completada";
        const emisor = "Bancolombia S.A.";
        const receptor = "Usuario Demo - " + "Tu Nombre Aquí";
        const mensajeFinal = "Agradecemos tu confianza en Bancolombia.";

        doc.setFontSize(22);
        doc.text(titulo, 20, 20);

        doc.setFontSize(12);
        doc.text(`Fecha y Hora: ${fecha}`, 20, 35);
        doc.text(`ID de Transacción: ${transaccionID}`, 20, 45);
        doc.text(`Monto: ${monto}`, 20, 55);
        doc.text(`Estado: ${estado}`, 20, 65);
        doc.text(`Emisor: ${emisor}`, 20, 75);
        doc.text(`Receptor: ${receptor}`, 20, 85);
        doc.text(mensajeFinal, 20, 100);

        doc.save("Comprobante_Bancolombia.pdf");
        
        alert("Comprobante descargado con éxito.");
    });

    btnVolver.addEventListener('click', () => {
        if (window.history.length > 1) {
            window.history.back();
        } else {
            alert("No hay página anterior en el historial. Podrías redirigir a una página de inicio.");
        }
    });
});