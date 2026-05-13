# Backend Architecture

This backend is a Spring Boot monolith using MyBatis XML, MySQL, and Redis.

## Package Layout

```text
com.ohmeal.reservation
├── api
├── service
├── repository
├── model
│   ├── entity
│   └── vo
├── dto
├── config
├── middleware
├── utils
└── common
    ├── constant
    ├── exception
    ├── page
    └── result
```

## Layer Rules

- `api` is the controller layer. It owns HTTP routes, request validation, and `Result` responses.
- `service` owns business rules, transaction boundaries, status transitions, and cache invalidation.
- `repository` owns MyBatis mapper interfaces. SQL stays in `src/main/resources/mapper`.
- `model.entity` contains database table mapping objects.
- `dto` contains request payloads and input objects.
- `model.vo` contains response objects returned to clients.
- `middleware` contains request interceptors such as admin auth and reservation rate limiting.
- `common` contains project infrastructure: responses, exceptions, pagination, and constants.
- `utils` contains stateless helper methods only. Business logic does not belong there.

## MyBatis Requirements

- `@MapperScan` must point to `com.ohmeal.reservation.repository`.
- `mybatis.type-aliases-package` must point to `com.ohmeal.reservation.model.entity`.
- XML mapper namespaces must match repository interface fully qualified names.
- XML `resultMap`, `resultType`, and `parameterType` references must use `model.entity` classes.

