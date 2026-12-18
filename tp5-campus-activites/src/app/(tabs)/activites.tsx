import{Link,useLocalSearchParams}from 'expo-router';
import{FlatList,StyleSheet,Text,View}from 'react-native';
import CarteActivite from '@/components/CarteActivite';
import{activites,placesRestantes}from '@/data/activites';

export default function ListeActivites(){
  const {categorie,disponibles}= useLocalSearchParams<{
    categorie?: string;
    disponibles?: string;
  }>();

  let liste= activites;
  if(categorie){
    liste= liste.filter((a)=>a.categorie=== categorie);
  }
  if(disponibles=== '1'){
    liste= liste.filter((a)=>placesRestantes(a) > 0);
  }
  return (
    <View style={styles.page}>
      <Text style={styles.compteur}>{liste.length} activité(s) affichée(s)</Text>
      <Link href="/activites" style={styles.lien}>Afficher toutes les activités</Link>

      <FlatList
        data={liste}
        keyExtractor={(item)=>item.id}
        renderItem={({item})=><CarteActivite activite={item}/>}
        ListEmptyComponent={
          <Text style={styles.vide}>Aucune activité ne correspond à ce filtre.</Text>
        }
      />
    </View>
  );
}

const styles= StyleSheet.create({
  page:{flex:1,padding:20,backgroundColor:'#fff'},
  compteur:{fontSize:16,fontWeight:'bold',color:'#0a2150',marginBottom:8},
  lien:{fontSize:15,color:'#003399',marginBottom:14},
  vide:{fontSize:16,color:'#b00020',textAlign:'center',marginTop:30},
});
