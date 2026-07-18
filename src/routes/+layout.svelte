<script lang="ts">
    import './layout.css'; 

    function toutSupprimer(): void {
        // 1. Correction de la majuscule pour correspondre à ta page
        localStorage.setItem("Mouvements", JSON.stringify([]));
        
        // 2. On rafraîchit la page pour vider l'affichage instantanément
        location.reload();
    }
    
    let { children } = $props();
</script>

<svelte:head>
</svelte:head>

<header class="flex items-center justify-center p-8 border border-black m-4">
    <h1 class="grow text-4xl font-bold text-center">
        Eco-Tracker
    </h1>
</header>

{@render children()}

<footer class="flex justify-between border border-black p-8 m-4 items-center">
    <div class="text-xs">
        &copy; Mathicraft 
        <br>
        Créer pour apprendre le Svelte
    </div>
    <div>
        <button class="border border-black p-2 hover:bg-gray-200 active:bg-gray-100 transition-colors" onclick={toutSupprimer}>
            Réinitialiser le budget
        </button>
    </div>
</footer>