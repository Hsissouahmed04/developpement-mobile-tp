import{useLocalSearchParams,useRouter}from 'expo-router';
import{Pressable,StyleSheet,Text,View}from 'react-native';
import{activites,placesRestantes}from '@/data/activites';

export default function DetailActivite(){
  const {id}= useLocalSearchParams<{id: string}>();
  const router = useRouter();

  function revenir(){
    if (router.canGoBack()){
      router.back();
    } else{
      router.replace('/activites');
    }
  }
  const activite = activites.find((a)=>a.id === id);

  if (!activite){
    return(
      <View style={styles.page}>
        <Text style={styles.erreur}>Activité introuvable</Text>
        <Pressable style={styles.bouton} onPress={revenir}>
          <Text style={styles.texteBouton}>Retour</Text>
        </Pressable>
      </View>
    );
  }

  const restantes= placesRestantes(activite);

  return (
    <View style={styles.page}>
      <Text style={styles.titre}>{activite.titre}</Text>
      <Text style={styles.ligne}>Catégorie:{activite.categorie}</Text>
      <Text style={styles.ligne}>Capacité:{activite.capacite}</Text>
      <Text style={styles.ligne}>Inscrits:{activite.inscrits}</Text>
      <Text style={restantes === 0 ? styles.complet: styles.libre}>
        {restantes=== 0 ? 'Statut: Complet': 'Places libres: ' + restantes}
      </Text>

      <Pressable style={styles.bouton} onPress={revenir}>
        <Text style={styles.texteBouton}>Retour</Text>
      </Pressable>
    </View>
  );
}

const styles= StyleSheet.create({
  page:{flex:1,padding:24,backgroundColor:'#fff'},
  titre:{fontSize:26,fontWeight:'bold',color:'#003399',marginBottom:16},
  ligne:{fontSize:17,marginBottom:10,color:'#0a2150'},
  libre:{fontSize:18,fontWeight:'bold',color:'#0a6b2d',marginTop:6},
  complet:{fontSize:18,fontWeight:'bold',color:'#b00020',marginTop:6},
  erreur:{fontSize:22,fontWeight:'bold',color:'#b00020',marginBottom:20},
  bouton:{marginTop:24,padding:14,backgroundColor:'#003399',borderRadius:10},
  texteBouton:{color:'#fff',fontSize:16,textAlign:'center',fontWeight:'bold'},
});
