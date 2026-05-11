async function mostrarPix(){

  document.getElementById('pixArea').classList.remove('hidden');

  const valorTexto =
    document.getElementById('valor').innerText.replace(",", ".");

  const response = await fetch("http://localhost:3000/pix", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      amount: valorTexto,
      description: "Recarga Free Fire"
    })
  });

  const data = await response.json();

  document.querySelector("textarea").value = data.qr_code;
}
