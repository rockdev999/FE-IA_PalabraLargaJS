// app.js

// Importar funciones desde texto.js
import { 
    findLongestWord, 
    findTopLongestWords, 
    countByLength, 
    analyzeText,
    findLongestWordClean 
} from './texto.js';

const iniciarApp = () => {
    console.log("=== HERRAMIENTA PARA ENCONTRAR LA PALABRA MÁS LARGA ===");
    console.log("");
    
    const text1 = "JavaScript es un lenguaje de programación increíble para aprender.";
    
    console.log("EJEMPLO 1:");
    const longest1 = findLongestWord(text1);
    console.log(`Palabra mas larga: "${longest1}" (${longest1.length} caracteres)`);
    console.log("");
    
    // Ejemplo 2: Otro texto
    const text2 = "La tecnologia avanza rapidamente y constantemente en el mundo.";
    
    console.log("EJEMPLO 2:");
    const longest2 = findLongestWord(text2);
    console.log(`Palabra mas larga: "${longest2}" (${longest2.length} caracteres)`);
    console.log("");
    
    console.log("=== TOP 3 PALABRAS MAS LARGAS ===");
    const topWords = findTopLongestWords(text1, 3);
    console.log("Top 3 palabras:");
    for (let i = 0; i < topWords.length; i++) {
        console.log(`${i + 1}. "${topWords[i]}" (${topWords[i].length} caracteres)`);
    }
    console.log("");
    
    countByLength(text1);
    console.log("");
    
   analyzeText(text1);
    console.log("");
    
    const text3 = "Hola! ¿Como estas? Bienvenido, amigo.";
    console.log("=== EJEMPLO CON PUNTUACION ===");
    console.log(`Texto: "${text3}"`);
    const longest3 = findLongestWordClean(text3);
    console.log(`Palabra mas larga (sin puntuación): "${longest3}"`);
    console.log("");
    
    const text4 = "El desarrollo web moderno requiere conocimientos en HTML CSS JavaScript frameworks bibliotecas herramientas";
    console.log("=== EJEMPLO CON TEXTO LARGO ===");
    const longest4 = findLongestWord(text4);
    console.log(`Palabra mas larga: "${longest4}" (${longest4.length} caracteres)`);
    console.log("");
    
    console.log("=== FIN DEL PROCESO ===");
};

iniciarApp();