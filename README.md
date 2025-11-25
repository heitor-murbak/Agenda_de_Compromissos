# Agenda de Compromissos (Expo + React Native + SQLite)

## Como rodar
1. Instale o Expo CLI globalmente se ainda não tiver:
   ```bash
   npm install -g expo-cli
   ```
2. Na pasta do projeto, instale dependências:
   ```bash
   npm install
   ```
   ou
   ```bash
   expo install
   ```
   (algumas dependências do Expo podem exigir `expo install`)

3. Inicie o projeto:
   ```bash
   npm start
   ```
   Use um emulador ou o app Expo Go no celular.

## O que contém
- 3 telas: Lista (Home), Cadastro (Add), Detalhes/Edição (Details)
- Persistência com **expo-sqlite**
- Navegação com **@react-navigation/native** (stack)

