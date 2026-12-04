
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, FlatList, Text, TextInput, View } from 'react-native';

type Categorie='Cours'|'Transport'|'Vie';
type Depense={
  id:number;
  libelle:string;
  montant:number;
  categorie:Categorie;
  validee:boolean;
};

const depenseInitial:Depense[]=[
  {
    id:1,
    libelle:'Cahier',
    montant:35,
    categorie:'Cours',
    validee:true,
  },
  {
    id:2,
    libelle:'Transport',
    montant:20,
    categorie:'Transport',
    validee:false,
  },
  {
    id:3,
    libelle:'Livre',
    montant:120,
    categorie:'Cours',
    validee:true,
  },
  {
    id:4,
    libelle:'Cafe',
    montant:15,
    categorie:'Vie',
    validee:false,
  },
];



export default function App() {
  const [libelle,setLibelle]=useState('');
  const [montant,setMontant]=useState('');
  const [categorie,setCategorie]=useState<Categorie>('Cours');
  const[erreur,setErreur]=useState('');
  const [prochainId,setProchainId]=useState(5);
  const[depenses,setDepenses]=useState<Depense[]>(depenseInitial);
  const[idEdition,setIdEdition]=useState<number|null>(null);
  const[filtre,setFiltre]=useState<'Toutes'|'En attente'>('Toutes');

  const reinitialiser=()=>{
      setIdEdition(null);
      setLibelle('');
      setMontant('');
      setCategorie("Cours")
      setErreur('');
  };


  const totale=depenses.reduce((somme,d)=>somme + d.montant,0);
  const montantValide=depenses.filter(d=>d.validee)
    .reduce((somme,d) =>somme +d.montant,0);
  const montantAttente=depenses.filter(d=>!d.validee)
    .reduce((somme, d)=>somme +d.montant,0);
  const budgetRestant=200-totale;
  const messageBudget=budgetRestant>=0 ?`Budget restant:${budgetRestant.toFixed(2)} MAD` 
    :`Budget depasse de ${Math.abs(budgetRestant).toFixed(2) } MAD`;

  const verifierFormulaire=()=>{
    const nom=libelle.trim();
    const valeur=montant.trim().replace(',','.');
    
    if(nom===''){
      setErreur('saisir un libelle');
      return null;
    }
    if(valeur===''){
      setErreur('saisir un mantant');
      return null;
    }
    if(!/^\d+(\.\d{1,2})?$/.test(valeur)){
      setErreur('montant invalide :maximum 2 decimales.');
      return null;
    }
    const nombre=Number(valeur);
    if(!Number.isFinite(nombre)||nombre<=0){
      setErreur('le montant doit etre superieur a 0');
      return null;
    }
    setErreur('');
    return{
      nom,
      nombre,
    };
  };

  const enregistrer=()=>{
    const resultat=verifierFormulaire();
    if(!resultat) return;
    if(idEdition!==null){
      setDepenses(prev=>prev.map(d=>d.id===idEdition?{
        ...d,
        libelle:resultat.nom,
        montant:resultat.nombre,
        categorie:categorie,
      }
      :d
    )
   );
  }else{
    const nouvelleDepense:Depense={
      id:prochainId,
      libelle:resultat.nom,
      montant:resultat.nombre,
      categorie:categorie,
      validee:false,
    };
    setDepenses(prev=>[...prev,nouvelleDepense]);
    setProchainId(prev=>prev+1);
  }
  reinitialiser();
  };

  const changerStatut = (id: number) => {
    setDepenses(prev =>prev.map(d =>d.id === id
      ? { ...d, validee: !d.validee }
          : d
    )
    );
  };

  const supprimerDepense = (id: number) => {
    setDepenses(prev =>prev.filter(d => d.id !== id)
    );
    if (id === idEdition) {
      reinitialiser();
    }
  };

  const modifierDepense = (d: Depense) => {
    setIdEdition(d.id);
    setLibelle(d.libelle);
    setMontant(String(d.montant));
    setCategorie(d.categorie);
    setErreur('');
  };

 

 
  const depensesVisibles =filtre === 'Toutes'? depenses: depenses.filter(d => !d.validee);

  const afficherDepense = ({ item }: { item: Depense }) => (
    <View style={styles.carte}>
      <Text style={styles.nom}>{item.libelle} : {item.montant.toFixed(2)} MAD</Text>

      <Text style={styles.info}>
        {item.categorie} |{' '}
        {item.validee ? 'Validee' : 'En attente'}
      </Text>
      <View style={styles.actions}>
        <Pressable style={styles.boutonPetit}
          onPress={() => changerStatut(item.id)}
        >
          <Text style={styles.texteBouton}>{item.validee ? 'Attente' : 'Valider'}</Text>
        </Pressable>

        <Pressable style={styles.boutonModifier}
          onPress={() => modifierDepense(item)}
        >
          <Text style={styles.texteBouton}>Modifier</Text>
        </Pressable>

        <Pressable style={styles.boutonSupprimer}
          onPress={() => supprimerDepense(item.id)}
        >
          <Text style={styles.texteBouton}>Supprimer</Text>
        </Pressable>
      </View>
    </View>
  );


  


  return (
    <ScrollView style={styles.fond}>
      <View style={styles.conteneur}>
        <Text style={styles.titre}>CampusBudget</Text>
        <Text style={styles.sousTitre}>Mes depenses etudiantes</Text>

        <View style={styles.statistique}>
          <Text style={styles.statTexte}>nomber de depenses: {depenses.length}</Text>
          <Text style={styles.statTexte}>total: {totale.toFixed(2)} MAD</Text>
          <Text style={styles.statTexte}>montant valide : {montantValide.toFixed(2)} MAD</Text>
          <Text style={styles.statTexte}>montant attente : {montantAttente.toFixed(2)} MAD</Text>
          <Text style={styles.budget}>{messageBudget} </Text>
        </View>

        <Text style={styles.label}>Libelle</Text>

        <TextInput
          style={styles.input}
          placeholder='exemple:cahier'
          value={libelle}
          onChangeText={setLibelle}
        />

        <Text style={styles.label}>Montant (MAD)</Text>

        <TextInput
          style={styles.input}
          placeholder='exemple: 12 ou 12,5'
          keyboardType='decimal-pad'
          value={montant}
          onChangeText={setMontant}
        />
        
        <Text style={styles.label}>Categorie</Text>

        <View style={styles.categories}>
          {(['Cours','Transport','Vie'] as Categorie[])
          .map(cat=>(
            <Pressable key={cat} style={[styles.boutonCategorie,categorie===cat && styles.selectionne,]}
              onPress={()=>setCategorie(cat)}>

              <Text
              style={[styles.texteCategorie,categorie===cat && styles.texteSelectionne,]}
              >{cat}</Text>

            </Pressable>
          ))}
        </View>

        {erreur !=='' && (
          <Text style={styles.erreur}>{erreur}</Text>
        )}

        <Pressable style={styles.boutonPrincipal} onPress={enregistrer}>
          <Text style={styles.textePrincipal}>{idEdition !==null ?'Enregidtrer':'Ajouter'}</Text>
        </Pressable>

        {idEdition !== null && (
          <Pressable style={styles.boutonAnnuler}
          onPress={reinitialiser}>
            <Text style={styles.texteAnnuler}>Annuler</Text>
          </Pressable>
        )}

        <Text style={styles.titreListe}>mes depenses</Text>

        <View style={styles.filtres}>
          <Pressable style={[styles.boutonFiltre,
            filtre === 'Toutes' && styles.filtreActif,]}
            onPress={()=>setFiltre('Toutes')}>
              <Text style={styles.texteFiltre}>toutes</Text>
          </Pressable>

          <Pressable style={[
              styles.boutonFiltre,
              filtre === 'En attente' && styles.filtreActif,
            ]}
            onPress={() => setFiltre('En attente')}>
               <Text style={styles.texteFiltre}>En attente</Text>
          </Pressable>
        </View>

        {depensesVisibles.length === 0 ? (
          <Text style={styles.vide}>Aucune depense enregistree.</Text>
        ) : (
          <FlatList
            data={depensesVisibles}
            renderItem={afficherDepense}
            keyExtractor={item => String(item.id)}
            scrollEnabled={false}
          />
        )}

      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  fond:{flex:1,backgroundColor:'#F1F5FB'},
  conteneur:{padding:20,paddingTop:55,},
  titre:{fontSize:26,color:'white',backgroundColor:'#073B85',fontWeight:'bold',textAlign:'center',padding:15,borderRadius:12,},
  sousTitre:{textAlign:'center',color:'#555',fontSize:16,marginVertical:12,},
  statistique:{backgroundColor:'white',padding:15,borderRadius:12,marginBottom:20,borderWidth:1,borderColor:'#D5DFEC',},
  statTexte:{fontSize:15,marginBottom:7,color:'#24344D',fontWeight:'600',},
  budget:{fontSize:16,color:'#087A54',fontWeight:'bold',marginTop:5,},
  label:{fontWeight:'bold',fontSize:15,marginBottom:6,color:'#173D70',},
  input:{backgroundColor:'white',borderWidth:1,borderColor:'#C8D4E5',borderRadius:9,padding:12,fontSize:16,marginBottom:14,},
  categories:{flexDirection:'row',justifyContent:'space-between',marginBottom:15,},
  boutonCategorie:{padding:11,backgroundColor:'#DCE6F5',borderRadius:8,flex:1,marginHorizontal:3,alignItems:'center',},
  selectionne:{backgroundColor:'#073B85',},
  texteCategorie:{color:'#173D70',fontWeight:'bold',},
  texteSelectionne:{color:'white',},
  erreur:{color:'#D32626',backgroundColor:'#FFE8E8',padding:10,borderRadius:8,marginBottom:12,fontWeight:'bold',},
  boutonPrincipal:{backgroundColor:'#073B85',padding:14,borderRadius:10,alignItems:'center',marginBottom:10,},
  textePrincipal:{color:'white',fontSize:17,fontWeight:'bold',},
  boutonAnnuler:{padding:10,backgroundColor:'#DCE6F5',borderRadius:8,alignItems:'center',marginBottom:12,},
  texteAnnuler:{color:'#073B85',fontWeight:'bold',},
  titreListe:{fontSize:21,color:'#073B85',fontWeight:'bold',marginTop:22,marginBottom:12,},
  filtres:{flexDirection:'row',marginBottom:15,gap:10,},
  boutonFiltre:{flex:1,padding:11,backgroundColor:'#DCE6F5',borderRadius:8,alignItems:'center',},
  filtreActif:{backgroundColor:'#073B85',},
  texteFiltre:{color:'black',fontWeight:'bold',},
  carte:{backgroundColor:'white',borderRadius:10,padding:14,marginBottom:12,borderWidth:1,borderColor:'#D5DFEC',},
  nom:{fontSize:17,fontWeight:'bold',color:'#173D70',},
  info:{marginTop:5,marginBottom:12,color:'#555',},
  actions:{flexDirection:'row',justifyContent:'space-between',gap:5,},
  boutonPetit:{backgroundColor:'#087A54',padding:9,borderRadius:6,flex:1,alignItems:'center',},
  boutonModifier:{backgroundColor:'#D28A16',padding:9,borderRadius:6,flex:1,alignItems:'center',},
  boutonSupprimer:{backgroundColor:'#C83232',padding:9,borderRadius:6,flex:1,alignItems:'center',},
  texteBouton:{color:'white',fontSize:11,fontWeight:'bold',},
  vide:{textAlign:'center',color:'#777',padding:20,fontSize:16,},
});