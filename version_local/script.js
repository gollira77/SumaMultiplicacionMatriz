function generarMatrices() {
    const fA = parseInt(document.getElementById('filasA').value);
    const cA = parseInt(document.getElementById('colsA').value);
    const fB = parseInt(document.getElementById('filasB').value);
    const cB = parseInt(document.getElementById('colsB').value);

    dibujarMatriz('contenedorA', 'A', fA, cA);
    dibujarMatriz('contenedorB', 'B', fB, cB);
    document.getElementById('acciones').style.display = 'block';
    document.getElementById('resultado').innerHTML = '';
}

function dibujarMatriz(idContenedor, nombre, filas, columnas) {
    const contenedor = document.getElementById(idContenedor);
    contenedor.innerHTML = `<h3>Matriz ${nombre}</h3>`;
    for (let i = 0; i < filas; i++) {
        const filaDiv = document.createElement('div');
        filaDiv.className = 'row';
        for (let j = 0; j < columnas; j++) {
            const input = document.createElement('input');
            input.type = 'text';
            input.id = `${nombre}_${i}_${j}`;
            filaDiv.appendChild(input);
        }
        contenedor.appendChild(filaDiv);
    }
}

function obtenerYValidarMatriz(nombre, filas, columnas) {
    const matriz = [];
    for (let i = 0; i < filas; i++) {
        const fila = [];
        for (let j = 0; j < columnas; j++) {
            const val = document.getElementById(`${nombre}_${i}_${j}`).value.trim();
            if (val === '' || isNaN(val)) return null;
            fila.push(Number(val));
        }
        matriz.push(fila);
    }
    return matriz;
}

function mostrarResultado(matriz) {
    let html = '<h3>Resultado:</h3><table class="result-table">';
    for (let i = 0; i < matriz.length; i++) {
        html += '<tr>';
        for (let j = 0; j < matriz[i].length; j++) {
            html += `<td>${matriz[i][j]}</td>`;
        }
        html += '</tr>';
    }
    html += '</table>';
    document.getElementById('resultado').innerHTML = html;
}

function procesar(operacion) {
    const fA = parseInt(document.getElementById('filasA').value);
    const cA = parseInt(document.getElementById('colsA').value);
    const fB = parseInt(document.getElementById('filasB').value);
    const cB = parseInt(document.getElementById('colsB').value);

    if (operacion === 'suma' && (fA !== fB || cA !== cB)) {
        alert('Para sumar, las matrices deben tener las mismas dimensiones.');
        return;
    }
    if (operacion === 'multiplicacion' && cA !== fB) {
        alert('Para multiplicar, las columnas de A deben igualar las filas de B.');
        return;
    }

    const matrizA = obtenerYValidarMatriz('A', fA, cA);
    const matrizB = obtenerYValidarMatriz('B', fB, cB);

    if (!matrizA || !matrizB) {
        alert('Por favor, complete todos los campos con valores numéricos.');
        return;
    }

    let resultado = [];
    if (operacion === 'suma') {
        for (let i = 0; i < fA; i++) {
            const fila = [];
            for (let j = 0; j < cA; j++) {
                fila.push(matrizA[i][j] + matrizB[i][j]);
            }
            resultado.push(fila);
        }
    } else {
        for (let i = 0; i < fA; i++) {
            const fila = [];
            for (let j = 0; j < cB; j++) {
                let suma = 0;
                for (let k = 0; k < cA; k++) {
                    suma += matrizA[i][k] * matrizB[k][j];
                }
                fila.push(suma);
            }
            resultado.push(fila);
        }
    }
    mostrarResultado(resultado);
}