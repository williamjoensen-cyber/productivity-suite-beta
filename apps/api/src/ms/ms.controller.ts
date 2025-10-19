import { Controller, Get, Headers, HttpException } from '@nestjs/common';
import { MsService } from './ms.service';

@Controller('ms')
export class MsController{
  constructor(private svc: MsService){}
  @Get('health')
  async health(){ return this.svc.pingGraph(); }

  @Get('me')
  async me(@Headers('authorization') auth?: string){
    try {
      if(!auth?.startsWith('Bearer ')) throw new Error('Missing Bearer token');
      const token = auth.slice('Bearer '.length);
      const me = await this.svc.me(token);
      return { ok:true, me };
    } catch(e:any){
      throw new HttpException({ ok:false, error: e?.message || String(e) }, 400);
    }
  }
}
