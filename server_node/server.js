const express = require('express');
const path = require('path');
const app = express();

app.use(express.json());
app.use(express.static(path.join(__dirname)));

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.post('/calcular', (req, res) => {
    const { matrizA, matrizB, operacion } = req.body;

    if (!matrizA || !matrizB || !operacion) {
        return res.status(400).json({ error: 'Datos incompletos.' });
    }

    let resultado = [];
    if (operacion === 'suma') {
        for (let i = 0; i < matrizA.length; i++) {
            const fila = [];
            for (let j = 0; j < matrizA[0].length; j++) {
                fila.push(matrizA[i][j] + matrizB[i][j]);
            }
            resultado.push(fila);
        }
    } else if (operacion === 'multiplicacion') {
        for (let i = 0; i < matrizA.length; i++) {
            const fila = [];
            for (let j = 0; j < matrizB[0].length; j++) {
                let suma = 0;
                for (let k = 0; k < matrizA[0].length; k++) {
                    suma += matrizA[i][k] * matrizB[k][j];
                }
                fila.push(suma);
            }
            resultado.push(fila);
        }
    }
    res.json({ resultado });
});

app.listen(3000, () => console.log('Servidor Node corriendo en http://localhost:3000'));