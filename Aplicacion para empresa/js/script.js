document.getElementById("formulario").addEventListener("submit", (evento) => {
    evento.preventDefault();
    const nombre = document.getElementById("nombre").value;
    const sueldo = parseFloat(document.getElementById("sueldo").value);
    const meses = parseInt(document.getElementById("meses").value);
    const años = Math.floor(meses / 12);
    const mesesRestantes = meses % 12;
    const aguinaldo = Math.min(años * 2000, 10000) + (mesesRestantes * 100);
    const total = sueldo + aguinaldo;
    document.getElementById("resultados").innerHTML = `
        <p><strong>Aguinaldo:</strong> ${aguinaldo.toLocaleString("es-MX", { minimumFractionDigits: 2 })}</p>
        <p><strong>Total a pagar:</strong> ${total.toLocaleString("es-MX", { minimumFractionDigits: 2 })}</p>
    `;
});