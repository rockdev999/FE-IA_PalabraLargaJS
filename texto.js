const findLongestWord = (text) => {
    const words = text.split(' ');
    
    let longestWord = '';
    
    console.log("=== PROCESO DE BUSQUEDA ===");
    console.log(`Texto original: "${text}"`);
    console.log(`Total de palabras: ${words.length}`);
    console.log("");
    
    for (let i = 0; i < words.length; i++) {
        const currentWord = words[i];
        
        console.log(`Ventana ${i + 1}: "${currentWord}" (${currentWord.length} caracteres)`);
        
        if (currentWord.length > longestWord.length) {
            longestWord = currentWord;
            console.log(`  -> Nueva palabra mas larga encontrada: "${longestWord}"`);
        }
    }
    
    console.log("");
    console.log("---------------------------");
    
    return longestWord;
};

const findTopLongestWords = (text, n) => {
    const words = text.split(' ');
    
    const sortedWords = words.sort((a, b) => b.length - a.length);
    
    const topWords = sortedWords.slice(0, n);
    
    return topWords;
};

const countByLength = (text) => {
    const words = text.split(' ');
    const lengthCount = {};
    
    for (const word of words) {
        const length = word.length;
        lengthCount[length] = (lengthCount[length] || 0) + 1;
    }
    
    console.log("=== CONTEO POR LONGITUD ===");
    for (const length in lengthCount) {
        console.log(`${length} caracteres: ${lengthCount[length]} palabra(s)`);
    }
    console.log("---------------------------");
    
    return lengthCount;
};

const analyzeText = (text) => {
    const words = text.split(' ');
    const totalWords = words.length;
    
    let totalChars = 0;
    let shortestWord = words[0];
    
    for (const word of words) {
        totalChars += word.length;
        
        if (word.length < shortestWord.length) {
            shortestWord = word;
        }
    }
    
    const averageLength = (totalChars / totalWords).toFixed(2);
    
    console.log("=== ESTADISTICAS DEL TEXTO ===");
    console.log(`Total de palabras: ${totalWords}`);
    console.log(`Total de caracteres: ${totalChars}`);
    console.log(`Longitud promedio: ${averageLength} caracteres`);
    console.log(`Palabra mas corta: "${shortestWord}" (${shortestWord.length} caracteres)`);
    console.log("---------------------------");
};

const cleanWord = (word) => {
    return word.replace(/[.,!?;:]/g, '');
};

const findLongestWordClean = (text) => {
    const words = text.split(' ').map(word => cleanWord(word));
    
    let longestWord = '';
    
    for (const word of words) {
        if (word.length > longestWord.length) {
            longestWord = word;
        }
    }
    
    return longestWord;
};

export { 
    findLongestWord, 
    findTopLongestWords, 
    countByLength, 
    analyzeText,
    findLongestWordClean 
};