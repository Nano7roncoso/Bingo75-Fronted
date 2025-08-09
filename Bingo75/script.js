const CartBingo = document.getElementById('cartonBingo');
const NueCarton = document.getElementById('crearCarton');

const generateCard = () => {
    // Limpiar el cartón anterior
    CartBingo.innerHTML = '';

    const headers = ['B', 'I', 'N', 'G', 'O'];
    const columnCarton = {
        'B': generarNumRan(1, 15, 5),
        'I': generarNumRan(16, 30, 5),
        'N': generarNumRan(31, 45, 4),
        'G': generarNumRan(46, 60, 5),
        'O': generarNumRan(61, 75, 5) 
    };

    //Crear carton
    for (let i = 0; i < 30; i++) {
        const cell = document.createElement('div');
        cell.className = 'cell';

        const row = Math.floor(i / 5);
        const col = i % 5;
        
        if (row === 0) {
            cell.textContent = headers[col];
            cell.classList.add('header');
        } 
        else {
            const header = headers[col];
            if (row === 3 && col === 2) {
                cell.textContent = 'GRATIS';
                cell.classList.add('espacio-libre');
            } else {
                const numbers = columnCarton[header];
                let numberIndex = row - 1; 
                
                if (header === 'N' && row > 3) {
                    numberIndex--;
                }
                
                cell.textContent = numbers[numberIndex];
                //Marcar numero en el bingo
                cell.addEventListener('click', () => {
                    cell.classList.toggle('marcar');
                });
            }
        }
        CartBingo.appendChild(cell);
    }
};

//Generar numeros del carton
const generarNumRan = (min, max, count) => {
    const numbers = new Set();
    while (numbers.size < count) {
        const numRandom = Math.floor(Math.random() * (max - min + 1)) + min;
        numbers.add(numRandom);
    }
    return Array.from(numbers);
};

window.addEventListener('load', generateCard);
NueCarton.addEventListener('click', generateCard);