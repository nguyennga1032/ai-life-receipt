import { Injectable } from '@nestjs/common';
import { getApiHealthMessage } from '@ai-life-receipt/shared';

@Injectable()
export class AppService {
  getHello(): string {
    return `${getApiHealthMessage()} from AI Life Receipt API`;
  }
}
