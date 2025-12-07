# Node.Js + Espress.js (Type Script) API документация


## 🔹 Регистрация
**Метод:** `POST` \
**API:** `/users/register`\
**Авторизация:** ❌ не требуется

### *Тело запроса*
```json
{
  "email": "string",
  "password": "string"
}
```
### *Успешный ответ:* <span style="color: green;">200 OK</span>

```json
{
  "token": "jwt-token"
}
```
### *Возможные ошибки*
- `400 Bad Request` — некорректные данные или пользователь уже существует


## 🔹 Логин пользователя
**Метод:** `POST` \
**API:** `/users/login`\
**Авторизация:** ❌ не требуется

### *Тело запроса*
```json
{
  "email": "string",
  "password": "string"
}
```
### *Успешный ответ:* <span style="color: green;">200 OK</span>

```json
{
  "token": "jwt-token",
}
```
### *Возможные ошибки*
- `400 Bad Request` — некорректные данные или почта уже используется
- `401 Unauthorized` — неверный логин или пароль

## 🔹 *Получение пользователя по id*
**Метод:** `GET` \
**API:** `/users/:id`\
**Авторизация:** JWT (только сам пользователь или администратор)

### *Тело запроса*
```json
---
```
### *Успешный ответ:* <span style="color: green;">200 OK</span>

```json
{
    "id": "int",
    "full_name": "string",
    "birth_date": "string",
    "email": "string",
    "role": "string",
    "is_active": "bool",
    "created_at": "string"
}
```
### *Возможные ошибки*
- `400 Bad Request` — несуществующий id или пользователь не админ



## 🔹 *Получение всех пользователей*
**Метод:** `GET` \
**API:** `/users`\
**Авторизация:** JWT (только администратор)

### *Тело запроса*
```json
---
```
### *Успешный ответ:* <span style="color: green;">200 OK</span>

```json
[
  {
    "id": "int",
    "full_name": "string",
    "birth_date": "string",
    "email": "string",
    "role": "string",
    "is_active": "bool",
    "created_at": "string"
  },
  {
    "id": "int",
    "full_name": "string",
    "birth_date": "string",
    "email": "string",
    "role": "string",
    "is_active": "bool",
    "created_at": "string"
  }
]
```
### *Возможные ошибки*
- `400 Bad Request` — пользователь не админ



## 🔹 *Блокировка пользователя по id*
**Метод:** `POST` \
**API:** `/users/:id/block`\
**Авторизация:** JWT (только сам пользователь или администратор)

### *Тело запроса*
```json
---
```
### *Успешный ответ:* <span style="color: green;">200 OK</span>

```json
{
    "id": "int",
    "full_name": "string",
    "birth_date": "string",
    "email": "string",
    "role": "string",
    "is_active": "bool",
    "created_at": "string"
}
```
### *Возможные ошибки*
- `400 Bad Request` — неверный id пользователь не админ