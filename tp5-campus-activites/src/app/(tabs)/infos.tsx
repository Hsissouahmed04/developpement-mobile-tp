import { StyleSheet, Text, View } from 'react-native';

export default function Infos() {
  return (
    <View style={styles.page}>
      <Text style={styles.titre}>Informations</Text>
      <Text style={styles.ligne}>Faculté des Sciences Appliquées  Ouarzazate</Text>
      <Text style={styles.ligne}>Module : Développement mobile  IAIL S5</Text>
      <Text style={styles.ligne}>Les données de cette application sont locales.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  page:{flex:1,padding:24,backgroundColor:'#fff'},
  titre:{fontSize:24,fontWeight:'bold',color:'#003399',marginBottom:16},
  ligne:{fontSize:17,marginBottom:10,color:'#0a2150'},
});
