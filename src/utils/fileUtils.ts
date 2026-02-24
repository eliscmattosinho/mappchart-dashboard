export function validateCSVFile(file: File): string | null {
    const isCSV = file.type === "text/csv" || file.name.endsWith(".csv");
    const isSmall = file.size <= 5 * 1024 * 1024;

    if (!isCSV) return "Formato inválido.";
    if (!isSmall) return "Arquivo muito grande (máx. 5MB).";

    return null;
}

export function readFileAsText(file: File): Promise<string> {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();

        reader.onload = (e) => resolve(e.target?.result as string);
        reader.onerror = () => reject(new Error("Erro ao ler arquivo"));

        reader.readAsText(file);
    });
}
