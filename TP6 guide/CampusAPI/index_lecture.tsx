import { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, Pressable, Text, View } from 'react-native';
import { lireEvenements, type Evenement } from '../api/evenements';

export default function Accueil() {
  const [liste, setListe] = useState<Evenement[]>([]);
  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState('');
  const [version, setVersion] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    let ignore = false;
    setChargement(true);
    setErreur('');
    lireEvenements(controller.signal)
      .then(data => { if (!ignore) setListe(data); })
      .catch(e => {
        if (!ignore) setErreur(e instanceof Error ? e.message : 'Erreur réseau');
      })
      .finally(() => { if (!ignore) setChargement(false); });
    return () => { ignore = true; controller.abort(); };
  }, [version]);

  return <View style={{ flex: 1, padding: 16, gap: 12 }}>
    <Text>Événements du campus</Text>
    <Pressable disabled={chargement} onPress={() => {
      setChargement(true); setVersion(v => v + 1);
    }}><Text>Actualiser</Text></Pressable>
    {chargement ? <ActivityIndicator /> : erreur ? <Text>{erreur}</Text> :
      <FlatList data={liste} keyExtractor={e => e.id}
        ListHeaderComponent={<Text>{liste.length} événements -- {liste.reduce((s, e) => s + e.places, 0)} places</Text>}
        ListEmptyComponent={<Text>Aucun événement</Text>}
        renderItem={({ item }) => <Text>{item.titre} : {item.places} places</Text>} />}
  </View>;
}
