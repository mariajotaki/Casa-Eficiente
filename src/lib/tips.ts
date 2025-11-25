
const tipsDatabase: Record<string, string> = {
    "geladeira": "Verifique a vedação da porta e não a deixe aberta por muito tempo. Regule o termostato de acordo com a estação do ano.",
    "freezer": "Mantenha o freezer cheio para otimizar o consumo e evite abrir a porta desnecessariamente. Descongele-o regularmente.",
    "ar condicionado": "Mantenha portas e janelas fechadas ao usar. Limpe os filtros regularmente e use a função 'timer' para desligar durante a noite.",
    "chuveiro elétrico": "Tome banhos mais curtos e, em dias quentes, use a chave na posição 'verão', que economiza cerca de 30% de energia.",
    "televisão": "Evite dormir com a TV ligada. Utilize a função 'sleep' ou 'timer'. Não deixe o aparelho em modo stand-by.",
    "computador": "Configure o monitor para desligar após alguns minutos sem uso. Desligue o computador e o estabilizador se não for usá-lo por um longo período.",
    "micro-ondas": "Mantenha o micro-ondas sempre limpo e retire-o da tomada quando não estiver em uso para evitar o consumo do modo stand-by.",
    "máquina de lavar": "Acumule a maior quantidade de roupa possível para lavar de uma só vez. Limpe o filtro da máquina regularmente.",
    "ferro de passar": "Acumule uma grande quantidade de roupas para passar de uma vez. Comece pelas que exigem menos calor. Desligue o ferro quando precisar interromper o serviço.",
    "lâmpada": "Dê preferência a lâmpadas de LED, que são mais eficientes e duram mais. Apague as luzes ao sair de um ambiente."
};

const defaultTip = "Evite deixar aparelhos em modo 'stand-by'. Mesmo desligados, eles continuam consumindo energia. Retire-os da tomada quando não estiverem em uso.";

export function getSavingTipForAppliance(applianceName: string): string {
    const normalizedName = applianceName.toLowerCase().trim();

    for (const key in tipsDatabase) {
        if (normalizedName.includes(key)) {
            return tipsDatabase[key];
        }
    }

    return defaultTip;
}
