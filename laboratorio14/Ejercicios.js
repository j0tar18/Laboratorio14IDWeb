/*3. Redondeo de precios. Pide un número decimal que represente el precio de un producto
y que muestre:
• Redondeo hacia abajo
• Redondeo hacia arriba
• Redondeo normal
Tip: prueba con el número 12.49 y 12.5*/

const exc3 = () => {
    const redondeo = (num) => {
        console.log("\nRedondeo hacia abajo: " + Math.floor(num));
        console.log("Redondeo hacia arriba: " + Math.ceil(num));
        console.log("Redondeo normal: " + Math.round(num));
    }
    return redondeo;
}

console.log("=== EJERCICIO 3: REDONDEO DE PRECIOS ===");
const redondeo = exc3();
redondeo(12.49);
redondeo(12.5);

/*4. Número aleatorio en un rango. Crear una función numeroAleatorio(min, max) que devuelva
un número entero entre min y max (incluidos)*/

const exc4 = () => {  
    const numeroAleatorio = (min, max) => Math.floor(Math.random() * (max - min + 1) + min);
    return numeroAleatorio;
}

console.log("\n=== EJERCICIO 4: NÚMERO ALEATORIO ===");
const numeroAleatorio = exc4();
console.log("Número aleatorio entre 1 y 100:", numeroAleatorio(1, 100));
console.log("Número aleatorio entre 50 y 75:", numeroAleatorio(50, 75));

/*5. Lanzamiento de dados. Simula el lanzamiento de dos dados (valores del 1 al 6) y muestra
su suma.
Tip: reutiliza la función del ejercicio anterior*/

const exc5 = () => {
    const lanzamientoDados = () => {
        const dado1 = exc4()(1,6);
        const dado2 = exc4()(1,6);
        return dado1 + dado2;
    }
    return lanzamientoDados;
}

console.log("\n=== EJERCICIO 5: LANZAMIENTO DE DADOS ===");
const lanzarDados = exc5();
console.log("Resultado del lanzamiento:", lanzarDados());
console.log("Resultado del lanzamiento:", lanzarDados());
console.log("Resultado del lanzamiento:", lanzarDados());

/*6. Potencias y raíces. Solicita un número y muestra su cuadrado, cubo y raíz cuadrada usando
Math.pow() y Math.sqrt()*/

const exc6 = () => {
    const potenciasRaices = (num) => {
        console.log("Al cuadrado: " + Math.pow(num, 2));
        console.log("Al cubo: " + Math.pow(num, 3));
        console.log("Raíz cuadrada: " + Math.sqrt(num));
    }
    return potenciasRaices;
}

console.log("\n=== EJERCICIO 6: POTENCIAS Y RAÍCES ===");
const potenciasRaices = exc6();
console.log("Número: 16");
potenciasRaices(16);
console.log("\nNúmero: 27");
potenciasRaices(27);

/*7. Conversión de grados a radianes y de radianes a grados. Crea una función gradosARadianes(grados)
que convierta ángulos de grados a radianes y muestre el seno y coseno del ángulo
    Tip: usa la fórmula radianes = grados * (π / 180).
    Crea una función radianesAGrados(radianes) que convierta ángulos de radianes a grados
    Tip: usa la fórmula grados=radianes * (180/ π)*/

const exc7 = () => {
    const gradosARadianes = (grados) => {
        const radianes = grados * (Math.PI / 180);
        const seno = Math.sin(radianes);
        const coseno = Math.cos(radianes);
        
        console.log(`--- Conversión de Grados a Radianes ---`);
        console.log(`Grados: ${grados}°`);
        console.log(`Radianes: ${radianes.toFixed(2)}`);
        console.log(`Seno: ${seno.toFixed(2)}`);
        console.log(`Coseno: ${coseno.toFixed(2)}`);
        console.log('');
        
        return radianes;
    }
    
    const radianesAGrados = (radianes) => {
        const grados = radianes * (180 / Math.PI);
        
        console.log(`--- Conversión de Radianes a Grados ---`);
        console.log(`Radianes: ${radianes.toFixed(2)}`);
        console.log(`Grados: ${grados.toFixed(2)}°`);
        console.log('');
        
        return grados;
    }
    
    return { gradosARadianes, radianesAGrados };
}

console.log("\n=== EJERCICIO 7: CONVERSIÓN DE ÁNGULOS ===");
const { gradosARadianes, radianesAGrados } = exc7();
gradosARadianes(90);
gradosARadianes(180);
radianesAGrados(Math.PI);
radianesAGrados(Math.PI / 2);

/*8. Generar contraseñas numéricas. Crear una función que genere una contraseña aleatoria de 6
dígitos (sólo números).
Tip: recorre un bucle 6 veces y genera un dígito del 0 al 9 en cada iteración*/

const exc8 = () => {
    const crearContraseña = () => {
        let contraseña = "";
        for (let i = 0; i < 6; i++) {
            contraseña += Math.floor(Math.random() * 10);
        }
        return contraseña;
    }
    return crearContraseña;
}

console.log("\n=== EJERCICIO 8: GENERAR CONTRASEÑAS ===");
const crearContraseña = exc8();
console.log("Contraseña generada:", crearContraseña());
console.log("Contraseña generada:", crearContraseña());
console.log("Contraseña generada:", crearContraseña());

/*9. Calcular distancia entre dos puntos en el plano cartesiano. Dadas las coordenadas (x1, y1)
y (x2, y2), calcular la distancia
entre los puntos y la suma de las distancias de cada punto al origen*/

const exc9 = () => {
    const distanciaEntrePuntos = (x1, y1, x2, y2) => {
        let distancia = Math.sqrt(Math.pow(x2 - x1, 2) + Math.pow(y2 - y1, 2));
        let distanciaP1Origen = Math.sqrt(Math.pow(x1, 2) + Math.pow(y1, 2));
        let distanciaP2Origen = Math.sqrt(Math.pow(x2, 2) + Math.pow(y2, 2));
        let sumaDistanciasOrigen = distanciaP1Origen + distanciaP2Origen;
        
        return {
            distanciaEntrePuntos: distancia,
            distanciaP1Origen: distanciaP1Origen,
            distanciaP2Origen: distanciaP2Origen,
            sumaDistanciasOrigen: sumaDistanciasOrigen
        };
    }
    return distanciaEntrePuntos;
}

console.log("\n=== EJERCICIO 9: DISTANCIA ENTRE PUNTOS ===");
const distanciaEntrePuntos = exc9();
const resultado1 = distanciaEntrePuntos(3, 4, 6, 8);
console.log("Puntos: (3, 4) y (6, 8)");
console.log("Distancia entre puntos:", resultado1.distanciaEntrePuntos.toFixed(2));
console.log("Distancia P1 al origen:", resultado1.distanciaP1Origen.toFixed(2));
console.log("Distancia P2 al origen:", resultado1.distanciaP2Origen.toFixed(2));
console.log("Suma distancias al origen:", resultado1.sumaDistanciasOrigen.toFixed(2));

/*10. Normalización de calificaciones. Dado un arreglo de calificaciones, normalizar todos los
valores al rango 0–1 dividiendo cada
nota entre el máximo del arreglo
Tip: usa el operador de propagación: Math.max(...array)*/

const exc10 = () => {
    const normalizarCalificaciones = (arr) => {
        let notaMayor = Math.max(...arr);
        return arr.map((nota) => nota / notaMayor);
    }
    return normalizarCalificaciones;
}

console.log("\n=== EJERCICIO 10: NORMALIZACIÓN DE CALIFICACIONES ===");
const normalizarCalificaciones = exc10();
const calificaciones = [85, 92, 78, 95, 88];
console.log("Calificaciones originales:", calificaciones);
console.log("Calificaciones normalizadas:", normalizarCalificaciones(calificaciones));

/*11. Control de inventario con encapsulación. Crear una clase Producto con atributos privados
nombre, precio, stock.
Implementa setters que validen que el precio y el stock sean mayores a 0
Agregar un método vender(cantidad) que disminuya el stock solo si hay unidades suficientes*/

/*12. Modificar Producto para que el getter precio devuelva el valor con formato de moneda ($120.00)
y que el setter acepte
tanto número como cadena ("120.5") Tip: puedes usar Number() y toFixed(2)*/

class Producto {
    #nombre;
    #precio;
    #stock;

    constructor(nombre, precio, stock) {
        this.#nombre = nombre;
        this.setPrecio(precio);
        this.setStock(stock);
    }

    getNombre() {
        return this.#nombre;
    }

    getPrecio() {
        return this.#precio;
    }

    getPrecioFormateado() {
        return `$${this.#precio.toFixed(2)}`;
    }

    getStock() {
        return this.#stock;
    }

    setNombre(nombre) {
        this.#nombre = nombre;
    }

    setPrecio(precio) {
        if (Number(precio) > 0) {
            this.#precio = Number(precio);
        } else {
            console.log("Error: El precio debe ser mayor a 0");
        }
    }

    setStock(stock) {
        if (stock > 0) {
            this.#stock = stock;
        } else {
            console.log("Error: El stock debe ser mayor a 0");
        }
    }

    vender(cantidad) {
        if (cantidad <= this.#stock) {
            this.#stock -= cantidad;
            console.log(`Venta exitosa. Stock restante: ${this.#stock}`);
            return true;
        } else {
            console.log(`Error: Stock insuficiente. Solo hay ${this.#stock} unidades disponibles`);
            return false;
        }
    }

    mostrarInfo() {
        console.log(`Producto: ${this.#nombre}`);
        console.log(`Precio: ${this.getPrecioFormateado()}`);
        console.log(`Stock: ${this.#stock} unidades`);
    }
}

console.log("\n=== EJERCICIOS 11 y 12: CLASE PRODUCTO ===");
const laptop = new Producto("Laptop Dell", "1200.50", 10);
laptop.mostrarInfo();
console.log("\nIntentando vender 3 unidades:");
laptop.vender(3);
console.log("\nIntentando vender 15 unidades:");
laptop.vender(15);
console.log("\nInformación actualizada:");
laptop.mostrarInfo();

/*13. Herencia. Crear una clase Figura. Debe tener un método area() y perímetro() que las subclases
Cuadrado y Triangulo deben
sobrescribir.
Tip: llamar a constructor de la superclase*/

class Figura {
    constructor(lado) {
        this.lado = lado;
    }

    area() {
        console.log("Método area()");
        return 0;
    }

    perimetro() {
        console.log("Método perimetro()");
        return 0;
    }
}

class Cuadrado extends Figura {
    constructor(lado) {
        super(lado);
    }

    area() {
        return this.lado * this.lado;
    }

    perimetro() {
        return this.lado * 4;
    }
}

class Triangulo extends Figura {
    constructor(lado, base, altura) {
        super(lado);
        this.base = base;
        this.altura = altura;
    }

    area() {
        return (this.base * this.altura) / 2;
    }

    perimetro() {
        return this.lado * 3;
    }
}

console.log("\n=== EJERCICIO 13: HERENCIA DE FIGURAS ===");
const cuadrado = new Cuadrado(5);
console.log("Cuadrado de lado 5:");
console.log("Área:", cuadrado.area());
console.log("Perímetro:", cuadrado.perimetro());

const triangulo = new Triangulo(4, 6, 5);
console.log("\nTriángulo equilátero de lado 4, base 6, altura 5:");
console.log("Área:", triangulo.area());
console.log("Perímetro:", triangulo.perimetro());

/*14. Herencia. Crear una clase base Usuario con nombre y email. Que lo hereden Cliente y
Administrador
• Cliente tiene un nivel de fidelidad [1–5]
• Administrador tiene permisos (crear, editar, eliminar)
Cada uno sobrescribe mostrarInfo() con diferente detalle
Tip: llama a super() para reutilizar atributos base*/

class Usuario {
    constructor(nombre, email) {
        this.nombre = nombre;
        this.email = email;
    }

    mostrarInfo() {
        console.log(`Nombre: ${this.nombre}`);
        console.log(`Email: ${this.email}`);
    }
}

class Cliente extends Usuario {
    constructor(nombre, email, nivelFidelidad) {
        super(nombre, email);
        this.setNivelFidelidad(nivelFidelidad);
    }

    setNivelFidelidad(nivelFidelidad) {
        if (nivelFidelidad >= 1 && nivelFidelidad <= 5) {
            this.nivelFidelidad = nivelFidelidad;
        } else {
            console.log("Error. El nivel de fidelidad debe estar entre 1 y 5.");
        }
    }

    mostrarInfo() {
        super.mostrarInfo();
        console.log(`Nivel de fidelidad: ${this.nivelFidelidad}`);
    }
}

class Administrador extends Usuario {
    constructor(nombre, email, permisos) {
        super(nombre, email);
        this.permisos = permisos;
    }

    mostrarInfo() {
        super.mostrarInfo();
        console.log(`Permisos: ${this.permisos.join(", ")}`);
    }
}

console.log("\n=== EJERCICIO 14: HERENCIA DE USUARIO ===");
const cliente1 = new Cliente("Ana García", "ana@email.com", 5);
console.log("Cliente:");
cliente1.mostrarInfo();

console.log("\nAdministrador:");
const admin1 = new Administrador("Luis Pérez", "luis@email.com", ["crear", "editar", "eliminar"]);
admin1.mostrarInfo();

/*15. Polimorfismo. Crear una lista de usuarios (Cliente, Administrador) y recórrela mostrando la
información con mostrarInfo().
Tip: usa un forEach o for...of para recorrer el array*/

const usuarios = [
    new Cliente("Ana García", "ana@email.com", 5),
    new Administrador("Luis Pérez", "luis@email.com", ["crear", "editar", "eliminar"]),
    new Cliente("María López", "maria@email.com", 3),
    new Administrador("Carlos Ruiz", "carlos@email.com", ["crear", "editar"]),
    new Cliente("Pedro Sánchez", "pedro@email.com", 4)
];

console.log("\n=== EJERCICIO 15: POLIMORFISMO - LISTA DE USUARIOS ===");
for (const usuario of usuarios) {
    usuario.mostrarInfo();
    console.log("---");
}

/*16. Herencia. Crear la jerarquía Empleado - Programador - ProgramadorSenior
• Empleado tiene nombre y sueldoBase
• Programador añade lenguaje y método calcularSueldo() con bono del 10%
• ProgramadorSenior sobreescribe calcularSueldo() con un bono del 25%
Tip: llama a super.calcularSueldo() desde la subclase*/

class Empleado {
    constructor(nombre, sueldoBase) {
        this.nombre = nombre;
        this.sueldoBase = sueldoBase;
    }

    calcularSueldo() {
        return this.sueldoBase;
    }

    mostrarInfo() {
        console.log(`Nombre: ${this.nombre}`);
        console.log(`Sueldo: $${this.calcularSueldo().toFixed(2)}`);
    }
}

class Programador extends Empleado {
    constructor(nombre, sueldoBase, lenguaje) {
        super(nombre, sueldoBase);
        this.lenguaje = lenguaje;
    }

    calcularSueldo() {
        return this.sueldoBase * 1.10;
    }

    mostrarInfo() {
        super.mostrarInfo();
        console.log(`Lenguaje: ${this.lenguaje}`);
    }
}

class ProgramadorSenior extends Programador {
    constructor(nombre, sueldoBase, lenguaje) {
        super(nombre, sueldoBase, lenguaje);
    }

    calcularSueldo() {
        return super.calcularSueldo() + (this.sueldoBase * 0.15);
    }

    mostrarInfo() {
        super.mostrarInfo();
        console.log(`Nivel: Senior`);
    }
}

console.log("\n=== EJERCICIO 16: JERARQUÍA DE EMPLEADOS ===");
const empleado = new Empleado("Juan Pérez", 1000);
console.log("Empleado:");
empleado.mostrarInfo();

console.log("\nProgramador:");
const programador = new Programador("María López", 1000, "JavaScript");
programador.mostrarInfo();

console.log("\nProgramador Senior:");
const programadorSenior = new ProgramadorSenior("Carlos Ruiz", 1000, "Python");
programadorSenior.mostrarInfo();

/*17. Encapsulación y polimorfismo. Crear una clase Cuenta con atributo privado saldo y métodos
depositar() y retirar().
Luego crea subclases CuentaAhorro y CuentaCorriente que redefinan retirar() según sus reglas (por
ejemplo, permitir
sobregiro en la cuenta corriente pero con un límite) y también la transferencia entre cuentas
Tip: implementa validaciones distintas en cada clase hija.*/

class Cuenta {
    #saldo;

    constructor(saldo) {
        this.#saldo = saldo >= 0 ? saldo : 0;
    }

    getSaldo() {
        return this.#saldo;
    }

    setSaldo(nuevoSaldo) {
        this.#saldo = nuevoSaldo;
    }

    depositar(monto) {
        if (monto > 0) {
            this.#saldo += monto;
            console.log(`Depósito exitoso. Saldo actual: ${this.#saldo.toFixed(2)}`);
            return true;
        } else {
            console.log("Error: El monto debe ser mayor a 0.");
            return false;
        }
    }

    retirar(monto) {
        if (monto > 0 && monto <= this.#saldo) {
            this.#saldo -= monto;
            console.log(`Retiro exitoso. Saldo actual: ${this.#saldo.toFixed(2)}`);
            return true;
        } else {
            console.log("Error: Saldo insuficiente o monto no válido.");
            return false;
        }
    }

    mostrarInfo() {
        console.log(`Saldo: ${this.#saldo.toFixed(2)}`);
    }
}

class CuentaAhorro extends Cuenta {
    constructor(saldo) {
        super(saldo);
    }

    retirar(monto) {
        if (monto > 0 && monto <= this.getSaldo()) {
            return super.retirar(monto);
        } else {
            console.log("Error: Cuenta de ahorro no permite sobregiro");
            return false;
        }
    }

    mostrarInfo() {
        console.log("\n=== Cuenta de Ahorro ===");
        super.mostrarInfo();
    }
}

class CuentaCorriente extends Cuenta {
    #limiteSobregiro;

    constructor(saldo, limiteSobregiro = 500) {
        super(saldo);
        this.#limiteSobregiro = limiteSobregiro;
    }

    retirar(monto) {
        const saldoDisponible = this.getSaldo() + this.#limiteSobregiro;
        
        if (monto <= 0) {
            console.log("Error: Monto inválido");
            return false;
        }
        
        if (monto <= saldoDisponible) {
            const saldoActual = this.getSaldo();
            const nuevoSaldo = saldoActual - monto;
            
            if (nuevoSaldo < 0) {
                console.log(`Usando sobregiro: ${Math.abs(nuevoSaldo).toFixed(2)}`);
            }
        
            this.setSaldo(nuevoSaldo);
            console.log(`Retiro exitoso. Saldo actual: ${nuevoSaldo.toFixed(2)}`);
            return true;

        } else {
            console.log(`Error: Excede el límite de sobregiro (${this.#limiteSobregiro.toFixed(2)})`);
            return false;
        }
    }

    getLimiteSobregiro() {
        return this.#limiteSobregiro;
    }

    mostrarInfo() {
        console.log("\n=== Cuenta Corriente ===");
        super.mostrarInfo();
        console.log(`Límite de sobregiro: ${this.#limiteSobregiro.toFixed(2)}`);
        const saldoDisponible = this.getSaldo() + this.#limiteSobregiro;
        console.log(`Saldo disponible total: ${saldoDisponible.toFixed(2)}`);
    }
}

console.log("\n=== EJERCICIO 17: CUENTAS BANCARIAS ===");
const cuentaAhorro = new CuentaAhorro(1000);
cuentaAhorro.mostrarInfo();
console.log("\nDepositando $500:");
cuentaAhorro.depositar(500);
console.log("\nRetirando $200:");
cuentaAhorro.retirar(200);
console.log("\nIntentando retirar $2000 (sobregiro no permitido):");
cuentaAhorro.retirar(2000);

const cuentaCorriente = new CuentaCorriente(500, 300);
cuentaCorriente.mostrarInfo();
console.log("\nRetirando $700 (usando sobregiro):");
cuentaCorriente.retirar(700);
cuentaCorriente.mostrarInfo();

/*18. Composición. Crear una clase Carrito que contenga una lista de objetos Producto.
Agrega métodos agregarProducto(),
calcularTotal() y mostrarResumen()
Tip: usa un array de objetos*/

class Carrito {
    #productos;

    constructor() {
        this.#productos = [];
    }

    agregarProducto(producto, cantidad = 1) {
        if (cantidad > producto.getStock()) {
            console.log(`Error: Stock insuficiente de ${producto.getNombre()}. Solo hay
            ${producto.getStock()} unidades`);
            return false;
        }
        
        const productoExistente = this.#productos.find(item => item.producto.getNombre() ===
        producto.getNombre());

        if (productoExistente) {
            const nuevaCantidad = productoExistente.cantidad + cantidad;

            if (nuevaCantidad <= producto.getStock()) {
                productoExistente.cantidad = nuevaCantidad;
                console.log(`${producto.getNombre()} actualizado en el carrito. Cantidad:
                ${nuevaCantidad}`);
            } else {
                console.log(`Error: No hay suficiente stock de ${producto.getNombre()}`);
                return false;
            }
        } else {
            this.#productos.push({
                producto: producto,
                cantidad: cantidad
            });
            console.log(`${producto.getNombre()} agregado al carrito. Cantidad: ${cantidad}`);
        }

        return true;
    }

    calcularTotal() {
        return this.#productos.reduce((total, item) => {
            return total + (item.producto.getPrecio() * item.cantidad);
        }, 0);
    }

    mostrarResumen() {
        console.log("\n=== RESUMEN DEL CARRITO ===");
        
        if (this.#productos.length === 0) {
            console.log("El carrito está vacío");
            console.log("==============\n");
            return;
        }

        this.#productos.forEach((item, index) => {
            const subtotal = item.producto.getPrecio() * item.cantidad;
            console.log(`${index + 1}. ${item.producto.getNombre()}`);
            console.log(`   Precio unitario: ${item.producto.getPrecioFormateado()}`);
            console.log(`   Cantidad: ${item.cantidad}`);
            console.log(`   Subtotal: $${subtotal.toFixed(2)}`);
            console.log("---");
        });

        console.log(`TOTAL: $${this.calcularTotal().toFixed(2)}`);
        console.log("==============\n");
    }

    getProductos() {
        return this.#productos;
    }
}

console.log("\n=== EJERCICIO 18: CARRITO DE COMPRAS ===");
const carrito = new Carrito();
const mouse = new Producto("Mouse Logitech", 25.99, 15);
const teclado = new Producto("Teclado Mecánico", 89.99, 8);
const monitor = new Producto("Monitor 24 pulgadas", 199.99, 5);

carrito.agregarProducto(mouse, 2);
carrito.agregarProducto(teclado, 1);
carrito.agregarProducto(monitor, 1);
carrito.mostrarResumen();

/*19. Polimorfismo. Crear una clase base Notificacion con un método enviar(). Implementa subclases
Email, SMS y Push que
sobrescriban enviar() con mensajes distintos. Luego crea una función que reciba una lista de
notificaciones y las procese
dinámicamente
Tip: usa una estructura de datos adecuada que almacene objetos y que llame a notificacion.enviar()
en un bucle*/

class Notificacion {
    constructor(destinatario, mensaje) {
        this.destinatario = destinatario;
        this.mensaje = mensaje;
    }

    enviar() {
        console.log("Método enviar()");
    }
}

class Email extends Notificacion {
    constructor(destinatario, mensaje, asunto) {
        super(destinatario, mensaje);
        this.asunto = asunto;
    }

    enviar() {
        console.log("=== ENVIANDO EMAIL ===");
        console.log(`Para: ${this.destinatario}`);
        console.log(`Asunto: ${this.asunto}`);
        console.log(`Mensaje: ${this.mensaje}`);
        console.log("Email enviado exitosamente\n");
    }
}

class SMS extends Notificacion {
    constructor(destinatario, mensaje) {
        super(destinatario, mensaje);
    }

    enviar() {
        console.log("=== ENVIANDO SMS ===");
        console.log(`Número: ${this.destinatario}`);
        console.log(`Mensaje: ${this.mensaje}`);
        console.log(`Caracteres: ${this.mensaje.length}/160`);
        console.log("SMS enviado exitosamente\n");
    }
}

class Push extends Notificacion {
    constructor(destinatario, mensaje, app) {
        super(destinatario, mensaje);
        this.app = app;
    }

    enviar() {
        console.log("=== ENVIANDO NOTIFICACIÓN PUSH ===");
        console.log(`Usuario: ${this.destinatario}`);
        console.log(`App: ${this.app}`);
        console.log(`Mensaje: ${this.mensaje}`);
        console.log("Push enviado exitosamente\n");
    }
}

function procesarNotificaciones(notificaciones) {
    console.log(`\nProcesando ${notificaciones.length} notificaciones...\n`);
    
    notificaciones.forEach((notificacion, index) => {
        console.log(`[${index + 1}/${notificaciones.length}]`);
        notificacion.enviar();
    });
    
    console.log("Todas las notificaciones fueron procesadas\n");
}

console.log("\n=== EJERCICIO 19: SISTEMA DE NOTIFICACIONES ===");
const notificaciones = [
    new Email("usuario@email.com", "Tu pedido ha sido enviado", "Confirmación de envío"),
    new SMS("+51987654321", "Tu código de verificación es: 123456"),
    new Push("usuario123", "Tienes un nuevo mensaje", "WhatsApp"),
    new Email("cliente@email.com", "Gracias por tu compra", "Factura adjunta"),
    new SMS("+51912345678", "Tu reserva ha sido confirmada")
];

procesarNotificaciones(notificaciones);