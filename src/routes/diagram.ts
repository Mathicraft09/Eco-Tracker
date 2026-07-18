interface Mouvement {
    id: number;
    nom: string;
    somme: number;
    categorie: 'entree' | 'sortie';
}

export function calculerStatistiques(mouvements: Mouvement[]) {
    const totalEntrees = mouvements
        .filter(m => m.categorie === 'entree')
        .reduce((sum, m) => sum + m.somme, 0);

    const totalSorties = mouvements
        .filter(m => m.categorie === 'sortie')
        .reduce((sum, m) => sum + m.somme, 0);

    const soldeGlobal = totalEntrees - totalSorties;
    
    const pourcentageSorties = totalEntrees > 0 
        ? Math.round((totalSorties / totalEntrees) * 100) 
        : 0;

    return {
        totalEntrees,
        totalSorties,
        soldeGlobal,
        pourcentageSorties
    };
}