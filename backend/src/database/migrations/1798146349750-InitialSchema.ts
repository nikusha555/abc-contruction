import { MigrationInterface, QueryRunner } from 'typeorm';

export class InitialSchema1798146349750 implements MigrationInterface {
  name = 'InitialSchema1798146349750';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE \`settings\` (\`id\` int UNSIGNED NOT NULL AUTO_INCREMENT, \`setting_key\` varchar(100) NOT NULL, \`setting_value\` json NOT NULL, \`updated_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), UNIQUE INDEX \`UQ_settings_setting_key\` (\`setting_key\`), PRIMARY KEY (\`id\`)) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,
    );
    await queryRunner.query(
      `CREATE TABLE \`project_images\` (\`id\` int UNSIGNED NOT NULL AUTO_INCREMENT, \`project_id\` int UNSIGNED NOT NULL, \`image_url\` varchar(500) NOT NULL, \`public_id\` varchar(255) NULL, \`alt_text\` varchar(255) NULL, \`sort_order\` int NOT NULL DEFAULT '0', \`is_cover\` tinyint NOT NULL DEFAULT 0, INDEX \`IDX_project_images_project_sort\` (\`project_id\`, \`sort_order\`), PRIMARY KEY (\`id\`)) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,
    );
    await queryRunner.query(
      `CREATE TABLE \`project_translations\` (\`id\` int UNSIGNED NOT NULL AUTO_INCREMENT, \`project_id\` int UNSIGNED NOT NULL, \`language_code\` enum ('ka', 'en', 'ru') NOT NULL, \`title\` varchar(255) NOT NULL, \`short_description\` varchar(500) NULL, \`description\` mediumtext NULL, \`meta_title\` varchar(255) NULL, \`meta_description\` varchar(500) NULL, UNIQUE INDEX \`UQ_project_translations_project_language\` (\`project_id\`, \`language_code\`), PRIMARY KEY (\`id\`)) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,
    );
    await queryRunner.query(
      `CREATE TABLE \`projects\` (\`id\` int UNSIGNED NOT NULL AUTO_INCREMENT, \`slug\` varchar(200) NOT NULL, \`category\` varchar(100) NOT NULL, \`location\` varchar(255) NULL, \`completion_date\` date NULL, \`is_featured\` tinyint NOT NULL DEFAULT 0, \`is_published\` tinyint NOT NULL DEFAULT 0, \`sort_order\` int NOT NULL DEFAULT '0', \`created_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), \`updated_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), INDEX \`IDX_projects_category\` (\`category\`), INDEX \`IDX_projects_published_sort\` (\`is_published\`, \`sort_order\`), UNIQUE INDEX \`UQ_projects_slug\` (\`slug\`), PRIMARY KEY (\`id\`)) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,
    );
    await queryRunner.query(
      `CREATE TABLE \`users\` (\`id\` int UNSIGNED NOT NULL AUTO_INCREMENT, \`first_name\` varchar(100) NOT NULL, \`last_name\` varchar(100) NOT NULL, \`email\` varchar(254) NOT NULL, \`password_hash\` varchar(255) NOT NULL, \`role\` enum ('super_admin', 'admin', 'editor') NOT NULL DEFAULT 'editor', \`is_active\` tinyint NOT NULL DEFAULT 1, \`created_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), \`updated_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), UNIQUE INDEX \`UQ_users_email\` (\`email\`), PRIMARY KEY (\`id\`)) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,
    );
    await queryRunner.query(
      `CREATE TABLE \`service_translations\` (\`id\` int UNSIGNED NOT NULL AUTO_INCREMENT, \`service_id\` int UNSIGNED NOT NULL, \`language_code\` enum ('ka', 'en', 'ru') NOT NULL, \`title\` varchar(255) NOT NULL, \`short_description\` varchar(500) NULL, \`description\` mediumtext NULL, \`meta_title\` varchar(255) NULL, \`meta_description\` varchar(500) NULL, UNIQUE INDEX \`UQ_service_translations_service_language\` (\`service_id\`, \`language_code\`), PRIMARY KEY (\`id\`)) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,
    );
    await queryRunner.query(
      `CREATE TABLE \`services\` (\`id\` int UNSIGNED NOT NULL AUTO_INCREMENT, \`slug\` varchar(200) NOT NULL, \`icon\` varchar(100) NULL, \`image_url\` varchar(500) NULL, \`sort_order\` int NOT NULL DEFAULT '0', \`is_active\` tinyint NOT NULL DEFAULT 1, \`created_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), \`updated_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), INDEX \`IDX_services_active_sort\` (\`is_active\`, \`sort_order\`), UNIQUE INDEX \`UQ_services_slug\` (\`slug\`), PRIMARY KEY (\`id\`)) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,
    );
    await queryRunner.query(
      `CREATE TABLE \`news_translations\` (\`id\` int UNSIGNED NOT NULL AUTO_INCREMENT, \`news_id\` int UNSIGNED NOT NULL, \`language_code\` enum ('ka', 'en', 'ru') NOT NULL, \`title\` varchar(255) NOT NULL, \`excerpt\` text NULL, \`content\` longtext NULL, \`meta_title\` varchar(255) NULL, \`meta_description\` varchar(500) NULL, UNIQUE INDEX \`UQ_news_translations_news_language\` (\`news_id\`, \`language_code\`), PRIMARY KEY (\`id\`)) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,
    );
    await queryRunner.query(
      `CREATE TABLE \`news\` (\`id\` int UNSIGNED NOT NULL AUTO_INCREMENT, \`slug\` varchar(200) NOT NULL, \`cover_image\` varchar(500) NULL, \`is_published\` tinyint NOT NULL DEFAULT 0, \`published_at\` datetime NULL, \`created_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), \`updated_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), INDEX \`IDX_news_published\` (\`is_published\`, \`published_at\`), UNIQUE INDEX \`UQ_news_slug\` (\`slug\`), PRIMARY KEY (\`id\`)) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,
    );
    await queryRunner.query(
      `CREATE TABLE \`contact_requests\` (\`id\` int UNSIGNED NOT NULL AUTO_INCREMENT, \`full_name\` varchar(150) NOT NULL, \`company_name\` varchar(200) NULL, \`phone\` varchar(50) NOT NULL, \`email\` varchar(254) NOT NULL, \`service_type\` varchar(100) NOT NULL, \`project_location\` varchar(255) NOT NULL, \`message\` text NOT NULL, \`status\` enum ('new', 'in_progress', 'completed') NOT NULL DEFAULT 'new', \`created_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), \`updated_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), INDEX \`IDX_contact_requests_email\` (\`email\`), INDEX \`IDX_contact_requests_status_created\` (\`status\`, \`created_at\`), PRIMARY KEY (\`id\`)) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,
    );
    await queryRunner.query(
      `ALTER TABLE \`project_images\` ADD CONSTRAINT \`FK_project_images_project\` FOREIGN KEY (\`project_id\`) REFERENCES \`projects\`(\`id\`) ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`project_translations\` ADD CONSTRAINT \`FK_project_translations_project\` FOREIGN KEY (\`project_id\`) REFERENCES \`projects\`(\`id\`) ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`service_translations\` ADD CONSTRAINT \`FK_service_translations_service\` FOREIGN KEY (\`service_id\`) REFERENCES \`services\`(\`id\`) ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`news_translations\` ADD CONSTRAINT \`FK_news_translations_news\` FOREIGN KEY (\`news_id\`) REFERENCES \`news\`(\`id\`) ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE \`news_translations\` DROP FOREIGN KEY \`FK_news_translations_news\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`service_translations\` DROP FOREIGN KEY \`FK_service_translations_service\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`project_translations\` DROP FOREIGN KEY \`FK_project_translations_project\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`project_images\` DROP FOREIGN KEY \`FK_project_images_project\``,
    );
    await queryRunner.query(
      `DROP INDEX \`IDX_contact_requests_status_created\` ON \`contact_requests\``,
    );
    await queryRunner.query(`DROP INDEX \`IDX_contact_requests_email\` ON \`contact_requests\``);
    await queryRunner.query(`DROP TABLE \`contact_requests\``);
    await queryRunner.query(`DROP INDEX \`UQ_news_slug\` ON \`news\``);
    await queryRunner.query(`DROP INDEX \`IDX_news_published\` ON \`news\``);
    await queryRunner.query(`DROP TABLE \`news\``);
    await queryRunner.query(
      `DROP INDEX \`UQ_news_translations_news_language\` ON \`news_translations\``,
    );
    await queryRunner.query(`DROP TABLE \`news_translations\``);
    await queryRunner.query(`DROP INDEX \`UQ_services_slug\` ON \`services\``);
    await queryRunner.query(`DROP INDEX \`IDX_services_active_sort\` ON \`services\``);
    await queryRunner.query(`DROP TABLE \`services\``);
    await queryRunner.query(
      `DROP INDEX \`UQ_service_translations_service_language\` ON \`service_translations\``,
    );
    await queryRunner.query(`DROP TABLE \`service_translations\``);
    await queryRunner.query(`DROP INDEX \`UQ_users_email\` ON \`users\``);
    await queryRunner.query(`DROP TABLE \`users\``);
    await queryRunner.query(`DROP INDEX \`UQ_projects_slug\` ON \`projects\``);
    await queryRunner.query(`DROP INDEX \`IDX_projects_published_sort\` ON \`projects\``);
    await queryRunner.query(`DROP INDEX \`IDX_projects_category\` ON \`projects\``);
    await queryRunner.query(`DROP TABLE \`projects\``);
    await queryRunner.query(
      `DROP INDEX \`UQ_project_translations_project_language\` ON \`project_translations\``,
    );
    await queryRunner.query(`DROP TABLE \`project_translations\``);
    await queryRunner.query(`DROP INDEX \`IDX_project_images_project_sort\` ON \`project_images\``);
    await queryRunner.query(`DROP TABLE \`project_images\``);
    await queryRunner.query(`DROP INDEX \`UQ_settings_setting_key\` ON \`settings\``);
    await queryRunner.query(`DROP TABLE \`settings\``);
  }
}
