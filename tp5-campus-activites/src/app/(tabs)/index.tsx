import{Link }from 'expo-router';
import{StyleSheet,Text,View}from 'react-native';
import{activites,placesRestantes}from '@/data/activites';

export default function Accueil() {
  const total = activites.length;
  const completes = activites.filter((a)=>placesRestantes(a) === 0).length;
  const avecPlaces = total - completes;
  const totalPlaces = activites.reduce((somme, a)=>somme + placesRestantes(a), 0);

  return (
    <View style={styles.page}>
      <Text style={styles.titre}>CampusActivités</Text>
      <Text style={styles.ligne}>{total} activités</Text>
      <Text style={styles.ligne}>{completes} complète(s)</Text>
      <Text style={styles.ligne}>{avecPlaces} avec des places</Text>
      <Text style={styles.ligne}>{totalPlaces} places restantes</Text>

      <Link href="/activites" style={styles.lien}>Toutes les activités</Link>
      <Link href={{pathname:'/activites',params: {categorie:'atelier',disponibles:'1'}}}
        style={styles.lien}>Ateliers disponibles</Link>
    </View>
  );
}

const styles = StyleSheet.create({
  page:{flex:1,padding:24,backgroundColor:'#fff'},
  titre:{fontSize:26,fontWeight:'bold',color:'#003399',marginBottom:16},
  ligne:{fontSize:18,marginBottom:6,color:'#0a2150'},
  lien:{marginTop:16,padding:14,fontSize:16,textAlign:'center',color:'#003399',backgroundColor:'#dceaff',borderRadius:10,overflow:'hidden',},
});

