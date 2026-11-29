# Minha Coleção (Álbuns) (Django + React + MySQL)

Sistema web fullstack desenvolvido para o projeto avaliativo M2 (Parte 1) da disciplina de Lógica e Programação

## Integrantes do Grupo
> **ARTHUR CAMPOS BATISTA** — RGM: 11261104789 {github - https://github.com/nakazaca}
> **MIGUEL HENRIQUE DA SILVA DAMIÃO** — RGM: 11261102921 {github - https://github.com/Damiz7}
> **RAFAEL ENZO XAVIER DE AGUIAR** — RGM: 11261105220 {github - https://github.com/rafonfis}

## Variante do Projeto
> **Tema:** Álbuns
> **App Django:** 'albuns'
> **Model:** "Album" ('titulo', 'artista', 'ano', 'avaliacao')

## Como rodar

### 1. Banco de dados (MySQL)
Com o MySQL instalado e rodando:

    mysql -u root -p < database/colecao.sql

Isso cria o banco 'colecao' e o usuário 'django_user' (senha '1234'), que são os
dados configurados em 'config/settings.py'.

### 2. Backend (Django)

    pip install -r requirements.txt
    python manage.py migrate
    python manage.py runserver

O 'migrate' cria a tabela `albuns_album` no MySQL.

### 3. Frontend (React)

    cd frontend
    npm install
    npm run dev

Abra http://localhost:5173.

## Endpoints
- 'GET/POST /api/albuns/' - lista e cadastra álbuns
- 'GET /api/albuns/resumo/' - total, média das avaliações e melhor álbum
