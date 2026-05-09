# ✅ Opción recomendada: SSH (sin pedir usuario/clave)

## 1️⃣ Ver si ya tienes llave SSH

```bash
ls -al ~/.ssh
```

si ves archivos como :
```text
...
id_ed25519
id_ed25519.pub
....
```
ya tienes una




## Crear llave SSH (si no tienes)
```bash
ssh-keygen -t ed25519 -C "tu_correo_github@email.com"
```
Presiona Enter en todo.

## Iniciar agente SSH
```bash
ssh-add ~/.ssh/id_ed25519
```

## 5️⃣ Copiar llave pública
```bash
cat ~/.ssh/id_ed25519.pub
```
Copia todo lo que salga.

## 6️⃣ Agregar en GitHub

Ve a:

GitHub → Settings → SSH and GPG Keys → New SSH Key

Pega la clave.

## 7️⃣ Cambiar URL del repositorio a SSH

Ver remoto actual:
```bash
git remote -v
```
cambiar:

```bash
git remote set-url origin git@github.com:usuario/curso_fullstack_0.git
```

## 8️⃣ Probar conexión
```bash
ssh -T git@github.com
```

Debe salir algo como:
```bash
The authenticity of host 'github.com (140.82.112.3)' can't be established.
ED25519 key fingerprint is: SHA256:+DiY3wvvV6TuJJhbp...
This key is not known by any other names.
Are you sure you want to continue connecting (yes/no/[fingerprint])? yes
Warning: Permanently added 'github.com' (ED25519) to the list of known hosts.
Hi usuario! You've successfully authenticated, but GitHub does not provide shell access.
```

## 9️⃣ Subir normal
```bash
git push origin main
```


# 💎 Recomendación PRO para ti

Usa SSH siempre. Es lo que usan desarrolladores normalmente.