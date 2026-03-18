# projeto-msa
Gerenciamento do trabalho agrícola usando arquitetura de microsserviços.

## Estrutura do Projeto

- `services/user-service`: Serviço para gerenciar usuários (agricultores, trabalhadores).
- `services/farm-service`: Serviço para gerenciar fazendas.
- `services/task-service`: Serviço para gerenciar tarefas agrícolas.

## Como executar

1. Instale as dependências em cada serviço:
   ```
   cd services/user-service && npm install
   cd ../farm-service && npm install
   cd ../task-service && npm install
   ```

2. Execute os serviços usando Docker Compose:
   ```
   docker-compose up --build
   ```

Os serviços estarão disponíveis em:
- User Service: http://localhost:3001
- Farm Service: http://localhost:3002
- Task Service: http://localhost:3003
