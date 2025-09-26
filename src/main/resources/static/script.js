document.addEventListener('DOMContentLoaded', () => {
    const apiUrl = 'http://ec2-54-221-119-165.compute-1.amazonaws.com:8080/api/properties';
    const propertyForm = document.getElementById('property-form');
    const propertiesList = document.getElementById('properties-list');
    const propertyId = document.getElementById('property-id');

    // Cargar todas las propiedades al iniciar
    fetchProperties();

    // Función para obtener y mostrar todas las propiedades
    async function fetchProperties() {
        const response = await fetch(apiUrl);
        const properties = await response.json();
        propertiesList.innerHTML = '';
        properties.forEach(property => {
            const propertyItem = document.createElement('div');
            propertyItem.className = 'property-item';
            propertyItem.innerHTML = `
                <h3>${property.address}</h3>
                <p>Precio: $${property.price}</p>
                <p>Tamaño: ${property.size} m²</p>
                <p>${property.description}</p>
                <button onclick="editProperty(${property.id})">Editar</button>
                <button onclick="deleteProperty(${property.id})">Eliminar</button>
            `;
            propertiesList.appendChild(propertyItem);
        });
    }

    // Evento para guardar o actualizar una propiedad
    propertyForm.addEventListener('submit', async (event) => {
        event.preventDefault();
        const id = propertyId.value;
        const propertyData = {
            address: document.getElementById('address').value,
            price: parseFloat(document.getElementById('price').value),
            size: parseFloat(document.getElementById('size').value),
            description: document.getElementById('description').value,
        };

        if (id) {
            // Actualizar
            await fetch(`${apiUrl}/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(propertyData)
            });
        } else {
            // Crear
            await fetch(apiUrl, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(propertyData)
            });
        }
        propertyForm.reset();
        propertyId.value = '';
        fetchProperties();
    });

    // Función para cargar datos de una propiedad en el formulario para editar
    window.editProperty = async function(id) {
        const response = await fetch(`${apiUrl}/${id}`);
        const property = await response.json();
        propertyId.value = property.id;
        document.getElementById('address').value = property.address;
        document.getElementById('price').value = property.price;
        document.getElementById('size').value = property.size;
        document.getElementById('description').value = property.description;
    };

    // Función para eliminar una propiedad
    window.deleteProperty = async function(id) {
        if (confirm('¿Estás seguro de que quieres eliminar esta propiedad?')) {
            await fetch(`${apiUrl}/${id}`, { method: 'DELETE' });
            fetchProperties();
        }
    };
});