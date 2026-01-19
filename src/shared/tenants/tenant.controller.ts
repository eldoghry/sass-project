import { Controller, Post, Body, Get, Param } from '@nestjs/common';
import { TenantService } from './tenant.service';

@Controller('tenants')
export class TenantController {
  constructor(private readonly service: TenantService) {}

  @Post()
  create(@Body('name') name: string) {
    return this.service.create(name);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.service.getTenant(id);
  }
}
