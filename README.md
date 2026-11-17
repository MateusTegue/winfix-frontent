# Soporte Frontend

Monorepo de los portales Wanfix, administrado con pnpm.

## Comandos

Ejecuta desde la raiz de `nexotec-frontent`:

```bash
pnpm install
pnpm dev       # inicia admin-portal y client-panel en modo desarrollo
pnpm build     # compila ambos portales
pnpm start     # inicia ambos portales; requiere compilar antes
```

Para iniciar un solo portal, usa `pnpm dev:admin` o `pnpm dev:client`.

El backend esta en el directorio hermano `Nexotec-backend` y se inicia aparte:

```bash
cd ../Nexotec-backend
pnpm dev
```

## Sesiones y roles

El backend y los dos portales deben usar el mismo `JWT_SECRET`, configurado solo como variable de servidor en `Nexotec-backend/.env`, `apps/admin-portal/.env` y `apps/client-panel/.env.local`. No uses el prefijo `NEXT_PUBLIC_` para este secreto. Los portales verifican firma, expiracion y rol antes de mostrar rutas protegidas.