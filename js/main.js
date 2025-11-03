class Calculadora {
    constructor() {
        this.pantalla = document.getElementById('pantalla');

    }
   
    limpiarPantalla() {
        this.pantalla.value = '';
    }

    agregarNumero(numero) {     
        const operadores = ['+', '-', '*', '/', '%'];
        const ultimoCaracter = this.pantalla.value.slice(-1);
        if (operadores.includes(numero) && operadores.includes(ultimoCaracter)) {
            this.pantalla.value = this.pantalla.value.slice(0, -1);
        }

        this.pantalla.value += numero;
    }

    calcularResultado() {
        try {
            this.pantalla.value = eval(this.pantalla.value);
        } catch (error) {
           this.pantalla.value = 'Error';
        }   
    }
}


const calculadora = new Calculadora();
const botonesNumeros = document.querySelectorAll('button');

botonesNumeros.forEach(boton => {
    boton.addEventListener('click', () => {
        // console.log('Botón presionado:', boton.value);
        const valor = boton.getAttribute('value');

        // console.log('Valor del botón:', valor);
        if (valor === 'all-clear') {
            calculadora.limpiarPantalla();
        } else if (valor === '=') {
            calculadora.calcularResultado();
        }
        else if(valor === "delete"){
            const resultado = this.pantalla.value.slice(0,-1)
            this.pantalla.value = resultado

        }
        else {
            calculadora.agregarNumero(valor);
        }
    });
});
