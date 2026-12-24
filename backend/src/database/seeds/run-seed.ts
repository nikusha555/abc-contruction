import { Logger } from '@nestjs/common';
import { DataSource, EntityManager } from 'typeorm';

import { LanguageCode } from '../../common/enums/language-code.enum';
import { ServiceTranslation } from '../../modules/services/entities/service-translation.entity';
import { Service } from '../../modules/services/entities/service.entity';
import { Setting } from '../../modules/settings/entities/setting.entity';
import dataSource from '../data-source';
import { SERVICE_SEEDS } from './services.seed-data';
import { SETTING_SEEDS } from './settings.seed-data';

const logger = new Logger('Seed');

/**
 * Idempotent seed: inserts only missing records and never overwrites existing data,
 * so content edited later through the admin panel is preserved.
 */
async function seedServices(manager: EntityManager): Promise<void> {
  const serviceRepo = manager.getRepository(Service);
  const translationRepo = manager.getRepository(ServiceTranslation);

  for (const seed of SERVICE_SEEDS) {
    let service = await serviceRepo.findOneBy({ slug: seed.slug });
    if (!service) {
      service = await serviceRepo.save(
        serviceRepo.create({ slug: seed.slug, sortOrder: seed.sortOrder, isActive: true }),
      );
      logger.log(`Service created: ${seed.slug}`);
    }

    for (const [languageCode, translation] of Object.entries(seed.translations) as [
      LanguageCode,
      (typeof seed.translations)[LanguageCode],
    ][]) {
      const exists = await translationRepo.existsBy({ serviceId: service.id, languageCode });
      if (!exists) {
        await translationRepo.insert({ serviceId: service.id, languageCode, ...translation });
        logger.log(`  translation added: ${seed.slug} [${languageCode}]`);
      }
    }
  }
}

async function seedSettings(manager: EntityManager): Promise<void> {
  const settingRepo = manager.getRepository(Setting);

  for (const seed of SETTING_SEEDS) {
    const exists = await settingRepo.existsBy({ settingKey: seed.settingKey });
    if (!exists) {
      await settingRepo.save(settingRepo.create(seed));
      logger.log(`Setting created: ${seed.settingKey}`);
    }
  }
}

async function run(source: DataSource): Promise<void> {
  await source.initialize();
  try {
    const pending = await source.showMigrations();
    if (pending) {
      throw new Error('There are pending migrations. Run `npm run migration:run` first.');
    }
    await source.transaction(async (manager) => {
      await seedServices(manager);
      await seedSettings(manager);
    });
    logger.log('Seed completed.');
  } finally {
    await source.destroy();
  }
}

run(dataSource).catch((error: unknown) => {
  logger.error(error instanceof Error ? error.message : String(error));
  process.exitCode = 1;
});
