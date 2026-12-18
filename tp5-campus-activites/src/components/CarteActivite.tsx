import {Link}from 'expo-router';
import{Pressable,StyleSheet, Text}from 'react-native';
import{Activite,placesRestantes}from '@/data/activites';

type Props= {activite: Activite};
export default function CarteActivite({activite}: Props){
  const restantes=placesRestantes(activite);
  const statut= restantes === 0 ? 'Complet' : restantes + ' places restantes';

  return (
    <Link
      href={{pathname:'/activites/[id]',params: {id: activite.id}}} asChild >
      <Pressable style={styles.carte}>
        <Text style={styles.titre}>{activite.titre}</Text>
        <Text style={styles.categorie}>Catégorie : {activite.categorie}</Text>
        <Text style={restantes === 0 ? styles.complet: styles.libre}>{statut}</Text>
      </Pressable>
    </Link>
  );
}

const styles= StyleSheet.create({
  carte:{backgroundColor:'#f1f6ff',borderColor:'#b9c9ea',borderWidth:1,borderRadius:12,padding:16,marginBottom:12,},
  titre:{fontSize:18,fontWeight:'bold',color:'#0a2150'},
  categorie:{fontSize:14,color:'#444',marginTop:4},
  libre:{fontSize:14,color:'#0a6b2d',marginTop:6,fontWeight:'bold'},
  complet:{fontSize:14,color:'#b00020',marginTop:6,fontWeight:'bold'},
});
