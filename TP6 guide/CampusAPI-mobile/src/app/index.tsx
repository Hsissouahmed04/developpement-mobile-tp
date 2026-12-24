import { useEffect, useRef, useState } from 'react';
import { ActivityIndicator, FlatList, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { ajouter, lireEvenements, modifier, supprimer, type Evenement } from '../api/evenements';

function Bouton({ titre, action, bloque }: { titre: string; action: () => void; bloque: boolean }) {
  return <Pressable accessibilityRole="button" disabled={bloque} onPress={action}
    style={[styles.bouton, bloque && { opacity: 0.45 }]}>
    <Text style={styles.blanc}>{titre}</Text>
  </Pressable>;
}
export default function Accueil() {
  const [liste, setListe] = useState<Evenement[]>([]);
  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState('');
  const [erreurAction, setErreurAction] = useState('');
  const [version, setVersion] = useState(0);
  const [titre, setTitre] = useState('');
  const [places, setPlaces] = useState('');
  const [occupe, setOccupe] = useState(false);
  const verrou = useRef(false);
  const actif = useRef(true);
  useEffect(() => { actif.current = true; return () => { actif.current = false; }; }, []);
  useEffect(() => {
    const controller = new AbortController();
    let ignore = false;
    setChargement(true); setErreur('');
    lireEvenements(controller.signal)
      .then(data => { if (!ignore) setListe(data); })
      .catch(e => { if (!ignore) setErreur(e instanceof Error ? e.message : 'Erreur réseau'); })
      .finally(() => { if (!ignore) setChargement(false); });
    return () => { ignore = true; controller.abort(); };
  }, [version]);
  function recharger() {
    setChargement(true);
    setVersion(v => v + 1);
  }
  async function agir(action: () => Promise<void>) {
    if (verrou.current || chargement || erreur) return;
    verrou.current = true; setOccupe(true); setErreurAction('');
    try {
      await action();
      if (actif.current) recharger();
    } catch (e) {
      if (actif.current) setErreurAction(e instanceof Error ? e.message : 'Action impossible');
    } finally {
      verrou.current = false;
      if (actif.current) setOccupe(false);
    }
  }
  function valider() {
    const n = Number(places);
    if (!titre.trim() || titre.trim().length > 80 || !/^\d+$/.test(places.trim()) || !Number.isInteger(n) || n > 1000) {
      setErreurAction('Saisir un titre et 0 à 1000 places.'); return;
    }
    void agir(async () => {
      await ajouter(titre.trim(), n);
      if (actif.current) { setTitre(''); setPlaces(''); }
    });
  }
  const bloque = chargement || occupe || !!erreur;
  return <View style={styles.page}>
    <Text style={styles.titre}>Événements du campus</Text>
    <TextInput style={styles.champ} placeholder="Titre" value={titre} onChangeText={setTitre} editable={!bloque} maxLength={80} />
    <TextInput style={styles.champ} placeholder="Places" value={places} onChangeText={setPlaces} editable={!bloque} keyboardType="number-pad" />
    <Bouton titre="Ajouter" action={valider} bloque={bloque} />
    {!!erreurAction && <Text style={styles.erreur}>{erreurAction}</Text>}
    <Bouton titre="Actualiser" action={recharger} bloque={chargement || occupe} />
    {occupe && <Text>Enregistrement...</Text>}
    {chargement ? <ActivityIndicator size="large" /> : erreur ?
      <Text style={styles.erreur}>{erreur}</Text> :
      <FlatList data={liste} keyExtractor={e => e.id} keyboardShouldPersistTaps="handled"
        ListHeaderComponent={<Text>{liste.length} événements — {liste.reduce((s, e) => s + e.places, 0)} places</Text>}
        ListEmptyComponent={<Text>Aucun événement</Text>}
        renderItem={({ item }) => <View style={styles.carte}>
          <Text style={styles.nom}>{item.titre}</Text>
          <Text>{item.places} places — {item.places === 0 ? 'Complet' : 'Ouvert'}</Text>
          <View style={styles.ligne}>
            <Bouton titre="Réserver 1" bloque={bloque || item.places === 0}
              action={() => { void agir(() => modifier(item.id, item.places - 1)); }} />
            <Bouton titre="Supprimer" bloque={bloque}
              action={() => { void agir(() => supprimer(item.id)); }} />
          </View>
        </View>} />}
  </View>;
}
const styles = StyleSheet.create({
  page: { flex: 1, padding: 16, backgroundColor: '#f2f7fd', gap: 8 },
  titre: { fontSize: 21, fontWeight: 'bold', color: '#00235c' },
  champ: { backgroundColor: 'white', borderWidth: 1, borderColor: '#b5c5de', padding: 10, borderRadius: 8 },
  bouton: { backgroundColor: '#003796', borderRadius: 8, padding: 10, marginVertical: 3 },
  blanc: { color: 'white', fontWeight: 'bold', textAlign: 'center' },
  erreur: { color: '#a52020' },
  carte: { backgroundColor: 'white', borderRadius: 10, padding: 12, marginTop: 9, gap: 5 },
  nom: { fontWeight: 'bold', fontSize: 16 },
  ligne: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
});
