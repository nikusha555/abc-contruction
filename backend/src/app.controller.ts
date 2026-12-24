import { Controller, Get } from '@nestjs/common';
import { ApiOkResponse, ApiTags } from '@nestjs/swagger';

@ApiTags('health')
@Controller('health')
export class AppController {
  @Get()
  @ApiOkResponse({ description: 'API is running' })
  check(): { status: 'ok' } {
    return { status: 'ok' };
  }
}
