import { StatusBar } from 'expo-status-bar';
import {
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  Image,
  ScrollView
} from 'react-native';

import logo from './assets/unicopa.png';
import copa from './assets/dados/copa.json';

/* BANDEIRAS (nomes reais dos arquivos) */
import mexico from './assets/bandeiras/mexico.png';
import southAfrica from './assets/bandeiras/south africa.png';
import southKorea from './assets/bandeiras/south korea.png';
import czechRepublic from './assets/bandeiras/czech republic.png';

export default function App() {

  /* RELAÇÃO SIGLA -> IMAGEM */
  const bandeiras = {
    MEX: mexico,
    RSA: southAfrica,
    KOR: southKorea,
    CZE: czechRepublic
  };

  /* PEGAR JOGOS DO DIA 11/06 */
  const jogosHoje = copa.jogos.filter(
    (item) => item.data_brasilia === '2026-06-11'
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>

        {/* LOGO */}
        <Image
          source={logo}
          style={styles.logoImg}
          resizeMode="contain"
        />

        {/* TÍTULO */}
        <Text style={styles.titulo}>CALENDÁRIO</Text>

        {/* CARD */}
        <View style={styles.card}>

          <Text style={styles.data}>11/06</Text>

          {jogosHoje.map((item, index) => (
            <View key={index}>

              {/* GRUPO */}
              <Text style={styles.grupo}>
                GRUPO {item.grupo}   {item.time_casa} x {item.time_fora}
              </Text>

              {/* JOGO */}
              <View style={styles.jogoLinha}>

                {/* CASA */}
                <View style={styles.colunaTime}>
                  <Image
                    source={bandeiras[item.sigla_casa]}
                    style={styles.bandeiraImg}
                  />

                  <Text style={styles.sigla}>
                    {item.sigla_casa}
                  </Text>
                </View>

                {/* CENTRO */}
                <View style={styles.colunaCentro}>
                  <Text style={styles.hora}>
                    {item.hora_brasilia}
                  </Text>

                  <Text style={styles.vs}>VS</Text>
                </View>

                {/* FORA */}
                <View style={styles.colunaDireita}>
                  <Text style={styles.sigla}>
                    {item.sigla_fora}
                  </Text>

                  <Image
                    source={bandeiras[item.sigla_fora]}
                    style={styles.bandeiraImg}
                  />
                </View>

              </View>

              {/* LOCAL */}
              <View style={styles.infoLinha}>
                <Text style={styles.info}>
                  {item.estadio}
                </Text>

                <Text style={styles.infoDireita}>
                  {item.cidade} • {item.pais}
                </Text>
              </View>

              {/* DIVISOR */}
              {index !== jogosHoje.length - 1 && (
                <View style={styles.divisor} />
              )}

            </View>
          ))}

        </View>

        <StatusBar style="light" />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#02162f',
    padding: 20,
    paddingTop: 50
  },

  logoImg: {
    width: 220,
    height: 80,
    alignSelf: 'center',
    marginBottom: 10
  },

  titulo: {
    textAlign: 'center',
    fontSize: 42,
    fontWeight: 'bold',
    color: '#fff',
    marginVertical: 20
  },

  card: {
    backgroundColor: '#041b3a',
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: '#17365c'
  },

  data: {
    fontSize: 42,
    fontWeight: 'bold',
    color: '#ffd400',
    marginBottom: 25
  },

  grupo: {
    color: '#7f95b8',
    fontWeight: 'bold',
    marginBottom: 15
  },

  jogoLinha: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15
  },

  colunaTime: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10
  },

  colunaCentro: {
    flex: 1,
    alignItems: 'center'
  },

  colunaDireita: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    gap: 10
  },

  bandeiraImg: {
    width: 40,
    height: 40,
    borderRadius: 50
  },

  sigla: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#fff'
  },

  hora: {
    fontSize: 38,
    fontWeight: 'bold',
    color: '#fff'
  },

  vs: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#7f95b8'
  },

  infoLinha: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20
  },

  info: {
    color: '#a7b5ca',
    width: '45%'
  },

  infoDireita: {
    color: '#a7b5ca',
    width: '45%',
    textAlign: 'right'
  },

  divisor: {
    height: 1,
    backgroundColor: '#17365c',
    marginVertical: 20
  }

});