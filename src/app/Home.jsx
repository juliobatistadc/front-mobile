import Storage from 'expo-sqlite/kv-store';

function Home(){
    const value = Storage.getItemAsync("ficha-de-treino");
    return(
        <>
        
        </>
    )
}

export default Home