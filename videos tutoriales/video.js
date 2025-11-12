// Función para descargar el video
function descargarVideo(videoID) {
    // Obtén el elemento de video por su ID
    const video = document.getElementById(videoID);

    // Crea un enlace temporal para la descarga
    const link = document.createElement('a');
    link.href = video.currentSrc; // Usa la fuente actual del video como enlace
    link.download = 'video.mp4'; // Nombre del archivo descargado

    // Simula un clic en el enlace para iniciar la descarga
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    // Puedes agregar aquí una notificación o mensaje de confirmación
    alert('¡Descarga iniciada!');
}
