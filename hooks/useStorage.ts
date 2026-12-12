import AsyncStorage from "@react-native-async-storage/async-storage";
import { useMemo } from "react";
import { createStorage } from "@/utils/storage";

/**
 * Acesso tipado ao AsyncStorage.
 *
 * A referência retornada é estável entre renders — pode entrar em listas de
 * dependência de `useEffect`/`useFocusEffect` sem causar loop.
 */
export function useStorage() {
  return useMemo(() => createStorage(AsyncStorage), []);
}
