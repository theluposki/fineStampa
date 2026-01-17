function toggleMenu() {
document.querySelector('.nav-links').classList.toggle('active');
}

function solicitarOrcamento(produto) {
const numero = "5511997803356";

const mensagem = `Olá! Tenho interesse no produto: ${produto}. Poderia me passar mais informações?`;

const link = `https://wa.me/${numero}?text=${encodeURIComponent(mensagem)}`;

window.open(link, "_blank");
}