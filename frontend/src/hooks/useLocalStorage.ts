import { useEffect, useState } from "react";

export function useLocalStorage<T>(key: string, initialValue: T) {
    const [value, setValue] = useState<T>(() => {
        try {
            const dataFromStorage = localStorage.getItem(key);
            return dataFromStorage
            ? (JSON.parse(dataFromStorage) as T)
            : initialValue;
        } catch {
            return initialValue;
        }
    })

    useEffect(() => {
        try {
            localStorage.setItem(key, JSON.stringify(value))
        } catch (error) {
            console.error("Помилка запису в LocalStorage:", error)
        }
    }, [key, value])
    return [value, setValue] as const;
}