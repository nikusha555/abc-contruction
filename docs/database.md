# Database

MySQL 8, database `abc_construction`, `utf8mb4` / `utf8mb4_unicode_ci`, InnoDB.
Schema is managed exclusively by TypeORM migrations (`backend/src/database/migrations`); `synchronize` is disabled.

Content languages: `ka` (Georgian), `en` (English), `ru` (Russian) — stored as `ENUM('ka','en','ru')`.

## Tables

| Table                  | Purpose                              | Key constraints                                            |
| ---------------------- | ------------------------------------ | ---------------------------------------------------------- |
| `users`                | Admin panel users                    | `UQ_users_email`; role `super_admin \| admin \| editor`     |
| `projects`             | Portfolio projects                   | `UQ_projects_slug`                                         |
| `project_translations` | Localized project content            | `UQ (project_id, language_code)`; FK → projects, CASCADE   |
| `project_images`       | Project gallery (Cloudinary)         | FK → projects, CASCADE                                     |
| `services`             | Company services                     | `UQ_services_slug`                                         |
| `service_translations` | Localized service content            | `UQ (service_id, language_code)`; FK → services, CASCADE   |
| `news`                 | News articles                        | `UQ_news_slug`                                             |
| `news_translations`    | Localized news content               | `UQ (news_id, language_code)`; FK → news, CASCADE          |
| `contact_requests`     | Contact form submissions             | status `new \| in_progress \| completed`                   |
| `settings`             | Key/value company settings (JSON)    | `UQ_settings_setting_key`                                  |
| `migrations`           | TypeORM migration history            | —                                                          |

`ON DELETE CASCADE` is used only for rows owned by a parent (translations, images): deleting a project
removes its own translations and images and nothing else.

## Notes

- Passwords are stored only as bcrypt hashes (`users.password_hash`, excluded from default selects).
- Email uniqueness is case-insensitive (collation `utf8mb4_unicode_ci`).
- "Only one cover image per project" (`project_images.is_cover`) must be enforced by the application.
- All timestamps are stored in UTC (`timezone: 'Z'`).

## Seed data (`npm run seed`)

- The six services with Georgian, English and Russian titles and descriptions.
- `default_language` = `"ka"`, `supported_languages` = `["ka","en","ru"]`.

No administrator account is seeded.
