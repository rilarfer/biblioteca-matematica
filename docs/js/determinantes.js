/**
 * Lógica matemática para la calculadora interactiva de determinantes.
 * Genera el resultado paso a paso renderizado con LaTeX usando MathJax.
 */

document.addEventListener('DOMContentLoaded', () => {
    // Genera la matriz de 3x3 por defecto al cargar el sitio.
    generarMatriz();
});

/**
 * Lee el tamaño seleccionado, limpia el contenedor anterior y
 * dibuja una cuadrícula de entradas HTML dinámicamente.
 * Inicializa con la matriz identidad del tamaño correspondiente.
 */
function generarMatriz() {
    const sizeSelect = document.getElementById('matrix-size');
    if (!sizeSelect) return;
    
    const size = parseInt(sizeSelect.value);
    const container = document.getElementById('matrix-input-container');
    if (!container) return;
    
    // Limpiar contenido previo
    container.innerHTML = '';
    
    // Configurar clase y columnas en CSS Grid para alineación perfecta
    container.className = 'matrix-grid';
    container.style.gridTemplateColumns = `repeat(${size}, 1fr)`;
    
    // Generar los inputs inicializados como matriz identidad
    for (let i = 0; i < size; i++) {
        for (let j = 0; j < size; j++) {
            const input = document.createElement('input');
            input.type = 'number';
            input.className = 'matrix-input';
            input.value = (i === j) ? '1' : '0'; // Matriz identidad como inicial
            input.id = `cell-${i}-${j}`;
            // Prevenir comportamiento de scroll sobre campos numéricos
            input.addEventListener('wheel', (e) => e.preventDefault());
            container.appendChild(input);
        }
    }
    
    // Ocultar el contenedor de resultados anterior
    const resultContainer = document.getElementById('resultado-container');
    if (resultContainer) {
        resultContainer.style.display = 'none';
    }
}

/**
 * Helper para redondear valores numéricos a 4 decimales.
 */
function round(val) {
    return Math.round(val * 10000) / 10000;
}

/**
 * Convierte un array bidimensional en una cadena LaTeX de tipo pmatrix.
 */
function matrixToLatex(m) {
    return '\\begin{pmatrix} ' + m.map(row => row.map(round).join(' & ')).join(' \\\\ ') + ' \\end{pmatrix}';
}

/**
 * Lee los valores ingresados por el usuario, valida que no estén vacíos,
 * calcula el determinante y genera un desglose LaTeX del paso a paso.
 * Finalmente, invoca a MathJax para realizar el rendering estático.
 */
function calcularDeterminante() {
    const sizeSelect = document.getElementById('matrix-size');
    if (!sizeSelect) return;
    
    const size = parseInt(sizeSelect.value);
    const matrix = [];
    let isValid = true;
    
    // Recopilar datos de la matriz y validar
    for (let i = 0; i < size; i++) {
        const row = [];
        for (let j = 0; j < size; j++) {
            const input = document.getElementById(`cell-${i}-${j}`);
            if (!input) continue;
            
            const val = parseFloat(input.value);
            if (isNaN(val) || input.value.trim() === '') {
                isValid = false;
            }
            row.push(val);
        }
        matrix.push(row);
    }
    
    const resultContainer = document.getElementById('resultado-container');
    if (!resultContainer) return;
    
    // Hacer visible el contenedor de resultados
    resultContainer.style.display = 'block';
    
    if (!isValid) {
        resultContainer.innerHTML = '<span style="color: #c62828;">⚠️ Por favor, completa todos los campos con valores numéricos válidos.</span>';
        resultContainer.style.backgroundColor = '#ffebee';
        resultContainer.style.borderColor = '#ffcdd2';
        resultContainer.style.color = '#c62828';
        resultContainer.style.textAlign = 'center';
        return;
    }
    
    // Estilos para mostrar el desglose matemático alineado
    resultContainer.style.backgroundColor = '#e8eaf6';
    resultContainer.style.borderColor = '#c5cae9';
    resultContainer.style.color = '#1a237e';
    resultContainer.style.textAlign = 'left';
    resultContainer.style.padding = '20px';
    
    try {
        if (typeof math === 'undefined' || typeof math.det !== 'function') {
            throw new Error('La librería Math.js no se ha cargado correctamente en el frontend.');
        }

        let latex = '';
        
        if (size === 2) {
            const a = matrix[0][0], b = matrix[0][1], c = matrix[1][0], d = matrix[1][1];
            const term1 = round(a * d);
            const term2 = round(b * c);
            const det = round(term1 - term2);
            
            latex = `
            <h4 style="margin-top:0; color:#1a237e; border-bottom:1px solid #c5cae9; padding-bottom:8px;">Desglose del cálculo (<span class="arithmatex">\\(2 \\times 2\\)</span>)</h4>
            <p>Para una matriz de tamaño <span class="arithmatex">\\(2 \\times 2\\)</span>, restamos el producto de la diagonal secundaria del producto de la diagonal principal:</p>
            <div class="arithmatex">\\[\\det(A) = \\det ${matrixToLatex(matrix)} = (${a} \\cdot ${d}) - (${b} \\cdot ${c})\\]</div>
            <div class="arithmatex">\\[\\det(A) = ${term1} - (${term2}) = \\mathbf{${det}}\\]</div>
            `;
        } 
        else if (size === 3) {
            const r0 = matrix[0];
            const sub0 = [[matrix[1][1], matrix[1][2]], [matrix[2][1], matrix[2][2]]];
            const sub1 = [[matrix[1][0], matrix[1][2]], [matrix[2][0], matrix[2][2]]];
            const sub2 = [[matrix[1][0], matrix[1][1]], [matrix[2][0], matrix[2][1]]];
            
            const detSub0 = round(sub0[0][0]*sub0[1][1] - sub0[0][1]*sub0[1][0]);
            const detSub1 = round(sub1[0][0]*sub1[1][1] - sub1[0][1]*sub1[1][0]);
            const detSub2 = round(sub2[0][0]*sub2[1][1] - sub2[0][1]*sub2[1][0]);
            
            const term0 = round(r0[0] * detSub0);
            const term1 = round(r0[1] * detSub1);
            const term2 = round(r0[2] * detSub2);
            const det = round(term0 - term1 + term2);
            
            latex = `
            <h4 style="margin-top:0; color:#1a237e; border-bottom:1px solid #c5cae9; padding-bottom:8px;">Desglose por cofactores (<span class="arithmatex">\\(3 \\times 3\\)</span>)</h4>
            <p>Expandimos a lo largo de la primera fila usando cofactores:</p>
            <div class="arithmatex">\\[\\det(A) = \\det ${matrixToLatex(matrix)}\\]</div>
            <div class="arithmatex">\\[\\det(A) = a_{11}\\det(M_{11}) - a_{12}\\det(M_{12}) + a_{13}\\det(M_{13})\\]</div>
            <div class="arithmatex">\\[\\det(A) = ${r0[0]} \\cdot \\det ${matrixToLatex(sub0)} - ${r0[1]} \\cdot \\det ${matrixToLatex(sub1)} + ${r0[2]} \\cdot \\det ${matrixToLatex(sub2)}\\]</div>
            <p>Calculamos los determinantes de las submatrices <span class="arithmatex">\\(2 \\times 2\\)</span>:</p>
            <div class="arithmatex">\\[\\det(A) = ${r0[0]} \\cdot [(${sub0[0][0]} \\cdot ${sub0[1][1]}) - (${sub0[0][1]} \\cdot ${sub0[1][0]})] - ${r0[1]} \\cdot [(${sub1[0][0]} \\cdot ${sub1[1][1]}) - (${sub1[0][1]} \\cdot ${sub1[1][0]})] + ${r0[2]} \\cdot [(${sub2[0][0]} \\cdot ${sub2[1][1]}) - (${sub2[0][1]} \\cdot ${sub2[1][0]})]\\]</div>
            <div class="arithmatex">\\[\\det(A) = ${r0[0]} \\cdot (${detSub0}) - ${r0[1]} \\cdot (${detSub1}) + ${r0[2]} \\cdot (${detSub2})\\]</div>
            <div class="arithmatex">\\[\\det(A) = ${term0} - (${term1}) + (${term2}) = \\mathbf{${det}}\\]</div>
            `;
        } 
        else if (size === 4) {
            const r0 = matrix[0];
            const submatrices = [];
            const det3x3s = [];
            
            for (let j = 0; j < 4; j++) {
                const sub = [];
                for (let i = 1; i < 4; i++) {
                    const row = [];
                    for (let k = 0; k < 4; k++) {
                        if (k !== j) row.push(matrix[i][k]);
                    }
                    sub.push(row);
                }
                submatrices.push(sub);
                det3x3s.push(round(math.det(sub)));
            }
            
            const term0 = round(r0[0] * det3x3s[0]);
            const term1 = round(r0[1] * det3x3s[1]);
            const term2 = round(r0[2] * det3x3s[2]);
            const term3 = round(r0[3] * det3x3s[3]);
            const det = round(term0 - term1 + term2 - term3);
            
            latex = `
            <h4 style="margin-top:0; color:#1a237e; border-bottom:1px solid #c5cae9; padding-bottom:8px;">Desglose por cofactores (<span class="arithmatex">\\(4 \\times 4\\)</span>)</h4>
            <p>Expandimos a lo largo de la primera fila usando cofactores de submatrices <span class="arithmatex">\\(3 \\times 3\\)</span>:</p>
            <div class="arithmatex">\\[\\det(A) = ${r0[0]} \\cdot \\det ${matrixToLatex(submatrices[0])} - ${r0[1]} \\cdot \\det ${matrixToLatex(submatrices[1])} + ${r0[2]} \\cdot \\det ${matrixToLatex(submatrices[2])} - ${r0[3]} \\cdot \\det ${matrixToLatex(submatrices[3])}\\]</div>
            <p>Calculamos los determinantes de las submatrices de <span class="arithmatex">\\(3 \\times 3\\)</span> en el navegador:</p>
            <div class="arithmatex">\\[\\det(M_{11}) = ${det3x3s[0]}, \\quad \\det(M_{12}) = ${det3x3s[1]}, \\quad \\det(M_{13}) = ${det3x3s[2]}, \\quad \\det(M_{14}) = ${det3x3s[3]}\\]</div>
            <p>Multiplicamos los términos por el coeficiente correspondiente:</p>
            <div class="arithmatex">\\[\\det(A) = ${r0[0]} \\cdot (${det3x3s[0]}) - ${r0[1]} \\cdot (${det3x3s[1]}) + ${r0[2]} \\cdot (${det3x3s[2]}) - ${r0[3]} \\cdot (${det3x3s[3]})\\]</div>
            <div class="arithmatex">\\[\\det(A) = ${term0} - (${term1}) + (${term2}) - (${term3}) = \\mathbf{${det}}\\]</div>
            `;
        } 
        else if (size === 5) {
            const r0 = matrix[0];
            const submatrices = [];
            const det4x4s = [];
            
            for (let j = 0; j < 5; j++) {
                const sub = [];
                for (let i = 1; i < 5; i++) {
                    const row = [];
                    for (let k = 0; k < 5; k++) {
                        if (k !== j) row.push(matrix[i][k]);
                    }
                    sub.push(row);
                }
                submatrices.push(sub);
                det4x4s.push(round(math.det(sub)));
            }
            
            const term0 = round(r0[0] * det4x4s[0]);
            const term1 = round(r0[1] * det4x4s[1]);
            const term2 = round(r0[2] * det4x4s[2]);
            const term3 = round(r0[3] * det4x4s[3]);
            const term4 = round(r0[4] * det4x4s[4]);
            const det = round(term0 - term1 + term2 - term3 + term4);
            
            latex = `
            <h4 style="margin-top:0; color:#1a237e; border-bottom:1px solid #c5cae9; padding-bottom:8px;">Desglose por cofactores (<span class="arithmatex">\\(5 \\times 5\\)</span>)</h4>
            <p>Expandimos a lo largo de la primera fila usando cofactores de submatrices <span class="arithmatex">\\(4 \\times 4\\)</span>:</p>
            <div class="arithmatex">\\[\\det(A) = ${r0[0]} \\cdot \\det ${matrixToLatex(submatrices[0])} - ${r0[1]} \\cdot \\det ${matrixToLatex(submatrices[1])} + ${r0[2]} \\cdot \\det ${matrixToLatex(submatrices[2])} - ${r0[3]} \\cdot \\det ${matrixToLatex(submatrices[3])} + ${r0[4]} \\cdot \\det ${matrixToLatex(submatrices[4])}\\]</div>
            <p>Calculamos los determinantes de las submatrices de <span class="arithmatex">\\(4 \\times 4\\)</span> en el navegador:</p>
            <div class="arithmatex">\\[\\det(M_{11}) = ${det4x4s[0]}, \\quad \\det(M_{12}) = ${det4x4s[1]}, \\quad \\det(M_{13}) = ${det4x4s[2]}, \\quad \\det(M_{14}) = ${det4x4s[3]}, \\quad \\det(M_{15}) = ${det4x4s[4]}\\]</div>
            <p>Multiplicamos los términos por el coeficiente correspondiente:</p>
            <div class="arithmatex">\\[\\det(A) = ${r0[0]} \\cdot (${det4x4s[0]}) - ${r0[1]} \\cdot (${det4x4s[1]}) + ${r0[2]} \\cdot (${det4x4s[2]}) - ${r0[3]} \\cdot (${det4x4s[3]}) + ${r0[4]} \\cdot (${det4x4s[4]})\\]</div>
            <div class="arithmatex">\\[\\det(A) = ${term0} - (${term1}) + (${term2}) - (${term3}) + (${term4}) = \\mathbf{${det}}\\]</div>
            `;
        }
        
        resultContainer.innerHTML = latex;
        
        // Solicitar a MathJax que procese (typeset) el contenido matemático dinámico
        if (window.MathJax && typeof window.MathJax.typesetPromise === 'function') {
            window.MathJax.typesetPromise([resultContainer]);
        }
        
    } catch (error) {
        resultContainer.innerHTML = `<span style="color: #c62828;">⚠️ Error al calcular: ${error.message}</span>`;
        resultContainer.style.backgroundColor = '#ffebee';
        resultContainer.style.borderColor = '#ffcdd2';
        resultContainer.style.color = '#c62828';
        resultContainer.style.textAlign = 'center';
    }
}
