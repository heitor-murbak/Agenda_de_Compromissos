import * as SQLite from 'expo-sqlite';
const db = SQLite.openDatabase('agenda.db');

export function initDB() {
  return new Promise((resolve, reject) => {
    db.transaction(tx => {
      tx.executeSql(
        `CREATE TABLE IF NOT EXISTS compromissos (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          titulo TEXT NOT NULL,
          descricao TEXT,
          data TEXT,
          hora TEXT
        );`,
        [],
        () => resolve(),
        (_, err) => reject(err)
      );
    });
  });
}

export function getAllCompromissos() {
  return new Promise((resolve, reject) => {
    db.transaction(tx => {
      tx.executeSql(
        'SELECT * FROM compromissos ORDER BY data, hora;',
        [],
        (_, result) => resolve(result.rows._array),
        (_, err) => reject(err)
      );
    });
  });
}

export function insertCompromisso({ titulo, descricao, data, hora }) {
  return new Promise((resolve, reject) => {
    db.transaction(tx => {
      tx.executeSql(
        'INSERT INTO compromissos (titulo, descricao, data, hora) VALUES (?, ?, ?, ?);',
        [titulo, descricao, data, hora],
        (_, result) => resolve(result.insertId),
        (_, err) => reject(err)
      );
    });
  });
}

export function updateCompromisso({ id, titulo, descricao, data, hora }) {
  return new Promise((resolve, reject) => {
    db.transaction(tx => {
      tx.executeSql(
        'UPDATE compromissos SET titulo = ?, descricao = ?, data = ?, hora = ? WHERE id = ?;',
        [titulo, descricao, data, hora, id],
        () => resolve(),
        (_, err) => reject(err)
      );
    });
  });
}

export function deleteCompromisso(id) {
  return new Promise((resolve, reject) => {
    db.transaction(tx => {
      tx.executeSql(
        'DELETE FROM compromissos WHERE id = ?;',
        [id],
        () => resolve(),
        (_, err) => reject(err)
      );
    });
  });
}
