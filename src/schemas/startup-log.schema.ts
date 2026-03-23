import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type StartupLogDocument = StartupLog & Document;

@Schema()
export class StartupLog {
  @Prop({ required: true })
  ip: string;

  @Prop({ default: Date.now })
  timestamp: Date;
}

export const StartupLogSchema = SchemaFactory.createForClass(StartupLog);
