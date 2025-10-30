
let productos = [];
let subtotal = 0;
let datosUsuario = null; 


document.addEventListener('DOMContentLoaded', function() {
    configurarEventListeners();
});

function configurarEventListeners() {
   
    document.querySelectorAll('.btn-agregar').forEach(boton => {
        boton.addEventListener('click', function() {
            const nombre = this.getAttribute('data-nombre');
            const precio = parseFloat(this.getAttribute('data-precio'));
            agregarProducto(nombre, precio);
        });
    });

    // Login
    document.getElementById('loginForm').addEventListener('submit', function(e) {
        e.preventDefault();
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        
        datosUsuario = {
            email: email,
            password: password,
            fecha: new Date().toLocaleString()
        };
        
        document.getElementById('loginResult').innerHTML = `
            <div class="alert alert-success">
                <strong>Datos capturados:</strong><br>
                Email: ${email}<br>
                Contraseña: ${password}<br>
            </div>
        `;
        
        this.reset();
    });

    // Generar factura
    document.getElementById('generarFactura').addEventListener('click', generarFacturaCompleta);
}
function agregarProducto(nombre, precio) {
    productos.push({ nombre, precio });
    actualizarFactura();
    alert(`${nombre} agregado a la factura`);
}
function actualizarFactura() {
    const tbody = document.getElementById('productosFactura');
    tbody.innerHTML = '';
    
    subtotal = 0;
    
    productos.forEach((producto, index) => {
        subtotal += producto.precio;
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${producto.nombre}</td>
            <td>$${producto.precio}.00</td>
            <td>
                <button class="btn btn-sm btn-danger" onclick="quitarProducto(${index})">
                    X
                </button>
            </td>
        `;
        tbody.appendChild(tr);
    });
    
    const iva = subtotal * 0.16;
    const total = subtotal + iva;
    
    document.getElementById('subtotal').textContent = subtotal.toFixed(2);
    document.getElementById('iva').textContent = iva.toFixed(2);
    document.getElementById('total').textContent = total.toFixed(2);
}

function quitarProducto(index) {
    productos.splice(index, 1);
    actualizarFactura();
}

function generarFacturaCompleta() {
    if (productos.length === 0) {
        alert('Agrega productos primero');
        return;
    }
    
    if (!datosUsuario) {
        alert('Por favor, inicia sesión primero');
        return;
    }
    
    const iva = subtotal * 0.16;
    const total = subtotal + iva;
    const fecha = new Date().toLocaleDateString();
    
    const facturaWindow = window.open('', '_blank', 'width=700,height=600');
    facturaWindow.document.write(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>Factura - Smart Store</title>
            <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">
            <style>
                body { padding: 20px; font-family: Arial; }
                .factura-header { border-bottom: 2px solid #000; margin-bottom: 20px; }
                .cliente-info { background-color: #f8f9fa; padding: 15px; border-radius: 5px; margin-bottom: 20px; }
            </style>
        </head>
        <body>
            <div class="container">
                <div class="factura-header">
                    <h1>Smart Store-FACTURA</h1>
                    <p>Fecha: ${fecha}</p>
                    <p>No. Factura: ${Math.floor(1000 + Math.random() * 9000)}</p>
                </div>
                
                <!-- Sección de datos del cliente -->
                <div class="cliente-info">
                    <h5>Datos del Cliente:</h5>
                    <p><strong>Email:</strong> ${datosUsuario.email}</p>
                    <p><strong>Fecha de Login:</strong> ${datosUsuario.fecha}</p>
                    <p><strong>Estado:</strong> Usuario registrado</p>
                </div>
                
                <h5>Detalles de la Compra:</h5>
                <table class="table table-bordered">
                    <thead class="table-dark">
                        <tr>
                            <th>Producto</th>
                            <th>Precio</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${productos.map(p => `
                            <tr>
                                <td>${p.nombre}</td>
                                <td>$${p.precio}.00</td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
                
                <div class="row">
                    <div class="col-6 offset-6">
                        <table class="table">
                            <tr>
                                <td>Subtotal:</td>
                                <td>$${subtotal.toFixed(2)}</td>
                            </tr>
                            <tr>
                                <td>IVA (16%):</td>
                                <td>$${iva.toFixed(2)}</td>
                            </tr>
                            <tr class="table-active">
                                <td><strong>Total:</strong></td>
                                <td><strong>$${total.toFixed(2)}</strong></td>
                            </tr>
                        </table>
                    </div>
                </div>
                
                <div class="mt-4 text-center">
                    <button class="btn btn-primary" onclick="window.print()">Imprimir Factura</button>
                    <button class="btn btn-secondary" onclick="window.close()">Cerrar</button>
                </div>
            </div>
        </body>
        </html>
    `);
    facturaWindow.document.close();
    
    
    productos = [];
    actualizarFactura();
}