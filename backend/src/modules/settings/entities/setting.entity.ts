import { Column, Entity, Index, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';

import type { JsonValue } from '../../../common/types/json.type';

/** Key/value store for company settings. Values are JSON (strings, objects, arrays, etc.). */
@Entity({ name: 'settings' })
@Index('UQ_settings_setting_key', ['settingKey'], { unique: true })
export class Setting {
  @PrimaryGeneratedColumn({ type: 'int', unsigned: true })
  id!: number;

  @Column({ name: 'setting_key', type: 'varchar', length: 100 })
  settingKey!: string;

  @Column({ name: 'setting_value', type: 'json' })
  settingValue!: JsonValue;

  @UpdateDateColumn({ name: 'updated_at', type: 'datetime' })
  updatedAt!: Date;
}
