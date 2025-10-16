// src/lib/pocketbase.ts
import PocketBase from 'pocketbase';

// si estás usando emulador o Expo Go:
export const pb = new PocketBase('http://127.0.0.1:8090'); // ⚠️ cambiar si usás IP local real

// para Android físico o en red local, usá la IP de tu PC:
// export const pb = new PocketBase('http://192.168.X.X:8090');
