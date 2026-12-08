import { Controller, Get, Redirect } from '@nestjs/common';
import { AppService } from './app.service';
import { ApiExcludeEndpoint, ApiTags } from '@nestjs/swagger';

@ApiTags('appModule')
@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  @Redirect('/docs', 302)
  @ApiExcludeEndpoint()
  redirectToDocs() {
    return;
  }

  @Get('health')
  getHealth() {
    return {
      status: 'OK',
      service: 'E-Commerce Enterprise API',
      timestamp: new Date().toISOString(),
    };
  }
}
