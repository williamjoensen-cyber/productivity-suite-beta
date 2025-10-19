import { Injectable } from '@nestjs/common';
import fetch from 'node-fetch';
import * as qs from 'querystring';

@Injectable()
export class MsService {
  private authority = process.env.API_AZURE_AD_AUTHORITY || `https://login.microsoftonline.com/${process.env.API_AZURE_AD_TENANT_ID || 'common'}`;
  private clientId = process.env.API_AZURE_AD_CLIENT_ID || process.env.AZURE_AD_CLIENT_ID || '';
  private clientSecret = process.env.API_AZURE_AD_CLIENT_SECRET || process.env.AZURE_AD_CLIENT_SECRET || '';
  private scope = process.env.GRAPH_SCOPE_DEFAULT || 'https://graph.microsoft.com/.default';

  async appToken(): Promise<string> {
    const url = `${this.authority}/oauth2/v2.0/token`;
    const body = qs.stringify({
      client_id: this.clientId,
      client_secret: this.clientSecret,
      grant_type: 'client_credentials',
      scope: this.scope
    });
    const res = await fetch(url, { method:'POST', headers:{'Content-Type':'application/x-www-form-urlencoded'}, body });
    if(!res.ok) throw new Error(`token failed: ${res.status} ${await res.text()}`);
    const j: any = await res.json();
    return j.access_token;
  }

  async pingGraph(): Promise<{ ok:boolean; status:number; }> {
    const token = await this.appToken();
    const res = await fetch('https://graph.microsoft.com/v1.0/$metadata', { headers:{ Authorization:`Bearer ${token}` } });
    return { ok: res.ok, status: res.status };
  }

  async me(delegatedToken: string){
    const res = await fetch('https://graph.microsoft.com/v1.0/me', { headers:{ Authorization:`Bearer ${delegatedToken}` } });
    if(!res.ok) throw new Error(`Graph /me failed: ${res.status} ${await res.text()}`);
    return res.json();
  }
}
