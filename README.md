# Meu Projeto de Portfólio - API em NestJS

Este é um projeto de portfólio desenvolvido com NestJS, mostrando boas práticas de desenvolvimento, arquitetura organizada e integração com diversas tecnologias modernas.

---

## Tecnologias Utilizadas

- **NestJS** - Framework principal para construção da API.
- **Swagger** - Documentação automática das rotas da API.
- **Docker** - Contêinerização da aplicação.
- **PostgreSQL** - Banco de dados relacional.
- **Redis** - Utilizado para cache e rate limiting.
- **Prisma** - ORM para interagir com o banco de dados.
- **Throttler** - Limitação de requisições para prevenir ataques de DDoS.
- **DTO + class-validator** - Validação de dados de entrada nas rotas.
- **Arquitetura DDD** - Organização em camadas e separação de responsabilidades.
- **Princípios SOLID e Componentização** - Código limpo, modular e reutilizável.

---

## Funcionalidades

- **CRUD de Usuários**:
  - Criar, ler, atualizar e deletar usuários através da rota `/users`.
- **Autenticação**:
  - Sistema de login e verificação de autenticação.
  - Rota para verificar se o usuário está autenticado.
- **Proteção de API**:
  - Throttler para limitar o número de requisições por usuário e prevenir DDoS.

---

## Estrutura do Projeto

O projeto segue a arquitetura DDD (Domain-Driven Design), garantindo:

- **Separação de responsabilidades** entre domínios, serviços, controladores e repositórios.
- **Componentização** para fácil manutenção e escalabilidade.
- **Uso de DTOs** para validação de dados e consistência da API.

---

## Rodando o Projeto

1. Clone o repositório:

```bash
git clone https://github.com/junior725/nest-portifolio

cd nest-portifolio

instale o docker

dentro da pasta do projeto rode:
- rode: docker-compose up -d
- npm install
- npx prisma generate
- npx prisma db push
- npm run start:dev
```

2. Acesse a documentação da API:
   - Abra o navegador e acesse: `http://localhost:3000/api`
   - Navegue pelas rotas disponíveis, como `/users`, `/auth`, etc.
   - Teste as rotas diretamente na documentação para verificar o funcionamento.
