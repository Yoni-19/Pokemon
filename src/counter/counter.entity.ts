import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('counter')
export class Counter {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'integer', default: 0 })
  count: number;
}
