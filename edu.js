// 1. VARIÁVEIS
// Lista de preços dos produtos no carrinho
const precosProdutos = [25.50, 12.00, 45.90, 8.50, 30.00]; 
let totalCompra = 0;
let valorDesconto = 0;
const limiteParaDesconto = 100.00;
const percentualDesconto = 0.10; // 10% de desconto

console.log("--- Iniciando processamento da compra ---");

// 2. ESTRUTURA DE LOOP (for)
// Percorre a lista de produtos para somar os valores
for (let i = 0; i < precosProdutos.length; i++) {
    totalCompra += precosProdutos[i];
    console.log(`Produto ${i + 1}: R$ ${precosProdutos[i].toFixed(2)}`);
}

console.log(`\nSubtotal: R$ ${totalCompra.toFixed(2)}`);

// 3. ESTRUTURA DE DECISÃO (if...else)
// Verifica se o cliente tem direito ao desconto
if (totalCompra >= limiteParaDesconto) {
    valorDesconto = totalCompra * percentualDesconto;
    totalCompra -= valorDesconto;
    console.log(`Desconto de 10% aplicado! (-R$ ${valorDesconto.toFixed(2)})`);
} else {
    let faltaParaDesconto = limiteParaDesconto - totalCompra;
    console.log(`Sem desconto. Faltaram R$ ${faltaParaDesconto.toFixed(2)} para ganhar 10% off.`);
}

console.log(`Total final a pagar: R$ ${totalCompra.toFixed(2)}`);