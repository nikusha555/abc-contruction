import { LanguageCode, SUPPORTED_LANGUAGES } from '../../common/enums/language-code.enum';
import type { JsonValue } from '../../common/types/json.type';

export const SETTING_SEEDS: ReadonlyArray<{ settingKey: string; settingValue: JsonValue }> = [
  { settingKey: 'default_language', settingValue: LanguageCode.Georgian },
  { settingKey: 'supported_languages', settingValue: [...SUPPORTED_LANGUAGES] },
];
