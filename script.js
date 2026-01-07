// Delay do botão e dos depoimentos (7 minutos e 48 segundos)
setTimeout(function() {
    document.getElementById('delayedContent').style.display = 'block';
}, 468000); // 468.000ms (7min 48seg)

// Contador de visitas armazenado no LocalStorage
if (localStorage.getItem('pageVisits')) {
    let count = parseInt(localStorage.getItem('pageVisits'));
    count++;
    localStorage.setItem('pageVisits', count);
    document.getElementById('visitCount').textContent = count;
} else {
    localStorage.setItem('pageVisits', 1);
    document.getElementById('visitCount').textContent = 1;
}
