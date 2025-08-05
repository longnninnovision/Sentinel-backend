## Description

[Nest](https://github.com/nestjs/nest) framework TypeScript starter repository.

## Project setup

```bash
$ nvm install 22.15.0
$ nvm use 22.15.0
```

```bash
$ npm install
```

## Compile and run the project

```bash
# development
$ npm run start

# watch mode
$ npm run start:dev

# production mode
$ npm run start:prod
```

## Project structure

```
src/
├── domain/
│   └── entities/ (các thực thể phục vụ cho domain của dự án, sẽ tương ứng với các table trong CSDL)
│       ├── user.entity.ts
│       └── các file entity khác ...
│
├── applications/ (các module phục vụ cho domain của dự án)
│   ├── use-case/
│   │   ├── users/
│   │   │   ├── create-user.use-case.ts (use-case cho việc tạo user)
│   │   │   ├── update-user.use-case.ts (use-case cho việc update user)
│   │   │   └── ...
│   │   ├── repositories/
│   │   │   └── user.repository.ts (interface chưa các method sử dụng để thao tác với user trong CSDL)
│   │   └── services/
│   │       ├── mail.service.ts
│   │       ├── logger.service.ts
│   │       ├── token.service.ts
│   │       └── cache.service.ts
│   └── ...
├── presentations/
│   ├── controllers/
│   │   └── user.controller.ts
│   └── dtos/
│       ├── create-user.dto.ts
│       └── update-user.dto.ts
│
├── infrastructure/ (implemtent từ application)
│   ├── typeorm-database/
│   │   ├── migrations/
│   │   ├── repositories/
│   │   │   └── user.repository.ts
│   │   └── database.module.ts
│   ├── jwt-token/
│   │   ├── jwt-token.service.ts
│   │   └── jwt-token.module.ts
│   ├── redis-cache/
│   │   ├── redis-cache.service.ts
│   │   └── redis-cache.module.ts
│   └── mail/
│       ├── mail.service.ts
│       └── mail.module.ts
└── shared/
    ├── configs/ (config được lấy từ env)
    │   ├── database.config.ts (các thông số config của database: host, port, dbName)
    │   └── server.config.ts (các thông số config của server: port, cors)
    ├── base/
    │   ├── user-req.base.ts (đối tượng user với mỗi request)
    │   ├── command.base.ts (command được các use-case implement)
    │   └── modal.base.ts
    └── common/
        ├── consts/
        ├── exceptions/ (xử lý các logic throw các lỗi)
        ├── guards/ (xử lý các logic về auth)
        ├── interceptors/ (xử lý các logic về validate, log, ...)
        └── ...
```
