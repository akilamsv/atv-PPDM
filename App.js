import React, { useState } from 'react';
import {StyleSheet, Text, View, TextInput, Pressable, Alert, ScrollView} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function App() {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [telefone, setTelefone] = useState('');
  const [nascimento, setNascimento] = useState('');

  const validarCampos = () => {
    if (nome || email || telefone || nascimento) {
      Alert.alert("Sucesso", "O registro foi salvo com sucesso!");
    } else {
      Alert.alert("Atenção", "Por favor, preencha todos os campos.");
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        
        <Text style={styles.titulo}>Cadastro de usuário</Text>

        <View style={styles.card}>
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Nome</Text>
            <TextInput 
              style={styles.input} 
              placeholder="Digite seu nome"
              value={nome}
              onChangeText={setNome}
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>E-mail</Text>
            <TextInput 
              style={styles.input} 
              placeholder="nome@email.com"
              keyboardType="email-address"
              value={email}
              onChangeText={setEmail}
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Telefone</Text>
            <TextInput 
              style={styles.input} 
              placeholder="(00) 00000-0000"
              keyboardType="phone-pad"
              value={telefone}
              onChangeText={setTelefone}
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Data de nascimento</Text>
            <TextInput 
              style={styles.input} 
              placeholder="DD/MM/AAAA"
              value={nascimento}
              onChangeText={setNascimento}
            />
          </View>

          <Pressable 
            style={({ pressed }) => [
              styles.botao,
              { opacity: pressed ? 0.7 : 1 }
            ]} 
            onPress={validarCampos}
          >
            <Text style={styles.botaoTexto}>Salvar</Text>
          </Pressable>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffddec',
  },
  scrollContent: {
    flexGrow: 1,
    alignItems: 'center',
    paddingVertical: 40,
  },
  titulo: {
    fontSize: 35,
    fontWeight: 'bold',
    marginBottom: 30,
    color: '#ff6a99',
  },
  card: {
    width: '90%',
    backgroundColor: '#fff',
    borderRadius: 40,
    padding: 40,
    borderWidth: 1,
    borderColor: '#cecece',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 5,
    alignItems: 'center',
  },
  inputGroup: {
    width: '95%',
    marginBottom: 25,
  },
  label: {
    fontSize: 16,
    marginBottom: 5,
    color: '#ff55b0',
    fontWeight: '600',
  },
  input: {
    width: '100%',
    height: 45,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 5,
    paddingHorizontal: 10,
    backgroundColor: '#fafafa',
  },
  botao: {
    backgroundColor: '#ff6a99',
    width: '95%',
    height: 50,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
  },
  botaoTexto: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});