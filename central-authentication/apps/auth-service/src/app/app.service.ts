import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UnauthorizedException } from '@nestjs/common';

@Injectable()
export class AppService {
  constructor(private jwtService: JwtService){}
  getData(): { message: string } {
    return { message: 'Hello API' };
  }

  login(credential:{username: string, password: string}){
    if(credential.username==="admin" && credential.password==="password"){
      const payload = {sub: "123", name: credential.username, role: "admin"}
      const token = this.jwtService.sign(payload)
      return token;
    }
    throw new UnauthorizedException("Invalid Credentials")
  }
  async validateToken(token:string){
    try{
      const decoded = this.jwtService.verify(token)
      return {valid: true, userId: decoded.sub, role: decoded.role}
      
    }catch(e:any){
      return {valid: false, userId: null, role: null}
    }
  }
}
