import type { AnsweredRound, HistoryItem, StorageData, StorageKeys } from "../types/storage.ts";
import { keepRound } from "./answerReview.ts";

/** O que o app usa do AsyncStorage. */
interface RawStorage {
  getItem(key: string): Promise<string | null>;
  setItem(key: string, value: string): Promise<void>;
  removeItem(key: string): Promise<void>;
}

/**
 * Acesso tipado ao armazenamento do aparelho. Nenhum método lança: uma falha
 * vai para o log e o app segue.
 */
export function createStorage(raw: RawStorage) {
  const read = async <K extends StorageKeys>(key: K): Promise<StorageData[K] | null> => {
    const value = await raw.getItem(key);
    return value ? (JSON.parse(value) as StorageData[K]) : null;
  };

  return {
    /** `null` quando a chave não existe e também quando a leitura falha. Para mudar o que está guardado, use `updateItem`. */
    async getItem<K extends StorageKeys>(key: K): Promise<StorageData[K] | null> {
      try {
        return await read(key);
      } catch (error) {
        console.error(`Error reading ${key}:`, error);
        return null;
      }
    },

    async setItem<K extends StorageKeys>(key: K, value: StorageData[K]): Promise<void> {
      try {
        await raw.setItem(key, JSON.stringify(value));
      } catch (error) {
        console.error(`Error writing ${key}:`, error);
      }
    },

    /**
     * Grava o que `update` fizer do valor guardado e devolve se gravou. Se a
     * leitura falhar, não grava nada: ler a falha como "vazio" trocaria o
     * histórico inteiro pelo último teste.
     */
    async updateItem<K extends StorageKeys>(key: K, update: (current: StorageData[K] | null) => StorageData[K]): Promise<boolean> {
      try {
        await raw.setItem(key, JSON.stringify(update(await read(key))));
        return true;
      } catch (error) {
        console.error(`Error updating ${key}:`, error);
        return false;
      }
    },

    async removeItem(key: StorageKeys): Promise<void> {
      try {
        await raw.removeItem(key);
      } catch (error) {
        console.error(`Error removing ${key}:`, error);
      }
    },
  };
}

type Storage = ReturnType<typeof createStorage>;

/**
 * Guarda um teste terminado. O progresso só é apagado com o resultado no
 * histórico: se ele não entrar, o teste continua na Home, parado na última
 * questão, e dá para terminar de novo.
 */
export async function saveFinishedRound(storage: Storage, entry: HistoryItem, round: AnsweredRound): Promise<void> {
  const saved = await storage.updateItem("testHistory", (history) => [entry, ...(history ?? [])]);
  if (!saved) return;
  await storage.removeItem("testProgress");
  // Por último e em chave própria: se algo falhar aqui, o resultado já está
  // salvo e só fica sem o "Revisar respostas".
  await storage.updateItem("testAnswers", (rounds) => keepRound(rounds, round));
}
