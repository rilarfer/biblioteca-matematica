# Álgebra Lineal: Determinante de una Matriz

El determinante es una función multilineal alternada que asigna un valor escalar a una matriz cuadrada $A \in \mathbb{R}^{n \times n}$. Este valor sintetiza propiedades geométricas y algebraicas fundamentales de la matriz.

Para una matriz de $2 \times 2$:

$$
\det(A) = \det \begin{pmatrix} a & b \\ c & d \end{pmatrix} = ad - bc
$$

Para matrices de mayor dimensión, el determinante se puede calcular mediante el desarrollo por cofactores (también conocido como teorema de Laplace) o mediante la descomposición LU:

$$
\det(A) = \sum_{j=1}^n (-1)^{i+j} a_{ij} \det(A_{ij})
$$

donde $A_{ij}$ representa la submatriz obtenida al eliminar la fila $i$ y la columna $j$.

Si el determinante es diferente de cero ($\det(A) \neq 0$), la matriz es invertible, lo que geométricamente implica que el conjunto de vectores columna es linealmente independiente y el volumen orientado generado por ellos no es nulo.

---

## Calculadora Interactiva de Determinantes

Calcula el determinante de cualquier matriz cuadrada de tamaño $2 \times 2$ hasta $5 \times 5$ en tiempo real.

<style>
/* Estilos personalizados para la interfaz interactiva */
.matrix-card {
    background-color: #f8f9fa;
    border: 1px solid #e9ecef;
    border-radius: 12px;
    padding: 24px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
    max-width: 600px;
    margin: 20px auto;
    text-align: center;
}
.matrix-control-group {
    margin-bottom: 20px;
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 12px;
}
.matrix-select {
    padding: 8px 16px;
    font-size: 15px;
    border: 1px solid #ced4da;
    border-radius: 6px;
    background-color: white;
    outline: none;
    cursor: pointer;
    transition: border-color 0.2s, box-shadow 0.2s;
}
.matrix-select:focus {
    border-color: #3f51b5;
    box-shadow: 0 0 0 3px rgba(63, 81, 181, 0.15);
}
.matrix-grid-wrapper {
    margin: 20px 0;
    display: flex;
    justify-content: center;
}
.matrix-grid {
    display: inline-grid;
    gap: 8px;
    padding: 15px;
    background: #ffffff;
    border-radius: 10px;
    border: 1px solid #dee2e6;
    box-shadow: inset 0 2px 4px rgba(0,0,0,0.02);
}
.matrix-input {
    width: 65px;
    height: 45px;
    text-align: center;
    font-size: 16px;
    border: 1px solid #ced4da;
    border-radius: 6px;
    outline: none;
    transition: border-color 0.2s, box-shadow 0.2s, background-color 0.2s;
}
.matrix-input:focus {
    border-color: #3f51b5;
    box-shadow: 0 0 0 3px rgba(63, 81, 181, 0.2);
    background-color: #fcfcff;
}
.matrix-actions {
    margin-top: 20px;
}
.matrix-btn {
    background-color: #3f51b5;
    color: white;
    border: none;
    padding: 12px 24px;
    font-size: 16px;
    font-weight: 500;
    border-radius: 6px;
    cursor: pointer;
    box-shadow: 0 2px 4px rgba(63, 81, 181, 0.3);
    transition: background-color 0.2s, transform 0.1s, box-shadow 0.2s;
}
.matrix-btn:hover {
    background-color: #303f9f;
    box-shadow: 0 4px 8px rgba(48, 63, 159, 0.4);
}
.matrix-btn:active {
    transform: scale(0.98);
}
.result-box {
    margin-top: 24px;
    padding: 16px;
    border-radius: 8px;
    font-weight: 500;
    font-size: 18px;
    text-align: center;
    transition: all 0.3s ease;
}
</style>

<div class="matrix-card">
    <div class="matrix-control-group">
        <label for="matrix-size" style="font-weight: 500;">Tamaño de la matriz:</label>
        <select id="matrix-size" class="matrix-select" onchange="generarMatriz()">
            <option value="2">2 x 2</option>
            <option value="3" selected>3 x 3</option>
            <option value="4">4 x 4</option>
            <option value="5">5 x 5</option>
        </select>
    </div>

    <div class="matrix-grid-wrapper">
        <div id="matrix-input-container"></div>
    </div>

    <div class="matrix-actions">
        <button class="matrix-btn" onclick="calcularDeterminante()">Calcular Determinante</button>
    </div>

    <div id="resultado-container" class="result-box arithmatex" style="display: none;"></div>
</div>
