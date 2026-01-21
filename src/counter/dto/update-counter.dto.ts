import { IsNumber, IsInt } from 'class-validator';

export class UpdateCounterDto {
  @IsInt()
  @IsNumber()
  count: number;
}
