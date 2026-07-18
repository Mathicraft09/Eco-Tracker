<script lang="ts">
    import { calculerStatistiques } from './diagram';

    
    interface Mouvement {
        id: number;
        nom: string;
        somme: number;
        categorie: 'entree' | 'sortie';
    }

    let nomInput = $state('');
    let sommeInput = $state<number | null>(null);
    let categorieInput = $state<'entree' | 'sortie'>('entree');

    let listeMouvements = $state<Mouvement[]>([]);
    let stats = $derived(calculerStatistiques(listeMouvements));
    $effect(() => {
        const sauvegardes = localStorage.getItem("Mouvements");
        if (sauvegardes) {
            listeMouvements = JSON.parse(sauvegardes);
        }
    });

    $effect(() => {
        localStorage.setItem("Mouvements", JSON.stringify(listeMouvements));
    });

    function ajouterMouvement() {
        if (!nomInput || sommeInput === null || sommeInput <= 0) return;
        
        const nouvelId = listeMouvements.length > 0 
            ? Math.max(...listeMouvements.map(item => item.id)) + 1 
            : 1;

        listeMouvements.push({
            id: nouvelId,
            nom: nomInput,
            somme: sommeInput,
            categorie: categorieInput
        });

        reinitialiserFormulaire();
    }

    function reinitialiserFormulaire() {
        nomInput = '';
        sommeInput = null;
        categorieInput = 'entree';
    }

    function supprimerMouvement(id: number) {
        listeMouvements = listeMouvements.filter(item => item.id !== id);
    }
</script>
<main class="border border-black p-8 m-4">
    <div class="flex gap-4">
        <section class="w-1/2 border border-black p-4">
            <h2 class="border border-black p-4 font-bold">Ajout des mouvements : </h2>
            <form class="border border-black p-4 mt-4">
                <label class="block text-sm font-medium mb-1 mt-3 text-gray-700" for="nom-mouvement">
                    Nom du mouvement :
                </label>
                <input class="w-full border border-black p-2 bg-white focus:outline-none focus:bg-gray-50" type="text" placeholder="Nom du mouvement..." bind:value={nomInput}>

                <label class="block text-sm font-medium mb-1 mt-3 text-gray-700" for="somme-mouvement">
                    Somme du mouvement :
                </label>
                <input class="w-full border border-black p-2 bg-white focus:outline-none focus:bg-gray-50" type="number" placeholder="10'000..." bind:value={sommeInput}>

                <label class="block text-sm font-medium mb-1 mt-3 text-gray-700" for="categorie-mouvement">
                    Categorie :
                </label>
                <select class="w-full border border-black p-2 bg-white focus:outline-none focus:bg-gray-50" bind:value={categorieInput}>
                    <option value="entree">Entrée</option>
                    <option value="sortie">Sortie</option>
                </select>
            </form>
            <div class="flex justify-between mt-4">
                <button class="border border-black p-4 hover:bg-gray-200 active:bg-gray-100 transition-colors" onclick={reinitialiserFormulaire}>
                    Réinitialiser le formulaire
                </button>
                <button class="border border-black p-4 hover:bg-gray-200 active:bg-gray-100 transition-colors" onclick={ajouterMouvement}>
                    Ajouter le mouvement
                </button>
            </div>
        </section>

        <section class="w-1/2 border border-black p-4">
            <h2 class="border border-black p-4 font-bold">Liste des mouvements :</h2>
            <div class="mt-4 flex flex-col gap-2">
                <!-- LA MAGIE DE SVELTE : Boucle automatique -->
                {#each listeMouvements as mouvement (mouvement.id)}
                    <div class="flex justify-between items-center border border-black p-3 bg-white">
                        <div>
                            <span class="font-bold">{mouvement.nom}</span>
                            <span class="ml-4 {mouvement.categorie === 'entree' ? 'text-green-600' : 'text-red-600'}">
                                {mouvement.categorie === 'entree' ? '+' : '-'}{mouvement.somme} €
                            </span>
                        </div>
                       <button onclick={() => supprimerMouvement(mouvement.id)} class="text-xs border border-red-500 text-red-500 p-1 hover:bg-red-50 active:bg-red-100">
                            Supprimer
                        </button>
                    </div>
                {:else}
                    <p class="text-gray-500 text-sm italic">Aucun mouvement pour le moment.</p>
                {/each}
            </div>
        </section>
    </div>
    
    <div class="mt-4">
        <section class="border border-black p-6 bg-white">
            <h2 class="font-bold text-lg mb-4">Aperçu du Budget & Diagramme</h2>
            
            <div class="grid grid-cols-3 gap-4 mb-6 text-center">
                <div class="border border-black p-3">
                    <span class="block text-xs uppercase text-gray-500 font-bold">Total Entrées</span>
                    <span class="text-xl font-bold text-green-600">+{stats.totalEntrees} €</span>
                </div>
                <div class="border border-black p-3">
                    <span class="block text-xs uppercase text-gray-500 font-bold">Total Sorties</span>
                    <span class="text-xl font-bold text-red-600">-{stats.totalSorties} €</span>
                </div>
                <div class="border border-black p-3">
                    <span class="block text-xs uppercase text-gray-500 font-bold">Solde Global</span>
                    <span class="text-xl font-bold {stats.soldeGlobal >= 0 ? 'text-black' : 'text-red-600'}">
                        {stats.soldeGlobal} €
                    </span>
                </div>
            </div>

            <div class="mt-4 border border-black p-4">
                <div class="flex justify-between text-xs font-bold mb-1">
                    <span>Utilisation des revenus</span>
                    <span>{stats.pourcentageSorties}% dépensés</span>
                </div>
                
                <div class="w-full border-2 border-black h-8 bg-gray-100 relative overflow-hidden">
                    <div 
                        class="h-full bg-red-400 border-r-2 border-black transition-all duration-500" 
                        style="width: {Math.min(stats.pourcentageSorties, 100)}%"
                    ></div>
                </div>
                
                {#if stats.pourcentageSorties > 100}
                    <p class="text-xs text-red-600 font-bold mt-2">⚠️ Attention, tu dépenses plus que ce que tu gagnes !</p>
                {/if}
            </div>
        </section>
    </div>
</main>