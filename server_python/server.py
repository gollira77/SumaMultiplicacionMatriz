from flask import Flask, render_template, request, jsonify

app = Flask(__name__)

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/calcular', methods=['POST'])
def calcular():
    datos = request.get_json()
    matriz_a = datos.get('matrizA')
    matriz_b = datos.get('matrizB')
    operacion = datos.get('operacion')

    if not matriz_a or not matriz_b or not operacion:
        return jsonify({'error': 'Datos incompletos.'}), 400

    resultado = []
    if operacion == 'suma':
        for i in range(len(matriz_a)):
            fila = []
            for j in range(len(matriz_a[0])):
                fila.append(matriz_a[i][j] + matriz_b[i][j])
            resultado.append(fila)
    elif operacion == 'multiplicacion':
        for i in range(len(matriz_a)):
            fila = []
            for j in range(len(matriz_b[0])):
                suma = 0
                for k in range(len(matriz_a[0])):
                    suma += matriz_a[i][k] * matriz_b[k][j]
                fila.append(suma)
            resultado.append(fila)

    return jsonify({'resultado': resultado})

if __name__ == '__main__':
    app.run(port=5000, debug=True)