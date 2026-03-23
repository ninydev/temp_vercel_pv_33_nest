import { Injectable, OnApplicationBootstrap, Logger } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import * as os from 'os';
import { StartupLog, StartupLogDocument } from './schemas/startup-log.schema';

@Injectable()
export class SeedService implements OnApplicationBootstrap {
  private readonly logger = new Logger(SeedService.name);

  constructor(
    @InjectModel(StartupLog.name)
    private startupLogModel: Model<StartupLogDocument>,
  ) {}

  async onApplicationBootstrap() {
    const ip = this.getNetworkIP();
    const timestamp = new Date();

    const log = new this.startupLogModel({ ip, timestamp });
    await log.save();

    this.logger.log(`Startup logged: IP=${ip}, Time=${timestamp.toISOString()}`);
  }

  private getNetworkIP(): string {
    const interfaces = os.networkInterfaces();
    for (const name of Object.keys(interfaces)) {
      const networkInterface = interfaces[name];
      if (networkInterface) {
        for (const net of networkInterface) {
          if (net.family === 'IPv4' && !net.internal) {
            return net.address;
          }
        }
      }
    }
    return '127.0.0.1';
  }
}
