import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  private users =[
    {id: '123', name: "John Doe"},
    {id: '456', name: "Manh"}
  ]

  getData(): { message: string } {
    return { message: 'Hello API' };
  }

  getUserProfile(userId: string){
    return this.users.find((u)=>u.id === userId) || null;
  }
}
