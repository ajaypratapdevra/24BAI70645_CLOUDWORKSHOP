import { useState } from "react";

function useLocalStorage(key, initialValue) {
    function getValue() {
        const item = localStorage.getItem(key);
        if (item === null) {
            return initialValue;
        }

        try {
            return JSON.parse(item);
        }
        catch (err) {
            return initialValue;
        }

    }
    const [value, setValue] = useState(getValue);
    function save(data) {
        setValue(data);
        localStorage.setItem(key, JSON.stringify(data));
    }

    function remove() {
        setValue(initialValue);
        localStorage.removeItem(key);
    }

    return [value, save, remove];
}

export default useLocalStorage;