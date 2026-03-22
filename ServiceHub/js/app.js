fetch('data/servicios.json')
  .then(res => res.json())
  .then(data => mostrarServicios(data));

function mostrarServicios(servicios) {
  const contenedor = document.getElementById("servicios");

  if (!contenedor) return;

  servicios.forEach(servicio => {
    contenedor.innerHTML += `
      <div class="card">
        <img src="${servicio.imagen}" width="200">
        <h3>${servicio.nombre}</h3>
        <p>${servicio.descripcion}</p>
        <button onclick="guardarFavorito(${servicio.id})">Favorito</button>
      </div>
    `;
  });
}

// FAVORITOS
function guardarFavorito(id) {
  let favoritos = JSON.parse(localStorage.getItem("favoritos")) || [];
  favoritos.push(id);
  localStorage.setItem("favoritos", JSON.stringify(favoritos));
  alert("Guardado en favoritos");
}